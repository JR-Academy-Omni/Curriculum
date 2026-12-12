## 官网域名规则（Owner 2026-11-10）

现行官网为 `https://jracademy.ai`，Admin 为 `https://admin.jracademy.ai`。新写及修订的官网、课程、文章、分享、canonical 和操作文档链接统一使用新域名，保持既有路径与参数。主业务 API 继续使用 `https://api.jiangren.com.au`；不得机械替换 API、网关、邮件、视频或静态资源服务地址。旧官网仅作为跳转来源、兼容配置或带日期的历史证据，不再作为新增前端链接的默认值。Curriculum 继续禁止抓取与索引，不进入 sitemap，不接 GA/GA4/GTM。本规则不授权修改运行配置、部署或外部平台操作。

# CLAUDE.md

## Owner 硬规则：Curriculum 不接入 GA，禁止爬虫抓取和索引（2026-10-26）

- Curriculum 是课件与教学资料区，不是 SEO 获客页；适用于 `/curriculum`、`/curriculum/*`、目录、课件、独立构建产物及兼容旧域名入口。即使主站以后正式开放索引，本规则仍独立生效。
- Curriculum 不需要 GA / GA4 / GTM，不新增或恢复埋点，不因缺少 measurement ID、page_view 或 GA 数据而报故障，不再将 Curriculum 统计覆盖列为缺口。已有注入脚本或历史 GA 方案不能覆盖本规则；后续相关代码修改应移除 Curriculum 注入，不得扩大主站追踪到课件。
- 禁止爬虫抓取：由各服务域名根目录 `robots.txt` 明确禁止 `/curriculum` 及 `/curriculum/`；有独立课件域名时，该域名根 `robots.txt` 应禁止全站。不能用课件子目录内的 robots.txt 代替域名根规则。
- 禁止搜索索引：页面及错误响应保持 `X-Robots-Tag: noindex, nofollow`，HTML 同步保留 robots / googlebot 的 noindex,nofollow；不能只依赖主站临时预上线响应头，也不能把 robots.txt 的抓取禁止当作已完成去索引。
- 不进入公开 sitemap，不提交索引请求、不为课件申请收录。监控只核对根 robots 禁抓、noindex 响应／页面标签和 sitemap 排除；禁止把没有搜索流量或 GA 数据解释为失败。
- robots 与 noindex 约束遵守规则的爬虫，不是访问控制；不得声称可以阻止所有恶意抓取。若需阻止未授权访问，另行按明确需求落实鉴权／访问控制。
- 此规则记录不代表线上配置已修改或验收，不授权提交、推送、CI/CD 或部署；未落实的禁止抓取项须如实标记待修复。

## 制作 PPT / 网页课件：必须使用 Talk Deck

本仓库的课程 PPT、讲座、公开课和课程解读会默认制作成网页 Slide Deck。**使用 `/talk-deck`，制作或修改前完整读取 [Talk Deck Skill](.claude/skills/talk-deck/SKILL.md)**；不要把创建完整 Bootcamp 的 `bootcamp-curriculum-creator` 当成单节 PPT 的制作入口。

