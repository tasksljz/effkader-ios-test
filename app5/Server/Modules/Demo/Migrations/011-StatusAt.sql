-- 状态变更时间（DESIGN §6）：状态最后一次改变的时刻（UTC ISO），列表的状态列在状态下面显示它（精确到分钟）。
-- 新建时等于创建时间；审核、归档、恢复、到期归档时一起改写。
-- 已有的行没有记录过状态什么时候变的，按最后修改时间补上（只是近似值；准确的时间看修改历史）。
ALTER TABLE demo_item ADD COLUMN status_at TEXT;
UPDATE demo_item SET status_at = updated_at;
