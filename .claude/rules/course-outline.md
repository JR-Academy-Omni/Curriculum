---
paths:
  - "**/outline.json"
  - "**/OUTLINE_JSON_FORMAT.md"
  - "**/WORKFLOW.md"
---

# 大纲和 lesson 的规则

## 每个 Lab、Learn 章节、Wiki 都是独立 lesson

大纲是一个 lesson 数组，直播、录播、图文、Lab、Quest 平级。被引用的 Lab、Learn 章节和 Wiki 必须在 `phases[].lessons[]` 里各占一个位置，紧跟对应的概念课，`code` 连续编号。**不塞进别的 lesson 的 `steps[]`、`labs[]` 或 `learns[]`**：学员在列表里会找不到，也没法单独记进度。

| 内容 | `type` | 关键字段 |
|---|---|---|
| 直播、Workshop | `Lesson` | `isLive: true` |
| 录播 | `Video` | — |
| 图文 | `Info` | — |
| 浏览器内 Lab | `InteractiveLab` | `isInteractiveLab: true`、`interactiveLabSlug`、`interactiveLabType`（prompt / llm / python / frontend / aws / azure / git），时长 20–45 分钟，描述“{类别} 实验：{标题}。在浏览器内完成实操练习，即时验证结果。” |
| Learn 章节 | `Information` | 标题“自学：…”，`learns: [{direction, slug}]` |
| Wiki | `Information` | 标题“参考：…”，`staticWikiSlugs: [slug]` |
| AI 带练、在学员自己电脑上做 | `Quest` | `quest` 对象，字段见 `OUTLINE_JSON_FORMAT.md`，`context` 最关键；同步时自动建 QuestGoal |

参考 `ai-engineer-bootcamp/public/outline.json`。

## 两个容易混的字段

- `lesson.description` → 后端 `description`：列表、大纲和 SEO 用的一两句话。
- `lesson.steps[]` → 后端 `learningMaterial.content`：学员看到的正式教学内容，上传时转成 Tiptap。description 写得再细，教学页也不会显示。

## 学习安排

围绕“学员掌握技能”设计，直播只是一种方式；每节课列出可用的资源和推荐顺序，不绑定具体哪天，Lab 由学员自己安排。

## 必须整合的 JR 平台现有资源

能复用就复用：Prompt Lab `/study-center?tab=learn&mode=prompt-lab`、Vibe Coding `/learn/vibe-coding/hub`、AI 学习方向 `/learn/*`、Roadmap `/roadmaps`、视频 `/videos`、Wiki `/wiki`、免费资源 `/free-resources`、模拟面试 `/job-interview`、职业规划 `/study/career-planning`、AI 简历 `/study-center?tab=jobpin-ai`。
