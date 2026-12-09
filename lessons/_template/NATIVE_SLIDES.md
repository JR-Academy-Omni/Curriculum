# 原生课件（native slides v1）：把 AI 课堂的 `slides.tsx` 转成 App 能原生画的 `native/slides.json`

AI 匠人 iOS App 上 30 天课堂**不开网页课件**（Owner 2026-12-09：“30days 要 native 在 app 里播放使用学习”）。
App 读 Release manifest 里每页的 `native`，自己画出来；老师讲到哪一句就露出哪一块，随堂练习在页面上直接答。
网页课堂仍用 `src/slides.tsx`。**两份必须同步**：改了 `slides.tsx` 的字、顺序或露出步骤，同一个提交里改 `native/slides.json`。

范例：`lessons/thirtydays-ai-d01-classroom/native/slides.json`（Day 1，8 页，已在 App 上走通）。
App 侧实现：`jr-academy-mobile` `src/components/classroom/nativeSlides.ts`（类型 + 校验 + 露出规则）、`SlideRenderer.tsx`（渲染）。

## 1. 文件和接线（每节课一次，照 Day 1 抄）

1. 建 `native/slides.json`：`{ "schemaVersion": 1, "deckId": "<deckId>", "slides": [ … ] }`，页的顺序和 id = `narration/script.json` 的 `sections`。
2. `classroom.config.ts`：`import nativeSlides from "./native/slides.json"`，加 `nativeSlidesVersion: 1`，每页加 `native: nativeOf(section.id)`（照 Day 1 的 `nativeOf`）。
3. `vite.config.ts` 的 manifest 里加 `nativeSlidesVersion: classroomConfig.nativeSlidesVersion`（每页的 `native` 会跟着 `...slide` 进去）。
4. 复制 `scripts/check-native-slides.mjs`，并在 `scripts/verify-classroom-manifest.mjs` 里调用（照 Day 1：没有 `native`、和 `native/slides.json` 不一致、字对不上原文，都让发布失败）。
5. `bun run build:classroom`（会跑校验）或单跑 `node scripts/check-native-slides.mjs`。

## 2. 一页长什么样

```json
{ "id": "roles", "eyebrow": "讲解", "title": "AI 出草稿，你来拍板", "columns": [[ 块, 块 ], [ 块 ]] }
```

- `columns`：1 或 2 栏。课件左右两栏就写两栏（左栏在前）；手机竖屏按顺序叠成一栏，横屏并排。
- 课件 `Frame` 页头的 logo 和“30 天入门 AI · Day N”不转（App 顶栏已有）。
- 每个块可带：`revealAt`（讲到这一页第几句时露出，从 0 数；不写 = 一开始就在）、`tone`、`when`（见练习）。

### 露出步骤怎么对

课件里 `const step = useStep("<slideId>")`，`show(step, N)` / `step >= N` → 那个块写 `"revealAt": N`。
step = 老师正在讲这一页第几句（`<slideId>-01` 是 0，`-02` 是 1……）；讲到练习、或文字版，整页全露出。

## 3. 块类型对照（课件写法 → native 块）

| 课件里 | native 块 | 要点 |
|---|---|---|
| `<h1 className="hero-title">`、`<p className="lead">` | `text`，`style`: `hero` / `lead` / `body` / `note` | 要高亮的词放 `marks`（必须是原句里的字） |
| `meta-chips` 小胶囊 | `chips`，`items` | |
| 白卡、任务卡（`.task`）、存下来卡、下课卡（`.next-card`） | `card`：`label` / `title` / `text` / `items[{term,text,checked}]` / `footer`；`tone`: `plain`(白) `sky` `mint` `night`… | 提示两条那种一行一张小卡：`"layout": "rows"`；草稿里绿底那一项 `checked: true` |
| AI 做 / 你做 两张对比卡 | `compare`，`items[{who,text,tone,revealAt,notes}]` | 每边自己的 `revealAt` |
| 条件表（标签 + 值，某行“还没确认”标黄） | `fields`，`items[{label,value,open}]`，`valuesAt`，`openAt` | 值在 `valuesAt` 露出，`open` 行在 `openAt` 标黄 |
| 表格（`.orders`） | `table`：`columns`、`rows`（最后一列可以是数字金额）、`unit`、`totalLabel` | 一行一行加合计：`countAt`（讲到这一句时开始数）+ `countEveryMs`（课件 `useCount` 的间隔）+ `sumLine` |
| `CopyBox` | `copy`，`label` + `text` | App 里一点就复制到剪贴板 |
| `useTypewriter` 打字 | `typewriter`：`label`、`typingStatus`、`doneStatus`、`text`、`marks`、`doneAt` | 讲到 `doneAt - 1` 句时边讲边打，`doneAt` 起整段 + 高亮 |
| 时间表、编号要点、普通列表 | `list`，`style`: `timeline` / `numbered` / `bullet`，`items[{term,text,emphasis}]` | 开饭那一行这种强调用 `emphasis` |
| 提醒框（`.data-note`） | `callout` | |
| 课件图片 | `image`：`src`（`assets/`、`images/`、`brand/` 下的 png/jpg/webp）、`alt`、`aspect` | App 经后端读图，不要外链 |
| 课堂提问（`usePractice` + 选项按钮） | `choice`：`practiceId`、`question`、`options[{label,outcome}]`、`retryText`、`doneText` | `outcome` 必须是讲稿里这道题有老师回话的结果（`correct` / `wrong:xxx` / `other`） |
| 人数格子那种跟着答对亮起的示意 | `people`，`practiceId`，`items[{label,self}]` | |
| 你来做的检查清单（打勾 / 没做到） | `checklist`：`practiceId`、`items[{id,text}]`、`notYetLabel`、`missedText`、`passedText`、`revealedText` | 每个 `id` 都要有 `wrong:<id>` 老师回话；四条全勾 = `correct` |
| 看了答案才换上的内容（“做好的计划”） | 任何块加 `"when": { "practiceId": "...", "answerShown": true }` | 平时显示的那一份写 `answerShown: false` |

课件里有表里没有的形态时：先在 App `nativeSlides.ts` + `SlideRenderer.tsx` 和本仓库 `check-native-slides.mjs` 加一种块（三处一起改、带测试），再转写；不要用近似块凑一个意思不同的画面。

## 4. 红线

- **字一律照抄** `src/slides.tsx` 和 `narration/script.json`，不改写、不补充、不编。`check-native-slides.mjs` 会核对每一段字都能在这两份文件里找到（数字可以写出来，如 `约 {durationMin} 分钟` → `约 20 分钟`）。
- 课件里用 `inLang(zh, en)` 的，只抄中文。
- 不写“示例 / 演示”等标签，不加课件里没有的说明。
- 每个练习都要有能答的块（`choice` 或 `checklist`），否则校验失败（老师会一直等）。

## 5. 检查与验收

1. `node scripts/check-native-slides.mjs` 通过。
2. `bun run build:classroom`（带 `CLASSROOM_RELEASE_ORIGIN` 等变量时同正式发布）通过：manifest 每页都有 `native`，和 `native/slides.json` 一致。
3. 抽查：对着网页课件（`bun run dev`）逐页看，每个块的露出时机和课件一致。
4. App 端：本地后端 + 本地课件（见 App 仓库 AGENTS.md §4）在模拟器上走一遍这一节。

## 6. 工作量（给并行转写的人）

一节 30 天课 8 页左右：读 `slides.tsx` + 写 `slides.json` 约 30–45 分钟，校验 + 网页逐页对照约 15 分钟。
新形态（表里没有的块）另算。按天分给不同的人并行做，互不冲突（每节课只改自己目录）。
