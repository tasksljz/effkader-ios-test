-- 关联条目（DESIGN §6「关联条目」）：一条条目可以指向另一条条目（演示两行的下拉：单号在上、名称在下）。
-- 自引用只存 id、不建外键（RULES §3「迁移」：登记实体的自引用只存 id，写入时按可见性校验这个 id）；
-- 指向的条目被软删、或调用者看不到时，读出来当作没有关联（Queries.byId 的 LEFT JOIN 套可见性）。
ALTER TABLE demo_item ADD COLUMN related_id INTEGER;
