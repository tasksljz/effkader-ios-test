-- 列表的两处索引（DESIGN §6「列表查询的索引」）：框架不生成统计信息（运行时不许 ANALYZE），下面的效果是在没有 sqlite_stat1 时量的。
-- 1. 默认按最后修改时间倒序：有 (updated_at, id) 时按索引倒着走、取够一页就停；没有时每页都把全部行排一遍
--    （50 万行：第 1 页约 110 毫秒 → 不到 1 毫秒，第 50 页约 220 毫秒 → 不到 1 毫秒）。
-- 2. 有效期范围（筛选面板能选的头尾，Queries.list 的 validSpan）：按 valid_until 的索引取最早、最晚各一行就停，不用每次扫全表
--    （50 万行约 90 毫秒 → 不到 1 毫秒；min()/max() 带着 WHERE 用不上索引，所以 Queries 里写成两个 ORDER BY … LIMIT 1）。
CREATE INDEX demo_item_updated ON demo_item (updated_at, id);
CREATE INDEX demo_item_valid ON demo_item (valid_until);
