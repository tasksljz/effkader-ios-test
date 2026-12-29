-- 账号的「新建条目的默认分类」（DESIGN §6「账号的默认分类」、§7.4「两种区块，怎么选」）：管理员在账号编辑面板「业务数据」一组里设置，
-- 这个账号新建条目时分类默认选它。一个账号最多一行；user_id 指向账号（账号在另一个库，不建外键），删除账号时由 hooks.userDelete 清掉。
CREATE TABLE demo_user_default (
  user_id    TEXT PRIMARY KEY,
  category   TEXT NOT NULL,
  updated_by TEXT,
  updated_at TEXT NOT NULL
);
