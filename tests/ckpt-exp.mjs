// 检查点做法对比实验（不经服务，直接用 node:sqlite 模拟合并提交的写入）：
// 主线程按固定速率写（每一轮把到期的请求合成一个事务、FULL 刷盘），检查点线程做 PASSIVE，比较几种做法下
// WAL 的最大长度和主线程单次提交的最长耗时（= 事件循环被堵多久）。
//   cur      现状：线程每秒一次；WAL 超过 4000 页时打开主连接的自动检查点（1000 页），回落后关掉
//   loop     线程追不上时不等、马上再做一轮（追上了才等 1 秒）；主连接从不做检查点
//   pause    同 cur，但打开主连接自动检查点期间让线程停手（不和主连接抢检查点锁）
//   auto     没有检查点线程：主连接按 SQLite 缺省自动检查点（1000 页）
//   assist   线程每秒一次；线程报的 WAL 超过 4000 页时主连接补一次 PASSIVE
//   gate     线程追不上就连着做；WAL 超过 4000 页时写队列停一下（主线程不堵，只是这段时间不开始新的提交），
//            让线程把尾巴写回完，下一次提交复位 WAL
//   loopcap  同 loop；WAL 超过 LIMIT 页时主连接做一次 PASSIVE 兜底（不常开自动检查点）
// 用法：node tests/ckpt-exp.mjs <做法,…> <每秒请求> <秒数>
import { DatabaseSync } from 'node:sqlite';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { mkdtempSync, statSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { randomBytes } from 'node:crypto';

if (!isMainThread) {
  const db = new DatabaseSync(workerData.path);
  db.exec('PRAGMA busy_timeout=1000');
  let paused = workerData.mode === 'auto', stop = false;
  parentPort.on('message', (m) => {
    if (m === 'pause') paused = true; else if (m === 'resume') paused = false; else if (m === 'stop') stop = true;
    else if (m === 'final') {
      const t0 = performance.now(); let r = {};
      try { r = db.prepare('PRAGMA wal_checkpoint(PASSIVE)').get(); } catch {}
      parentPort.postMessage({ final: true, ms: performance.now() - t0, log: r.log, ck: r.checkpointed });
    }
  });
  const tick = () => {
    if (stop) { db.close(); parentPort.postMessage({ stopped: true }); return; }
    let log = 0, ck = 0, ms = 0;
    if (!paused) {
      const t0 = performance.now();
      try { const r = db.prepare('PRAGMA wal_checkpoint(PASSIVE)').get(); log = r.log; ck = r.checkpointed; } catch {}
      ms = performance.now() - t0;
    }
    const behind = ck < log;
    const raw = workerData.mode === 'assist' || workerData.mode === 'gate';
    parentPort.postMessage({ round: true, log: raw ? log : behind ? log : 0, ms });
    setTimeout(tick, (workerData.mode.startsWith('loop') || workerData.mode === 'gate') && behind ? 0 : 1000);
  };
  setTimeout(tick, 1000);
} else {
  const MODES = (process.argv[2] ?? 'gate,cur').split(',');
  const RATE = Number(process.argv[3] ?? 400);
  const SECONDS = Number(process.argv[4] ?? 60);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const rows = [];
  for (const mode of MODES) {
    const dir = mkdtempSync(join(tmpdir(), 'ck-'));
    const path = join(dir, 'main.db');
    const db = new DatabaseSync(path);
    db.exec('PRAGMA journal_mode=WAL; PRAGMA synchronous=FULL; PRAGMA journal_size_limit=67108864; PRAGMA wal_autocheckpoint=0');
    db.exec('CREATE TABLE item (id INTEGER PRIMARY KEY, code TEXT UNIQUE, name TEXT, note TEXT, created_at TEXT); CREATE INDEX item_name ON item(name, id); CREATE INDEX item_at ON item(created_at, id);');
    db.exec('CREATE TABLE audit (id INTEGER PRIMARY KEY, entity_id INTEGER, diff TEXT); CREATE INDEX audit_e ON audit(entity_id);');
    db.exec('CREATE TABLE idem (k TEXT PRIMARY KEY, body TEXT) WITHOUT ROWID;');
    // 先灌 20 万行，库有一定大小（检查点写回是随机写）
    const ins = db.prepare('INSERT INTO item (code, name, note, created_at) VALUES (?, ?, ?, ?)');
    db.exec('BEGIN');
    for (let i = 0; i < 200000; i++) ins.run(randomBytes(8).toString('hex'), randomBytes(6).toString('hex'), 'x'.repeat(200), new Date(1e12 + i).toISOString());
    db.exec('COMMIT');
    db.exec('PRAGMA wal_checkpoint(TRUNCATE)');
    const insA = db.prepare('INSERT INTO audit (entity_id, diff) VALUES (?, ?)');
    const insI = db.prepare('INSERT INTO idem (k, body) VALUES (?, ?)');
    if (mode === 'auto') db.exec('PRAGMA wal_autocheckpoint=1000'); // 没有检查点线程：SQLite 缺省，提交的连接当场做
    const w = new Worker(new URL(import.meta.url), { workerData: { path, mode } });
    const commits = [];
    const lat = [];
    let long = false, calm = 0, walMax = 0, workerMax = 0, longEnter = 0;
    const LONG = 4000, AUTO = 1000, LIMIT = 4000;
    let assistMax = 0, assists = 0, lastAssist = 0;
    let gated = false, gateStart = 0, gates = 0, gateMax = 0, lastGate = 0, lastGateLog = -1;
    w.on('message', (m) => {
      if (m.final) { gated = false; const d = performance.now() - gateStart; gates++; gateMax = Math.max(gateMax, d); return; }
      if (!m.round) return;
      if (mode === 'gate' && !gated && m.log > LONG && m.log !== lastGateLog && performance.now() - lastGate > 1000) {
        gated = true; gateStart = lastGate = performance.now(); lastGateLog = m.log; w.postMessage('final');
      }
      workerMax = Math.max(workerMax, m.ms);
      // assist（打算采用的做法）：线程报的 WAL 总帧数超过 LONG 时，主连接在两次提交之间做一次 PASSIVE（只剩线程没写回的尾巴），下一次写入就能复位
      if (mode === 'assist' && m.log > LONG && performance.now() - lastAssist > 1000) {
        lastAssist = performance.now();
        const a0 = performance.now();
        try { db.exec('PRAGMA wal_checkpoint(PASSIVE)'); } catch {}
        const ms = performance.now() - a0; assists++; assistMax = Math.max(assistMax, ms); commits.push(ms);
      }
      if (mode === 'cur' || mode === 'pause') {
        calm = m.log < AUTO ? calm + 1 : 0;
        if (!long && m.log > LONG) { long = true; longEnter++; db.exec(`PRAGMA wal_autocheckpoint=${AUTO}`); if (mode === 'pause') w.postMessage('pause'); }
        else if (long && calm >= 10) { long = false; db.exec('PRAGMA wal_autocheckpoint=0'); if (mode === 'pause') w.postMessage('resume'); }
      }
    });
    const walPages = () => { try { return statSync(path + '-wal').size / 4096; } catch { return 0; } };
    let done = 0, n = 0;
    const t0 = performance.now();
    let lastCap = 0;
    while (performance.now() - t0 < SECONDS * 1000) {
      const due = Math.floor(((performance.now() - t0) / 1000) * RATE) - done;
      if (due > 0 && !gated) {
        const k = Math.min(due, 64);
        const c0 = performance.now();
        db.exec('BEGIN IMMEDIATE');
        for (let i = 0; i < k; i++) {
          n++;
          const r = ins.run(randomBytes(8).toString('hex'), randomBytes(6).toString('hex'), 'y'.repeat(300), new Date().toISOString());
          insA.run(r.lastInsertRowid, 'z'.repeat(300));
          insI.run(randomBytes(16).toString('hex'), 'w'.repeat(200));
        }
        db.exec('COMMIT');
        if (mode === 'loopcap') {
          const p = walPages();
          if (p > LIMIT && performance.now() - lastCap > 1000) { lastCap = performance.now(); try { db.exec('PRAGMA wal_checkpoint(PASSIVE)'); } catch {} }
        }
        const end = performance.now();
        commits.push(end - c0);
        for (let i = 0; i < k; i++) lat.push(end - (t0 + ((done + i) / RATE) * 1000));
        done += k;
      }
      walMax = Math.max(walMax, walPages());
      await sleep(1); // 让出事件循环（收线程的报告）
    }
    w.postMessage('stop');
    await new Promise((r) => w.on('message', (m) => m.stopped && r()));
    await w.terminate();
    db.close();
    commits.sort((a, b) => a - b);
    lat.sort((a, b) => a - b);
    const lq = (p) => lat[Math.min(lat.length - 1, Math.floor(lat.length * p))].toFixed(0);
    const q = (p) => commits[Math.min(commits.length - 1, Math.floor(commits.length * p))].toFixed(1);
    rows.push({ mode, rate: RATE, latP99ms: lq(0.99), latMaxms: lat.at(-1).toFixed(0), gates, gateMaxMs: gateMax.toFixed(0), achieved: (done / SECONDS).toFixed(0), commits: commits.length, p50ms: q(0.5), p99ms: q(0.99), maxms: commits.at(-1).toFixed(0), over500ms: commits.filter((x) => x > 500).length, walMaxMB: (walMax * 4096 / 1048576).toFixed(0), workerMaxMs: workerMax.toFixed(0), longEnter, assists, assistMaxMs: assistMax.toFixed(0) });
    console.log(JSON.stringify(rows.at(-1)));
    try { rmSync(dir, { recursive: true, force: true }); } catch {}
  }
  console.log(`平台 ${process.platform}，每秒 ${RATE} 个，每种 ${SECONDS} 秒`);
  console.table(rows);
}
