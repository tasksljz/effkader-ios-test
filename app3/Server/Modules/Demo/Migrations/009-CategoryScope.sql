-- 按分类分配（DESIGN §6「按分类分配」、§4.9「一行数据分给多个账号」「按角色分配数据」）：用户决定（2026-10-29）多数项目按分类切割数据权限，
-- 很少按具体的一条，所以 Demo 的「数据权限范围」从「负责的条目」改成「可查看的分类」，003、008 的逐条分配表不再使用、在这里删掉（分配随之清空，要重新分配）。
-- 没有 demo.viewall 的账号看得到：自己建立的（created_by），或分类分给了自己的（demo_user_category），或分类分给了自己**当前角色**的（demo_role_category）。
-- user_id 指向账号、role 是账号库 role 表的 key（都在另一个库，不建外键）；category 是 Enums.CATEGORY 的值。
-- 主键 (user_id, category) / (role, category)：同一分类不会重复分配，也是可见性条件里按账号、按角色查的索引。
-- 删除账号时由 hooks.userDelete 清掉它的行；角色 key 不会给别的角色用（删除只是软删），删掉角色后留下的行落不到别人头上，不用清理。
DROP TABLE demo_item_member;
DROP TABLE demo_item_role_member;
CREATE TABLE demo_user_category (
  user_id    TEXT NOT NULL,
  category   TEXT NOT NULL,
  created_by TEXT,
  created_at TEXT NOT NULL,
  PRIMARY KEY (user_id, category)
) WITHOUT ROWID;
CREATE TABLE demo_role_category (
  role       TEXT NOT NULL,
  category   TEXT NOT NULL,
  created_by TEXT,
  created_at TEXT NOT NULL,
  PRIMARY KEY (role, category)
) WITHOUT ROWID;
