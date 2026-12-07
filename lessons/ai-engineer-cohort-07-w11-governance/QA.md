# AI Engineer W11 · AI Governance, Evals & Risk Management · QA

## 状态

已部署（2026-12-07）

## 检查记录（2026-12-07）

- 构建结果：`npm run build`（tsc -b && vite build）通过。本机没有 bun，用 `npm install --no-package-lock` 安装。
- 登记及资源检查：`python3 scripts/check-talk-decks.py --slug ai-engineer-cohort-07-w11-governance` 通过。
- 逐页溢出检查：40 页逐页测量叶子元素是否超出画布底部 40px 安全区。主画板在“全部卡片放进栏里”和“全部在待放区”两种极端状态下都放得下。
- 交互：内置浏览器实测：主画板拖拽放卡、先点卡再点栏、翻页后位置保持；小画板放错后“看答案”标红并提示应在哪一栏，未放的卡以虚线显示答案位置；面试题“看要点 / 面试官追问”、示范回答可展开。
- 目视：53 页版抽查过；压到 40 页后在内置浏览器逐页翻看，空画板 40 页全部不溢出，满画板时第 12、22、24、30、37、38 页不溢出。
- 讲师指令和备注已从页面移除（App.tsx 不传 notes）。引擎工具栏仍显示“讲师备注”按钮，打开后为“本页暂无讲师备注”；引擎文件只读，未改。
- 逐字稿 PDF：`jr/w11-governance-reference/W11-逐字稿.pdf`，20 页 A4，由同目录 `.md` 经 Chrome headless 打印生成。
- 控制台：无报错。
- 未执行：三档视口 `qa:deck` 全量截图、外网阻断与字体、打印视图逐页、reduced-motion。
- 线上回读（2026-12-07）：课件与 PRD / RUNSHEET / WORKSHEET / SOURCE_MAP 均 200；响应头和页面均为 noindex, nofollow；第 12 页画板正常显示，控制台无报错。

## 运行时偏离模板

引擎文件未改动。新增内容层组件 `src/components/board.tsx`（拖拽画板）：用 pointer 事件实现拖拽，拖影通过 portal 画在 `document.body` 上，状态存 localStorage（键 `w11-main-board-v1`、`w11-main-board-open-v1`），只含卡片编号和栏位。

## 缺口与负责人

- 讲师确认是否随机点名（RUNSHEET 课前检查）。— Jessie
- Zoom 投票两组题课前设置。— Jessie
