-- Demo 的示范 Service（DESIGN §6「工作台的报表」）：多个模块共用的数据放在 Service 的表里，报表模块经 Service 读。
-- 按「业务日期 + 分类」汇总新建的条目；只累加（条目之后改了、删了都不回写）——它是「每天新建了什么」的流水汇总，不是当前状态。
-- 金额存分、数量存毫（INTEGER）；day 是业务日期 YYYY-MM-DD。不存指向用户的列，删除账号时不用清理。
CREATE TABLE demostats_created (
  day         TEXT NOT NULL,
  category    TEXT NOT NULL,
  items       INTEGER NOT NULL,
  qty_milli   INTEGER NOT NULL,
  amount_cent INTEGER NOT NULL,
  PRIMARY KEY (day, category)
);
