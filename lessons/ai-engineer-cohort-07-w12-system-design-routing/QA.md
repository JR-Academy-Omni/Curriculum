# AI Engineer W12 · Production AI System Design & Model Routing · QA

## 状态

已部署（2026-12-14）

## 检查记录（2026-12-13）

- 构建结果：`npm run build`（tsc -b && vite build）通过。本机没有 bun，用 `npm install --no-package-lock` 安装。
- 逐页溢出检查：在内置浏览器 1600×900 打印视图里，36 页逐页测量带文字的元素是否超出画布底部 40px 安全区；所有“看……”按钮都点开后再测一次。修过第 14、16、17、24、32 页；第 16 页展开后最低一行进入安全区 8px，仍在画布内。
- 目视：抽查第 5、12、13、16、18、21、25、30、31 页截图，排版正常。
- 控制台：无报错。
- 讲师指令和备注不在页面上（App.tsx 不传 notes）。引擎工具栏仍显示“讲师备注”按钮，打开后为“本页暂无讲师备注”；引擎文件只读，未改。
- 逐字稿 PDF：`jr/w12-system-design-reference/W12-逐字稿.pdf`，13 页 A4，由同目录 `.md` 经 Chrome headless 打印生成；本机没有 PDF 渲染工具，PDF 页面没有逐页目视。
- 未执行：三档视口 `qa:deck` 全量截图、外网阻断与字体、reduced-motion、全部 36 页逐页目视。
- 线上回读（2026-12-14）：课件 200，PRD / RUNSHEET / WORKSHEET / SOURCE_MAP 200，X-Robots-Tag 与页面均为 noindex, nofollow，第 13 页渲染正常，控制台无报错。

## 运行时偏离模板

引擎文件未改动。内容层 `_shared.tsx` 从 W11 复制，文末新增 W12 组件（追问链、提示条、答题四步、展开块、证据清单）。

## 缺口与负责人

- 讲师确认是否随机点名（RUNSHEET 课前检查）。— Jessie
