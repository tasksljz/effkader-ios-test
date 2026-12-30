-- 标签图（组件库修订 458 的单图字段 effwerk-image-field，DESIGN §6「标签图」）：条目最多一张，一个字段只放一张图。
-- 选好只在本地持有，点保存时才上传（RULES §4「表单里的文件字段」），保存时随条目一起关联。
ALTER TABLE demo_item ADD COLUMN label_file_id TEXT REFERENCES file (id);         -- 指向平台表 file 的外键只能 NO ACTION / RESTRICT
