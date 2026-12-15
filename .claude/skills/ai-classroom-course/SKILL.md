---
name: ai-classroom-course
description: "把一天课文（30 days 每一天、或任意一节课）做成 AI 课堂整节课的工作流：读课 → 教学设计 → 像真人说话、带点幽默的讲稿 → 自动检查 → 读一遍 → Talk Deck 课堂版课件 → 随堂练习与按错法讲评 → 5 道小测 → 本地上一遍课 → 配音与发布。课件只是其中一步。Also covers launching a whole 30 days series end to end (plain-language lesson text, website Day pages, 学习空间 30-day map, homepage, release order) via references/thirty-days-launch.md. Use when the owner says 做一节 AI 课堂课 / 把一个 30 days 系列做完上线 / 把 30 days 第 N 天做成 AI 课堂 / 让 AI 老师讲这一课 / 批量把某个系列做成课堂课, or when narration needs to sound like a real teacher (human, light humor)."
---

# AI 课堂整课制作

30 days 的课先看总入口 `../thirty-days-series/SKILL.md`（每个系列的逐日安排是唯一来源）。
PRD（唯一说明）：根仓库 `docs/prd/AI_CLASSROOM_COURSE_WORKFLOW_PRD.md`。
课件与课堂桥接的技术细节：`../talk-deck/references/classroom-lesson.md`（第 5–7 步用它）。
讲课风格：[`references/voice-style.md`](references/voice-style.md)，写讲稿前必须读完。
动手环节：[`references/hands-on-first-time.md`](references/hands-on-first-time.md)（第一次用操作台怎么带、任务框写什么、上线前谁来试），设计“老师演示”和“你来做”前必须读完。
整个 30 days 系列一次做完：[`references/thirty-days-series.md`](references/thirty-days-series.md)（课文导出、目录命名、整系列衔接、刘飞 2.0 配音）。
整个系列上线给学员用：[`references/thirty-days-launch.md`](references/thirty-days-launch.md)（课文写成人话、生成网站 Day 页、登记系列、学习空间地图与打卡、首页、AI 动手区、发布顺序、线上验收）。**做一个新系列，先读它的第 0 节和第 1 节。**
参考成品：30 天入门 AI 全部 30 天 `curriculum/lessons/thirtydays-ai-dNN-classroom/`（Day 1 动手后自查）、`thirtydays-ai-d02-classroom/`、`thirtydays-ai-d03-classroom/`；`sql-l01-classroom/`（程序判题练习）。

## 边界

- 全程在订阅会话里做，不调用付费模型 API；不跑全量本机 lint/type-check/build。
- 只用课文里的事实。数字、价格、名字、学员故事不能新编。
- 页面上不出现“示例／虚构／演示”字样。
- 学员看到的每句话都要人能看懂：术语第一次出现就解释，不写制作 / 测试备注，不写只有桌面版才有的按钮，不用模板句凑“怎么检查”；没用的字不展示（Owner 2026-12-09，细则见 `thirty-days-launch.md` 第 1 节）。
- 正式配音和发布需要 Owner 当次授权（30 天入门 AI 用刘飞 2.0，见系列说明第 4 节；其他课默认 ElevenLabs）。老师跟声音走：男声刘飞写 `"teacher": "xiaofei"`（小飞老师），女声默认小花老师，讲稿里的自称一起改；本地预览可用系统声音，放 `public/audio-local/`（已 gitignore），不发布。
- Day 1–3 以外属于付费课文：课堂课只经鉴权交付，不登记公开的 `lessons.html`。

## 工作流（每一天一遍，按顺序，不跳步）

### 1 读课

30 days 课文在 `jr-ai-learning`：`apps/app/src/react-app/domains/career/content/thirty-days/<series>*.ts`；30 天入门 AI Day 1–3 的网页版在 web-zh `src/content/thirty-days-web/general-ai/free-lessons.generated.json`。读出：目标、成品、练习材料、每一步（要求、做对的样子、怎么检查、卡住提示）、常见错误、完成检查、换条件再做、明天预告。

