-- 视频（组件库修订 457 的 effwerk-media-upload，DESIGN §6「视频」）：条目最多一段视频，选好就传（RULES §4 的例外），保存时随条目一起关联。
-- 封面是浏览器从第一帧生成的 JPEG（服务端不解码视频），单独一个文件；时长存毫秒（前端读出来的，只用于显示）。
-- 描述：图片、视频各一句（一行、最多 100 字）。
ALTER TABLE demo_item ADD COLUMN video_file_id TEXT REFERENCES file (id);         -- 指向平台表 file 的外键只能 NO ACTION / RESTRICT
ALTER TABLE demo_item ADD COLUMN video_poster_file_id TEXT REFERENCES file (id);
ALTER TABLE demo_item ADD COLUMN video_duration_ms INTEGER;
ALTER TABLE demo_item ADD COLUMN video_note TEXT;
ALTER TABLE demo_item ADD COLUMN image_note TEXT;
