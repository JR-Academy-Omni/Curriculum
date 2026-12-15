---
name: ai-classroom-deck
description: "做或改 AI 课堂一节课的课件（PPT）：Talk Deck 课堂版 React 课件，网页课堂和 AI 匠人 App 播放同一份。负责页面设计、随讲稿逐步露出、真实材料与可复制要求、课堂提问和随堂练习页、氛围配图、截图查越界、构建校验。Use when the owner says 做这节课的 PPT / 课件 / 改第 N 页 / 课件排版不对 / 课件看不懂, or when ai-classroom-course reaches step 5. 讲稿、配音、发布、网站 Day 页不在这里（见 ai-classroom-course）。"
---

# AI 课堂课件（PPT）

整节课的流程在 `../ai-classroom-course/SKILL.md`（读课 → 教学设计 → 讲稿 → **课件** → 练习 → 小测 → 上一遍 → 配音发布）。这个 skill 只管“课件”这一步；开始前讲稿 `narration/script.json` 必须已通过 `check-narration.mjs`，页的顺序和 id 跟讲稿的 `sections` 走。

技术细节（文件结构、讲稿格式、课堂桥接、露出步骤）：`../talk-deck/references/classroom-lesson.md`。品牌：`jr-academy-brand/WEB_DESIGN.md` + `tokens/jr-craft.css`。

## 一节课只有一份课件（Owner 2026-12-09）

网页课堂和 AI 匠人 App 播放的是**同一份**课件（`src/slides.tsx` 构建出的 Talk Deck 页面）。不另做 App 版、PDF 版、图片版或 JSON 版课件；要改就改这一份，两边一起变。

## 起步

复制最近一节同类课的目录（30 days 用 `lessons/thirtydays-ai-dNN-classroom/`，程序判题用 `sql-l01-classroom/`），改 `deckId`、标题、`package.json`、`index.html`、`classroom.config.ts`，重写 `src/slides.tsx`。不从零搭引擎。

## 一页怎么做

- **一页只讲一件事**，标题就是这件事的结论。放不下就拆页，不缩字号；完整解释放讲稿，页面只放关键词、表格、关系图、结论。
- **跟着老师说话露出**：`const step = useStep("<slideId>")`，讲到第 N 句时露出第 N 块。课堂外直接打开（复习）时整页全露出。
- **真实内容**：课文的材料、要求、成品原样上页，不编数字、名字、案例；要学员发给 AI 的话放 `CopyBox`。
- **讲代码 / SQL / 数据用真组件**：原始表、结果表、代码框、编辑器；演示页逐字打出再真的运行，不用截图代替代码和结果。
- **教学员用一个工具时用真实界面**：第一次出现的操作台（SQL 练习台、Status Desk、Search Console 等）用逐步真实截图或短录屏，圈出要点的位置，配直达按钮；不用文字卡片或手画界面代替。怎么带、任务框写什么见 `../ai-classroom-course/references/hands-on-first-time.md`。
- **课堂提问页**：选项按钮，选对报 `correct`，选错报 `wrong:<错法>`。
- **随堂练习页**：程序能判的用确定性程序判（SQL 用 `sql.js`）；动手任务列四条左右可打勾的检查项，“没做到”报 `wrong:<检查项>`，“看答案”显示课文成品。页面只给一行短提示，讲评由老师说。
- **人能看懂**：页面上每句话是完整的人话，术语第一次出现就解释；不写制作 / 测试备注，不写只有桌面版才有的按钮，不写“示例 / 虚构 / 演示”。
- **视觉**：画布 1600×900；30 days 用 3D 效果（见下节）；数值只用 `--jc-` token；圆角卡片、软阴影，不用黑边硬阴影；中文不用等宽字体；手机上也要能看清（课堂外壳等比缩放整页，字太小就拆页）。

## 3D 视觉：30 days 往后都用（Owner 2026-12-10）

