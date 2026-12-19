# OpenClaw 4 周个人 AI 助手 Bootcamp — Design Spec

> OpenClaw·个人定制·从工具到日常
> 视觉系统所属：**合作品牌线（OpenClaw）**

本文档定义本课程的视觉主色与海报/Slide/页面应用规范。色卡来源：`curriculum/CLAUDE.md`、`curriculum/DESIGN.md`（JR 品牌四色 + JR Craft 风格）。

---

## 🎨 AI 出图 Prompt（市场 / 产品 copy & paste）

把下面这一整段粘贴给 Claude / GPT / Midjourney / DALL-E / Nano Banana 等任何 AI 模型，它就会按本课主题色出图。也可以在 `curriculum/theme-colors.html` 总览页一键复制。

```
设计任务：为「OpenClaw 4 周个人 AI 助手 Bootcamp」做配图 / 海报 / banner / 封面图。
课程定位：OpenClaw·个人定制·从工具到日常（合作品牌线（OpenClaw））

═══ 主题色（必须严格执行）═══
主色：#E84142（OpenClaw 红）
主色上的文字色：#FFFFFF
主色应占画面 ≥ 30%，用作大色块、标题底色或主背景

═══ 视觉风格 ═══
JR Craft（圆角、柔和、留白干脆）：
- 卡片：白卡圆角 24px + 柔和投影，或 135° 渐变卡圆角 32–40px 配白字
- 按钮 / 标签：胶囊形
- 不用黑色粗边框、直角硬卡、黑色偏移硬阴影
- 氛围图不放文字和 logo

═══ 配色规则（搭配主色用）═══
JR 品牌四色（永远可用）：黑 #000000 / 白 #FFFFFF / 暖背景 #fff1e7 / 深色 #10162F

辅助色（只在指定场景用）：
- CTA：#FFDE59（JR 黄反差）
- Plugin / Skill 标签：#CB6CE6（紫色）
- 数据：#10162F

═══ 严格避开的色 ═══
下列是其他课程的主色，海报放在一起会混淆品牌识别，本课禁止大面积使用：
- OpenClaw Workshop：#F87171（4 小时入门版，浅一档同色系）
- AI Engineer Bootcamp：#FF5757（JR 旗舰红，靠 logo 区分）
- AI Solo Founder：#D7263D（朱砂红，创业课）
- Claude Cowork Workshop：#D97757（Anthropic 珊瑚联名）

═══ 字体 ═══
- 标题：粗体无衬线（Bricolage Grotesque / 思源黑体 Heavy）
- 中文正文：思源黑体 / 苹方
- 数字 / 数据：Space Mono / DM Sans
- 标题字号至少是正文的 3 倍

═══ 输出 ═══
- 如果是 Midjourney / DALL-E / Imagen / Nano Banana：直接出 PNG，画幅 3:4（小红书）或 9:16（视频号/抖音）
- 如果是 Claude / GPT 写 HTML：用 inline style，符合上述 JR Craft 规范，可直接 puppeteer 渲染
- 如果是 SVG：圆角柔和的矢量图形，不加黑色描边

```

---

## 主题色

| 属性 | 值 |
|---|---|
| **主色 (primary)** | `#E84142` |
| **色名** | OpenClaw 红 |
| **主色上文字色** | `#FFFFFF` |

### 选色理由

**采用 OpenClaw 官方品牌色** —— 已在 OpenClaw 现有材料中大量使用（phase 头部渐变、Quest 标签、live 高亮、tool.oc 类）。和 AI Engineer Bootcamp JR 红 `#FF5757` 都是红色系，靠 OpenClaw logo + 课程名做区分。

### 色卡

```
█████████████████████████  #E84142  (OpenClaw 红)
```

> 在 HTML/Slide 里使用时，以变量形式声明：`--theme-primary: #E84142;`

---

## 与同系/相邻课程的区分

为避免海报放在一起认错，本课主色与下列课程明确区隔：

| 相邻课程 | 主色 | 区分点 |
|---|---|---|
| OpenClaw Workshop | `#F87171` | 4 小时入门版，浅一档同色系 |
| AI Engineer Bootcamp | `#FF5757` | JR 旗舰红，靠 logo 区分 |
| AI Solo Founder | `#D7263D` | 朱砂红，创业课 |
| Claude Cowork Workshop | `#D97757` | Anthropic 珊瑚联名 |

---

## 辅助色 / 强调色

主色 + JR 品牌四色（黑 `#000` / 白 `#FFFFFF` / 暖背景 `#fff1e7` / JR 深色 `#10162F`）作为基础。其余强调色按下表使用：

| 用途 | 色值 | 备注 |
|---|---|---|
| CTA | `#FFDE59` | JR 黄反差 |
| Plugin / Skill 标签 | `#CB6CE6` | 紫色 |
| 数据 | `#10162F` |  |

---

## 应用范围

| 触点 | 主色用法 |
|---|---|
| 小红书海报 (1242×1660) | 大块背景 / 标题 Highlight 块 |
| 朋友圈封面 | 标题底色 |
| MP 公众号文章封面 | 大色块 + 标题文字底色 |
| 视频号 / 抖音封面 (1080×1920) | 标题底色 |
| Slide Deck 章节封面 | `<Slide bg={theme.primary}>` |
| `public/curriculum.html` 顶部 banner | 整条 banner 背景 |
| 课程卡片 | 圆角 24px + `--jc-shadow-card`，主色只做标题或标签底色 |
| 标签 / Tag | `<Tag bg={primary}>` |
| 数据图表主柱 | bar / line 主色 |

### JR Craft 默认外框

不论主色是什么，卡片沿用 JR Craft（`jr-academy-brand/WEB_DESIGN.md`，数值取 `jr-academy-brand/tokens/jr-craft.css`）：

```css
border: none;
border-radius: 24px;
box-shadow: var(--jc-shadow-card);
```

---

## 禁忌

- ❌ 不要把主色用在正文长段落（仅用于标题 / 强调 / 标签 / 色块）
- ❌ 不要在主色背景上叠加另一个高饱和色（除非是已声明的强调对比色）
- ❌ 不要换成接近的色相（如把本课的橙改成 Adoption 的橙），保持课程识别度
- ❌ 海报不要让主色占比 < 20%，否则识别度归零
- ❌ 不要在同一张海报里同时使用本课主色和「相邻课程主色」——会让两节课看起来是同一节

---

## 落地检查清单

- [x] `public/outline.json` 顶层 `themeColor` 字段（已写入）
- [ ] `public/curriculum.html` 的 banner / H1 区域使用主色
- [ ] `public/poster.html`（如有）的封面色块改为主色
- [ ] Slide Deck 封面 slide bg 改为主色
- [ ] `curriculum/posters.html` 卡片的描边/底色匹配主色
- [ ] xhs-poster / mp-article / bootcamp-video 三个 skill 在生成时读取 `themeColor` 字段
