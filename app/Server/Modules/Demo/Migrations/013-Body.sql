-- 正文（DESIGN §6「正文」，组件库修订 380 的 effwerk-rich-editor）：存 JSON（服务端按白名单清洗过的，Service/RichText.mjs），不存 HTML；
-- body_text 是同一份正文的纯文字，只给列表的关键字搜索用（JSON 里有键名，直接 LIKE 会搜到「blocks」这类字）。NULL = 没有正文。
ALTER TABLE demo_item ADD COLUMN body TEXT;
ALTER TABLE demo_item ADD COLUMN body_text TEXT;

-- 正文里的图片、文件：一个条目引用好几个上传文件，fileRefs 一列只能指一个文件，所以每个文件一行（DESIGN §4.10「关联」）。
-- 文件关联到这一行（owner_entity = demo_item_file），下载时由 FileAccess 按所属条目的可见性判断；条目删除时由 Commands 先 detach、再删行。
CREATE TABLE demo_item_file (
  id INTEGER PRIMARY KEY,
  item_id INTEGER NOT NULL REFERENCES demo_item (id) ON DELETE CASCADE,
  file_id TEXT NOT NULL REFERENCES file (id),      -- 指向平台表 file 的外键只能 NO ACTION / RESTRICT
  UNIQUE (item_id, file_id)
);
