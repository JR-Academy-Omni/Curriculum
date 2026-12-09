# 原生课件（native slides v1 / v2）：把 AI 课堂的 `slides.tsx` 转成 App 能原生画的 `native/slides.json`

AI 匠人 iOS App 上 30 天课堂**不开网页课件**（Owner 2026-12-09：“30days 要 native 在 app 里播放使用学习”）。
App 读 Release manifest 里每页的 `native`，自己画出来；老师讲到哪一句就露出哪一块，随堂练习在页面上直接答。
网页课堂仍用 `src/slides.tsx`。**两份必须同步**：改了 `slides.tsx` 的字、顺序或露出步骤，同一个提交里改 `native/slides.json`。

范例：
- v1：`lessons/thirtydays-ai-d01-classroom/native/slides.json`（Day 1，已在 App 上走通）。
- v2：`lessons/thirtydays-ai-d20-classroom/native/slides.json`（柱状图、表格行高亮、删除线、按答题变色、✓/✗ 面板）、
  `lessons/thirtydays-ai-d24-classroom/native/slides.json`（流程、状态面板、灰掉的按钮、等待中的打字框）。

App 侧实现：`jr-academy-mobile` `src/components/classroom/nativeSlides.ts`（类型 + 校验 + 露出规则）、`SlideRenderer.tsx`（v1 块）、
`SlideBlocksV2.tsx`（v2 块）、`slideParts.tsx`（共用零件）。每种块的单测在 `__tests__/nativeSlidesV2.test.ts`，夹具
`__tests__/fixtures/native-v2-blocks-manifest.json`（每种块一页）。

## 0. 版本

- `schemaVersion: 1`：只用第 3 节表里的 v1 写法。老安装包（build 11 以前）只认 v1。
- `schemaVersion: 2`：可以用第 4 节的全部写法。**用到任何一项 v2 写法，文件就必须标 2**，检查脚本和 App 都会拦（v1 文件里出现 v2 写法 = 不合格）。
- manifest 的 `nativeSlidesVersion` 跟着 `native/slides.json` 的 `schemaVersion` 走（`classroom.config.ts` 里写 `nativeSlidesVersion: nativeSlides.schemaVersion`）。
- 上线前提：后端 `jr-academy` `thirty-days-classroom-app.service.ts` 要接受 `nativeSlidesVersion` 2（以及 `.svg` 课件图）。没改之前，v2 的课在 App 里显示“这一天还没准备好”，不会坏，但上不了。

## 1. 文件和接线（每节课一次，照 Day 20 抄）

1. 建 `native/slides.json`：`{ "schemaVersion": 2, "deckId": "<deckId>", "slides": [ … ] }`，页的顺序和 id = `narration/script.json` 的 `sections`。
   `native/README.md` 照 Day 20 复制。
2. `classroom.config.ts`：`import nativeSlides from "./native/slides.json"`，加 `nativeSlidesVersion: nativeSlides.schemaVersion`，每页加 `native: nativeOf(section.id)`（照 Day 20 的 `nativeOf`）。
3. `vite.config.ts` 的 manifest 里加 `nativeSlidesVersion: classroomConfig.nativeSlidesVersion`（每页的 `native` 会跟着 `...slide` 进去）。
4. **检查脚本只有一份**：`lessons/_template/scripts/check-native-slides.mjs`。每节课逐字复制：
   `cp lessons/_template/scripts/check-native-slides.mjs lessons/<deckId>/scripts/`。不要在课程目录里改它；要改就改模板这份，
   再复制到所有有 `native/slides.json` 的课（`cmp` 一下应该完全相同）。
5. `scripts/verify-classroom-manifest.mjs` 调用它（照 Day 20：没有 `native`、和 `native/slides.json` 不一致、版本对不上、字对不上原文，都让发布失败）。
6. `bun install`，再 `bun run build:classroom`（会跑校验）或单跑 `node scripts/check-native-slides.mjs`。

