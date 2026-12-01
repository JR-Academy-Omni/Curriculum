# AI Engineer W10 · Harness Engineering for Production AI Agents · QA

## 状态

已部署并线上核验（2026-12-01）

## 检查记录

- 构建结果：`npm run build`（`tsc -b && vite build`）通过。讲师机没有 bun，依赖用 `npm install --no-package-lock` 装；`bun.lock` 沿用模板。
- 登记及资源检查：`python3 scripts/check-talk-decks.py --slug ai-engineer-cohort-07-w10-harness-engineering` → OK；`--engine-inventory` → template-match。`lessons.html` 卡片（Local · 未部署）、`CHANGELOG.md`、`deploy.yml`（构建 + 复制 dist 与四份文档）已登记。
- 浏览器逐页：本地 dev server（5415 端口）1600×900 打印视图。脚本逐页量了文字元素有没有超出画布、有没有压进底部留白：初版第 22 页超出 87px，第 8 页压到底边，已收紧；现在 52 页文字都在 854px 以内。目视检查了第 7、10、13–15、17、19、22、23、25、27–29、32、36–38、41、43、47、50 页，修了两处：第 36 页“进程在这里死掉”的标签对准第 3、4 步之间；第 47 页事故单号挪到方块右下角，不再盖住不变量编号；部分封面的缩略总图放大了字号。
- 互动：第 41 页“看答案”展开正常；N 讲师备注 52 条，与页面一一对应；控制台无报错。
- 三档视口：未执行（`bun run qa:deck` 依赖本机没有的 bun / Playwright）。
- 内容核对：SDK / 框架说法逐条对回 `SOURCE_MAP.md`（官方文档，2026-12-01）；W7 代码片段对回 `origin/main` 上 W7 `demo/` 原文；第 36、37、43 页终端节选、第 41 页答案对回参考 runtime 的 `runs/crash-window.txt`，并有 19 条测试支撑（反向检查：去掉对账、预算或审批后，对应测试失败）。
- 抓取与追踪：`index.html` 补了 `robots` / `googlebot` 的 `noindex, nofollow`（模板 `index.html` 没有这两行，W6 也是在课件里自己补的）；课件不含 GA / GTM。
- 外网阻断与字体、reduced-motion：未执行。
- 线上回读（2026-12-01）：PR #115 squash 合并（417ba266），Deploy Curriculum to Server 成功。从线上打开课件：页码 52 页，Bricolage Grotesque / DM Sans / Noto Sans SC / Space Mono 四套字体加载，无失败请求，第 36 页截图核对；PRD / RUNSHEET / SOURCE_MAP / WORKSHEET 均 200 且返回 Markdown 原文；页面带 robots noindex，响应头 X-Robots-Tag: noindex, nofollow；线上 lessons.html 能看到 W10 卡片。

## 运行时偏离模板

无。引擎文件与 `lessons/_template` 一致；新增内容在 `src/App.tsx`、`src/components/slides/`、`src/data/`、`index.html`（noindex 两行）。

## 缺口与负责人

- 模板 `lessons/_template/index.html` 没有 noindex 两行，新课件都要自己补。模板归模板维护者，本次没有改；建议告诉模板负责人。
- 上课日期未定；如果离 2026-12-01 超过一周，课前按 `RUNSHEET.md` 复核 SDK 相关行。
- 第 3 页足迹地图 W1 的关键词沿用 W6 的占位（“LLM 基础 · 岗位地图”），待讲师确认。
