# AI 课堂：AI 老师带着上的一节正式课（Talk Deck 课堂版）

**叫法**：给学员和团队都叫 **AI 课堂**。owner 说“做一节 AI 课堂课”就是用本文做一节课；说“改 AI 课堂”是改网站上的课堂外壳（`ClassroomMode`）。

**整节课的流程**（读课 → 教学设计 → 像人说话的讲稿 → 自动检查 → 课件 → 练习与讲评 → 小测 → 上一遍课 → 配音发布）在 [`../../ai-classroom-course/SKILL.md`](../../ai-classroom-course/SKILL.md)；本文只讲课件和课堂桥接的技术做法。

普通 Talk Deck 是老师自己翻页讲。课堂版是同一个 React deck，嵌进网站的 AI 课堂（`jr-academy-web-zh` 的 `ClassroomMode`），由小花老师按讲稿讲：课件随讲解逐步展开，课中会提问、会停下来等学员写，按学员的错讲评，下课给小结和作业。

**参考成品**：`lessons/sql-l01-classroom/`（SQL 数据分析入门 · 第 1 课 · 第一条 SQL 查询，9 页、约 10 分钟、1 次课堂提问、1 道随堂练习）。新课先读它，再照本文做。

旧的坐标式一键生成（`classroom-deck-builder`）已于 2026-12-04 删除，不要再用固定坐标拼课件。

## 1. 什么样才算"正式上课"

学员能感到下面七点，缺一点就不算做完：

| 学员看到的 | 课件里怎么做 |
|---|---|
| 知道这节课在哪一步 | 每页标 `phase`（开场 / 讲解 / 提问 / 演示 / 你来做 / 小结），课堂顶栏按环节显示进度，不按页码 |
| 老师在讲，画面跟着讲 | 每页按讲稿分段逐步出现：讲到哪一句，就出现哪一块（见 §4 `useStep`） |
| 老师会问我 | 至少一次课堂提问（`choice`），答错有针对性的讲评 |
| 老师会示范 | 至少一页老师现场演示：代码逐字打出来，再真的运行 |
| 老师等我做 | 至少一道随堂练习，老师停下来等，程序判对错，按错法讲评，做对才往下 |
| 讲评讲到点上 | 每种常见错法一条讲评，不是只有"对 / 不对" |
| 下课先小测 | `summary.quiz`：5 道选择题，只考这节课讲过的内容，答完马上看对错和解析；之后是小结卡（学会的 3 点、随堂表现、小测得分和答错的题、本节笔记、下节课）。不布置课后作业 |
| 能记笔记 | 课堂外壳自带：「记一笔」（快捷键 N）记在当前页，可附上老师这句话，存进学习空间「我的笔记」；新课不用做 |

一节课控制在 8–15 分钟，每讲 90 秒左右要有一次互动。

## 2. 文件结构

```
lessons/{slug}/
  narration/script.json     ← 唯一内容来源：讲稿、环节、练习讲评、小结、作业
  classroom.config.ts       ← 把 script.json 变成课堂动作，不写内容
  src/App.tsx               ← 1600×900 画布缩放；所有页同时挂载（隐藏），翻页不丢学员草稿
  src/classroomBridge.ts    ← 与课堂外壳的消息通道（照抄参考成品）
  src/lessonContext.ts      ← useLesson / useStep（照抄参考成品）
  src/appMode.css + src/phoneLayout.ts ← 照抄参考成品即可，不用为手机写样式：手机上（网页和 App）都是同一张 16:9 页面整页等比缩小，不重新排版（Owner 2026-12-15）
  src/slides.tsx           ← 每页一个组件，data-slide = 页 id
  src/styles.css + src/styles/jr-craft-tokens.css + src/fonts/
  public/images/            ← Codex 生成的氛围图（见 §6）
  public/brand/             ← logo，只从 jr-academy-brand/assets/logo/ 复制
  scripts/build-local-classroom-fixture.mjs ← 生成本地预览用的 local-classroom.json
  vite.config.ts            ← base = /curriculum/lessons/{slug}/，构建时产出课堂清单
```

页数少的课可以把各页放在一个 `slides.tsx`；页数多时按 Talk Deck 主规则一页一个文件。

## 3. 讲稿 `narration/script.json`

先写讲稿，再做课件。讲稿就是老师要说的话：短句、口语、有提问，不念课件上的字。

