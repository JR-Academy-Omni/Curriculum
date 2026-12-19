# CCDV-F 模考 A、B

30 天课用的两套完整模考。模考 A 在第 28 天做，模考 B 在第 31 天做。

| 文件 | 题数 | 时长 | 单选 / 多选 | 新写 | 来自题库 | 难度 2 / 3 / 4 / 5 |
|---|---|---|---|---|---|---|
| `mock-a.json` | 70 | 120 分钟 | 64 / 6 | 46 | 24 | 5 / 40 / 24 / 1 |
| `mock-b.json` | 70 | 120 分钟 | 64 / 6 | 45 | 25 | 7 / 29 / 32 / 2 |

## 为什么没有阶段测

这门课的大纲里没有安排阶段测，30 天里只有每天的 5 道小测和两次模考，所以这里没有 `stage-dayNN.json`。

## 题数和域分布

题数、时长和八个域的权重来自官方考试指南 v1.1，记录在 [`../../SYLLABUS_OFFICIAL.md`](../../SYLLABUS_OFFICIAL.md)。70 题按权重取整：

| 域 | 官方权重 | 每套题数 |
|---|---|---|
| Agents and Workflows | 17% | 12 |
| Applications and Integration | 20% | 14 |
| Claude Code | 8% | 6 |
| Eval, Testing, and Debugging | 10% | 7 |
| Model Selection and Optimization | 12% | 8 |
| Prompt and Context Engineering | 15% | 10 |
| Security and Safety | 8% | 6 |
| Tools and MCP | 10% | 7 |

官方没写、由我们自己定的：多选题占几道（每套 6 道，题干都写明选几个）、各难度占几道。正式考试 70 题里有 10 题不计分，而且不标明是哪 10 题；这两套卷 70 题全部算对错，按域看正确率，不换算成官方量表分。

## 题目从哪来

- **新写的题**（`origin: "new"`）：按考纲的考点自己出题，依据的官方文档链接在 `references`。
- **题库题**（`origin: "question-bank"`）：选自 `skills-data/certification-quizzes/` 里我们自己出的 CCDV-F 题，原题 id 在 `bankQuestionId`。题干和答案没改，选项文字调过长短，逐个选项的解析是重写的。线上题库没有动。在考证匠里刷过题库的学员，可能见过其中一部分。
- 没有使用、翻译或改写官方样题。

两套卷之间、和每天课后的 150 道小测之间都没有重题。

## 每题的字段

字段名沿用题库格式，多出来的几项在这里说明。

| 字段 | 内容 |
|---|---|
| `id`、`order` | 唯一 id 和卷内顺序 |
| `type` | `single` 或 `multi` |
| `examDomain`、`objective` | 考试域和考点 |
| `difficulty` | 1–5 |
| `question`、`questionZh` | 英文题干（考试语言）和中文对照 |
| `options[]` | `value`、`label`、`labelZh`、`isCorrect`，`why` / `whyZh` 写这个选项为什么对或为什么错 |
| `correctAnswer` | 正确答案，多选按字母顺序连写，比如 `AC` |
| `explanationEn`、`explanation` | 整题解析，英文和中文 |
| `reviewDays` | 做错了回去看第几天 |
| `origin`、`bankQuestionId`、`references` | 来源 |

## 改完题要跑的检查

```bash
python3 ccdv-f-cert-pack/thirty-days/exams/validate.py
```

它查题数、域分布、id 唯一、答案和选项对得上、答案位置、正确项是不是总是最长，并把两套卷和 30 天的小测互相比一遍，列出意思接近的题，让人再看一眼。
