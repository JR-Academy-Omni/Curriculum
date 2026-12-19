# CLAUDE.md — curriculum

@AGENTS.md

## 课程内容怎么走

`{slug}/public/outline.json` 是每门课的唯一数据源：在这里改 → 本地预览 → 转成 `skills-data/training-outlines/{slug}.json` → Skills Data Manager（`localhost:5188/bootcamp`）看 diff → 同步生产。写生产前先备份并下载生产现状合并，见主仓库 `tools/skills-data-manager/AGENTS.md`。

| 要做的事 | 看哪里 |
|---|---|
| 改 outline 字段 | 主仓库 `tools/skills-data-manager/SCHEMA_REFERENCE.md`、本目录 `OUTLINE_JSON_FORMAT.md` |
| 设计大纲、排 lesson、找平台现有资源 | `.claude/rules/course-outline.md` |
| 课程营销文档、Marketing Dashboard | `.claude/rules/marketing-docs.md` |
| 流程和缺口 | `WORKFLOW.md`、`BOOTCAMP_AUTOMATION_STATUS.md`，各课自己的 `WORKFLOW.md` |

**只加不删**：不简化、不删除已有课程内容；有了更详细的版本，就用它扩写旧页面。

## 给运营和 Marketing 同事

直接用中文说要改什么就行，例如“把 AI Engineer 第 5 课的描述改成……”“帮我发布到线上”“最近一次部署成功了吗”。也可以用命令：`/list-pages` 看所有页面地址，`/update-page` 改内容，`/preview` 本地预览，`/deploy` 发布，`/check-deploy` 查发布状态，`/curriculum-review` 检查课程。改完要发布，线上才会更新。

## 技术

每门课是独立的 Vite + React 19 + TypeScript + framer-motion 应用，用 bun，样式写 inline；`public/` 下是纯 HTML + CSS 页面。最终都是静态文件，不引入别的框架、路由、状态管理、CSS-in-JS、UI 库或服务端，也不随意加 npm 包。

`public/pages.json` 由部署流程按 `outline.json` 的 `curriculumPages` 生成，不手改、不提交。

## 新增课程

### 强制规则 1：接入 `deploy.yml`

新增课程目录（哪怕只有 `public/outline.json`）要同时改 `.github/workflows/deploy.yml`：React 课加 Build 步骤，所有课在 Assemble output 加复制，index 页加卡片；`vite.config.ts` 的 `base` 设为 `/curriculum/<slug>/`。漏了线上就是 404，官网的大纲 iframe 也是空白。部署后确认 `https://jracademy.ai/curriculum/<slug>/` 能打开。

### 强制规则 2：登记到 `posters.html`

`posters.html` 是运营找海报的唯一入口。每门课至少一张海报，放在 `{slug}/public/` 或 `{slug}/public/posters/`，带 `<div id="poster">` 和“下载 PNG”按钮（参考 `ai-programming/public/poster-v3.html`），并在 “Bootcamp 课程海报” 区加卡片。没登记就算课程没做完。
