// 合并提交（PR 83）的破坏性验证：持续高速写入时随机强杀服务进程（Linux SIGKILL / Windows TerminateProcess），
// 每次杀完直接打开库核对：
//   A. 库完好：integrity_check = ok、foreign_key_check 为空；
//   B. 回了 200 的请求，条目一定在、id 和响应一致（回了成功就在盘上）；
//   C. 同一个请求（同一个名字、同一个幂等键）最多一条（不重复写）；
//   D. 原子：每个条目都有它的审计 create 行和幂等记录，每条幂等记录都对应一个条目（不写一半）；
//   E. 没回结果的请求重启后带同一个幂等键重发：已写进去的回放原结果、不新增，没写进去的这次写入。
// 用法：node tests/crash-verify.mjs <构建产物目录> <轮数> <每秒请求数>
import { spawn } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { randomUUID } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';

const APP = resolve(process.argv[2] ?? 'app');
const ROUNDS = Number(process.argv[3] ?? 30);
const RATE = Number(process.argv[4] ?? 300);
const PORT = 18180;
const idOf = (b) => b?.id ?? b?.data?.id ?? b?.item?.id;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const base = `http://127.0.0.1:${PORT}`;

const work = mkdtempSync(join(tmpdir(), 'crash-'));
const app = join(work, 'app');
const dataDir = join(work, 'Data');
cpSync(APP, app, { recursive: true });
{
  const cfgPath = join(app, 'Config.mjs');
  let cfg = readFileSync(cfgPath, 'utf8');
  const sub = (from, to) => { if (!cfg.includes(from)) throw new Error(`Config.mjs 里找不到 ${from}`); cfg = cfg.replace(from, to); };
  sub('port: 8080,', `port: ${PORT},`);
  sub('dataDir: null,', `dataDir: ${JSON.stringify(dataDir)},`);
  sub('maxRequestsPerUser: 32,', 'maxRequestsPerUser: 5000,');
  writeFileSync(cfgPath, cfg);
  const dom = join(app, 'Server', 'Modules', 'Demo', 'Domain.mjs');
  const src = readFileSync(dom, 'utf8');
  const name = /([\w$]+) as DM_DIGITS\b/.exec(src)?.[1];
  const decl = name && new RegExp(`([,\\s;]|const )${name.replace('$', '\\$')}=4([,;])`);
  if (!decl || !decl.test(src)) throw new Error('Demo Domain.mjs 里找不到单号位数');
  writeFileSync(dom, src.replace(decl, `$1${name}=8$2`));
}

let child = null;
let log = '';
async function start() {
  log = '';
  child = spawn(process.execPath, ['Server.mjs'], { cwd: app, stdio: ['ignore', 'pipe', 'pipe'] });
  child.stdout.on('data', (d) => { log += d; });
  child.stderr.on('data', (d) => { log += d; });
  for (let i = 0; i < 240; i++) {
    if (child.exitCode !== null) throw new Error(`服务退出了：\n${log}`);
    try { await fetch(base + '/'); return; } catch { await sleep(250); }
  }
  throw new Error(`服务 60 秒没起来：\n${log}`);
}
async function kill() {
  const c = child;
  if (c.exitCode === null) {
    c.kill('SIGKILL'); // Windows 上就是 TerminateProcess
    await new Promise((r) => (c.exitCode !== null || c.signalCode !== null ? r() : c.once('exit', r)));
  }
  // Windows 上句柄放掉要一点时间（目录锁）
  await sleep(process.platform === 'win32' ? 1500 : 200);
}

async function post(path, body, { cookie, key } = {}) {
  const h = { 'Content-Type': 'application/json', 'X-System-Request': '1' };
  if (cookie) h.Cookie = cookie;
  if (key) h['Idempotency-Key'] = key;
  const res = await fetch(base + path, { method: 'POST', headers: h, body: JSON.stringify(body), signal: AbortSignal.timeout(15000) });
  return { status: res.status, headers: res.headers, text: await res.text() };
}

// 每个请求：{ name, key, body, state: 'ok' | 'rejected' | 'unknown', id? }
const reqs = new Map();
const fails = [];
const fail = (msg) => { fails.push(msg); console.log('✘ ' + msg); };

