// 磁盘写满（Linux，要 sudo 挂 tmpfs）：数据目录放在一块小 tmpfs 上，持续写入直到写不进去；
// 核对：回了 200 的都在库里、库完好、没有写一半；腾出空间重启后能接着写。
// 用法：node tests/disk-full.mjs <构建产物目录> [tmpfs MB]
import { spawn, execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { randomUUID } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';

const APP = resolve(process.argv[2] ?? 'app');
const MB = Number(process.argv[3] ?? 48);
const PORT = 18380;
const base = `http://127.0.0.1:${PORT}`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const work = mkdtempSync(join(tmpdir(), 'full-'));
const mnt = join(work, 'mnt');
mkdirSync(mnt);
execFileSync('sudo', ['-n', 'mount', '-t', 'tmpfs', '-o', `size=${MB}m`, 'tmpfs', mnt]);
execFileSync('sudo', ['-n', 'chmod', '777', mnt]);
const dataDir = join(mnt, 'Data');
const app = join(work, 'app');
cpSync(APP, app, { recursive: true });
let cfg = readFileSync(join(app, 'Config.mjs'), 'utf8');
cfg = cfg.replace('port: 8080,', `port: ${PORT},`).replace('dataDir: null,', `dataDir: ${JSON.stringify(dataDir)},`).replace('maxRequestsPerUser: 32,', 'maxRequestsPerUser: 5000,');
writeFileSync(join(app, 'Config.mjs'), cfg);
{
  const dom = join(app, 'Server', 'Modules', 'Demo', 'Domain.mjs');
  const src = readFileSync(dom, 'utf8');
  const name = /([\w$]+) as DM_DIGITS\b/.exec(src)?.[1];
  writeFileSync(dom, src.replace(new RegExp(`([,\\s;]|const )${name.replace('$', '\\$')}=4([,;])`), `$1${name}=8$2`));
}
let child, log = '';
async function start() {
  log = '';
  child = spawn(process.execPath, ['Server.mjs'], { cwd: app, stdio: ['ignore', 'pipe', 'pipe'] });
  child.stdout.on('data', (d) => { log += d; }); child.stderr.on('data', (d) => { log += d; });
  for (let i = 0; i < 240; i++) {
    if (child.exitCode !== null) throw new Error(`服务退出了：\n${log.slice(-2000)}`);
    try { await fetch(base + '/'); return; } catch { await sleep(250); }
  }
  throw new Error('服务没起来');
}
async function post(path, body, { cookie, key } = {}) {
  const h = { 'Content-Type': 'application/json', 'X-System-Request': '1' };
  if (cookie) h.Cookie = cookie; if (key) h['Idempotency-Key'] = key;
  const res = await fetch(base + path, { method: 'POST', headers: h, body: JSON.stringify(body), signal: AbortSignal.timeout(15000) });
  return { status: res.status, headers: res.headers, text: await res.text() };
}
const fails = [];
const fail = (m) => { fails.push(m); console.log('✘ ' + m); };
const acked = new Map();
const df = () => execFileSync('df', ['-m', mnt]).toString().trim().split('\n')[1];
try {
  await start();
  const s = await post('/api/v1/auth/setup', { email: 'admin@example.com', name: 'Admin', password: 'admin-pass-1' });
  let cookie = s.headers.getSetCookie().find((c) => /_session=/.test(c)).split(';')[0];
  // 用占位文件把空间吃到只剩约 12 MB，再写满
  const free = Number(df().split(/\s+/)[3]);
  writeFileSync(join(mnt, 'filler'), Buffer.alloc(Math.max(0, free - 12) * 1048576));
  console.log('写满前：' + df());
  const codes = {};
  let seq = 0, stop = false, consecutiveBad = 0, exited = null;
  child.once('exit', (c) => { exited = c; });
  const note = 'x'.repeat(500); // 每条带一段备注，加快写满
  await Promise.all(Array.from({ length: 50 }, async () => {
    while (!stop && exited === null) {
      const name = `d-${++seq}`;
      try {
        const r = await post('/api/v1/demo/items', { name, category: 'FOOD', qty: '1', note }, { cookie, key: randomUUID() });
        codes[r.status] = (codes[r.status] ?? 0) + 1;
        if (r.status === 200) { { const b = JSON.parse(r.text); acked.set(name, b?.id ?? b?.data?.id ?? b?.item?.id); }; consecutiveBad = 0; }
        else if (++consecutiveBad > 500) stop = true;
      } catch (e) { codes[e.code ?? e.name] = (codes[e.code ?? e.name] ?? 0) + 1; if (++consecutiveBad > 500) stop = true; }
    }
  }));
  console.log(`写满时：200 ${acked.size} 个；各结果 ${JSON.stringify(codes)}；服务${exited === null ? '还在运行' : `已退出（退出码 ${exited}）`}`);
  const tail = log.split('\n').filter((l) => /full|SQLITE|error|exit|stuck/i.test(l)).slice(-5).join('\n');
  if (tail) console.log('服务日志（节选）：\n' + tail.slice(0, 1500));
  if (child.exitCode === null) { child.kill('SIGKILL'); await new Promise((r) => child.once('exit', r)); }
  // 腾出空间、开库核对
  rmSync(join(mnt, 'filler'));
  const db = new DatabaseSync(join(dataDir, 'main.db'));
  const ic = db.prepare('PRAGMA integrity_check').all().map((r) => r.integrity_check).join(',');
  if (ic !== 'ok') fail(`integrity_check：${ic}`);
  const items = new Map(db.prepare("SELECT id, name FROM demo_item WHERE name LIKE 'd-%'").all().map((r) => [r.name, r.id]));
  const audits = new Set(db.prepare("SELECT entity_id FROM audit_log WHERE entity='demo_item' AND action='create'").all().map((r) => String(r.entity_id)));
  for (const [name, id] of acked) if (Number(items.get(name)) !== Number(id)) fail(`回了 200 却不在库里：${name}`);
  for (const id of items.values()) if (!audits.has(String(id))) fail(`条目 ${id} 没有审计行（写了一半）`);
  console.log(`库里 ${items.size} 条（回了 200 的 ${acked.size} 个，其余是没回成功、但已写进去的）；integrity_check ${ic}`);
  db.close();
  // 重启后能接着写
  await start();
  cookie = (await post('/api/v1/auth/session', { email: 'admin@example.com', password: 'admin-pass-1' })).headers.getSetCookie().find((c) => /_session=/.test(c)).split(';')[0];
  const r = await post('/api/v1/demo/items', { name: 'after-full', category: 'FOOD', qty: '1' }, { cookie, key: randomUUID() });
  if (r.status !== 200) fail(`腾出空间重启后写入失败 ${r.status} ${r.text}`);
  else console.log('腾出空间重启后写入正常');
  console.log(fails.length ? `✘ 失败 ${fails.length} 项` : '✔ 全部核对通过');
  process.exitCode = fails.length ? 1 : 0;
} finally {
  if (child?.exitCode === null) { child.kill('SIGKILL'); await sleep(500); }
  try { execFileSync('sudo', ['-n', 'umount', mnt]); } catch {}
  rmSync(work, { recursive: true, force: true });
}
