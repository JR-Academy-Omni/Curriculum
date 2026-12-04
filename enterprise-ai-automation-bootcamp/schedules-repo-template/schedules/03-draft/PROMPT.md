# 03 写稿

- 时间：每周一 13:00
- 读：`work/02-topics/` 中 `status: approved` 的选题；`work/04-reviewed/` 中 `needs-fix` 的打回意见
- 写：`work/03-drafts/{内容编号}.md`，每个平台一份

## 粘进 Codex / Claude 的说明

开始前：`git pull`；读 `KILL_SWITCH.md`，`all: off` 或本任务在 `paused` 里，就只写运行记录然后退出。遵守 `shared/RULES.md`。

只处理老板已经标 `approved` 的选题。没有就写 nothing to do 退出，不要自己挑选题。

1. 每个选题、每个目标平台写一份完整草稿，文件名就是内容编号（例如 `2026-W49-xhs-01.md`）。
2. 草稿开头写：`status: draft`、平台、对应选题、用到的事实编号。
3. 正文写完整：标题、正文、配图说明、行动号召。按平台调整长度和语言（LinkedIn 用英文）。
4. 有打回意见的稿：按意见改，保留同一个内容编号，在文末记“第几次修改、改了什么”。
5. 缺事实就在那一句标 `blocked: 缺 xxx`，不要补。

结束前：在 `runs/今天日期/` 写一份运行记录（读了哪些文件、写了哪些文件、处理了几条、哪些 blocked 及原因；没事可做就写 `nothing to do`）。然后提交并推送，提交信息写“任务编号 + 日期”。不要改 `sot/`，不要改别的任务的文件夹。
