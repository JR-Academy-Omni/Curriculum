---
name: thirty-days-series
description: "30 days 系列的总入口和标准流程：每个系列一份逐日安排（SoT），写清每一天学什么、做出什么、用哪些材料（网页上怎么拿到）、要什么工具、嵌哪些 Lab、课堂课件和缺口；附 9 个系列 270 天的完整课程结构；课文、网站 Day 页、课堂、Lab、首页都按它来，改动先改它，再用脚本核对。Use when the owner says 30 days 有哪些课 / 每天学什么、做 / 改 30 days 某个系列、某一天加 Lab 或材料、新开一个 30 days 系列、检查 30 days 哪里缺东西、30 days 能不能只用网页学, or before any other 30 days skill."
---

# 30 days 系列：逐日安排是唯一来源（Owner 2026-12-10）

## 0. 谁是 SoT

| 层 | 文件 | 管什么 |
|---|---|---|
| **逐日安排（最高）** | `jr-ai-learning/docs/30-days-series/plans/<系列>.json` | 每天：id、标题、成品、时长、材料与网页上怎么拿、工具、Lab、课堂课件、缺口；6 段章节 |
| 系列大纲（立项用） | `jr-ai-learning/docs/30-days-series/02-<系列>.md` | 新系列立项时的受众、承诺、逐日表草稿；Owner 批了以后生成逐日安排，之后以逐日安排为准 |
| 课文（每天怎么教） | `jr-ai-learning/apps/app/src/react-app/domains/career/content/thirty-days/<系列>*.ts` | 步骤、材料内容、检查、常见错误；必须和逐日安排的标题、成品、材料一致 |
| 跟着来的 | 网站系列文件 `CareerOSThirtyDaysPage/series/<系列>.ts`、生成的 Day 课文、curriculum 课堂课件、`docs/labs/LAB_REGISTRY.md` | 照逐日安排做，不各自改标题和安排 |

逐日安排的 `.md`、`plans/README.md` 和 `COURSE_STRUCTURE.md` 是生成的总览，不手改。

产品定位（给谁、价格、哪些系列开了网页课堂、在哪学）以 `jr-ai-learning/docs/prd/thirty-days-journey-prd.md` 第 0 节为准，这里不重复状态和价格。

## 0.1 课程结构

每天学什么、做出什么，9 个系列 270 天全在 [`references/course-structure.md`](references/course-structure.md)（和 `jr-ai-learning/docs/30-days-series/COURSE_STRUCTURE.md` 同一份，脚本生成，不手改）。文件较长，先看开头的总表，再按系列 id 搜到那一节。

固定结构：

- **一个系列**：30 天、6 段，每段 5 天。Day 30 收尾整个系列。
- **一天**：一节课、一个当天做完的作品。标题写要做的事，成品写做完手里有什么。能接上的，后一天接着用前一天的作品。
- **一节课堂**：8 页左右。开场（接上一天，先看到做完的样子）→ 讲解 → 课堂提问 → 老师演示 → 动手（页面检查，错在哪说到哪，改了再试）→ 常见错误 → 小结和 5 道小测。
- **动手在我们自己的页面上做**（Owner 2026-12-11）：讲到动手处加载 Lab 或课件里的练习，AI 或程序看学员真实做出来的东西给反馈，过了继续。不让学员把要求复制到自己的 AI 工具里。课件里要图就用 Codex CLI 真实生成，不用手画的替代图。
- **老师**：小飞老师。多位老师、沉浸式课堂只有调研，Owner 没定，不做。

## 1. 标准流程

**改一个系列或某一天：**
1. 先改 `plans/<系列>.json`（标题、成品、材料、工具、Lab、缺口）。
2. 照着改课文（`jr-ai-learning`）→ 重新生成网站 Day 课文（`thirty-days-launch.md` 第 2 节）→ 网站系列文件 → 课堂课件（`ai-classroom-course`、`ai-classroom-deck（30 days 课件用 talk-deck-3d 的 3D 效果）`）。
3. 运行核对，必须通过：
   ```bash
   cd jr-ai-learning
   node scripts/thirty-days/plan.mjs render --curriculum-out ../curriculum   # 同时更新本 Skill 的 course-structure.md
   node scripts/thirty-days/plan.mjs check --web ../jr-academy-web-zh --curriculum ../curriculum --labs <jr-academy-ai>/docs/labs/labs.json
   ```
   核对读各仓库 `origin/main`（先 `git fetch`）；不一致就改。标题、成品、受众、承诺改了，本 Skill 的 `references/course-structure.md` 也要在 curriculum 提交并推送，核对才会通过。`--curriculum-out` 指向干净的临时 worktree，不要写进别人正在改的 checkout。
4. 提交推 main 带 `[skip ci]`；发布要 Owner 说“部署 / 发布”（`thirty-days-launch.md` 第 7 节）。

**新开一个系列：** 按 `02-` 模板写大纲 → Owner 批 → 建 `plans/<系列>.json`（30 天、6 段；`audience`、`promise` 和网站系列文件一致；还没有网页 Day 课文时写 `"webDayPages": false`，有了就删掉）→ 课文 → 网站 → 课堂 → 上线。

## 2. 每一天必须满足

- **只用网页能学完**：材料 `onWeb` 是“网页可下载”或“写在课文里”；工具只需要浏览器、AI 助手（30 天入门 AI）或 Claude Code（Claude Code 系列）。要靠 CareerOS 或本机环境的，写进 `gaps`，用 Lab 或可下载的整包补上；CareerOS 只是“装了更顺手”，不是前提。
- **Lab**：动手的地方先查 `docs/labs/LAB_REGISTRY.md`；放进安排时是 `candidate`，有人打开核对内容、写好第几步用（`step`）后改 `confirmed`；表里没有合适的就按登记表第 2 节新做一个 Lab 并登记。每天 1–2 个，只放“可嵌入”的。
- **课堂**：每天一节课件 `<课件前缀>-dNN-classroom`，配音齐全。
- **零基础做得出来**：第一次用的工具有真实界面的完整带做，任务框写清为什么做、点哪里、写在哪、看到什么算做对、交什么。规则和上线前试学见 `../ai-classroom-course/references/hands-on-first-time.md`。
- **人话**：标题、成品、缺口都写人能看懂的话（`thirty-days-launch.md` 第 1 节）。

## 3. 缺口怎么记、怎么销

`gaps` 写“缺什么、为什么、怎么补”，一句话一条。补完就删掉这条，在同一个提交里改课文 / 网站 / Lab。测试反馈（员工、学员）按天写进来，开头写“测试反馈 <日期>”；这类缺口要请人重新走一遍通过了才删，只改了文字不算。`plans/README.md` 的“有缺口的天”是待办总数。

## 4. 子 skill

- 整节课堂课：`ai-classroom-course`；课件：`ai-classroom-deck`。
- 动手环节和试学：`ai-classroom-course/references/hands-on-first-time.md`。
- 上线、Day 页、学习空间、首页、发布顺序、验收：`ai-classroom-course/references/thirty-days-launch.md`。
- Lab：根仓库 `docs/labs/LAB_REGISTRY.md`。

## 5. 边界

不调用付费模型 API；不跑全量本机 lint / type-check / build；`jr-ai-learning` 是子模块，在临时 worktree 里改并在每条 git 命令前 `export GIT_WORK_TREE=<worktree>`，只按路径 add 自己的文件；不经 Owner 说“部署 / 发布”不发布。