```jsonc
{
  "schemaVersion": 2,
  "course": "SQL 数据分析入门",
  "lesson": "第 1 课 · 第一条 SQL 查询",
  "durationMin": 10,
  "voice": { "provider": "elevenlabs", "speaker": "default" },
  "voiceStatus": "script-only",          // 配音授权并生成后才改
  "summary": {
    "takeaways": ["…", "…", "…"],
    "quiz": [                                // 5 道，中英两份：question/label 英文 + questionZh/labelZh 中文，explanation 中文 + explanationEn 英文
      {
        "id": "q3-web-rows",
        "slideId": "where",                  // 讲这道题内容的那一页；答错时可以回到这页
        "question": "How many rows does this query return?\n\nSELECT order_id FROM orders WHERE channel = 'Web';",
        "options": [{ "id": "a", "label": "2" }, { "id": "b", "label": "3" }, { "id": "c", "label": "4" }, { "id": "d", "label": "6" }],
        "answer": "b",
        "explanation": "channel 是 Web 的有 101、103、104 三行……"
      }
    ],
    "next": "第 2 课 · 排序与汇总：ORDER BY、COUNT、SUM、GROUP BY"
  },
  "sections": [
    {
      "id": "where", "title": "WHERE 挑行", "phase": "讲解",
      "segments": [
        { "id": "where-01", "text": "…" },   // 每段对应页面上新出现的一块
        { "id": "where-02", "text": "…" }
      ]
    },
    {
      "id": "practice", "title": "你来写", "phase": "你来做",
      "segments": [{ "id": "practice-01", "text": "轮到你了……写好按运行，我等你。" }],
      "practice": {
        "id": "web-paid-orders",
        "kind": "sql",                        // sql | choice
        "feedback": {
          "correct": { "text": "完全正确！……" },
          "wrong:missing-status": { "text": "结果里多了 103……" },
          "wrong:or": { "text": "……" },
          "error": { "text": "这条 SQL 没跑起来……" },
          "other": { "text": "结果还不对，再对照一下原表……" },   // 必填兜底
          "revealed": { "text": "我们一起看答案……" }              // 必填：学员点"看答案"后
        }
      }
    }
  ]
}
```

规则：
- `segments[].id` 用 `{页id}-NN`，从 01 起连续编号。页面靠这个编号决定显示到第几块。
- 课堂提问和练习的题干、选项用英文；讲解、讲评保持中文。下课小测中英两份都写，课堂按网站语言显示（Owner 2026-12-05 定，30 天入门这类中文入门课看到中文题）。
- 小测固定 5 道：每道只考这节课讲过的一个点，覆盖每个讲解页，至少一道要读表或读代码算结果；不出课上没讲的内容，不和课堂提问重复。题干里要给代码时，空一行再写代码，课堂会单独排成代码块。
- 讲稿最后一段说清楚“下课前有五道小题”，不要再提“作业”。
- 讲评按"判题程序能区分的错法"写，一种错法一条。列不全的归 `other`。
- 只有 `correct` 和 `revealed` 之后课堂才往下走；其他结果讲评完继续等。

## 4. 课件页怎么写

- 画布 1600×900，绝对 px，JR Craft token（`--jc-*`），圆角卡片、软阴影；不用黑边硬阴影、不写死 hex。
- **随讲解逐步出现**：`const step = useStep("where")`，`step >= 1` 时显示第二块。课堂外直接打开课件（复习模式）时 `step` 为无穷大，整页都显示。
- **一页只讲一件事**。放不下就拆页，不缩字号。完整解释放讲稿里，页面只放关键词、表格、关系图、结论。
- 讲 SQL、代码、数据时用真实组件：原始表、结果表、代码框、编辑器。被筛掉的行灰掉，留下的行高亮，让学员看到"为什么"。
- **老师演示页**：`step` 到了就逐字打出代码，下一步真的运行并显示结果。不要放截图。
- **随堂练习页**：
  - 编辑器 + 运行按钮 + ⌘/Ctrl+Enter；题目卡写清要返回什么。
  - 运行后在本地判题（SQL 用 `sql.js` 在浏览器里跑，每次新建库），算出结果，判断属于哪种错法，用 `reportPractice(practiceId, outcome)` 告诉课堂。
  - 页面上只给一行短提示（"多了已取消的 103，小花老师在帮你看"），完整讲评由老师说。
  - 收到 `revealed` 时把标准答案填进编辑器并运行。
- **课堂提问页**：选项按钮，选错报 `wrong:{原因}`，选对报 `correct`。

判题全部用确定性程序，不调用模型。参考 `src/sql.ts` 的 `gradeWebPaid`：比较返回的 `order_id` 集合和标准答案，再和几种已知错法的结果集比对。

## 5. 课堂外壳做了什么（已在 web-zh，新课不用改）

