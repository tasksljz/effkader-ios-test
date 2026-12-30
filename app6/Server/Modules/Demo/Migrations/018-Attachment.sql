-- 附件（组件库修订 460 的 effwerk-upload，DESIGN §6「附件」）：一个条目最多 10 个文件，每个一行、文件关联到那一行（同正文的 demo_item_file）。
-- 文件名、大小在关联时由 Files.attach 返回、存在这里（不按 id 读 file 表）；note 是一行描述，sort 是人排的顺序。
-- 选好只在本地持有，点保存时才上传（RULES §4「表单里的文件字段」）；条目删除时由 Commands 先 detach、再删行。
CREATE TABLE demo_item_attachment (
  id INTEGER PRIMARY KEY,
  item_id INTEGER NOT NULL REFERENCES demo_item (id) ON DELETE CASCADE,
  file_id TEXT NOT NULL REFERENCES file (id),      -- 指向平台表 file 的外键只能 NO ACTION / RESTRICT
  name TEXT NOT NULL,
  size INTEGER NOT NULL,
  note TEXT,
  sort INTEGER NOT NULL,
  UNIQUE (item_id, file_id)
);
