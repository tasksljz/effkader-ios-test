// iOS 模拟器里的 Safari 冒烟测试：经 safaridriver（W3C WebDriver）打开本系统，确认页面和组件画出来，截图留档。
// 零依赖，只用 Node 自带的 fetch。用法：node tests/ios-smoke.mjs <设备类型 iPhone|iPad> <地址>
import { writeFile, mkdir } from 'node:fs/promises';

const [deviceType = 'iPhone', url = 'http://localhost:8080/'] = process.argv.slice(2);
const driver = 'http://127.0.0.1:4444';

async function call(method, path, body, timeoutMs = 60_000) {
  const res = await fetch(driver + path, {
    method,
    headers: { 'content-type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(timeoutMs),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(`${method} ${path} -> ${res.status} ${JSON.stringify(json.value)}`);
  return json.value;
}

const exec = (id, script) => call('POST', `/session/${id}/execute/sync`, { script, args: [] });

// 启动模拟器第一次要几分钟
const session = await call('POST', '/session', {
  capabilities: { alwaysMatch: {
    browserName: 'safari', platformName: 'iOS',
    'safari:useSimulator': true, 'safari:deviceType': deviceType,
  } },
}, 600_000);
const id = session.sessionId;
console.log(`会话已建立：${deviceType}，${session.capabilities?.['safari:platformVersion'] ?? session.capabilities?.platformVersion ?? ''}`);

let failed = null;
try {
  await call('POST', `/session/${id}/url`, { url }, 120_000);
  // 等入口组件画出来：body 里的入口元素有 shadowRoot、里面有内容
  const deadline = Date.now() + 60_000;
  let info;
  for (;;) {
    info = await exec(id, `
      const el = document.body && [...document.body.children].find((e) => e.tagName.includes('-'));
      const root = el && el.shadowRoot;
      return {
        title: document.title,
        entry: el ? el.tagName.toLowerCase() : null,
        rendered: !!(root && root.querySelector('*')),
        undefinedTags: [...document.querySelectorAll(':not(:defined)')].map((e) => e.tagName.toLowerCase()),
        ua: navigator.userAgent,
        width: innerWidth, height: innerHeight,
      };`);
    if (info.rendered || Date.now() > deadline) break;
    await new Promise((r) => setTimeout(r, 1000));
  }
  console.log(JSON.stringify(info, null, 2));
  if (!info.entry) failed = '页面里没有入口组件';
  else if (!info.rendered) failed = `入口组件 ${info.entry} 60 秒内没有画出内容`;
  else if (info.undefinedTags.length) failed = `有未注册的组件：${info.undefinedTags.join(', ')}`;
} catch (e) {
  failed = e.message;
} finally {
  try {
    const png = await call('GET', `/session/${id}/screenshot`);
    await mkdir('screenshots', { recursive: true });
    await writeFile(`screenshots/${deviceType}.png`, Buffer.from(png, 'base64'));
  } catch (e) { console.log('截图失败：' + e.message); }
  await call('DELETE', `/session/${id}`).catch(() => {});
}
if (failed) { console.error('失败：' + failed); process.exit(1); }
console.log('通过');