检查脚本核对什么：结构和 App 校验一致；每一段字都能在课件里找到。“课件”= `src/` 下所有 `.ts/.tsx`（`slides.tsx`、`kit.tsx`、
`draftSvg.ts`…，原样、去掉行内标签、把 JS 字符串里的 `\"` `\n` 还原各读一遍）+ `narration/script.json`。数字可以写出来
（`约 {durationMin} 分钟` → `约 20 分钟`）；`明天：{summary.next}` 这种两段拼起来的可以；多行的字（`<br />` 断开的标题、
从一串行拼出来的消息）一行一行核对。

## 2. 一页长什么样

```json
{ "id": "roles", "eyebrow": "讲解", "title": "AI 出草稿，你来拍板", "columns": [[ 块, 块 ], [ 块 ]] }
```

- `columns`：1 或 2 栏。课件左右两栏就写两栏（左栏在前）；手机竖屏按顺序叠成一栏，横屏并排。
- 课件 `Frame` 页头的 logo 和“30 天入门 AI · Day N”不转（App 顶栏已有）。
- 每个块可带：`revealAt`（讲到这一页第几句时露出，从 0 数；不写 = 一开始就在）、`tone`、`when`（见练习），v2 还有 `hideAt`、`during`。

### 露出步骤怎么对

课件里 `const step = useStep("<slideId>")`，`show(step, N)` / `step >= N` → 那个块写 `"revealAt": N`。
step = 老师正在讲这一页第几句（`<slideId>-01` 是 0，`-02` 是 1……）；讲到练习、或文字版，整页全露出（= 最后的样子）。

## 3. v1 块（课件写法 → native 块）

| 课件里 | native 块 | 要点 |
|---|---|---|
| `<h1 className="hero-title">`、`<p className="lead">` | `text`，`style`: `hero` / `lead` / `body` / `note` | 要高亮的词放 `marks`（必须是原句里的字）；`<br />` 写成 `\n` |
| `meta-chips` 小胶囊 | `chips`，`items` | |
| 白卡、任务卡（`.task`）、存下来卡、下课卡（`.next-card`） | `card`：`label` / `title` / `text` / `items[{term,text,checked}]` / `footer`；`tone`: `plain`(白) `sky` `mint` `night`… | 提示两条那种一行一张小卡：`"layout": "rows"`；草稿里绿底那一项 `checked: true` |
| AI 做 / 你做 两张对比卡 | `compare`，`items[{who,text,tone,revealAt,notes}]` | 每边自己的 `revealAt` |
| 条件表（标签 + 值，某行“还没确认”标黄） | `fields`，`items[{label,value,open}]`，`valuesAt`，`openAt` | 值在 `valuesAt` 露出，`open` 行在 `openAt` 标黄 |
| 表格（`.orders`） | `table`：`columns`、`rows`（最后一列可以是数字金额）、`unit`、`totalLabel` | 一行一行加合计：`countAt` + `countEveryMs` + `sumLine`。只有数合计时行才变绿；别的行底色用 v2 `state` |
| `CopyBox` | `copy`，`label` + `text` | App 里一点就复制到剪贴板 |
| `useTypewriter` 打字 | `typewriter`：`label`、`typingStatus`、`doneStatus`、`text`、`marks`、`doneAt` | 讲到 `doneAt - 1` 句时边讲边打，`doneAt` 起整段 + 高亮 |
| 时间表、编号要点、普通列表 | `list`，`style`: `timeline` / `numbered` / `bullet`，`items[{term,text,emphasis}]` | `numbered` 的 `term` 是粗体小标题（`.goal` 里的 `<strong>`） |
| 提醒框（`.data-note` 白底；`.callout` / `.mini-note` 有色） | `callout`，`tone` | `.callout` 不带色 = `sunshine`，`.mini-note` = `mint`，`.mini-note.sun` = `sunshine`，`.warn` = `coral` |
| 课件图片 | `image`：`src`（`assets/`、`images/`、`brand/` 下的 png/jpg/webp）、`alt`、`aspect` | App 经后端读图，不要外链 |
| 课堂提问（`usePractice` + 选项按钮） | `choice`：`practiceId`、`question`、`options[{label,outcome}]`、`retryText`、`doneText` | `outcome` 必须是讲稿里这道题有老师回话的结果 |
| 人数格子那种跟着答对亮起的示意 | `people`，`practiceId`，`items[{label,self}]` | |
| 你来做的检查清单（打勾 / 没做到） | `checklist`：`practiceId`、`items[{id,text}]`、`notYetLabel`、`missedText`、`passedText`、`revealedText` | 每个 `id` 都要有 `wrong:<id>` 老师回话 |
| 看了答案才换上的内容（`revealed && outcome !== "correct"`） | 任何块加 `"when": { "practiceId": "...", "answerShown": true }` | 平时显示的那一份写 `answerShown: false` |

