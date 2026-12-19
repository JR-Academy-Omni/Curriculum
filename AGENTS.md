# AGENTS.md — curriculum

所有 agent 共用；`CLAUDE.md` 引用本文件。本目录是全部 Bootcamp 课程和课件的唯一来源，线上在 `https://jracademy.ai/curriculum/`。在 `jr-academy-ai` 主仓库里工作时，同时遵守根 `AGENTS.md`。

## Owner 硬规则

- **不接 GA / GA4 / GTM，禁止抓取和索引（2026-10-26）。** 这里是课件区，不是 SEO 获客页，主站开放索引后仍然如此，适用于 `/curriculum/*`、目录、课件、独立构建产物和旧域名入口。
  - 抓取：各服务域名**根目录**的 `robots.txt` 禁止 `/curriculum` 和 `/curriculum/`，有独立课件域名就禁全站；子目录里的 robots.txt 不算数。
  - 索引：页面和错误响应都带 `X-Robots-Tag: noindex, nofollow`，HTML 也有 robots / googlebot 的 noindex,nofollow。禁抓不等于去索引，不能只靠主站临时响应头。
  - 不进 sitemap，不申请收录。没有流量或 GA 数据不算故障；改到相关代码时顺手移除旧埋点注入。
  - 这些不是访问控制，真要限制访问得另做鉴权。线上没落实的如实写“待修复”。
- **域名（2026-11-10）**：新链接用 `https://jracademy.ai`，Admin 用 `https://admin.jracademy.ai`，主业务 API 仍是 `https://api.jiangren.com.au`；路径和参数不变，邮件、视频、静态资源等地址不机械替换。旧官网只作跳转来源或历史证据。
- **push / merge 直接进 main（2026-10-29），但 push main 会触发生产部署**（`.github/workflows/deploy.yml`）。没要求部署就用 `[skip ci]`，推前核实不会触发。
- **构建和部署全部用 Mac Studio（2026-12-19）**：走 GitHub Actions，跑在 Mac Studio 的自托管 runner 上，不在 MacBook 上跑。现状仍用 GitHub 托管（`ubuntu-latest`），待迁移；仓库还是公开的，接自托管 runner 有安全风险，改成私有或 owner 另行决定之前不接。
- **`lessons.html` 是全部课件的总目录（2026-12-12）**：查课件先看它，`lessons/` 下每一份都要登记。30 天系列用 `python3 scripts/build-lesson-series.py` 生成；提交前跑 `python3 scripts/check-talk-decks.py --coverage`。
- **PPT、讲座、课件一律做 HTML 网页版**，用 `/talk-deck`，动手前读完 `.claude/skills/talk-deck/SKILL.md`。不生成 `.pptx`，不用 Canva 替代；PDF 只从验证过的同一份 HTML 打印。单节课件不要用 `bootcamp-curriculum-creator`，那是建完整 Bootcamp 的。
- **视觉用 JR Craft**（`jr-academy-brand/WEB_DESIGN.md`、`COURSE_DESIGN.md`），工程约定见 `DESIGN.md`。
- 30 天课堂小测中英双语，课堂按网站语言显示（2026-12-05）。其他题目：题干和选项英文，解析中英文各一份（2026-12-19）。

## 课件登记

- 新课件从 `lessons/_template/` 建，同一次修改里登记 `lessons.html`：课次、标题、讲师、时长、页数、形态、课程映射、入口、源码 / PRD 和资料链接，并写 `CHANGELOG.md`。
- 没发布的写 Local / 待部署；发布后从线上 `lessons.html` 打开核验，再标已部署。替换旧课件先把旧卡标 `Legacy`，用户明确要求才删。
