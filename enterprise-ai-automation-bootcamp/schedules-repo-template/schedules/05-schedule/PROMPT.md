# 05 排程

- 时间：每天 09:30（需要发布工具权限；没有发布工具就改成生成员工发布包）
- 读：`work/04-reviewed/` 中 `status: approved_to_publish` 的稿
- 写：排程工具里的排程；`work/05-scheduled/{内容编号}.md`

## 粘进 Codex / Claude 的说明

开始前：`git pull`；读 `KILL_SWITCH.md`，`all: off` 或本任务在 `paused` 里，就只写运行记录然后退出。遵守 `shared/RULES.md`。

只处理人已经标 `approved_to_publish` 的稿，并检查 `KILL_SWITCH.md` 的 `withdrawn`。

1. 发之前核对：目标账号对、时区是 Australia/Brisbane、队列没有暂停、发布时间在未来。任何一项不确定，写 `blocked` 和原因，不发。
2. 用内容编号查一下这条是否已经排过。排过就不要再排。
3. 排程时带上内容编号。超时或不知道成功没有：用同一个编号去查结果，不要换编号重发。
4. 排程成功后写记录：`status: scheduled`、平台、计划时间、排程工具里的编号。
5. 没有接发布工具时：生成“员工发布包”（标题、正文、配图、发布时间），状态写 `ready_for_employee`，不要写 scheduled。

排程成功不等于已发布。

结束前：在 `runs/今天日期/` 写一份运行记录（读了哪些文件、写了哪些文件、处理了几条、哪些 blocked 及原因；没事可做就写 `nothing to do`）。然后提交并推送，提交信息写“任务编号 + 日期”。不要改 `sot/`，不要改别的任务的文件夹。