## 4. v2 写法（`schemaVersion: 2`）

### 4.1 一页里换内容：`hideAt`、`during`、`when.answered`

| 课件里 | native | 例子 |
|---|---|---|
| 只在某几句出现，之后换成别的（`step === 1 ? A : B`） | 块写 `revealAt` + `hideAt`：只在 `[revealAt, hideAt)` 这几句在，不在时**不占位置** | Day 15 demo：18 日的卡 `"revealAt": 1, "hideAt": 2` |
| 先有、中间被换掉、后来又回来 | 块写 `"during": [{ "hideAt": 1 }, { "at": 2 }]`（几段时间任一段生效就在；不和 `hideAt` 同用） | Day 15 demo：17 日的卡 |
| 答对或看了答案就变（`outcome === "correct" \|\| revealed`） | `"when": { "practiceId": "...", "answered": true }`（还没答完的那一份写 `false`） | Day 20 check、Day 21 check、Day 29 “真正拦住的” |

规则：没写 `hideAt` / `during` 的块一直占着位置，到 `revealAt` 淡入（和课件 `.reveal` 一样）。讲到练习或文字版时 step = 全部，
`hideAt` 的块不在，`during` 里没有 `hideAt` 的那段生效 —— 也就是课件最后停下来的样子。

### 4.2 按句变化：`changes`（一段时间 + 改哪几个字段）

```json
{ "label": "没有的数据", "value": "看过页面的人数",
  "changes": [{ "when": { "practiceId": "check-rate", "answered": true }, "state": "open" }] }
```

每条 change = `{ at?, hideAt?, when?, …要改的字段 }`，生效的几条按顺序盖到基础值上（后写的优先）。哪些字段能改：

| 放在哪 | 能改的字段 |
|---|---|
| `fields.items[]` | `value`、`state`（`plain` / `open` 黄 / `bad` 红）、`box` |
| `table.rows[]`（写成对象） | `state`（`plain` / `highlight` 珊瑚 / `kept` 薄荷 / `missing` 阳光黄 / `faded` 淡） |
| `list.items[]` | `emphasis` |
| `stepFlow.steps[]` | `state` |
| `statusPanel.rows[]` | `note`、`pill`、`tone` |
| `mockPage.tags[]` | `text`、`tone` |
| `calculator` | `people`、`cost`、`result` |

### 4.3 文字里的强调

| 课件里 | native | 例子 |
|---|---|---|
| `Highlighted` 从某一句才亮 | `text` 的 `marks` + `"marksAt": N` | |
| `.struck` 删除线（可以按句出现） | `text` / `card` / `callout` 的 `"spans": [{ "text": "把周五当 0：10 ÷ 5 = 2", "style": "strike", "at": 3 }]` | Day 20 gap、Day 24 rule |
| `.good` / `.right` 绿字、红字、`<b>` | `spans` 的 `style`: `good` / `bad` / `bold`；高亮也可以用 `mark` | Day 24 welcome “预算写成 99：” |
| 卡片里的胶囊（`<span className="pill bad">对不上 90</span>`） | `card` 的 `"pill": { "text": "对不上 90", "tone": "bad" }`（`ok` / `bad` / `idle` / `warn` / `info`） | Day 24 rule |
| 表格某行高亮 / 一行一行出来 / 淡掉的行 | `rows` 里写对象：`{ "cells": [...], "revealAt": 1, "state": "faded", "changes": [{ "at": 1, "state": "kept" }] }` | Day 20 idea、Day 21 facts |
| 列表某项自己露出 / 某一句起强调 | `list.items[]` 的 `revealAt`、`changes: [{ "at": 2, "emphasis": true }]` | Day 19 idea “今天不点” |
| 打字框开写前的“等待” | `typewriter` 的 `"waitingStatus": "等待"` | Day 24 / 25 demo |
| 只露几行的长资料（`.clamp`） | `copy` 的 `"clampLines": 8`（复制的还是全文） | Day 24 practice |
| 带图注的图、SVG 图 | `image` 的 `caption`；`src` 可以是 `.svg`（App 用 react-native-svg 画） | Day 3 |

