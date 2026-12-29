// 刷盘设置（PR 83）压测：同一份构建产物分别设 db.synchronous 'FULL' / 'NORMAL' 起服务，
// 按固定速率（开环，不等上一个回来）发 Demo 的「新建条目」，量每个请求的耗时。零依赖，Linux / Windows 都能跑。
import { spawn } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const APP = resolve(process.argv[2] ?? 'app');
const RATES = [10, 20, 50, 100, 200];
const SECONDS = 10;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function startServer(mode, port) {
  const work = mkdtempSync(join(tmpdir(), `sync-${mode}-`));
  const app = join(work, 'app');
  cpSync(APP, app, { recursive: true });
  const cfgPath = join(app, 'Config.mjs');
  let cfg = readFileSync(cfgPath, 'utf8');
  const sub = (from, to) => { if (!cfg.includes(from)) throw new Error(`Config.mjs 里找不到 ${from}`); cfg = cfg.replace(from, to); };
  sub('port: 8080,', `port: ${port},`);
  sub('dataDir: null,', `dataDir: ${JSON.stringify(join(work, 'Data'))},`);
  sub("// synchronous: 'FULL',", `synchronous: '${mode}',`);
  sub('maxRequestsPerUser: 32,', 'maxRequestsPerUser: 5000,');
  writeFileSync(cfgPath, cfg);
  const child = spawn(process.execPath, ['Server.mjs'], { cwd: app, stdio: ['ignore', 'pipe', 'pipe'] });
  let log = '';
  child.stdout.on('data', (d) => { log += d; });
  child.stderr.on('data', (d) => { log += d; });
  const base = `http://127.0.0.1:${port}`;
  for (let i = 0; i < 120; i++) {
    if (child.exitCode !== null) throw new Error(`服务退出了：\n${log}`);
    try { await fetch(base + '/'); return { base, child, work, log: () => log }; } catch { await sleep(500); }
  }
  throw new Error(`服务 60 秒没起来：\n${log}`);
}

async function call(base, path, { method = 'GET', body, cookie } = {}) {
  const h = { 'Content-Type': 'application/json' };
  if (method !== 'GET') h['X-System-Request'] = '1';
  if (cookie) h.Cookie = cookie;
  const res = await fetch(base + path, { method, headers: h, body: body && JSON.stringify(body) });
  const text = await res.text();
  return { status: res.status, headers: res.headers, text };
}

async function run(mode, port) {
  const s = await startServer(mode, port);
  try {
    const r = await call(s.base, '/api/v1/auth/setup', { method: 'POST', body: { email: 'admin@example.com', name: 'Admin', password: 'admin-pass-1' } });
    if (r.status !== 200) throw new Error(`初始化失败 ${r.status} ${r.text}`);
    const cookie = r.headers.getSetCookie().find((c) => /_session=/.test(c)).split(';')[0];
    // 先热身 20 个
    for (let i = 0; i < 20; i++) await call(s.base, '/api/v1/demo/items', { method: 'POST', cookie, body: { name: `warm ${i}`, category: 'FOOD', qty: '1' } });
    const rows = [];
    for (const rate of RATES) {
      const ms = []; let bad = 0; const codes = {};
      const total = rate * SECONDS; const gap = 1000 / rate; const t0 = performance.now();
      const pending = [];
      for (let i = 0; i < total; i++) {
        const due = t0 + i * gap; const wait = due - performance.now();
        if (wait > 0) await sleep(wait);
        const start = performance.now();
        pending.push(call(s.base, '/api/v1/demo/items', { method: 'POST', cookie, body: { name: `r${rate}-${i}`, category: 'FOOD', qty: '1' } })
          .then((x) => { ms.push(performance.now() - start); if (x.status !== 200) { bad++; codes[x.status] = (codes[x.status] ?? 0) + 1; } })
          .catch((e) => { bad++; codes[e.code ?? e.message] = (codes[e.code ?? e.message] ?? 0) + 1; }));
      }
      await Promise.all(pending);
      const wall = (performance.now() - t0) / 1000;
      ms.sort((a, b) => a - b);
      const q = (p) => ms.length ? (ms[Math.min(ms.length - 1, Math.floor(ms.length * p))] / 1000).toFixed(3) : '-';
      rows.push({ mode, rate, sent: total, failed: bad, codes: JSON.stringify(codes), achieved: (total / wall).toFixed(1), p50: q(0.5), p95: q(0.95), p99: q(0.99), max: q(1) });
      await sleep(1000);
    }
    return rows;
  } finally {
    s.child.kill();
    await new Promise((r) => (s.child.exitCode !== null ? r() : s.child.once('exit', r)));
    try { rmSync(s.work, { recursive: true, force: true, maxRetries: 5 }); } catch {}
  }
}

const all = [];
for (const [i, mode] of ['FULL', 'NORMAL'].entries()) all.push(...await run(mode, 18080 + i));
console.log(`\n平台 ${process.platform}，Node ${process.version}，每档 ${SECONDS} 秒（耗时单位：秒）`);
console.table(all);
