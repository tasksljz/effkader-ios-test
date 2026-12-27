#!/usr/bin/env python3
"""iOS 模拟器里复现「主屏幕 PWA 退到后台一段时间、再打开时顶部错位」。

做法：主屏幕上已有本系统的 Web App（工作流写进 WebClips），用 idb 点开、登录，截一张基准图；
然后一轮轮退到后台（按 Home、打开「设置」，等待不同时长；部分轮次再发内存警告），点图标回来，截图，
和基准图比较顶部 260 像素（顶栏和状态栏那一带）。差异超过阈值就记为复现，截图都留下。

用法：python3 tests/pwa-resume.py <UDID> <邮箱> <密码> <等待秒数,逗号分隔>
"""
import json, subprocess, sys, time, os
from PIL import Image, ImageChops

udid, email, password, waits = sys.argv[1], sys.argv[2], sys.argv[3], [int(s) for s in sys.argv[4].split(',')]
APP = 'effKader'
OUT = 'screenshots'
os.makedirs(OUT, exist_ok=True)

def idb(*args, check=True):
    r = subprocess.run(['idb', *args, '--udid', udid], capture_output=True, text=True)
    if check and r.returncode:
        raise RuntimeError(f"idb {' '.join(args)}: {r.stderr.strip()}")
    return r.stdout

def elements():
    # 刚开机、主屏幕还没就绪时无障碍服务会报「no frontmost application」：当作暂时没有元素
    try:
        return json.loads(idb('ui', 'describe-all', '--json'))
    except (RuntimeError, ValueError) as e:
        print('  ' + str(e)[:200], flush=True)
        return []

def find(pred, timeout=30):
    end = time.time() + timeout
    while time.time() < end:
        for e in elements():
            if pred(e):
                return e
        time.sleep(1)
    return None

def tap(e):
    f = e['frame']
    idb('ui', 'tap', str(int(f['x'] + f['width'] / 2)), str(int(f['y'] + f['height'] / 2)))

def shot(name):
    path = f'{OUT}/{name}.png'
    subprocess.run(['xcrun', 'simctl', 'io', udid, 'screenshot', path], check=True, capture_output=True)
    return path

def home():
    idb('ui', 'button', 'HOME')
    time.sleep(2)

def open_app():
    home()
    icon = find(lambda e: (e.get('AXLabel') or '') == APP, 90)
    if not icon:
        shot('home-screen')
        print(json.dumps(elements(), ensure_ascii=False)[:4000])
        raise RuntimeError('主屏幕上找不到图标 ' + APP)
    tap(icon)
    time.sleep(6)

def diff_top(a, b, h=260):
    ia, ib = Image.open(a).convert('L'), Image.open(b).convert('L')
    w = min(ia.width, ib.width)
    da = ImageChops.difference(ia.crop((0, 0, w, h)), ib.crop((0, 0, w, h)))
    # 状态栏的时间、电量会变：只数明显不同（> 40）的像素占比
    hist = da.histogram()
    return sum(hist[41:]) / (w * h)

# 第一次打开、登录
open_app()
shot('00-first-open')
field = find(lambda e: e.get('type') == 'TextField', 40)
if field:
    tap(field); time.sleep(0.5); idb('ui', 'text', email)
    pw = find(lambda e: e.get('type') == 'SecureTextField', 10)
    if pw:
        tap(pw); time.sleep(0.5); idb('ui', 'text', password + '\n')
    time.sleep(8)
else:
    print('没有看到登录表单（可能已登录）')
base = shot('01-base')

results = []
for i, wait in enumerate(waits, 1):
    home()
    subprocess.run(['xcrun', 'simctl', 'launch', udid, 'com.apple.Preferences'], capture_output=True)
    if i % 2 == 0:
        # 偶数轮另发一次内存警告（真机在后台久了会被系统回收资源）
        subprocess.run(['xcrun', 'simctl', 'spawn', udid, 'notifyutil', '-p', 'com.apple.system.lowmemory'], capture_output=True)
    print(f'第 {i} 轮：后台 {wait} 秒', flush=True)
    time.sleep(wait)
    open_app()
    p = shot(f'{i:02d}-after-{wait}s')
    d = diff_top(base, p)
    results.append({'round': i, 'wait': wait, 'diff': round(d, 4), 'shot': p})
    print(f'  顶部差异 {d:.2%}', flush=True)

json.dump(results, open(f'{OUT}/results.json', 'w'), ensure_ascii=False, indent=2)
bad = [r for r in results if r['diff'] > 0.03]
if bad:
    print('复现：' + ', '.join(f"第 {r['round']} 轮（后台 {r['wait']} 秒，差异 {r['diff']:.1%}）" for r in bad))
    sys.exit(1)
print('全部轮次顶部与基准一致，未复现')
