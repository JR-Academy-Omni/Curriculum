# Bootcamp Slide Design 规范（老师上手版）

## 当前网页课件规范

所有 PPT、讲座、课程课件和演示稿必须先制作 HTML 在线版，统一使用 Talk Deck；禁止生成或交付 `.pptx`，不得推荐或转交 Canva 作为替代。PDF 仅从已验证的同一 HTML 打印生成。

单节课件以 [.claude/skills/talk-deck/SKILL.md](.claude/skills/talk-deck/SKILL.md) 和 `lessons/_template/` 为准。以下旧 Bootcamp 起步例子不用于创建新 lesson deck；发生视觉或引擎冲突时按 canonical Skill 和模板执行。

这是 JR Academy 所有 Bootcamp Slide Deck 的统一设计规范。**视觉一律用 JR Craft**：以 `jr-academy-brand/COURSE_DESIGN.md` §3 和 `WEB_DESIGN.md` 为准，数值只取 `jr-academy-brand/tokens/jr-craft.css` 的 `--jc-` token；本文件只补充 Bootcamp deck 的工程约定。旧 Bootcamp 的 `theme.ts` / `ui.tsx` 里还是旧的黑边样式，只借用引擎和组件结构，不照抄颜色、边框和阴影。

---

## 🚨 硬性要求（不可妥协，违反会被打回）

| # | 要求 | 不可改 |
|---|------|--------|
| 1 | **画布固定 1920×1080（16:9）** | `<Slide>` 容器写死 `width: 1920, height: 1080`，SlideEngine 自动 scale 到屏幕。**禁止把 slide 容器改成 `100vw/100vh` 或别的比例**（4:3、9:16 都不行）。 |
| 2 | **内容用绝对像素，不用 vw/vh/百分比** | 因为画布是固定 1920×1080 被缩放，写 `vw` 在投影时会失真。字号、间距、宽度全部写 `px`。 |
| 3 | **只能用 inline style** | 禁止 `styled-components`、`Tailwind`、`CSS Modules`、`@mui/material`、`antd` 等 UI 库。整个 deck 只引 `react` + `framer-motion` 两个运行时依赖。 |
| 4 | **JR Craft 视觉风格** | 白卡圆角 24 + `--jc-shadow-card`，或渐变卡圆角 32–40；按钮用胶囊形。**不用黑色粗边框、直角硬卡、黑色偏移硬阴影**。 |
| 5 | **配色不超过 4 种主色** | 底色、文字和五个差距色都取 `--jc-` token，含义固定（见 `COURSE_DESIGN.md` §3）。禁止彩虹屎调色。 |
| 6 | **字体只用 3 种** | 标题 `Bricolage Grotesque`、正文 `DM Sans`、数据/标签 `JetBrains Mono`（不排中文）。中文 fallback 自动走 `Noto Sans SC`。**不要再引第四种字体**。 |
| 7 | **第一张是 Cover，最后一张是 CTA** | Cover：JR Logo + 大标题；CTA：行动按钮 + 联系方式/二维码。普通页用 `--jc-canvas`，夜间页不超过三分之一。 |
| 8 | **Slide 文件命名 `S01_Cover.tsx`、`S02_Problem.tsx`** | 两位数序号 + 下划线 + 描述。**禁止 `Slide1.tsx` / `cover-slide.tsx`** 这种乱命名 —— 翻页顺序靠文件名排序。 |

> **新手验收口诀**：浏览器全屏看 = 整张 slide 居中、无白边、无变形；缩窗口 = 整体等比缩小不裁剪。任何一条不满足说明 ratio 写错了。

---

## 5 分钟上手（复制粘贴起步）

```bash
# 1. 复制现有 bootcamp 作为模板
cp -r curriculum/ai-adoption-bootcamp curriculum/your-bootcamp
cd curriculum/your-bootcamp

# 2. 改 vite.config.ts 的 base 路径
# base: '/curriculum/your-bootcamp/'

# 3. 改 package.json 的 name 字段

# 4. 安装并启动
bun install
bun run dev   # http://localhost:5173/

# 5. 删 src/components/slides/S0*.tsx 里你不要的，按编号新建
```

**做完别忘**：在 `.github/workflows/deploy.yml` 加一段 `Build your-bootcamp` 步骤，否则推到 main 也不会上线（详见 `curriculum/CLAUDE.md` 强制规则 1）。

---

## 技术栈（只允许这些）

```
React 19 + TypeScript + Vite 8
framer-motion           # 动画
inline style            # 所有样式
bun                     # 包管理
```

**禁止用**：Next.js、styled-components、Tailwind、CSS Modules、Material UI、Ant Design、Chakra、Redux/Zustand、React Router、Axios、任何 CSS-in-JS 库。课程 Deck 依赖以 `lessons/_template/package.json` 为准，包括 React、framer-motion、Vite、TypeScript 和本地 Fontsource 字体；QA 使用仓库根目录的 Playwright。

---

## 配色、字体与字号

全部以 `jr-academy-brand/tokens/jr-craft.css` 和 `COURSE_DESIGN.md` §3 为准，这里不另列色值。1920×1080 原尺寸下：页面标题 72px（信息密集页不低于 56px），正文不低于 28px，来源和注释不低于 22px，封面标题 96–120px。

---

## 现成 UI 组件（直接 import，不要重写）

从 `src/components/ui.tsx`：

### 布局
- `<Slide bg={color}>` — slide 容器（**已写死 1920×1080，别改**）
- `<Inner center>` — 内容居中容器
- `<Inner split>` + `<Half>` — 左右分栏
- `<Grid cols={3}>` — 网格

