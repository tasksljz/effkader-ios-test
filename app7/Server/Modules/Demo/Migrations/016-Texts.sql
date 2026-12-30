-- 按语言各存一份的业务内容（docs/I18N.md §12「业务内容的多语言」，DESIGN §6「按语言各存一份的内容」）：
-- 对外名称是短文本，存一列 JSON `{ <语言>: <文字> }`；正文是长内容，每种语言一行（正文里的图片、文件照旧在 demo_item_file，按条目各一份）。
-- 默认语言（配置 system.defaultLocale）有内容时必须有；缺的语言读的时候退回默认语言，再退回第一种有内容的（Domain.pickText）。
ALTER TABLE demo_item ADD COLUMN public_name TEXT;

CREATE TABLE demo_item_body (
  item_id INTEGER NOT NULL REFERENCES demo_item (id) ON DELETE CASCADE,
  locale TEXT NOT NULL,
  body TEXT NOT NULL,              -- 服务端清洗过的 JSON（Service/RichText.mjs），同原来的 demo_item.body
  body_text TEXT,                  -- 同一份正文的纯文字，只给列表的关键字搜索用
  PRIMARY KEY (item_id, locale)
);

-- 原来只有一份的正文搬过来：迁移读不到配置、不知道它是哪种语言，按框架的缺省默认语言 en 记。
-- 默认语言不是 en 的系统里，这些条目缺默认语言的版本：读的时候退回第一种有内容的，编辑时要先补上默认语言才能保存正文（I18N §12「改了默认语言」）；
-- en 不在 system.locales 里时，这些正文按关掉的语言处理（界面上看不到），在配置里开放 en 才看得到。
INSERT INTO demo_item_body (item_id, locale, body, body_text)
  SELECT id, 'en', body, body_text FROM demo_item WHERE body IS NOT NULL;
ALTER TABLE demo_item DROP COLUMN body;
ALTER TABLE demo_item DROP COLUMN body_text;
