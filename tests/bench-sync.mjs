// WAL 下 synchronous FULL / NORMAL 每次裸提交的耗时（node:sqlite，不经过本系统）
import { DatabaseSync } from 'node:sqlite';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const N = 1000;
for (const [label, sync, auto] of [['FULL', 'FULL', 1000], ['NORMAL', 'NORMAL', 1000], ['NORMAL + 主连接不做检查点', 'NORMAL', 0]]) {
  const dir = mkdtempSync(join(tmpdir(), 'bench-'));
  const db = new DatabaseSync(join(dir, 'main.db'));
  db.exec(`PRAGMA journal_mode=WAL; PRAGMA synchronous=${sync}; PRAGMA wal_autocheckpoint=${auto};
    CREATE TABLE t (id INTEGER PRIMARY KEY, a TEXT, b INTEGER)`);
  const ins = db.prepare('INSERT INTO t (a, b) VALUES (?, ?)');
  const ms = [];
  const t0 = performance.now();
  for (let i = 0; i < N; i++) {
    const s = performance.now();
    db.exec('BEGIN IMMEDIATE');
    ins.run('x'.repeat(200), i);
    db.exec('COMMIT');
    ms.push(performance.now() - s);
  }
  const total = performance.now() - t0;
  ms.sort((x, y) => x - y);
  const q = (p) => ms[Math.min(N - 1, Math.floor(N * p))].toFixed(2);
  console.log(`${process.platform} ${label}: ${N} 次提交 ${total.toFixed(0)} ms，每秒 ${(N / total * 1000).toFixed(0)} 次；p50 ${q(0.5)} ms，p95 ${q(0.95)} ms，p99 ${q(0.99)} ms，最长 ${ms[N - 1].toFixed(2)} ms`);
  db.close();
  rmSync(dir, { recursive: true, force: true });
}