### 文字
- `<Title>` / `<Title white>` — 大标题
- `<Subtitle>` — 副标题
- `<Highlight color={bg}>` — 纯色背景高亮（如黄底强调词）
- `<BulletList items={[...]}>` — 带 `→` 前缀列表
- `<Tag bg={color}>` — 小标签 badge

### 卡片
- `<Card>` — 大卡片（圆角 24 + `--jc-shadow-card`）
- `<CardSm>` — 小卡片（圆角 24 + 柔和投影）

### 动画
- `<Stagger>` + `<StaggerItem>` — 子元素依次出现（0.08s stagger）
- `<Divider center>` — 标题下装饰横线

---

## 5 种 Slide 模式（直接套用）

### 1. Cover（封面，第 1 张）
JR Logo + 大号标题 + 珊瑚波浪线强调关键词 + 副标题 + 底部等宽标签行。

### 2. 数据统计 Slide
`--jc-canvas` 背景 + `<Inner center>` + `<Title>` + `<Divider center>` + `<Stagger>` 包 3-4 个 `<Card>`（每张大数字 56px / 标题 / 灰色说明）。

### 3. 左右对比 Slide
`white` 背景 + `<Inner split>` + 两个 `<Half>`：左半 `<Title> + <Divider> + 说明 + <Tag>`；右半多个 `<Card>` 堆叠 或 `<BulletList>`。

### 4. 网格卡片 Slide
浅色背景 + `<Inner center>` + `<Title>` + `<Divider center>` + `<Stagger>` 包 3-4 列 `<CardSm>`（emoji + 标题 + 内容）。

### 5. CTA 结尾（最后一张）
夜间底 `--jc-night` + 大号标题 + 高亮关键词 + 副标题 + 一个主按钮（浅珊瑚胶囊按钮，粗体白字）+ 底部数据指标行。

---

## SlideEngine 翻页操作（学员侧）

| 操作 | 快捷键 |
|------|--------|
| 下一页 | `→` / `↓` / `Space` / 滚轮 / 触摸左滑 |
| 上一页 | `←` / `↑` / 触摸右滑 |
| 全屏 | `F` |
| 跳转 | 点击底部导航点 |

Progress bar 颜色可主题化（`company-intro` 用 `red`，AI Adoption 用 `indigo`）。

---

## 文件结构（必须严格按这个）

```
your-bootcamp/
├── package.json            # 只有 5 个依赖
├── index.html              # 引 Google Fonts
├── vite.config.ts          # base: '/curriculum/your-bootcamp/'
├── tsconfig.json
├── tsconfig.app.json
├── public/
│   ├── outline.json        # 🔑 课程数据源（phases/lessons/steps）
│   ├── curriculum.html     # 课程概览静态页
│   ├── phase1.html ...     # 各 Phase 详情
│   ├── styles.css          # 静态页共享样式
│   └── images/
├── src/
│   ├── main.tsx
│   ├── App.tsx             # SlideEngine + 所有 slides 组装
│   ├── styles/theme.ts     # 颜色、字体、常量
│   └── components/
│       ├── SlideEngine.tsx # 翻页引擎（复制不改）
│       ├── ui.tsx          # 共享 UI 组件
│       └── slides/
│           ├── S01_Cover.tsx
│           ├── S02_Problem.tsx
│           ├── S03_...
│           └── S99_CTA.tsx
└── bun.lock
```

---

## ✅ 提交前自查 Checklist

- [ ] `<Slide>` 容器是 1920×1080（没动过）
- [ ] 所有字号、间距、宽度用 `px`，没有滥用 `vw/vh/%`
- [ ] 第一张是 Cover（有 JR Logo），最后一张是 CTA
- [ ] 配色 ≤ 4 种主色，夜间页不超过三分之一
- [ ] 卡片是圆角 + `--jc-shadow-card`，没有黑色粗边框和硬阴影
- [ ] 数据/标签用 `JetBrains Mono` 字体
- [ ] Slide 文件名是 `S01_xxx.tsx` 格式（两位数序号）
- [ ] `index.html` 引了 Google Fonts 4 个字体族
- [ ] `vite.config.ts` 的 `base` 路径正确
- [ ] `.github/workflows/deploy.yml` 加了 build + assemble 步骤
- [ ] `curriculum/posters.html` 注册了课程海报（marketing 强制）
- [ ] 浏览器全屏 + 缩窗口都不变形

---

## 部署

```
push 到 main 分支
  ↓
GitHub Actions 跑 deploy.yml
  ↓
bun run build 每个 bootcamp
  ↓
组装到 _site/<bootcamp>/
  ↓
SCP 到 nginx 服务器
  ↓
线上 https://jracademy.ai/curriculum/<bootcamp>/
```

**部署前必做**：在 `deploy.yml` 加 `Build your-bootcamp` 步骤 + `Assemble output` 加 `cp -r your-bootcamp/dist/* _site/your-bootcamp/`，否则线上 404。

---

## 参考实现（直接抄）

| 项目 | 用途 |
|------|------|
| `presentations/company-intro/` | 最干净的模板，theme.ts + ui.tsx + SlideEngine.tsx 全套 |
| `curriculum/ai-adoption-bootcamp/` | 完整 Bootcamp 范例（slides + 静态 HTML 页） |
| `curriculum/ai-engineer-bootcamp/` | 12 周长课程范例 |

**问题排查**：投影变形 → 检查 `<Slide>` 是不是被改成了百分比/vw；字体走系统默认 → 检查 `index.html` 的 Google Fonts 链接是否正确；hover 不动 → 检查是否漏掉 framer-motion 的 `whileHover`。
