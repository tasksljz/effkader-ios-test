-- Demo 的表（DESIGN §6）：一个小而完整的 CRUD 用到的全部列。
-- 金额存分、数量存毫、比率存万分比，都是 INTEGER（禁止 REAL）；业务日期存 TEXT YYYY-MM-DD；
-- created_by 存用户 UUID（账号在另一个库，不建外键）；软删用 deleted_at；乐观锁用 version。
CREATE TABLE demo_item (
  id            INTEGER PRIMARY KEY,
  code          TEXT NOT NULL UNIQUE,              -- 单号 DM{yyyyMMdd}-{nnnn}（Sequence.next）
  name          TEXT NOT NULL,
  category      TEXT NOT NULL,                     -- 枚举（Enums.mjs 的 CATEGORY）
  qty_milli     INTEGER NOT NULL,                  -- 数量（毫）
  price_cent    INTEGER,                           -- 单价（分）：NULL = 尚未定价
  amount_cent   INTEGER,                           -- 金额（分）= mulDiv(qty, price, 1000)；单价为 NULL 时也为 NULL
  status        TEXT NOT NULL DEFAULT 'DRAFT',     -- DRAFT → ACTIVE → ARCHIVED，ARCHIVED → ACTIVE
  valid_until   TEXT,                              -- 有效期（业务日期，最后一天仍有效）
  image_file_id TEXT REFERENCES file (id),         -- 指向平台表 file 的外键只能 NO ACTION / RESTRICT
  import_ref    TEXT UNIQUE,                       -- 导入来源 <文件 sha256>:<行号>（SQLite 的 UNIQUE 允许多个 NULL）
  note          TEXT,
  version       INTEGER NOT NULL DEFAULT 1,
  created_by    TEXT NOT NULL,
  created_at    TEXT NOT NULL,
  updated_at    TEXT NOT NULL,
  deleted_at    TEXT
);
CREATE INDEX demo_item_status ON demo_item (status, id);
CREATE INDEX demo_item_category ON demo_item (category, id);
CREATE INDEX demo_item_name ON demo_item (name);
