-- 审核通知（DESIGN §6「后台任务」，演示 §4.12.2）：审核时在同一个事务里入队后台任务 demo.notify，任务做完写下这一列（UTC ISO）。
-- 它也是「做过没有」的业务标记：任务至少执行一次，重做时看到已经写过就不再发（外部副作用要幂等，RULES §3「业务任务」）。
ALTER TABLE demo_item ADD COLUMN notified_at TEXT;
