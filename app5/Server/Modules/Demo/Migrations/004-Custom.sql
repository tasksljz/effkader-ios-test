-- 曾经的「表格自定义字段」给 demo_item 加的列（0.1.339–0.1.352；功能已在 0.1.353 撤销）。
-- 迁移文件发布后不删除、不修改（RULES §3「迁移」）：已经执行过它的库里留着这一列，删掉文件会让这些库启动失败（「不认识的迁移」）。
-- 这一列现在没有代码读写，新库照样建出来、留空不用。
ALTER TABLE demo_item ADD COLUMN custom TEXT NOT NULL DEFAULT '{}';