function verify(round) {
  const db = new DatabaseSync(join(dataDir, 'main.db'));
  try {
    const ic = db.prepare('PRAGMA integrity_check').all().map((r) => r.integrity_check).join(',');
    if (ic !== 'ok') fail(`第 ${round} 轮 integrity_check：${ic}`);
    const fk = db.prepare('PRAGMA foreign_key_check').all();
    if (fk.length) fail(`第 ${round} 轮 foreign_key_check：${JSON.stringify(fk.slice(0, 3))}`);
    const items = db.prepare("SELECT id, name FROM demo_item WHERE name LIKE 'k-%'").all();
    const byName = new Map();
    for (const it of items) {
      if (byName.has(it.name)) fail(`第 ${round} 轮 重复写入：${it.name}（id ${byName.get(it.name)} 和 ${it.id}）`);
      byName.set(it.name, it.id);
    }
    const audits = new Set(db.prepare("SELECT entity_id FROM audit_log WHERE entity = 'demo_item' AND action = 'create'").all().map((r) => String(r.entity_id)));
    const idem = db.prepare("SELECT key, body FROM idempotency WHERE path = '/api/v1/demo/items' AND method = 'POST'").all();
    const idemByKey = new Map(idem.map((r) => [r.key, JSON.parse(r.body)]));
    let acked = 0, present = 0;
    for (const r of reqs.values()) {
      const id = byName.get(r.name);
      if (r.state === 'ok') {
        acked++;
        if (id === undefined) fail(`第 ${round} 轮 回了 200 却不在库里：${r.name}`);
        else if (Number(id) !== Number(r.id)) fail(`第 ${round} 轮 ${r.name} 的 id 不一致：响应 ${r.id}，库里 ${id}`);
      }
      if (id !== undefined) {
        present++;
        if (!audits.has(String(id))) fail(`第 ${round} 轮 条目 ${id} 没有审计 create 行（写了一半）`);
        const ib = idemByKey.get(r.key);
        if (!ib) fail(`第 ${round} 轮 条目 ${id} 没有幂等记录（写了一半）`);
        else if (Number(idOf(ib)) !== Number(id)) fail(`第 ${round} 轮 幂等记录的 id ${idOf(ib)} 和条目 ${id} 不一致`);
      }
    }
    for (const r of reqs.values()) {
      if (idemByKey.has(r.key) && !byName.has(r.name)) fail(`第 ${round} 轮 有幂等记录却没有条目：${r.name}（写了一半）`);
    }
    return { acked, present, items: items.length };
  } finally { db.close(); }
}

async function login() {
  const r = await post('/api/v1/auth/session', { email: 'admin@example.com', password: 'admin-pass-1' });
  if (r.status !== 200) throw new Error(`登录失败 ${r.status} ${r.text}`);
  return r.headers.getSetCookie().find((c) => /_session=/.test(c)).split(';')[0];
}

function send(r, cookie) {
  return post('/api/v1/demo/items', r.body, { cookie, key: r.key })
    .then((x) => {
      if (x.status === 200) {
        const id = idOf(JSON.parse(x.text));
        if (id === undefined) fail(`响应里没有 id：${x.text.slice(0, 200)}`);
        if (r.state === 'ok' && Number(id) !== Number(r.id)) fail(`重发 ${r.name} 回了另一个 id：${r.id} → ${id}`);
        r.state = 'ok'; r.id = id;
      } else if (x.status >= 400 && x.status < 500) { r.state = 'rejected'; r.code = x.status; }
      else if (r.state !== 'ok') r.state = 'unknown'; // 5xx：结果未知
    })
    .catch(() => { if (r.state !== 'ok') r.state = 'unknown'; });
}

// 重发：同时最多 50 个（一下子全发会排满写队列、回 503 繁忙），繁忙的退避后再发，最多 10 遍
async function resend(list, cookie) {
  for (let pass = 0; pass < 10; pass++) {
    const todo = list.filter((r) => r.state === 'unknown');
    if (!todo.length) return;
    let next = 0;
    await Promise.all(Array.from({ length: 50 }, async () => { while (next < todo.length) await send(todo[next++], cookie); }));
    await sleep(500 * (pass + 1));
  }
}

