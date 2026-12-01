# AI Engineer W10 · Harness Engineering for Production AI Agents

52 页理论课课件（第七期 `L138`），90 分钟，线上互动只用聊天框。讲课用中文，术语用英文。页面给学生看：一页一件事。全课分开场和九个部分；第 2–8 部分的封面是一张“事故单”（W7 退款 Agent 上线第一周，教学示例），先看它怎么坏，再看哪个机制防住它。全课只用一个类比：客服中心（模型 = 前台客服专员，工具 = 后台自动窗口，harness = 客服中心的运营制度）。本课不布置作业。

```bash
npm install --no-package-lock   # 或 bun install --frozen-lockfile
npm run dev
npm run build
```

方向键或空格翻页；F 全屏；V 摄像头；N 讲师备注；P 打印视图；`?page=N` 定位。引擎与 `lessons/_template` 一致，见 `engine-manifest.json`。

- `PRD.md`：课程定位、学习目标、与前后课的分工、类比映射、六条不变量、节奏表、52 页逐页规格（讲师 Jessie）。
- `RUNSHEET.md`：课前检查、每部分节奏、答案速查、被问到时怎么答。
- `src/data/notes.ts`：逐页讲师备注（按 N 显示），含累计时间、答案和答疑用的深挖。
- `WORKSHEET.md`：讲义（四个词、六条规矩、状态表、registry 字段、审批单、预算账本、意图记录、OpenTelemetry 名称、六问、面试追问、一手资料）。动手部分指向 W11 实践课 `C7P11` 的正式 starter。
- `SOURCE_MAP.md`：逐页来源与核验日期。
- `QA.md`：验收记录。
- `src/components/slides/_shared.tsx`：内容层共用零件（从 W6 复制，文末是 W10 新增：Harness 总图、事故单封面、不变量徽章、两列对照表）。

第 36、37、43 页的终端节选来自讲师备课用的参考 runtime（不在本仓库，不给学员）；W7 代码片段从 `lessons/ai-engineer-cohort-07-w7-agents-react/demo/` 原文摘出，只引用不修改。
