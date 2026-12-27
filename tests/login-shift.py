#!/usr/bin/env python3
"""复核 SSHub 的框架需求「整页高度不用 100svh」（iOS 26 主屏幕应用登录后整页上移 45 / 59 点）。

照需求里的验收步骤：主屏幕应用关掉再打开 → 在登录页输入邮箱、密码，用键盘的换行键提交 → 看登录后的画面有没有上移。
「退出登录」用服务端作废全部会话代替（工作流在每轮之间删掉 Data/secrets.json 重启服务），「关掉再打开」用重启模拟器代替。
第 1 次登录（装好后第一次打开，需求说这次不会错位）截图做基准，之后每次登录后的截图和它比，算整页上移了多少点。

用法：python3 tests/login-shift.py <UDID> <邮箱> <密码> <次数> <每轮之间执行的命令>
"""
import json, subprocess, sys, time
sys.path.insert(0, __import__('os').path.dirname(__file__))
from simui import Sim, vertical_shift

udid, email, password, rounds, between = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]), sys.argv[5]
APP = 'effKader'
sim = Sim(udid)
scale = 3  # iPhone 截图 3 倍

def login(tag):
    field = sim.find(lambda e: e.get('type') == 'TextField', 60)
    if not field:
        sim.shot(f'{tag}-no-login')
        raise RuntimeError('没有看到登录表单：' + ' | '.join(sim.labels()))
    sim.tap(field); time.sleep(1)
    sim.idb('ui', 'text', email)
    pw = sim.find(lambda e: e.get('type') == 'SecureTextField', 10)
    if not pw:
        raise RuntimeError('没有密码框：' + ' | '.join(sim.labels()))
    sim.tap(pw); time.sleep(1)
    sim.idb('ui', 'text', password + '\n')   # 键盘的换行键提交
    time.sleep(10)
    return sim.shot(tag)

sim.home()
if not sim.has_icon(APP):
    sim.add_via_safari('http://localhost:8080/')

results = []
base = None
for i in range(1, rounds + 1):
    if i > 1:
        subprocess.run(between, shell=True, check=True)   # 作废会话
        sim.reboot()                                      # 关掉再打开
    sim.open_app(APP)
    p = login(f'login-{i:02d}')
    if base is None:
        base = p
        results.append({'round': i, 'shiftPt': 0, 'note': '基准'})
        print(f'第 {i} 次登录：基准', flush=True)
        continue
    dy, score = vertical_shift(base, p)
    pt = round(dy / scale, 1)
    results.append({'round': i, 'shiftPt': pt, 'score': round(score, 2), 'shot': p})
    print(f'第 {i} 次登录：整页上移 {pt} 点（差异 {score:.2f}）', flush=True)

json.dump(results, open('screenshots/results.json', 'w'), ensure_ascii=False, indent=2)
shifted = [r for r in results if abs(r['shiftPt']) >= 10]
print(f'结果：{rounds} 次登录，错位 {len(shifted)} 次')
with open(__import__('os').environ.get('GITHUB_STEP_SUMMARY', '/dev/null'), 'a') as f:
    f.write(f"### {__import__('os').environ.get('VARIANT', '')}：{rounds} 次登录，错位 {len(shifted)} 次\n\n")
    for r in results:
        f.write(f"- 第 {r['round']} 次：上移 {r['shiftPt']} 点\n")
