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

def labels():
    return [f"{e.get('type')}:{e.get('AXLabel')}" for e in elements() if e.get('AXLabel')]

def tap_any(names, timeout=20, contains=False):
    def ok(e):
        lab = (e.get('AXLabel') or '').strip()
        return any((n in lab) if contains else (lab == n) for n in names)
    e = find(ok, timeout)
    if not e:
        return False
    tap(e)
    time.sleep(2)
    return True

def add_via_safari(url):
    # 照真人的做法：Safari 打开 → 分享 → 添加到主屏幕 → 添加（打开方式为 Web App）
    subprocess.run(['xcrun', 'simctl', 'openurl', udid, url], check=True)
    time.sleep(10)
    # 第一次打开 Safari 会弹介绍（「书签、分享在更多菜单里」这类），先关掉
    for _ in range(3):
        if not tap_any(['Close', 'Continue', 'Not Now', 'OK', '关闭', '继续'], 4):
            break
    if not tap_any(['Share', '分享'], 8):
        if not tap_any(['More', 'Page Menu', 'More options', '更多'], 10):
            raise RuntimeError('Safari 里找不到分享或更多按钮：' + ' | '.join(labels()))
        if not tap_any(['Share', '分享'], 10, contains=True):
            raise RuntimeError('菜单里找不到分享：' + ' | '.join(labels()))
    for _ in range(4):
        if tap_any(['Add to Home Screen', '添加到主屏幕'], 6):
            break
        idb('ui', 'swipe', '200', '780', '200', '420')
        time.sleep(1)
    else:
        raise RuntimeError('分享面板里找不到添加到主屏幕：' + ' | '.join(labels()))
    if not tap_any(['Add', '添加'], 15):
        raise RuntimeError('找不到添加按钮：' + ' | '.join(labels()))
    time.sleep(3)

def open_app():
    home()
    icon = find(lambda e: (e.get('AXLabel') or '') == APP, 20)
    if not icon:
        # 主屏幕第一页没有就往左翻一页再找
        idb('ui', 'swipe', '350', '500', '50', '500'); time.sleep(2)
        icon = find(lambda e: (e.get('AXLabel') or '') == APP, 10)
    if not icon:
        print('主屏幕上的图标：' + ' | '.join(labels()), flush=True)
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

# 主屏幕上还没有图标（写 WebClips 不起作用时）就照真人的做法从 Safari 添加
home()
if not find(lambda e: (e.get('AXLabel') or '') == APP, 20):
    print('WebClips 没有生效，改从 Safari 添加到主屏幕', flush=True)
    add_via_safari('http://localhost:8080/')
    # Safari 添加时名字取页面标题
    APP = os.environ.get('APP_TITLE', APP)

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