- 从 `lessons/_template/` 创建新课件，遵循 Skill 的 PRD、React SlideEngine、品牌和验证流程。
- **[lessons.html](lessons.html) 是全部课件的默认总目录（Owner 2026-12-12）**：查课件先看它，`lessons/` 下每一份都必须记录在内。30 天系列用 `python3 scripts/build-lesson-series.py` 生成；提交前跑 `python3 scripts/check-talk-decks.py --coverage`，有漏登记就补齐。
- 每份独立课件必须在同一次修改中登记 [lessons.html](lessons.html)，写清课次、标题、讲师、时长、页数、课程映射、入口和资料链接，同步 `CHANGELOG.md`。
- 发布时同步课件与目录；发布后从 [线上 Lesson 列表](https://jracademy.ai/curriculum/lessons.html) 打开课件核验，再标记已部署。未发布修订写 Local / 待部署，旧版按实际状态保留。
- 用户要求不部署时，只完成授权的更新、验证、commit / push；push 使用非 main 分支，因为 push main 会触发生产部署。不得自动合入 main 或调用发布。
- 所有 PPT、讲座、课程课件和演示稿必须先制作 HTML 在线版，统一使用 Talk Deck；禁止生成或交付 `.pptx`，不得推荐或转交 Canva 作为替代。PDF 仅从已验证的同一 HTML 打印生成。完整 Bootcamp 的大纲管理另用课程管理 Skills。


This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## 核心定位：AI 驱动课程管理的内容创作区

**curriculum/ 是所有 Bootcamp 课程内容的 source of truth。** Claude AI 是课程的主要创建者和管理者。

### 为什么用 AI 管理课程

1. **Production 数据质量差** — 之前人工创建的课程描述粗糙、内容不完整
2. **人工调整大纲难度大** — 重新排列 lesson 顺序、拆分合并课时，人工操作复杂易错
3. **AI 能整合平台资源** — Claude 自动匹配并绑定已有的 Lab、Wiki、Learn 章节、Roadmap 等，课程质量大幅提升
4. **自动化全链路** — 从创建到同步全部由 AI 完成，人只做最终确认

### 完整工作流

```
Step 1: Claude 在 curriculum/{bootcamp}/ 创建/修改课程内容
        - outline.json = 唯一数据源
        - 静态 HTML 页面 = 对外展示 + 内部参考
        ↓
Step 2: 本地预览确认（python3 -m http.server）
        ↓
Step 3: 转为 JSON → skills-data/training-outlines/{bootcamp}.json
        ↓
Step 4: Skills Data Manager (localhost:5188/bootcamp) Check Diff 对比
        ↓
Step 5: 确认无误 → Sync 同步到 production
```

### 相关 Skills（批量管理课程）

| Skill | 用途 |
|-------|------|
| `/bootcamp-curriculum-creator` | 从零创建完整 Bootcamp（市场调研→大纲→内容→页面） |
| `/bootcamp-sync` | 从 curriculum/ 同步到 production |
| `/curriculum-review` | 审查课程大纲完整性 |
| `/lesson-design` | 设计单节 Lesson |
| `/expand-outline` | 简单大纲扩展为完整课程 |

### 相关工具和文档

| 文件 | 说明 |
|------|------|
| `tools/skills-data-manager/SCHEMA_REFERENCE.md` | **🔑 Training/Program/Lesson schema 权威参考（改任何字段前必读）** — 标注了每个字段能不能本地同步、要不要 admin 操作 |
| `curriculum/OUTLINE_JSON_FORMAT.md` | **outline.json 格式规范（核心数据格式）** |
| `curriculum/WORKFLOW.md` | **通用工作流（所有 Bootcamp 适用，含后端数据模型）** |
| `curriculum/BOOTCAMP_AUTOMATION_STATUS.md` | **全局状态 & 缺口分析（必读）** |
| `tools/skills-data-manager/` | 同步操作台（localhost:5188） |
| `tools/skills-data-manager/BOOTCAMP_GUIDE.md` | Bootcamp 开发踩坑指南 |

---

## 给运营 / Marketing 同事的快速指南

你不需要懂代码！直接用中文告诉 Claude 你想做什么就行。以下是你最常用的命令：

### 常用命令（输入后回车即可）

| 命令 | 作用 | 例子 |
|------|------|------|
| `/list-pages` | 查看所有页面地址 | 直接输入即可 |
| `/update-page` | 修改页面内容 | `/update-page ai-adoption phase2 把第3课标题改成"AI写商业计划书"` |
| `/deploy` | 发布到线上 | `/deploy 更新了课程内容` |
| `/preview` | 本地预览 | `/preview ai-adoption-bootcamp` |
| `/check-deploy` | 检查发布状态 | 直接输入即可 |
| `/curriculum-review` | 审查课程完整性 | `/curriculum-review ai-adoption-bootcamp` |

### 用自然语言也行

你也可以直接用中文描述需求，不用记命令：

- "帮我看一下 AI Adoption 的 Phase 2 页面"
- "把 AI Engineer 课程大纲里第5课的描述改成xxx"
- "在 Phase 3 加一节新课，主题是 AI 做数据分析"
- "帮我发布到线上"
- "最近一次部署成功了吗？"
- "所有课程页面的网址是什么？"

### 注意事项

- 改完内容后记得用 `/deploy` 发布，否则线上看不到
- 发布后等 2-3 分钟线上才会更新
- 如果不确定改对没有，先用 `/preview` 本地看看
- **不要删除已有内容**，只加不减

---

## 🚨 Marketing 内容文件结构（被 Marketing Dashboard 实时拉取）

每门课的 marketing planning / runtime output **都直接落盘**到 `curriculum/{slug}/`，admin.jracademy.ai/marketing-dashboard 通过 GitHub raw API 实时读 main 分支。**没 commit + push 的修改 prod 看不见。**

### 12 个核心 md（被 dashboard 12 个静态 tab 渲染）

```
curriculum/{slug}/
├── DESIGN.md                            # 课程设计 / 卖点
├── PERSONAS.md                          # 目标用户画像（target-user-persona-mapper 产出）
├── PERSONAS-INIT-REPORT.md              # persona 首次生成的 audit 报告
├── FUNNEL_PLAN.md                       # 付费漏斗（course-funnel-architect 产出）
├── PROMOTION_PLAN.md                    # 推广计划（course-promotion-architect 产出）
├── MARKETING_WORKFLOW_MASTER.md         # marketing 总编排
├── EXECUTION_TIMELINE.md                # T-30 → D+30 执行时间轴
├── MARKETING_WORKFLOW_GAP_AUDIT.md      # 缺口审计
├── AUDIT_LOG.md                         # 课程体检日志
└── sops/
    ├── STUDENT_OUTPUT_COLLECTION_SOP.md
    ├── COHORT_GROUP_OPERATIONS_SOP.md
    └── ALUMNI_NURTURE_LOOP.md
```

### Agent outputs（动态 tab — `🤖 AGENT·XXX`）

```
curriculum/{slug}/agent-outputs/
├── AGENT_PERSONA_VALIDATE.md            # 由 marketing-agents-runtime/{slug}/run.sh sync 过来
├── AGENT_XHS_TOPICS.md
├── AGENT_XHS_03_REVIEW.md
└── AGENT_XHS_04_DISPATCHED.md
```

源在父 monorepo `marketing-agents-runtime/{slug}/outputs/`，`run.sh sync_to_dashboard()` 复制过来落 curriculum git。

### 不在 curriculum/ 里的 marketing 数据

| 数据 | 位置 | 为什么 |
|------|------|--------|
| `STATE.json`（agent runtime 状态） | 父 monorepo `marketing-agents-runtime/{slug}/STATE.json` | Bitbucket private，**只 local dev 可见**，prod dashboard 显示"未生成" |
| 提示词 prompts | 各 skill 自己的 `.claude/skills/{name}/SKILL.md` | skill 系统管，不在课程目录 |

### 一致性铁律

- 当前完整度对照：dashboard sidebar 4 状态点 = `PERSONAS / FUNNEL_PLAN / PROMOTION_PLAN / AUDIT_LOG`
- 32 课目前只有 **ai-programming** 4/4 完整，其它课多数只有 `DESIGN.md`
- 加新 marketing skill 时，输出 md 文件名要么进 12 静态列表（要更新 `jr-academy-admin/src/pages/MarketingDashboard/data/courseNames.ts` 的 `STATIC_DOCS`），要么落 `agent-outputs/`（自动作为动态 tab 出现，文件名 `AGENT_*.md`）

---

## 🚨 Lesson 两个内容字段的区别

后端 Lesson Schema (`jr-academy/src/models/lesson.schema.ts`) 有两个容易混淆的内容字段：

| | `description` | `learningMaterial.content` |
|---|---|---|
| **用途** | 对外销售/列表展示的短文案 | 学生端看到的正式教学内容 |
| **展示位置** | 课程列表页、大纲页、SEO | 学生端课程详情页 |
| **内容格式** | 纯文本，1-2 句话 | Tiptap JSON/HTML 富文本（Notion 模式编辑） |
| **编辑方式** | Admin 表单 | Admin Tiptap 编辑器 |
| **举例** | "学会打开浏览器、用搜索引擎" | 完整操作步骤、截图、代码、知识点 |

**outline.json 中的映射：**
- `lesson.description` → 对应后端 `description`（销售短文案）
- `lesson.steps[]` → 对应后端 `learningMaterial.content`（需要转成 Tiptap 格式上传）

**绝对不要把这两个搞混。** description 写得再详细也不会出现在学生端教学页面。

---

## 🚨 Lesson Deck / PPT 必须登记到 lessons.html

每次新增、重做、迁移或显著更新单节课 deck / PPT，必须在同一次修改里更新：

- `curriculum/lessons.html`

适用范围：
- `curriculum/lessons/{slug}/` 下的 React SlideEngine / Slidev / Static HTML deck
- `{bootcamp}/public/lesson*.html` 这类单节课 deck
- 公开讲座 deck、课程解读会 deck、内部培训 deck

登记卡片必须包含：
1. 标题与定位
2. Deck 形态 / 技术栈
3. 讲师、预计时长、slide 数
4. 跨课复用映射
5. 打开 slides 的入口链接
6. 源码、PRD 或 runsheet 链接（如果存在）

执行规则：
- 新 deck 不允许只创建在目录里却不登记；否则之后根本找不到。
- 替换旧 deck 时，旧卡片先标 `Legacy`，不要直接删除，除非用户明确要求清理。
- 尚未部署也要登记，但状态必须标清楚（Draft / Local / 已部署）。
- Final 前确认入口路径本地存在；React/Vite/Slidev deck 跑对应 `build`。
- 有实际修改时同步更新根目录 `CHANGELOG.md`。

---

## What This Repo Is

Static curriculum site for JR Academy bootcamps. Each bootcamp is a standalone Vite + React 19 + TypeScript app that builds to static HTML. The site is served at `jracademy.ai/curriculum/`.

Currently contains:
- **ai-adoption-bootcamp/** — AI Adoption Specialist Bootcamp (8-week, for business professionals)
- **ai-engineer-bootcamp/** — AI Engineer Bootcamp (12-week, for developers)
- **ai-essentials-bootcamp/** — AI Essentials Bootcamp (4-week, introductory)

Each bootcamp has two parts:
1. **Slide Deck** — React app with `SlideEngine` (interactive presentation at `slides.html` or `index.html`)
2. **Static HTML pages** — Curriculum overview, phase details, internal docs (in `public/`)

---

## 🚨 CRITICAL: Technology Standards

### 核心原则：保持极简

这个项目追求**最小技术栈**，拒绝复杂框架。所有内容最终输出为**纯静态文件**（HTML/CSS/JS），不需要服务端渲染、路由、状态管理等。

### 允许使用的技术

| 技术 | 用途 | 版本 |
|------|------|------|
| **Vite** | 构建工具、Dev Server | 8.x |
| **React 19** | Slide Deck 交互组件 | 19.x |
| **TypeScript** | 类型安全 | 5.9.x |
| **framer-motion** | Slide 动画 | 12.x |
| **Inline styles** | 所有样式（Slide Deck） | — |
| **Plain CSS** | 静态 HTML 页面（`public/styles.css`） | — |
| **bun** | 包管理器 + 运行时 | latest |

### 🔴 禁止使用的技术

| 禁止 | 原因 |
|------|------|
| **Next.js** | 过度复杂，这是纯静态站不需要 SSR/SSG 框架 |
| **Nuxt / Remix / Astro** | 同上，不需要任何全栈框架 |
| **React Router** | 不需要客户端路由，每个页面是独立 HTML 文件 |
| **Redux / Zustand / Jotai** | 不需要状态管理，Slide Deck 状态在 SlideEngine 内部管理 |
| **styled-components / Emotion** | Slide Deck 只用 inline style，HTML 页面用 plain CSS |
| **Tailwind CSS** | 不用 utility class 方案，inline style 更直接 |
| **CSS Modules** | 不需要 CSS 模块化 |
| **Material UI / Ant Design / Chakra** | 不用任何 UI 组件库 |
| **Axios / SWR / React Query** | 不需要数据请求库，这是纯静态内容 |
| **任何 CSS-in-JS 库** | 只用 inline style |
| **任何 ORM / 数据库** | 这是纯静态站 |
| **任何 Node.js 服务端框架** | 这是纯静态站 |

### 为什么这么严格？

1. **纯静态输出** — 最终部署的是 HTML/CSS/JS 文件，nginx 直接 serve，没有任何服务端
2. **最小依赖** — 每个 bootcamp 只有 5 个依赖（react, react-dom, framer-motion + 3 devDeps）
3. **快速构建** — `bun run build` 几秒完成，没有复杂的打包配置
4. **任何人都能维护** — 不需要理解框架概念（SSR、hydration、middleware 等）
5. **零运行时成本** — 没有服务端开销，纯 CDN 可部署

---

## Commands

```bash
# Dev — run from inside a bootcamp directory
cd ai-adoption-bootcamp  # or ai-engineer-bootcamp
bun install
bun run dev              # http://localhost:5173/

# Build
bun run build            # runs tsc -b && vite build → outputs to dist/

# Preview production build
bun run preview
```

There are no tests or linting configured.

## Deployment

Push to `main` triggers GitHub Actions (`.github/workflows/deploy.yml`):
1. Builds each bootcamp with bun
2. Assembles all `dist/` + `public/` files into `_site/`
3. Auto-generates `pages.json` from each `outline.json`'s `curriculumPages` field
4. Generates an index page at `_site/index.html`
5. SCPs to nginx server at `/var/www/static/curriculum/`

Requires GitHub Secrets: `SERVER_HOST`, `SERVER_USER`, `SSH_PRIVATE_KEY`.

### pages.json (auto-generated, do NOT commit)

Each bootcamp's `public/pages.json` is **auto-generated by the deploy workflow** from the `curriculumPages` field in `outline.json`. It tells the frontend iframe which HTML pages to list.

```json
{
  "pages": ["curriculum.html", "phase1.html", "phase2.html", ...],
  "defaultPage": "curriculum.html"
}
```

To control which pages appear: edit `curriculumPages` in `outline.json`, not `pages.json` directly. The file is git-untracked by design.

## Adding a New Bootcamp

### 🚨 强制规则 1：新课目录 → 必须接入 deploy.yml

**只要在 `curriculum/` 下新增一个课程目录（哪怕只有 `public/outline.json` 一个文件），就必须同步更新 `.github/workflows/deploy.yml` 的 Assemble 步骤**，否则：

- 部署跳过这个目录 → 线上 `/curriculum/<slug>/` 永远是 404
- Frontend 前端组件（`IntroduceSyllabus` 等）拿不到 `pages.json` → "📋 详细课程大纲" iframe 显示空白
- `outline.json` 改了也不会生效，因为根本没部署到服务器
- 后面的人需要靠翻历史工单才能发现这个坑

**验收标准**: 新增课程的 PR 必须同时修改 `deploy.yml`，且部署成功后 `curl https://jracademy.ai/curriculum/<slug>/` 能拿到正确响应。

### 🔴 强制规则 2: 新课必须注册到 `curriculum/posters.html`

**`curriculum/posters.html` 是统一的"课程海报中心"**，运营/Marketing 从这里找所有 Bootcamp 的海报。任何新课程：

- 至少要有 1 张宣传海报（放在 `{slug}/public/` 或 `{slug}/public/posters/`）
- **必须** 在 `curriculum/posters.html` 的 "Bootcamp 课程海报" section 加入新卡片，链接到该课程的海报页/集
- 海报本身必须包含 `<div id="poster">` + 「⬇ 下载 PNG」浮动按钮（html2canvas）—— 参考 `ai-programming/public/poster-v3.html` 或 `ai-engineer-bootcamp/public/posters/poster-v1.html`

**没在 posters.html 注册 = 课程未完成**。线上 https://jracademy.ai/curriculum/posters.html 看不到 = Marketing 找不到 = 不存在。

### 步骤

1. 在 `curriculum/` 下创建课程目录（至少要有 `public/outline.json`）
2. 如果是 React SlideDeck 课程，还需要：
   - 复制一个已有 bootcamp 作为模板
   - 更新 `vite.config.ts` — 设置 `base: '/curriculum/<new-name>/'`
   - 在 `deploy.yml` 里加一个 `Build <new-name>` 步骤
3. **🔴 必做**：在 `deploy.yml` 的 "Assemble output" 步骤里加 cp 块 —— 纯静态 HTML 课程用 `cp -r <slug>/public/* _site/<slug>/` 最简单；混合 React + 静态 HTML 的课程参考 `ai-adoption-bootcamp` / `ai-engineer-bootcamp` 的逐文件 cp 模式
4. **🔴 必做**：在 `outline.json` 里填好 `curriculumPages` 字段（pages + defaultPage），Generate pages.json 步骤会自动据此生成 `pages.json` 供前端 iframe 使用
5. 在 `deploy.yml` 里的 index page HTML 加一张卡片链接到这个课程（方便 `/curriculum/` 首页导航）
6. push 后用 `gh run watch` 确认 Assemble / Generate pages.json 两个步骤都有处理到这个 slug

---

## Architecture & Conventions

### Slide Deck (React)

- **Stack**: React 19 + framer-motion + inline styles only (no CSS files, no styled-components, no UI libraries)
- **Design system**: Neo-Brutalism — black 3px borders, offset `box-shadow: 6px 6px 0 #000`, hover removes shadow + translates
- **Shared UI**: `src/components/ui.tsx` — `Slide`, `Card`, `CardSm`, `Title`, `Highlight`, `Grid`, `Stagger`, etc.
- **Theme**: `src/styles/theme.ts` — colors, fonts, shared constants
- **Slide naming**: `S01_Cover.tsx`, `S02_Problem.tsx` — two-digit prefix + descriptive name
- **Fonts**: Bricolage Grotesque (headings), DM Sans (body), Space Mono (data/labels), Noto Sans SC (Chinese)
- **Responsive titles**: Always use `clamp()` for font sizes

### Static HTML Pages (public/)

- `curriculum.html` — Full curriculum overview with all phases
- `phase1.html` through `phase4.html` — Individual phase detail pages
- `styles.css` — Shared styles for HTML pages
- `internal.html` — Internal-only docs (lab mapping, teacher assignments, JD comparison, marketing)

Static HTML 页面用**纯 HTML + CSS**，不用 React。这些是独立的 `.html` 文件，Vite build 时直接 copy 到 dist。

### Package.json 标准模板

每个 bootcamp 的 `package.json` 应该保持极简：

```json
{
  "name": "bootcamp-name",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "framer-motion": "^12.x",
    "react": "^19.x",
    "react-dom": "^19.x"
  },
  "devDependencies": {
    "@types/react": "^19.x",
    "@types/react-dom": "^19.x",
    "@vitejs/plugin-react": "^6.x",
    "typescript": "~5.9.x",
    "vite": "^8.x"
  }
}
```

不允许在此基础上添加额外的 npm 包，除非有充分理由并在 PR 中说明。

### 文件结构标准

```
bootcamp-name/
├── package.json
├── index.html              # 入口 HTML，引入 Google Fonts
├── vite.config.ts          # base: '/curriculum/bootcamp-name/'
├── tsconfig.json
├── tsconfig.app.json
├── public/                 # 静态 HTML 页面（直接 copy，不经过 Vite 处理）
│   ├── outline.json        # 🔑 课程唯一数据源（phases, lessons, steps）
│   ├── pages.json          # ⚠️ 自动生成，不要手动编辑或提交
│   ├── curriculum.html     # 课程概览
│   ├── phase1.html         # Phase 详情
│   ├── phase2.html
│   ├── ...
│   ├── styles.css          # 共享样式
│   └── internal.html       # 内部资料
├── src/
│   ├── main.tsx            # React 入口
│   ├── App.tsx             # SlideEngine + Slides 组装
│   ├── styles/
│   │   └── theme.ts        # 颜色、字体、常量
│   └── components/
│       ├── SlideEngine.tsx  # 翻页引擎
│       ├── ui.tsx           # 共享 UI 组件
│       └── slides/
│           ├── S01_Cover.tsx
│           ├── S02_xxx.tsx
│           └── ...
└── bun.lock
```

### Design Spec

See `DESIGN.md` for the complete presentation design system including color palette, component catalog, slide layout patterns (cover, stats, split, grid, CTA), and SlideEngine keyboard/touch interactions.

---

## 🚨 CRITICAL: 课程设计原则

### 所有学习内容都是平等的 Lesson

平台上 Video、Info（图文）、Lesson（直播/互动）、**InteractiveLab（互动实验）** 都是 lesson，只是 type 不同。课程大纲 = lesson 数组。

**录播、自学、互动 Lab 都不是二等公民。** 每一个都是独立的 lesson，不是"附属品"。

| Lesson Type | 含义 | 例子 |
|-------------|------|------|
| **Lesson** | 互动课（直播/Lab） | 直播课、Workshop、Clinic |
| **Video** | 录播视频 | 工具演示、案例拆解、操作步骤 |
| **Info** | 图文内容 | 操作指南、模板说明、Wiki 知识 |
| **InteractiveLab** | 互动 Lab | Prompt Lab / LLM Lab / Python Lab / Frontend Lab / AWS Lab / Azure Lab / Git Lab |
| **Quest** | AI Tutor 主动教学实战 | AI 小花老师带你装工具 / 做真实操作 / 在你自己电脑上完成任务 |

> **Quest 跟 Lab 的区别**：Lab 是在平台 iframe 内做（有自动校验），Quest 是在**真实环境**做（AI 通过对话引导 + 验证）。Quest 的 AI 是**主动**的——它先说话带节奏，不是等学员问。

**Quest 在 outline.json 里怎么定义**：

```json
{
  "code": "L18a",
  "type": "Quest",
  "title": "实战：在你电脑上装 Claude Code",
  "duration": 30,
  "quest": {
    "title": "...",
    "learningGoal": "学完能做什么",
    "context": "给 AI 的教学背景 (最关键字段)",
    "stepSkeleton": [{ "title": "步骤标题", "verificationType": "text-evidence" }],
    "uiMode": "chat"
  }
}
```

详见 `curriculum/OUTLINE_JSON_FORMAT.md` 的 Quest 字段说明。`bootcamp-sync` 会自动创建 QuestGoal + 设置 lesson.questGoal。

### 🔥🔥🔥 绝对铁律：每个 Lab 必须是独立 Lesson

**这是 JR Academy 课程结构的核心规则，违反会被打回重做。**

❌ **错误做法**（AI 最容易犯的错）：
- 把 Lab 塞进其他 lesson 的 `steps[]` 里作为一个 `type="LAB"` 的 step
- 把 Lab 作为 `lesson.labs[]` 数组里的引用附加在 concept lesson 上
- 认为"这个 lab 是讲完知识点后顺便练一下" — 错！它是一节独立的课

✅ **正确做法**：
- 每一个被引用的 Lab 都必须在 `phases[].lessons[]` 数组里**占一个位置**，是一个完整的 Lesson object
- `type: "InteractiveLab"` + `isInteractiveLab: true` + `interactiveLabSlug: "xxx"`（必填）
- `interactiveLabType` 对应前端配置目录（`prompt` / `llm` / `python` / `frontend` / `aws` / `azure` / `git`）
- 描述用格式："{类别} 实验：{title}。在浏览器内完成实操练习，即时验证结果。"
- `duration` 一般 20-45 分钟
- 插入位置：紧跟在对应的 concept lesson 之后
- lesson `code` 顺序编号（L01, L02, L03... 不跳号）

**正确示例**：
```json
{
  "code": "L05",
  "title": "Prompt Engineering — 四要素",
  "type": "Video",
  "duration": 120,
  "description": "Prompt = 新的编程语言..."
},
{
  "code": "L06",
  "title": "Lab: Clear Task",
  "type": "InteractiveLab",
  "isLive": false,
  "isInteractiveLab": true,
  "interactiveLabType": "prompt",
  "interactiveLabSlug": "clear-task",
  "duration": 30,
  "description": "Prompt 实验：把一个模糊需求改造成四要素 Prompt。在浏览器内完成实操练习，即时验证结果。",
  "labs": [{"source": "prompt-lab", "slug": "clear-task"}]
},
{
  "code": "L07",
  "title": "Lab: Constraints",
  "type": "InteractiveLab",
  ...
}
```

**为什么这条规则必须严守**：
1. **学员视角** — 学员看到的是 lesson 列表，Lab 塞在别的 lesson 里学员根本找不到
2. **产品结构** — production 后端 Lesson schema 有 `InteractiveLab` type，和 Video/Info 平级
3. **进度追踪** — 每个 lesson 有独立的完成状态，Lab 是 step 的话没法单独追踪
4. **灵活重排** — Lab 独立了才能单独删/加/移动
5. **已引用 = 已承诺** — 写进大纲的 Lab 是告诉学员"这节课你会做这个练习"，必须作为 lesson 存在

参考实现：`curriculum/ai-engineer-bootcamp/public/outline.json` 里每个 python-lab / aws-lab 都是独立 InteractiveLab lesson。

### 🔥🔥🔥 同理：Learn 章节、Wiki 也是独立 Lesson

和 Lab 一样，被引用的 Learn 章节和 Wiki 也必须是独立的 lesson：

| 引用类型 | Lesson Type | 格式 |
|----------|-------------|------|
| **Prompt Lab / Vibe Coding Lab** | `InteractiveLab` | `isInteractiveLab: true`, `interactiveLabSlug`, `interactiveLabType` |
| **Learn 章节** | `Information` | 标题: "自学：{章节标题}", `learns: [{direction, slug}]` |
| **Wiki** | `Information` | 标题: "参考：{wiki标题}", `staticWikiSlugs: [slug]` |

❌ **错误**：把 `learns[]` 数组挂在 Lesson 上作为附加链接
✅ **正确**：每个 Learn 章节是一个独立的 `Information` type lesson

```json
{
  "code": "L16",
  "title": "AI Coding Prompt公式",
  "type": "Lesson",
  "isLive": true,
  "description": "..."
},
{
  "code": "L17",
  "title": "Lab: 明确任务 — 让 AI 准确理解你的需求",
  "type": "InteractiveLab",
  "isInteractiveLab": true,
  "interactiveLabType": "prompt",
  "interactiveLabSlug": "clear-task",
  "description": "Prompt 实验：..."
},
{
  "code": "L18",
  "title": "自学：写出第一个 Prompt",
  "type": "Information",
  "isLive": false,
  "duration": 30,
  "description": "阅读 Vibe Coding 方向的 Prompt 入门章节...",
  "learns": [{"direction": "vibe-coding", "slug": "first-prompt"}]
}
```

**绝对不允许把 Lab/Learn/Wiki 塞进别的 lesson 的 labs[]/learns[] 数组里！每一个都是独立 lesson。**

### 多通道学习：围绕学习目标，不围绕直播课

直播课只是学习方式之一。**最终目的是学员掌握技能**，不管通过哪种通道。每节课的"掌握路径"要列出所有可用的学习资源：

1. **直播课** — 老师讲解 + 现场演示
2. **Prompt Lab** — 平台已有的互动练习（22+ 个，标"已有"）
3. **AI Tutor** — AI 一对一带练、答疑、纠正、模拟角色扮演
4. **录播视频** — 工具演示、案例分析（独立 lesson，不是附属品）
5. **图文教程** — 操作步骤指南（独立 lesson）
6. **Vibe Coding Lab** — AI 编程练习（已有）
7. **OpenClaw 章节** — Ch.1-5, Ch.10-11（已有）
8. **Roadmap** — 可视化学习路径
9. **Wiki** — 知识库文章（适合放"找不到老师教但需要了解"的内容，如 Power Automate）
10. **作业** — 综合运用

### 学员自主节奏

- 学员按自己节奏完成各项学习资源
- **不要绑定具体哪天**（不做"周二做这个周四做那个"的日程表）
- Lab 不是"课后马上做"，是学员自主安排的学习内容
- 掌握路径只标**推荐顺序**，不标具体日期

### 必须整合的 JR 平台现有资源

设计课程时必须查看并整合已有的资源生态，能复用就复用：

| 资源 | 路由 | 说明 |
|------|------|------|
| **Prompt Lab** | `/study-center?tab=learn&mode=prompt-lab` | 22+ 个互动练习 |
| **Vibe Coding Hub** | `/learn/vibe-coding/hub` | AI 编程学习中心 |
| **AI 学习方向** | `/learn/ai-adoption` 等 | AI 学习中心各方向 |
| **Roadmaps** | `/roadmaps` | 可视化学习路径 |
| **Videos** | `/videos` | 教学视频库 |
| **Wiki** | `/wiki` | 知识库文章 |
| **Free Resources** | `/free-resources` | 免费工具/认证/课程 |
| **Mock Interview** | `/job-interview` | 面试模拟 |
| **Career Planning** | `/study/career-planning` | AI 职业规划 |
| **JobPin AI** | `/study-center?tab=jobpin-ai` | AI 简历编辑 |

### 只加不删

- **绝对不要简化或删除已有内容**
- 新页面的详细程度必须 >= 现有页面
- 如果做了更详细的版本，用它来**反推扩展**已有页面，不是反过来精简
- 遇到"太长了要不要精简"的想法 → 不要精简，保持详细
