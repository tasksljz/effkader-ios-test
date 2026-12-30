-- 别名（DESIGN §6「别名与选项检索」）：只给检索用的文字（英文名、简称、旧名……），列表的关键字搜索和关联条目的下拉都认它。
-- 下拉的检索在前端按选项的 keywords 匹配（组件库修订（一〇八））：别名原样放进 keywords，搜 Apples 也找得到「苹果」。
-- 自由文字、可以写几个（用逗号分开）；NULL = 没有别名。
ALTER TABLE demo_item ADD COLUMN alias TEXT;