### 2 教学设计（先写一页课纲，再写讲稿）

定下：
- **这节课只讲一件事**（一句话），下课时学员手里有什么（课文的成品）。
- **8 页左右**：开场 → 讲解（1–2 页）→ 课堂提问 → 老师演示 → 你来做 → 核对 → 小结。
- **课堂提问**：一道选择题，考最常见的那个错（如“人数忘了算自己”）。
- **随堂练习类型**：`sql`（程序判题）／`task`（动手发给 AI，对照检查项自查；每条“没做到”对应一个 `wrong:<检查项>` 讲评）／`choice`。
- **动手六问**：为什么做、用什么材料、点哪里、写在哪怎么存、看到什么算做对、最后交什么，逐条写出答案；当天第一次用某个工具，加一段真实界面的完整带做（`hands-on-first-time.md` 第 1–5 节）。
- **按错法讲评**：从课文“常见错误”挑 2–4 个，每个一句老师讲评。
- **5 道小测**：只考讲过的，不重复课堂提问。
- 每 90 秒左右一次互动；全课 ≤ 20 分钟（讲稿约 260 字／分钟）。

### 3 讲稿

按 `references/voice-style.md` 写 `narration/script.json`（结构见参考成品）。幽默的句子加 `"tone": "humor"`，全课 1–3 处。

### 4 自动检查 + 读一遍

```bash
node .claude/skills/ai-classroom-course/scripts/check-narration.mjs lessons/<deck>/narration/script.json
```

不通过就改讲稿，不往下走。通过后把讲稿从头读一遍（可用 `say -v Tingting` 听），拗口、念书腔、一口气说不完的句子重写。脚本列出讲稿里的数字，逐个对照课文。

### 5 课件（Talk Deck 课堂版）

用 `ai-classroom-deck` skill（`../ai-classroom-deck/SKILL.md`）做。一节课只有一份课件，网页课堂和 AI 匠人 App 播同一份。

### 6 随堂练习与讲评

`task` 练习：检查项 = 课文“完成检查”改写成可打勾的四条左右；四条都打勾回报 `correct`，点“没做到”回报 `wrong:<id>`；“看答案”显示课文的成品。任务框列全要交的东西，旁边放一条填好的；在哪运行、在哪写，和侧栏、Day 页说法一致。课堂提问回报 `correct`／`wrong:<错法>`／`other`。

### 7 小测

`summary.quiz` 5 道，中英两份都写：`question`/`options[].label` 英文、`questionZh`/`options[].labelZh` 中文、`explanation` 中文、`explanationEn` 英文；课堂按网站语言显示（Owner 2026-12-05）。`slideId` 指向讲它的那页。

### 8 上一遍课

```bash
node scripts/build-local-classroom-fixture.mjs      # 生成本地课堂数据
npx vite --port 4174 --host 127.0.0.1 --strictPort  # 本地课件
```

打开 web-zh `/dev/classroom/ccdv-f`（读 `127.0.0.1:4174`），或用 `scripts/walk-lesson.mjs` 自动上一遍；从头上到小结卡：提问答错再答对、练习至少一条“没做到”再完成、做完小测、看小结卡；练习按页面上写的从打开工具一直做到交出成品，不靠自己已经知道的步骤；1440×900 和手机各截图。每页截图并查越界：`node scripts/review-slides.cjs <端口> <输出前缀>`。

### 9 配音与发布（需授权）

先 `python3 scripts/record-voice.py lessons/<deck> --dry-run` 报字数；Owner 批了声音和字数上限后再录（系列说明第 4 节）。发布见 PRD 第 6 节。没有授权时停在第 8 步，报告“本地已完成，未配音、未部署”。

## 批量

- 先做一批 3 节给 Owner 听语气；确认后每批 5 天。每节都走完 1–8 步，不因为批量省掉检查。
- 每做完一批：更新 PRD 进度、根 `CHANGELOG.md`、curriculum `CHANGELOG.md`，推 main 带 `[skip ci]`。
