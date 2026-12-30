-- demo.expire 的墓碑列（DESIGN §6「定时任务」）：001-Init.sql 已发布，不改列，只加列。
-- expired_on：demo.expire 把这一条因过期归档的那天（业务日期）；之后被恢复、再归档、软删都保留这个标记，
-- 任务据此判断「已经做过」，不会重复归档、重复写审计。
ALTER TABLE demo_item ADD COLUMN expired_on TEXT;
CREATE INDEX demo_item_expire ON demo_item (status, valid_until);
