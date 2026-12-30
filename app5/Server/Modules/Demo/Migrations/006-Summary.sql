-- 生成汇总（DESIGN §6「后台生成」）：「点了要等后台做完」的一类操作（生成账单、月结）的示范。
-- 每次生成一行：开始时写 RUNNING、开始时刻和截止时刻，常驻任务 demo.summary 分批汇总（cursor_id 是做到哪一条了），
-- 做完写 DONE，过了截止时刻还没做完写 FAILED（reason = TIMEOUT）。状态以这张表为准：重新打开页面先读它。
-- 部分唯一索引：同一时刻最多一行 RUNNING——「生成中不能再次生成」在库里保证，并发的两次开始只有一次能插进来（另一次 409）。
CREATE TABLE demo_summary (
  id INTEGER PRIMARY KEY,
  status TEXT NOT NULL,
  reason TEXT,
  started_at TEXT NOT NULL,
  deadline_at TEXT NOT NULL,
  finished_at TEXT,
  created_by TEXT,
  cursor_id INTEGER NOT NULL DEFAULT 0,
  item_count INTEGER NOT NULL DEFAULT 0,
  amount_cent INTEGER NOT NULL DEFAULT 0
);
CREATE UNIQUE INDEX demo_summary_running ON demo_summary (status) WHERE status = 'RUNNING';
