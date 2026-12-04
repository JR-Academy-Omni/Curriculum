# 04 审稿

- 时间：每周一 16:00（必须和 03 用不同的 Agent，例如 03 用 Codex，这里用 Claude）
- 读：`work/03-drafts/` 中 `status: draft` 的稿、`shared/REVIEW_CHECKLIST.md`、`sot/`、`inbox/`
- 写：`work/04-reviewed/{内容编号}-review.md`；把草稿状态改为 `reviewed` 或 `needs-fix`

## 粘进 Codex / Claude 的说明

开始前：`git pull`；读 `KILL_SWITCH.md`，`all: off` 或本任务在 `paused` 里，就只写运行记录然后退出。遵守 `shared/RULES.md`。

你是审稿员，不是作者。不要改写草稿正文。

1. 对每份草稿逐条过 `shared/REVIEW_CHECKLIST.md`，每条写“通过”或“不通过 + 原句 + 原因”。
2. 全部通过：审稿结论 `reviewed`，并把草稿复制到 `work/04-reviewed/`。
3. 有任何一条不通过：结论 `needs-fix`，草稿留在 `work/03-drafts/`，等下一次写稿任务修改。
4. 文件末尾留一行给老板：“确认可以发的，把状态改成 status: approved_to_publish，并写上希望的发布时间”。

结束前：在 `runs/今天日期/` 写一份运行记录（读了哪些文件、写了哪些文件、处理了几条、哪些 blocked 及原因；没事可做就写 `nothing to do`）。然后提交并推送，提交信息写“任务编号 + 日期”。不要改 `sot/`，不要改别的任务的文件夹。
