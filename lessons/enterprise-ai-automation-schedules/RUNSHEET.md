# 讲师流程 · 多时段 Schedule 接力、多 Agent 分工与内容上网流程

讲师：Lightman · 120 分钟 · 每页讲法也在课件里按 N 查看。

## 课前

- 把 `curriculum/enterprise-ai-automation-bootcamp/schedules-repo-template/` 复制成一个独立 git 仓库，推到 GitHub（Claude 云端任务要从 GitHub 拉）。
- 在授课账号里确认 Codex Automations 和 Claude 云端 Scheduled Task 的入口能打开。哪边打不开，现场只演示另一边，并直接说明原因。
- 打开课件：`cd curriculum/lessons/enterprise-ai-automation-schedules && bun install && bun run dev`。全屏按 F。

## 时间线

| 时间 | 页 | 做什么 |
|---|---|---|
| 0:00 | 1–3 | 开场；第 2 页让学员说自己最常断在第几条，收两三个例子 |
| 0:10 | 4–6 | 时间表、看板（等到第 5 帧打回）、不硬做 |
| 0:22 | 7–9 | 独立仓库；第 8 页切到真实模板仓库演示目录；第 9 页打开 04-review/PROMPT.md 全文 |
| 0:32 | 10–11 | Codex / Claude 对照；匠人自己的例子只口述 |
| 0:40 | 12–14 | 三种布局、4 个 Agent、规则；第 14 页现场把 KILL_SWITCH 改成 off，手动跑一个任务看它退出 |
| 0:58 | 15 | 练习 1，10 分钟，巡场看“人工节点”列有没有写时间 |
| 1:08 | 16–19 | 状态流、三个易混状态、一份事实多份稿、发布规则 |
| 1:25 | 20 | 练习 2，15 分钟，停在 approved |
| 1:40 | 21 | 现场配 01 和 04，各手动跑一次，打开 runs/ |
| 1:55 | 22 | 布置课后 |

## 边界

- 课堂上不发到学员公司的真实账号。讲师如果有自己的测试账号，可以演示排程和回读；没有就只讲到 approved。
- 不在投屏上展示匠人内部账号、频道 ID、运行日志原文。
- 三件事分开记录：手动跑通、定时已配置、真的按时自动跑过。第三件课后才会有。