### 4.4 新块

**`barChart`**（Day 20 `Chart`）：纵轴从 0 到 `max`，刻度一样宽；0 画成一条底线；`value: null` = 没有记录，画成虚线格 + `missingLabel`。

```json
{ "type": "barChart", "max": 6, "missingLabel": "缺失", "caption": "三天样本里，周二报名人数最多。",
  "bars": [{ "label": "10月13日", "sub": "4+1=5", "value": 5, "focus": true },
           { "label": "10月15日", "sub": "0", "value": 0, "revealAt": 1 },
           { "label": "10月16日", "sub": "无记录", "value": null, "revealAt": 2 }] }
```

**`tiles`**（Day 20 `.sum-tile`、Day 21 `.num-card`）：`{ "type": "tiles", "items": [{ "label": "10月13日 · 周二", "sub": "两组：4 + 1", "value": "5", "hot": true }] }`

**`mockPage`**（Day 21 `PageMock`）：小浏览器框。`link` 能点，点了展开 / 闪一下页内正文 `section`；`narrow: true` = 手机窄屏版（正文收起，点链接才出来）；
`tags` 的字和颜色可以按句或按答题变（`plain` 天蓝 / `warn` 阳光黄 / `ask` 灰虚线）。

```json
{ "type": "mockPage", "title": "AI 体验聚会", "subtitle": "带上一个问题，一起试试 AI",
  "chips": ["10 月 17 日 14:00–16:00", "社区活动室"], "link": { "label": "查看参加准备" },
  "tags": [{ "text": "报名入口？", "tone": "ask", "changes": [{ "when": { "practiceId": "check-signup", "answered": true }, "text": "报名方式待确认", "tone": "warn" }] }],
  "section": { "title": "参加前准备", "text": "请自带手机。" } }
```

**`calculator`**（Day 22 `Calc`，规则就是课件的 `budget()`：人数是不小于 0 的整数，费用不小于 0、最多两位小数，空白报错不当 0，按分算保留两位）。
学员能输入；讲解页上 `values` + `changes` 让数值跟着老师走（学员改了也行，讲到下一句再换回课件的值），练习页随便用。
`interactive: false` = 课件里画出来的计算器（Day 30 demo），`result` 写死课件上的那句话（不写 = 按输入算）。

```json
{ "type": "calculator", "people": { "label": "筹备人数" }, "cost": { "label": "每人费用" }, "currency": { "label": "币种", "value": "AUD" },
  "totalLabel": "总额", "totalUnit": "澳元", "errorSuffix": "，不显示总额",
  "messages": { "peopleEmpty": "请填写人数", "peopleInvalid": "人数要是不小于 0 的整数", "costEmpty": "请填写每人费用", "costInvalid": "费用要是不小于 0 的数", "costDecimals": "费用最多两位小数" },
  "values": { "people": "6", "cost": "15" }, "changes": [{ "at": 1, "cost": "15.5" }, { "at": 2, "people": "0", "cost": "15" }] }
```

Day 30 demo：`{ "interactive": false, "label": "筹备预算计算器", "people": { "label": "筹备小组", "unit": "人" }, "cost": { "label": "每人费用", "unit": "AUD" }, "totalUnit": "AUD", "emptyText": "（留空）", "messages": {…}, "values": { "people": "8", "cost": "12" }, "changes": [{ "hideAt": 1, "result": "—" }, { "at": 2, "cost": "", "result": "出现提示，没有结果" }] }`。
两节课的计算器都不把结果报给练习（课件也不报）；练习仍用清单答。