30 days 系列从现在起新做或重做的课件，视觉一律用 `../talk-deck-3d/SKILL.md` 的 3D 动态效果（公司介绍那套，Owner 评价“非常好看”）。课堂的引擎和交互不变：`useStep` 跟讲稿露出、`CopyBox`、课堂提问、随堂练习、课堂桥接都照本 skill 和 `classroom-lesson.md`。

- **起步**：先按上面“起步”复制最近一节 30 days 课，再按 talk-deck-3d「起步」第 2–4 步加 3D 底座：`assets/core/` 的 `kit.tsx`、`CoverScene.tsx` 放 `src/components/`，`deck.css`、`depth.css` 放 `src/styles/`，`main.tsx` 依次引入 `jr-craft.css`、`presentation.css`、`deck.css`、`depth.css`；字体按它的“文字与字体”（DM Sans + Noto Sans SC，文字不用红色，重点用 `.marker`）。做完第一节 3D 课后，把它当同系列后面各天的起点复制。
- **每页挑一种 3D 表现**（对照 `talk-deck-3d/references/recipes.md`）：封面用 `CoverScene` 式深色封面（星空、透视地面、环绕卡片，主体换成当天的成品）；讲“这几步怎么连起来”用 `WorkflowLoop`（节点轮流抬起）；对比、清单、规则用立体卡片墙 / 翻转卡片；展示成品用 `ProductShot` / 手机模型里放当天真实成品。一页一个主视觉动作，深色页和暖白页交替。
- **学习页保持好读**：课堂提问页、随堂练习页、代码 / SQL / 数据表、`CopyBox` 平放不倾斜，只给卡片轻微景深和入场动画；要复制、要点、要读的字不放在旋转或滚动的东西上。
- **跟讲稿走**：3D 动画是露出步骤的一部分，`step` 到了才抬起 / 翻开对应那块；课堂外直接打开时整页完整显示、动画停在信息完整的画面。
- **必须保留**：`prefers-reduced-motion` 时停在静态完整画面；只用 CSS transform 和 2D canvas，不引入 three.js，不用外网资源；手机等比缩放后字仍能读；公司介绍页面里的人名、数字、图片全部换成这节课的真实内容，不搬过来。
- **截图检查**：除了下面的 `review-slides.cjs`，3D 页用 `talk-deck-3d/scripts/shoot-deck.mjs` 真实停留截图（无头截图会黑屏 / 停在动画中间），亲眼看每一页。
- 已上线的旧课件不主动重做；某节课要改时，按 Owner 要求整节换成 3D。

## 配图

只在封面和一两页讲概念的地方用氛围图：无文字、无 logo、无人物，JR Craft 五色、暖白底。用 Codex CLI 的订阅生图（命令见 `classroom-lesson.md` 第 6 节，必须 `< /dev/null`）；它要 `OPENAI_API_KEY` 就停下，不提供 key。生成后逐张看，压成 jpg 放 `public/images/`。

## 检查（每次改完）

```bash
cd lessons/<deck>
npx tsc -p tsconfig.app.json --noEmit                       # 只查这节课
npx vite --port 4174 --host 127.0.0.1 --strictPort &        # 本地课件
node ../../.claude/skills/ai-classroom-course/scripts/review-slides.cjs 4174 $TMPDIR/<deck>   # 每页截图 + 查越界
bun run build:classroom                                      # 构建 + 清单校验（缩略图、页与讲稿对得上）
```

逐页看截图：工具截图里的字看得清、圈的位置对、没有露出账号邮箱；没有越界、没有空白页、露出顺序和讲稿一致、手机宽度能读。然后回到 `ai-classroom-course` 第 8 步在课堂里上一遍。截图放临时目录，不进仓库 `docs/`。

## 边界

- 不调用付费模型 API；不跑全量 lint / type-check / build。
- 改了页的顺序或 id，同一个提交里改讲稿 `sections`；改了页上的字但讲稿还在念旧字，讲稿也要改，配音标记过期。
- 提交推 main 带 `[skip ci]`；发布要 Owner 说“部署 / 发布”，见 `ai-classroom-course/references/thirty-days-launch.md` 第 7 节。
