// 刷盘（PR 83）压测：每个「模式」是一份构建产物的目录（app = 合并提交 0.2.291，app-seq = 逐次提交 0.2.289），
// 写 FULL / NORMAL 时用 app 并设 db.synchronous（只有 0.2.290 有这一项）；
// 按固定速率（开环，不等上一个回来）发 Demo 的「新建条目」，量每个请求的耗时。零依赖，Linux / Windows 都能跑。
import { spawn, execFileSync } from 'node:child_process';
import { Worker } from 'node:worker_threads';
import { monitorEventLoopDelay } from 'node:perf_hooks';
import { cpSync, existsSync, mkdtempSync, readFileSync, writeFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const APP = resolve(process.argv[2] ?? 'app');
// 可选参数：node sync-stress.mjs app <模式,…> <速率,…> <每档秒数>；长压时每 60 秒记一行
const MODES = (process.argv[3] ?? 'app-seq,app').split(',');
const RATES = (process.argv[4] ?? '10,20,50,100,200').split(',').map(Number);
const SECONDS = Number(process.argv[5] ?? 10);
const SLICE = SECONDS > 60 ? 60 : SECONDS;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function startServer(mode, port) {
  const work = mkdtempSync(join(tmpdir(), `sync-${mode}-`));
  const app = join(work, 'app');
  const dir = ['FULL', 'NORMAL'].includes(mode) ? APP : resolve(mode);
  if (!existsSync(dir)) throw new Error(`没有 ${dir}`);
  cpSync(dir, app, { recursive: true });
  const cfgPath = join(app, 'Config.mjs');
  let cfg = readFileSync(cfgPath, 'utf8');
  const sub = (from, to) => { if (!cfg.includes(from)) throw new Error(`Config.mjs 里找不到 ${from}`); cfg = cfg.replace(from, to); };
  sub('port: 8080,', `port: ${port},`);
  sub('dataDir: null,', `dataDir: ${JSON.stringify(join(work, 'Data'))},`);
  if (['FULL', 'NORMAL'].includes(mode)) sub("// synchronous: 'FULL',", `synchronous: '${mode}',`);
  sub('maxRequestsPerUser: 32,', 'maxRequestsPerUser: 5000,');
  writeFileSync(cfgPath, cfg);
  // Demo 的单号每天最多 9999 个（4 位，RULES §3「单号」照设计报错）：长压一天要发十几万条，测试副本里改成 8 位
  const dom = join(app, 'Server', 'Modules', 'Demo', 'Domain.mjs');
  const src = readFileSync(dom, 'utf8');
  // 压缩后常量改了名：按 `E as DM_DIGITS` 找回原名，再改 `E=4`
  const name = /([\w$]+) as DM_DIGITS\b/.exec(src)?.[1];
  const decl = name && new RegExp(`([,\\s;]|const )${name.replace('$', '\\$')}=4([,;])`);
  if (!decl || !decl.test(src)) throw new Error('Demo Domain.mjs 里找不到单号位数');
  writeFileSync(dom, src.replace(decl, `$1${name}=8$2`));
  const child = spawn(process.execPath, ['Server.mjs'], { cwd: app, stdio: ['ignore', 'pipe', 'pipe'] });
  // 只留告警、错误和启动输出；逐条的请求日志（慢请求 warn）只计数，不然几小时下来字符串超过上限
  let log = '';
  let part = '';
  let requestLines = 0;
  const keep = (d) => {
    const lines = (part + d).split('\n');
    part = lines.pop();
    for (const l of lines) {
      if (/ warn \S+ request /.test(l)) { requestLines++; continue; }
      if (log.length < 50_000_000) log += l + '\n';
    }
  };
  child.stdout.on('data', keep);
  child.stderr.on('data', keep);
  const base = `http://127.0.0.1:${port}`;
  for (let i = 0; i < 120; i++) {
    if (child.exitCode !== null) throw new Error(`服务退出了：\n${log}`);
    try { await fetch(base + '/'); return { base, child, work, data: join(work, 'Data'), log: () => log }; } catch { await sleep(500); }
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
    // 服务进程的常驻内存（MB）：Linux 读 /proc，Windows 问 PowerShell
    const rssMB = () => {
      try {
        if (process.platform === 'linux') return Math.round(Number(/VmRSS:\s+(\d+)/.exec(readFileSync(`/proc/${s.child.pid}/status`, 'utf8'))[1]) / 1024);
        if (process.platform === 'win32') return Math.round(Number(execFileSync('powershell', ['-NoProfile', '-Command', `(Get-Process -Id ${s.child.pid}).WorkingSet64`]).toString().trim()) / 1048576);
      } catch {}
      return null;
    };
    const walMB = () => { try { return (statSync(join(s.data, 'main.db-wal')).size / 1048576).toFixed(1); } catch { return '0'; } };
    // 同一块盘每 100 毫秒写 4 KB + fsync，记每分钟最慢的一次（看磁盘本身有没有卡）
    const probe = new Worker(`
      const { parentPort, workerData } = require('node:worker_threads');
      const fs = require('node:fs');
      const fd = fs.openSync(workerData, 'w'); const buf = Buffer.alloc(4096, 1); let max = 0, n = 0, slow = 0;
      parentPort.on('message', () => { parentPort.postMessage({ max, n, slow }); max = 0; n = 0; slow = 0; });
      (function tick() { const t = performance.now(); fs.writeSync(fd, buf, 0, buf.length, (n % 256) * 4096); fs.fsyncSync(fd); const d = performance.now() - t; n++; if (d > max) max = d; if (d > 100) slow++; setTimeout(tick, 100); })();
    `, { eval: true, workerData: join(s.work, 'probe.bin') });
    const probeRead = () => new Promise((r) => { probe.once('message', r); probe.postMessage(0); });
    const lag = monitorEventLoopDelay({ resolution: 20 }); lag.enable();
    for (const rate of RATES) {
      for (let slice = 0; slice < SECONDS / SLICE; slice++) {
        const ms = []; let bad = 0; const codes = {};
        const total = rate * SLICE; const gap = 1000 / rate; const t0 = performance.now();
        const pending = [];
        let walMax = 0;
        const sampler = setInterval(() => { walMax = Math.max(walMax, Number(walMB())); }, 1000);
        for (let i = 0; i < total; i++) {
          const due = t0 + i * gap; const wait = due - performance.now();
          if (wait > 0) await sleep(wait);
          const start = performance.now();
          pending.push(call(s.base, '/api/v1/demo/items', { method: 'POST', cookie, body: { name: `r${rate}-${slice}-${i}`, category: 'FOOD', qty: '1' } })
            .then((x) => { ms.push(performance.now() - start); if (x.status !== 200) { bad++; let c = x.status; try { c = `${x.status}:${JSON.parse(x.text).code}`; } catch {} codes[c] = (codes[c] ?? 0) + 1; } })
            .catch((e) => { bad++; codes[e.code ?? e.message] = (codes[e.code ?? e.message] ?? 0) + 1; }));
        }
        await Promise.all(pending);
        clearInterval(sampler);
        const wall = (performance.now() - t0) / 1000;
        ms.sort((a, b) => a - b);
        const q = (p) => ms.length ? (ms[Math.min(ms.length - 1, Math.floor(ms.length * p))] / 1000).toFixed(3) : '-';
        const disk = await probeRead();
        const loopMax = Math.round(lag.max / 1e6); lag.reset();
        const row = { at: new Date().toISOString().slice(11, 19), diskMaxMs: Math.round(disk.max), diskSlow: disk.slow, clientLagMs: loopMax, mode, rate, minute: SECONDS > 60 ? slice + 1 : '-', sent: total, failed: bad, codes: JSON.stringify(codes), achieved: (total / wall).toFixed(1), p50: q(0.5), p95: q(0.95), p99: q(0.99), max: q(1), walMaxMB: walMax, walEndMB: walMB(), rssMB: rssMB() };
        rows.push(row);
        if (SECONDS > 60) console.log(JSON.stringify(row));
      }
      await sleep(1000);
    }
    probe.terminate();
    // 服务端全部告警和错误：按事件名计数，每种列出前 5 条、最后 2 条
    const lines = s.log().split('\n').filter((l) => / (warn|error) /.test(l));
    const by = {};
    for (const l of lines) { const ev = / (?:warn|error) \S+ (\S+)/.exec(l)?.[1] ?? '?'; (by[ev] ??= []).push(l); }
    for (const [ev, ls] of Object.entries(by)) console.log(`\n${mode} ${ev}：${ls.length} 行\n` + [...ls.slice(0, 5), ...(ls.length > 7 ? ['…'] : []), ...ls.slice(Math.max(5, ls.length - 2))].join('\n'));
    return rows;
  } finally {
    s.child.kill();
    await new Promise((r) => (s.child.exitCode !== null ? r() : s.child.once('exit', r)));
    try { rmSync(s.work, { recursive: true, force: true, maxRetries: 5 }); } catch {}
  }
}

const all = [];
for (const [i, mode] of MODES.entries()) all.push(...await run(mode, 18080 + i));
console.log(`\n平台 ${process.platform}，Node ${process.version}，每档 ${SECONDS} 秒（耗时单位：秒）`);
console.table(all);