**`stepFlow`**（Day 24 `Flow` / `.flow-cards`）：`layout`: `row`（箭头 →，手机上自动折行）/ `column`（↓）/ `cards`（编号卡片）；`size: "small"`；
每步 `state`: `normal` / `highlighted`（课件 `gate`）/ `failed`（`bad`）/ `disabled`（`off`，淡 + 删除线）/ `ok`，可按句 `changes`。

```json
{ "type": "stepFlow", "layout": "cards", "steps": [{ "no": "03", "label": "检查", "note": "对照事实和算式", "changes": [{ "at": 1, "state": "highlighted" }] }] }
```

**`statusPanel`**（Day 24 `StatusPanel`、Day 25 `RunLog` / `ErrorCard`、Day 26/27 状态行）：有 `title` = 白色面板；每行 `label`、`note`、`pill`、`tone`（`ok` 绿底 / `bad` 红底 / `muted` 淡 + 删除线），
每行自己的 `revealAt` / `hideAt`，`changes` 改 `note` / `pill` / `tone`。没有 `title` + `"pillSide": "start"` = Day 20 的 ✓/✗ 判断列表（`.claims`）。

```json
{ "type": "statusPanel", "title": "AI 回报的运行记录", "rows": [
  { "label": "第 1 次", "note": "读取 event.txt", "pill": { "text": "失败：缺文件", "tone": "bad" }, "tone": "bad" },
  { "label": "第 2 次", "note": "读取 event-notes.txt", "pill": { "text": "成功", "tone": "ok" }, "tone": "ok", "revealAt": 2 }] }
```

**`buttons`**（课件里画出来的按钮，不能点）：`{ "type": "buttons", "items": [{ "label": "保存（用不了）", "style": "disabled" }] }`（`primary` / `secondary` / `disabled`）。

**`code`**（Day 3 `.svg-snippet`）：`{ "type": "code", "label": "SVG 是用文字描述的图片", "code": "<svg …>\n…" }`。夜色底等宽字；代码里的中文自动换成正文字（等宽字不排中文）。

**`images`**（Day 3 `.cover-pair`）：两张以上并排，每张 `src` / `alt` / `aspect` / `caption`。

**`svgPaste`**（Day 3 `SvgPreview`）：学员把 AI 返回的 SVG 贴进来，App 原生画出来。从第一个 `<svg` 取到最后一个 `</svg>`，去掉脚本、事件、外链、内嵌网页，
太大（20 万字符 / 4000 个标签）不画。

```json
{ "type": "svgPaste", "label": "③ 把 AI 返回的 SVG 贴进来看图", "placeholder": "从 <svg 开始，到 </svg> 结束",
  "emptyText": "贴进来后在这里看图", "invalidText": "还不是完整的 SVG", "alt": "你贴进来的图片" }
```

课件里有表里没有的形态时：先在 App `nativeSlides.ts` + `SlideBlocksV2.tsx`（带测试）和模板 `check-native-slides.mjs` 加一种块（三处一起改），
再转写；不要用近似块凑一个意思不同的画面。

## 5. 红线

- **字一律照抄** `src/` 和 `narration/script.json`，不改写、不补充、不编。检查脚本核对每一段字都能找到。
- 课件里用 `inLang(zh, en)` 的，只抄中文。
- 不写“示例 / 演示”等标签，不加课件里没有的说明。
- 每个练习都要有能答的块（`choice` 或 `checklist`），否则校验失败（老师会一直等）。

## 6. 检查与验收

1. `node scripts/check-native-slides.mjs` 通过（版本、结构、字）。
2. `bun run build:classroom` 通过：manifest 每页都有 `native`，和 `native/slides.json` 一致，`nativeSlidesVersion` 对得上。
3. 抽查：对着网页课件（`bun run dev`）逐页看，每个块的露出、换内容、变色时机和课件一致（看 `step === N`、`step >= N`、`done`、`revealed`）。
4. App 端：本地后端 + 本地课件（见 App 仓库 AGENTS.md §4）在模拟器上走一遍这一节，逐页逐句截图对照。

