# 这个目录是「全栈班」

> 任何 AI / 协作者进这个目录，请先读这一段再动文件。

## 身份

- **课名**: AI全栈班（owner 2026-12-10 定名，不再带 AI Engineer）
- **旧称**: 全栈班 / AI Engineer 全栈班 / 全栈项目班；`public/outline.json` 的 `name` 目前还是「AI 全栈产品班 · 线下小班（AI Coding 带练）」
- **slug**: `web-code-bootcamp-or-learn-to-code-1`（**`-1` 后缀是历史原因，不是 typo，不要去掉**——slug 跟 production 完全对齐，去掉就 sync 不上）
- **Production trainingId**: `5b4c09298018453ddf51937f`
- **期数**: 一期一期滚动开课。当前招生是 31 期（2026-12-20 开课），30 期 2026-05-10 开课。当前期数以官网课程页为准（`jr-academy-web-zh/messages/{zh,en}/customFullStack.json`）

## 不要搞混的几门课

| 用户说 | ✅ 这是正确的 slug | ❌ 容易认错的 |
|---|---|---|
| **全栈班** | `web-code-bootcamp-or-learn-to-code-1`（**就是本目录**） | ❌ `ai-engineer-bootcamp`（那是纯 AI 技术课，12 周 Context Engineering / RAG / Agent / Fine-Tuning）<br>❌ `full-stack-developer-interview`（那是面试题班）|
| **AI Engineer 班** | `ai-engineer-bootcamp` | ❌ 本目录 |
| **全栈面试** / **手撕全栈** | `full-stack-developer-interview` | ❌ 本目录 |
| **编程入门班** | （目前不存在 `web-code-bootcamp-or-learn-to-code` 目录，prod trainingId `5b4b5ad403c44f38ca79e74b`）| ❌ 本目录 |

## 历史踩坑记录

- 2026-04-11 之前有人把「编程入门班」的 PRD/README 错放到这个目录。**已于 2026-05-04 清理**。如果再看到本目录里出现 `slug: web-code-bootcamp-or-learn-to-code`（不带 `-1`）、`trainingId: 5b4b5ad403c44f38ca79e74b`、`Course Code weba1801` 字样的 markdown 文档，那不是这门课的内容，需要再次清理或挪走。
- 多次会话里 AI 把"全栈班"误认为 `ai-engineer-bootcamp`。判断标准只有一个：看 `public/outline.json` 的 `slug` 是不是 `web-code-bootcamp-or-learn-to-code-1`；课名改过几次，不要用课名判断。

## 大纲现状（2026-12-19 核对 `public/outline.json`）

- 共 170 节课。前 3 个 phase 是教学阶段：Part 1 全栈基础和 AI Coding 上手（第 1–4 周）、Part 2 做出本期产品（第 5–8 周）、Part 3 上线、迭代和 Demo（第 9–11 周）；后面 9 个 phase 是录播自学库。
- 所有课的 `steps[]` 还是空的，另有 2 节没有 `description`。补内容时从这里开始。
- `src/` 里的招生 Slide 是旧版 M1–M10 模块结构，和现在的大纲不一致，改招生内容以大纲和官网课程页为准。

## 静态站结构

- `src/` — Slide Deck (React + framer-motion + inline styles)，25 张 slide 涵盖 M1-M10 模块概览 + Career + Pricing + FAQ
- `public/curriculum.html` — 静态大纲页
- `public/mp-article/` — 微信公众号文章
- `public/xhs-posters/` — 小红书海报
- `public/outline.json` — 课程大纲数据源
- `public/prod-state.json` — production sync 快照（2026-04-30）
- `public/backups/` — sync 前安全备份
