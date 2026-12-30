// 刷盘顺序核对（Linux，strace）：服务跑在 strace 下，并发发「新建条目」；对每个回了 200 的请求，
// （变体：刷盘可以在任何线程上，按刷盘完成的时刻算——给「刷盘线程」原型用）
// 要求主线程在「读到这个请求」之后、「写出这个 200 回复」之前，对 main.db-wal 完成过一次 fsync / fdatasync。
// SQLite 的保证是「刷过盘的写入断电不丢」，这里核对的是框架这一侧：没有哪个成功回复跑在刷盘前面（断电下「回了成功就在盘上」）。
// 用法：node tests/fsync-order.mjs <构建产物目录> [请求数] [并发] [synchronous（只给 0.2.290 用，验证这项检查能抓出 NORMAL）]
import { spawn } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const APP = resolve(process.argv[2] ?? 'app');
const N = Number(process.argv[3] ?? 400);
const CONC = Number(process.argv[4] ?? 40);
const SYNC = process.argv[5];
const PORT = 18280;
const base = `http://127.0.0.1:${PORT}`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const work = mkdtempSync(join(tmpdir(), 'fsync-'));
const app = join(work, 'app');
cpSync(APP, app, { recursive: true });
let cfg = readFileSync(join(app, 'Config.mjs'), 'utf8');
cfg = cfg.replace('port: 8080,', `port: ${PORT},`).replace('dataDir: null,', `dataDir: ${JSON.stringify(join(work, 'Data'))},`).replace('maxRequestsPerUser: 32,', 'maxRequestsPerUser: 5000,');
if (SYNC) cfg = cfg.replace("// synchronous: 'FULL',", `synchronous: '${SYNC}',`);
writeFileSync(join(app, 'Config.mjs'), cfg);

const trace = join(work, 'trace.txt');
const child = spawn('strace', ['-f', '-tt', '-T', '-y', '-s', '64', '-o', trace,
  '-e', 'trace=fsync,fdatasync,read,readv,recvfrom,write,writev,sendto,sendmsg', process.execPath, 'Server.mjs'], { cwd: app, stdio: 'ignore' });

async function post(path, body, cookie) {
  const h = { 'Content-Type': 'application/json', 'X-System-Request': '1' };
  if (cookie) h.Cookie = cookie;
  const res = await fetch(base + path, { method: 'POST', headers: h, body: JSON.stringify(body) });
  return { status: res.status, headers: res.headers, text: await res.text() };
}

try {
  for (let i = 0; ; i++) {
    try { await fetch(base + '/'); break; } catch { if (i > 240) throw new Error('服务没起来'); await sleep(250); }
  }
  const s = await post('/api/v1/auth/setup', { email: 'admin@example.com', name: 'Admin', password: 'admin-pass-1' });
  const cookie = s.headers.getSetCookie().find((c) => /_session=/.test(c)).split(';')[0];
  let next = 0, ok = 0;
  await Promise.all(Array.from({ length: CONC }, async () => {
    while (next < N) {
      const i = next++;
      const r = await post('/api/v1/demo/items', { name: `f-${i}`, category: 'FOOD', qty: '1' }, cookie);
      if (r.status === 200) ok++;
    }
  }));
  console.log(`发 ${N} 个、并发 ${CONC}、200 ${ok} 个${SYNC ? `（synchronous=${SYNC}）` : ''}`);
} finally {
  // strace 收到信号只是脱离、不停服务：直接停它跟踪的服务进程（strace 的子进程）
  const { execFileSync } = await import('node:child_process');
  const pid = execFileSync('pgrep', ['-P', String(child.pid)]).toString().trim();
  process.kill(Number(pid), 'SIGTERM');
  await new Promise((r) => child.once('exit', r));
}

// 解析：每行「pid HH:MM:SS.us syscall(fd<路径>, …) = n」，跨线程时有 unfinished / resumed
const lines = readFileSync(trace, 'utf8').split('\n');
const mainPid = Number(lines[0].split(' ')[0]);
const t = (s) => { const [h, m, x] = s.split(':'); return (Number(h) * 3600 + Number(m) * 60 + Number(x)) * 1e6; };
const unfinished = new Map(); // pid → 调用的开头
const events = []; // { at, kind: 'req' | 'resp' | 'sync', sock }
let syncAll = 0;
for (const line of lines) {
  const m = /^(\d+)\s+(\S+)\s+(.*)$/.exec(line);
  if (!m) continue;
  const pid = Number(m[1]); const at = t(m[2]); let call = m[3];
  if (call.endsWith('<unfinished ...>')) { unfinished.set(pid, call); continue; }
  const res = /^<\.\.\. (\w+) resumed>(.*)$/.exec(call);
  if (res) { call = (unfinished.get(pid) ?? '').replace(' <unfinished ...>', '') + res[2]; unfinished.delete(pid); }
  const sc = /^(\w+)\((\d+)<([^>]*)>/.exec(call);
  if (!sc) continue;
  const [, name, , path] = sc;
  if ((name === 'fsync' || name === 'fdatasync') && /main\.db-wal$/.test(path)) {
    syncAll++;
    const dur = Number(/<([\d.]+)>\s*$/.exec(call)?.[1] ?? 0) * 1e6;
    if (/= 0 <[\d.]+>\s*$/.test(call) || / = 0$/.test(call)) events.push({ at: at + dur, kind: 'sync' });
  } else if (/^socket:/.test(path)) {
    if (/^(read|readv|recvfrom)$/.test(name) && call.includes('POST /api/v1/demo/items')) events.push({ at, kind: 'req', sock: path });
    else if (/^(write|writev|sendto|sendmsg)$/.test(name) && call.includes('HTTP/1.1 200')) events.push({ at, kind: 'resp', sock: path });
  }
}
events.sort((a, b) => a.at - b.at);
// 每个 socket 上请求和回复按顺序一一对上（fetch 的 keep-alive 一条连接上一次只有一个请求）
const open = new Map(); let checked = 0, bad = 0; let lastSync = -Infinity;
for (const e of events) {
  if (e.kind === 'sync') { lastSync = e.at; continue; }
  if (e.kind === 'req') { open.set(e.sock, e.at); continue; }
  const reqAt = open.get(e.sock);
  if (reqAt === undefined) continue; // 不是新建条目的回复（初始化之类）
  open.delete(e.sock);
  checked++;
  if (!(lastSync > reqAt)) bad++;
}
console.log(`任何线程对 main.db-wal 完成的刷盘 ${events.filter((e) => e.kind === 'sync').length} 次（全部线程 ${syncAll} 次）；核对 ${checked} 个 200 回复，回复之前没有刷盘的 ${bad} 个`);
console.log(checked > 0 && bad === 0 ? '✔ 每个成功回复之前都已刷盘' : '✘ 有成功回复跑在刷盘前面');
process.exitCode = checked > 0 && bad === 0 ? 0 : 1;
rmSync(work, { recursive: true, force: true });
