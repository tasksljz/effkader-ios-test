"""模拟器界面操作的公用函数（idb + simctl）：找元素、点、输入、截图、从 Safari 添加到主屏幕。"""
import json, subprocess, time, os

class Sim:
    def __init__(self, udid, out='screenshots'):
        self.udid, self.out = udid, out
        os.makedirs(out, exist_ok=True)

    def idb(self, *args, check=True):
        r = subprocess.run(['idb', *args, '--udid', self.udid], capture_output=True, text=True)
        if check and r.returncode:
            raise RuntimeError(f"idb {' '.join(args)}: {r.stderr.strip()}")
        return r.stdout

    def elements(self):
        # 无障碍服务没就绪（刚开机、切换中）时会报错：当作暂时没有元素
        try:
            return json.loads(self.idb('ui', 'describe-all', '--json'))
        except (RuntimeError, ValueError):
            return []

    def labels(self):
        return [f"{e.get('type')}:{e.get('AXLabel')}" for e in self.elements() if e.get('AXLabel')]

    def find(self, pred, timeout=30):
        end = time.time() + timeout
        while time.time() < end:
            for e in self.elements():
                if pred(e):
                    return e
            time.sleep(1)
        return None

    def tap(self, e):
        f = e['frame']
        self.idb('ui', 'tap', str(int(f['x'] + f['width'] / 2)), str(int(f['y'] + f['height'] / 2)))

    def tap_any(self, names, timeout=20, contains=False):
        def ok(e):
            lab = (e.get('AXLabel') or '').strip()
            return any((n in lab) if contains else (lab == n) for n in names)
        e = self.find(ok, timeout)
        if not e:
            return False
        self.tap(e)
        time.sleep(2)
        return True

    def shot(self, name):
        path = f'{self.out}/{name}.png'
        subprocess.run(['xcrun', 'simctl', 'io', self.udid, 'screenshot', path], check=True, capture_output=True)
        return path

    def home(self):
        self.idb('ui', 'button', 'HOME')
        time.sleep(2)

    def has_icon(self, name, timeout=20):
        return self.find(lambda e: (e.get('AXLabel') or '') == name, timeout) is not None

    def add_via_safari(self, url):
        # 照真人的做法：Safari 打开 → 分享 → 添加到主屏幕 → 添加（打开方式为 Web App）
        subprocess.run(['xcrun', 'simctl', 'openurl', self.udid, url], check=True)
        time.sleep(10)
        # 第一次打开 Safari 会弹介绍（「书签、分享在更多菜单里」这类），先关掉
        for _ in range(3):
            if not self.tap_any(['Close', 'Continue', 'Not Now', 'OK', '关闭', '继续'], 4):
                break
        # iOS 26 的 Safari：分享藏在「更多」里，菜单里可能还有一层「更多」，逐层点开直到看到「分享」
        for _ in range(4):
            if self.tap_any(['Share', '分享', 'Share…'], 5):
                break
            if not self.tap_any(['More', 'Page Menu', 'More options', '更多'], 8):
                self.shot('safari-no-share')
                raise RuntimeError('Safari 里找不到分享或更多按钮：' + ' | '.join(self.labels()))
        else:
            self.shot('safari-menu')
            raise RuntimeError('菜单里找不到分享：' + ' | '.join(self.labels()))
        for _ in range(4):
            if self.tap_any(['Add to Home Screen', '添加到主屏幕'], 6):
                break
            self.idb('ui', 'swipe', '200', '780', '200', '420')
            time.sleep(1)
        else:
            self.shot('share-sheet')
            raise RuntimeError('分享面板里找不到添加到主屏幕：' + ' | '.join(self.labels()))
        if not self.tap_any(['Add', '添加'], 15):
            self.shot('add-dialog')
            raise RuntimeError('找不到添加按钮：' + ' | '.join(self.labels()))
        time.sleep(3)

    def open_app(self, name):
        self.home()
        icon = self.find(lambda e: (e.get('AXLabel') or '') == name, 20)
        if not icon:
            self.idb('ui', 'swipe', '350', '500', '50', '500'); time.sleep(2)
            icon = self.find(lambda e: (e.get('AXLabel') or '') == name, 10)
        if not icon:
            self.shot('home-no-icon')
            raise RuntimeError(f'主屏幕上找不到图标 {name}：' + ' | '.join(self.labels()))
        self.tap(icon)
        time.sleep(6)

    def reboot(self):
        subprocess.run(['xcrun', 'simctl', 'shutdown', self.udid], capture_output=True)
        subprocess.run(['xcrun', 'simctl', 'boot', self.udid], check=True)
        subprocess.run(['xcrun', 'simctl', 'bootstatus', self.udid, '-b'], check=True, capture_output=True)
        time.sleep(15)


def vertical_shift(base, img, band=(0.1, 0.55), max_dy=210):
    """img 相对 base 整体上移了多少像素（正数 = 上移）：取画面中段一条，逐个位移比平均差，取最小的。"""
    from PIL import Image, ImageChops, ImageStat
    a, b = Image.open(base).convert('L'), Image.open(img).convert('L')
    w, h = min(a.width, b.width), min(a.height, b.height)
    y0, y1 = int(h * band[0]), int(h * band[1])
    ref = a.crop((0, y0, w, y1))
    best = None
    # 从 0 往两边试，只有明显更好才换（画面大片同色时不要选到随便哪个位移）
    order = [0] + [d for k in range(1, max_dy + 1) for d in (k, -k)]
    for dy in order:
        if y0 - dy < 0 or y1 - dy > h:
            continue
        cand = b.crop((0, y0 - dy, w, y1 - dy))
        score = ImageStat.Stat(ImageChops.difference(ref, cand)).mean[0]
        if best is None or score < best[1] - 0.3:
            best = (dy, score)
    return best