## 7. 待做（2026-12-10）

**还没转的：Day 3、15、19、21、22、25**（v2 已覆盖它们需要的全部形态；每节照 Day 20 / 24 接线，标 `schemaVersion: 2`）：

| Day | 要用的 v2 写法 |
|---|---|
| 3 | `images`（两版封面 + 图注）、`image` SVG（`images/cover-*.svg`）、`code`（`DRAFT_SVG` 前 5 行 + `…`）、`copy` + `clampLines`（整份初稿）、`svgPaste`（③）、`chips` 打勾（verify 的 kept-list）。**依赖后端放行 `.svg` 文件**（见第 0 节） |
| 15 | demo：17 日的卡 `during: [{hideAt:1},{at:2}]`，18 日的 `revealAt:1, hideAt:2`，日期加 `spans` mark；日期输入 `fields` + `changes`；check 的“活动日”行 `state: open`；trace 表格行 `{cells, state:"faded", changes:[{at, state:"plain"}]}` |
| 19 | 报名表：`fields`（`box` 勾选框、`changes` 改值 / 标红）+ `buttons`（检查草稿 primary、提交 disabled）；demo 按句换内容（`hideAt` / `during`：错误卡、预览卡）；check 的人数格 `when answered → bad`；idea 的“提交” `changes emphasis` |
| 21 | `mockPage`（welcome / demo / practice 完整版，verify `narrow`）；check 的标签 `changes when answered`；facts 表格行 `faded → kept / missing`；verify 的 `tiles`（12 / 6 / 90） |
| 22 | `calculator`（welcome、normal、bad、demo、practice）；normal / bad 表格行 `faded / kept / missing`；check 的“请填写每人费用” `when answered`；idea 的 rules 用 `statusPanel` `pillSide:"start"`（编号 1/2/3） |
| 25 | `statusPanel`（RunLog 按 `upTo` 出行、ErrorCard）、`stepFlow` `cards`（三张，第一张 highlighted）、`typewriter waitingStatus`、`copy clampLines` |

**已转的课里 v1 画不准的地方（升到 v2 时一起改，改完 `schemaVersion` 改成 2、`classroom.config.ts` / `vite.config.ts` / verify 照 Day 20 接线）：**

- Days 2、4、6–11、16–18、28、29：“顺但错”的答案（`.struck`）现在是卡片 + 薄荷卡，改成 `spans` `strike`（按课件的 step 出现）。
- 用了 `faded-row` / `row-off` / `kept` / `missing` / `focus` 的表格（Days 2、4、8–12、14、16、17、26、28–30）：行写成对象，补 `state` / `changes` / `revealAt`。
  v1 的表格在 App 里只有数合计时行才变绿，别的行是白底。
- `done` / `outcome === "correct" || revealed` 才出现或变色的块（Days 2、4–8、10、11、16–18、23、29）：用 `when.answered` 或 `changes` 的 `when`，不要用 `answerShown` 凑（Day 29 “真正拦住的”）。
- 状态行 + 胶囊（Days 12、26、27）：从 `card` 改成 `statusPanel`；Day 26 练习时钟、Day 27 观察面板跟着老师变的状态用 `changes`。
- 流程（Days 13、14、23 的 `.flow-step`）：改成 `stepFlow`。
- Day 30：demo 的计算器改成 `calculator`（`interactive:false`，见 4.4 例子）。
- 找的办法：`grep -n "struck\|status-row\|pill\|flow-step\|faded-row\|row-off\|kept\|missing\|\"focus\|done\|revealed\|step === " lessons/<deck>/src/slides.tsx`，逐个对照第 4 节。

## 8. 工作量（给并行转写的人）

一节 30 天课 8 页左右：读 `slides.tsx` + 写 `slides.json` 约 30–45 分钟，校验 + 网页逐页对照约 15 分钟。
按天分给不同的人并行做，互不冲突（每节课只改自己目录；检查脚本从模板复制，不在课里改）。
