-- 条目列表的列设置（DESIGN §7.9.2「Demo 的列设置」）：列表模式、卡片模式各存一份，按账号存在服务端（换一台设备照样是自己的设置）。
-- 一个账号每种模式最多一行；没设置过（或恢复了默认）就没有行。data 是 JSON `{ order: [列 key…], hidden: [列 key…] }`，读的时候前端只认现在还有、看得到的列。
-- user_id 指向账号（账号在另一个库，不建外键），删除账号时由 hooks.userDelete 清掉。
CREATE TABLE demo_column_pref (
  user_id    TEXT NOT NULL,
  view       TEXT NOT NULL CHECK (view IN ('list', 'card')),
  data       TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (user_id, view)
);
