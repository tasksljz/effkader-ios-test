-- 按角色分配（DESIGN §6「按账号分配」的「按角色分配」、§4.9「按角色分配数据」）：条目 ↔ 角色的指定关系。
-- 没有 demo.viewall 的账号看得到「自己建立的、分配给自己的（demo_item_member），或分配给自己当前角色的（这张表）」条目；
-- role 是账号库 role 表的 key（另一个库，不建外键）：角色 key 由服务端生成、删除只是软删、同一个 key 不会给别的角色用，
-- 所以角色删除后这里的行留着也落不到别人头上（同名恢复时一并回来）；条目只软删，外键 CASCADE 只在万一硬删时兜底。
-- (item_id, role) 唯一：同一条不会重复分配，也是可见性条件里 EXISTS 用的索引；按角色列出分配走 role 的索引。
CREATE TABLE demo_item_role_member (
  id         INTEGER PRIMARY KEY,
  item_id    INTEGER NOT NULL REFERENCES demo_item (id) ON DELETE CASCADE,
  role       TEXT NOT NULL,
  created_by TEXT,
  created_at TEXT NOT NULL,
  UNIQUE (item_id, role)
);
CREATE INDEX demo_item_role_member_role ON demo_item_role_member (role);