`jr-academy-web-zh/src/components/Quest/modes/ClassroomMode/`：
- 顶栏：课程名、课名、按环节的进度、时长、讲义、全屏。
- 右栏：老师照片、名字、当前状态（正在讲解 / 在等你写完 / 正在看你的答案 / 正在回答你的问题），可以举手提问（回答按 Markdown 渲染）。
- 课件下方一行字幕；底部是上课式控制：开始 / 暂停、重听这段、我懂了下一段；练习中做过一次后出现"看答案"。
- 引擎遇到 `practice` 动作就停下等待，收到结果后说对应讲评。
- 下课先做 5 道小测（一题一题做，选了马上显示对错和解析，可以先跳过），再出小结卡：今天学会的、随堂表现（一次做对 / 第 N 次做对 / 看了答案）、小测得分和答错的题（每题可回到讲它的那页）、本节笔记（下载 Markdown、在学习空间查看）、下节课。
- 笔记：「记一笔」或 N 打开笔记抽屉，老师接着讲；笔记标上当前页，可附老师这句话。Quest 课存成 lesson 笔记，证书章节课存进章节笔记。
- 小结与小测的内容由 `classroom.config.ts` 的 `lesson` 写进发布清单（`manifest.json` 的 `lesson`），网站校验每道题的答案在选项里、`slideId` 是真实的页。

消息协议（`SceneStage/ReactDeckRenderer/contract.ts`）：外壳发 `JR_CLASSROOM_PRACTICE {practiceId, state: waiting|revealed}`；课件回 `JR_DECK_PRACTICE_RESULT {practiceId, outcome, attempt}`，`outcome` 为 `correct | error | other | revealed | wrong:{原因}`。

## 6. 配图：用 Codex 生成，不用代码画

只在封面和一两页讲概念的地方用氛围图。要求：无文字、无 logo、无人物，JR Craft 五色，暖白底。

```bash
mkdir -p $TMP/codex-img && cd $TMP/codex-img   # 把提示词写进 prompt.txt，说明文件名和比例
zsh -lic "codex exec --skip-git-repo-check -s workspace-write -C $TMP/codex-img \"\$(cat prompt.txt)\" < /dev/null"
```

- 必须加 `< /dev/null`，否则 codex 会卡在等输入。
- 用的是订阅会话的内置生图，不调用付费 API。如果 Codex 提示要设置 `OPENAI_API_KEY`，说明它想走 API，停下，不要提供 key。
- 生成后逐张看：有文字、伪 logo、变形就重生成。
- 用 `sips -s format jpeg -s formatOptions 82 -Z 1600` 压成 jpg 放进 `public/images/`（参考成品每张约 130 KB）。

## 7. 老师

- 名字固定小花老师；照片用品牌虚拟主讲人 `jr-academy-brand/assets/virtual-presenter/`（AI 生成的虚构形象）。不给她编真实姓名、学历、履历。
- 不做数字人、不做会动的卡通老师。"在场感"靠状态、等待和讲评。
- 正式配音只用 ElevenLabs，走后端 `TtsService`，需 owner 授权和费用估算；没授权时 `voiceStatus` 保持 `script-only`，课堂按阅读时长推进并显示字幕。

## 8. 本地预览和验收

```bash
cd lessons/{slug}
bun install
node scripts/build-local-classroom-fixture.mjs        # 产出 public/local-classroom.json
npx vite --port 4174 --host 127.0.0.1 --strictPort
# 另开：web-zh 的 dev server，打开 http://localhost:8000/dev/classroom/ccdv-f
# （该本地预览页读取 127.0.0.1:4174/local-classroom.json，不新增 dev 路由）
```

验收要真的上一遍课，不只是打开：
1. 桌面 1440×900、手机竖屏 390×844（课件仍是 16:9，整页缩小）各截图，截图放仓库根 `tmp/`，不放 `docs/`。
2. 每个环节都走到：课堂提问答错一次再答对；随堂练习每种错法至少触发一种，最后做对；试一次"看答案"；试"重听这段"和"我懂了下一段"；记一条笔记；做完 5 道小测（故意错一道）；走到小结卡，核对随堂表现、小测得分、答错的题和笔记数与实际一致。
3. 检查：没有文字溢出或被裁；字幕不盖住课件；老师状态和实际一致；页面上没有"示例 / 演示 / 测试"之类字样。
4. web-zh 只跑课堂相关的定向测试：`npx jest src/__tests__/components/Quest/ClassroomMode src/__tests__/classroom`。不跑全量 lint、type-check、build。

## 9. 登记与发布

和普通 Talk Deck 一样：登记 `curriculum/lessons.html`（未部署写 Local / Draft）、记 `CHANGELOG.md`，提交、推送、部署都按 owner 当次授权执行。课堂要在网站上真正开课，还需要把课件发布到 `jracademy.ai/curriculum/lessons/{slug}/`，并在 web-zh 绑定到对应课程或章节入口。
