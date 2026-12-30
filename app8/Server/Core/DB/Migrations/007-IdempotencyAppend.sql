-- 幂等缓存改成按顺序追加（DESIGN §4.7「幂等」、附录 A.12）：原来是以 (user_id, method, path, key) 为主键的 WITHOUT ROWID 表，
-- 键是客户端的随机串、每行带整份响应体，每次写入落在随机的页上（实测每个请求约 2.8 页），磁盘随机写慢的机器上带幂等键的写入只有不带的十分之一。
-- 现在：行按 rowid 追加（整份响应体顺序写），只在 key 上建一个窄索引（查找照旧一次索引），清理按 rowid 从头删（不再要 created_at 的索引）。
CREATE TABLE idempotency_new (
  id         INTEGER PRIMARY KEY,
  user_id    TEXT NOT NULL,
  method     TEXT NOT NULL,
  path       TEXT NOT NULL,
  key        TEXT NOT NULL,
  body_hash  TEXT NOT NULL,
  code       INTEGER NOT NULL,
  body       TEXT NOT NULL,
  created_at TEXT NOT NULL
);
-- 只搬 30 天内的行（ttlHours 最大 720）：更早的已经过期、用不上，存量大时少搬一点（行里带整份响应体）。
INSERT INTO idempotency_new (user_id, method, path, key, body_hash, code, body, created_at)
  SELECT user_id, method, path, key, body_hash, code, body, created_at FROM idempotency
  WHERE created_at >= strftime('%Y-%m-%dT%H:%M:%fZ', 'now', '-720 hours') ORDER BY created_at;
DROP TABLE idempotency;
ALTER TABLE idempotency_new RENAME TO idempotency;
CREATE INDEX idempotency_key ON idempotency (key);