try {
  await start();
  const s = await post('/api/v1/auth/setup', { email: 'admin@example.com', name: 'Admin', password: 'admin-pass-1' });
  if (s.status !== 200) throw new Error(`初始化失败 ${s.status} ${s.text}`);
  let cookie = s.headers.getSetCookie().find((c) => /_session=/.test(c)).split(';')[0];
  let seq = 0;
  const totals = { sent: 0, acked: 0, unknownBeforeRetry: 0, replayed: 0 };
  for (let round = 1; round <= ROUNDS; round++) {
    // 1) 上一轮没结果的，带同一个幂等键、同一个请求体重发（先记下重发前库里在不在）
    const db = new DatabaseSync(join(dataDir, 'main.db'), { readOnly: true });
    const before = new Set(db.prepare("SELECT name FROM demo_item WHERE name LIKE 'k-%'").all().map((x) => x.name));
    db.close();
    const unknown = [...reqs.values()].filter((r) => r.state === 'unknown');
    totals.unknownBeforeRetry += unknown.length;
    await resend(unknown, cookie);
    for (const r of unknown) {
      if (r.state === 'unknown') fail(`第 ${round} 轮 重发 ${r.name} 仍没有结果`);
      if (r.state === 'rejected') fail(`第 ${round} 轮 重发 ${r.name} 被拒绝 ${r.code}`);
      if (before.has(r.name)) totals.replayed++;
    }
    // 2) 按固定速率开环发，随机 0.5–3 秒后强杀
    const killAt = 500 + Math.random() * 2500;
    const t0 = performance.now();
    const pending = [];
    const gap = 1000 / RATE;
    let killed = false;
    const killer = sleep(killAt).then(async () => { killed = true; await kill(); });
    for (let i = 0; !killed; i++) {
      const wait = t0 + i * gap - performance.now();
      if (wait > 0) await sleep(wait);
      if (killed) break;
      const name = `k-${++seq}`;
      const r = { name, key: randomUUID(), body: { name, category: 'FOOD', qty: '1' }, state: 'unknown' };
      reqs.set(name, r);
      totals.sent++;
      pending.push(send(r, cookie));
    }
    await killer;
    await Promise.all(pending);
    // 3) 服务停着，直接开库核对
    const v = verify(round);
    const states = { ok: 0, rejected: 0, unknown: 0 };
    for (const r of reqs.values()) states[r.state]++;
    console.log(`第 ${round} 轮：杀于 ${Math.round(killAt)} ms；累计请求 ${reqs.size}，200 ${states.ok}，4xx ${states.rejected}，未知 ${states.unknown}；库里 ${v.present} 条`);
    await start();
    cookie = await login();
  }
  // 最后一轮的未知也补发一次再核对
  await resend([...reqs.values()].filter((r) => r.state === 'unknown'), cookie);
  await kill();
  const v = verify('最终');
  const missing = [...reqs.values()].filter((r) => r.state !== 'ok');
  if (missing.length) fail(`最终仍有 ${missing.length} 个请求没有成功：${missing.slice(0, 5).map((r) => `${r.name}:${r.state}${r.code ?? ''}`).join(', ')}`);
  if (v.present !== reqs.size) fail(`最终库里 ${v.present} 条，请求 ${reqs.size} 个`);
  console.log(`\n平台 ${process.platform}，Node ${process.version}，${ROUNDS} 轮、每秒 ${RATE} 个`);
  console.log(`共发 ${totals.sent} 个请求；强杀后没结果、重发的 ${totals.unknownBeforeRetry} 个，其中其实已经写进去、重发时回放原结果的 ${totals.replayed} 个；最终库里 ${v.present} 条（应为 ${reqs.size}）`);
  console.log(fails.length ? `✘ 失败 ${fails.length} 项` : '✔ 全部核对通过');
  process.exitCode = fails.length ? 1 : 0;
} finally {
  if (child && child.exitCode === null) child.kill('SIGKILL');
  await sleep(500);
  try { rmSync(work, { recursive: true, force: true, maxRetries: 5 }); } catch {}
}
