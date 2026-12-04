# 多时段 Schedule 接力、多 Agent 分工与内容上网流程 · PRD

status: build

## 来源

- 内容唯一来源：`curriculum/enterprise-ai-automation-bootcamp/TEACHER_NOTES.md` 最后一节「加讲」。课件只做投屏表达，不新增事实。
- 课堂演示仓库：`curriculum/enterprise-ai-automation-bootcamp/schedules-repo-template/`。
- 匠人自己的例子（第 11 页）：运营仓库里两个 Codex Automations 的真实时间（每天 21:30、每周一 08:30），各平台发布时段取自 `jr-omni/new-media/publishing/CADENCE.md`。只讲做法，不展示账号、频道 ID 或日志原文。

## Owner 本次确认

- 自动化主要用 Codex 或 Claude 实现；核心是多个不同时间的 Schedule 接力，不是一次性全搞定。
- Schedule 放在一个单独的仓库。
- 课件用 3D Talk Deck。讲师 Lightman。

## 学习目标

1. 说清为什么一个大任务会断，能把自己的一项周工作拆成几个不同时间的 Schedule。
2. 会搭一个独立的 Schedule 仓库：交接文件夹、运行记录、总开关、固定开头结尾。
3. 知道 Codex Automations 和 Claude 云端 Scheduled Task 各适合哪一步，能混用。
4. 会按流水线 / 分叉 / 闭环安排多个 Agent，写清每个 Agent 读什么、写什么、交给谁。
5. 分清 reviewed / approved / scheduled / published，发布有公开链接才算完成。

## 节奏表（120 分钟）

| 阶段 | 分钟 | 页码 | 学员产出 |
|---|---:|---|---|
| 开场与问题 | 10 | 1–3 | 说出自己工作断在哪 |
| 多时段 Schedule 接力 + 独立仓库 | 30 | 4–11 | 本公司一周 Schedule 时间表草稿 |
| 多 Agent 布局与协作 | 30 | 12–15 | Agent 分工表（练习 1） |
| 内容上网流程 | 35 | 16–20 | 一条内容的状态记录（练习 2） |
| 现场配置与课后 | 15 | 21–22 | 两个 Schedule 手动各跑一次 |

## 逐页

| 页 | 标题 | 主视觉 | 背景 |
|---:|---|---|---|
| 1 | 让 AI 按时间表接力干活 | 星空、网格地面、时钟、9 个时间卡环绕 | night |
| 2 | 一个大任务会断在哪 | 5 张卡抬起入场 | dots |
| 3 | 核心原则 | 3 张翻入卡 + 箭头 | night |
| 4 | 一周接力时间表 | 9 节点轮流抬起，按周一/周二/每天/周五分区 | dots |
| 5 | 文件夹就是交接单 | 倾斜看板，3 条内容逐列移动，一次打回 | night |
| 6 | 下一步不硬做 | 3 个情况卡 | dots |
| 7 | 为什么单独一个仓库 | 6 张卡 | night |
| 8 | 仓库结构 | 立体文件树面板 | dots |
| 9 | 固定开头和结尾 | 步骤 + 立体 PROMPT 面板 | night |
| 10 | Codex 和 Claude | 对照表 | dots |
| 11 | 匠人自己的例子 | 两个 Schedule + 发布时段 + blocked 记录 | night |
| 12 | 三种布局 | 流水线 / 分叉 / 闭环图 | night |
| 13 | 4 个 Agent | 4 张卡轮流抬起 | dots |
| 14 | 协作规则 + 总开关 | 规则列表 + KILL_SWITCH 面板 | night |
| 15 | 练习 1 | Agent 分工表 | dots |
| 16 | 内容状态 | 8 格状态轮流抬起 + blocked/failed | night |
| 17 | 三个易混状态 | 3 张大卡 | dots |
| 18 | 一份事实多份平台稿 | source.md 立体面板分叉到 3 个平台 | dots |
| 19 | 发布五条硬规则 | 5 张倾斜卡 | night |
| 20 | 练习 2 | 步骤 + 发布记录表 | dots |
| 21 | 现场配置 | 步骤 + 三种完成状态 | night |
| 22 | 课后一周 | 4 张卡 | dots |

## 发布范围

Local · 未部署。本次只做本地课件、构建与截图检查。Curriculum 部署流程里没有加本课的构建步骤；要上线需另行授权部署并补构建步骤。
