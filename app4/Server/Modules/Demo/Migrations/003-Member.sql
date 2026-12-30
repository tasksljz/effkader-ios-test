-- 按账号分配（DESIGN §6「按账号分配」、§4.9「一行数据分给多个账号」）：条目 ↔ 账号的指定关系。
-- 没有 demo.viewall 的账号只看得到「自己建立的（created_by），或这张表里分配给自己的」条目；
-- user_id 指向账号（账号在另一个库，不建外键）；条目只软删，外键 CASCADE 只在万一硬删时兜底。
-- (item_id, user_id) 唯一：同一条不会重复分配，也是可见性条件里 EXISTS 用的索引；按账号清理（删除账号）走 user_id 的索引。
CREATE TABLE demo_item_member (
  id         INTEGER PRIMARY KEY,
  item_id    INTEGER NOT NULL REFERENCES demo_item (id) ON DELETE CASCADE,
  user_id    TEXT NOT NULL,
  created_by TEXT,
  created_at TEXT NOT NULL,
  UNIQUE (item_id, user_id)
);
CREATE INDEX demo_item_member_user ON demo_item_member (user_id);
