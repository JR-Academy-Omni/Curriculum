# 把一个 30 days 系列完整上线（课文 → 课堂 → 学习空间 → 首页）

课堂课怎么做见 `SKILL.md` 和 `thirty-days-series.md`。这里是课堂之外、让学员真的能学的那一半：课文写成人话、网站 Day 页、30 天地图打卡、首页、发布顺序和验收。按顺序做，一个系列走完一遍。

## 0 唯一来源

**最高一层是每个系列的逐日安排** `jr-ai-learning/docs/30-days-series/plans/<系列>.json`，流程见 `../../thirty-days-series/SKILL.md`。下表各层都按它来。

| 东西 | 唯一来源 | 谁读它 |
|---|---|---|
| 每天的课文（为什么、步骤、检查、常见错误、练习文件、成品） | `jr-ai-learning`：`apps/app/src/react-app/domains/career/content/thirty-days/<series>*.ts`（30 天入门 AI 的 Day 课文在 `domains/session/chat/learning-*-walkthroughs.ts`） | CareerOS 桌面 + 网站 Day 页（生成） |
| 课堂（课件、讲稿、配音、随堂练习检查项） | curriculum `lessons/thirtydays-<前缀>-dNN-classroom/` | 网站课堂、CareerOS 桌面课堂 |
| 系列名、章节、每天标题与图标 | web-zh `src/components/Pages/CareerOSThirtyDaysPage/series/<series>.ts` | 系列介绍页、学习空间、首页 |
| 学员进度（开始日期、打卡、连续天数） | 后端 `/v1/thirty-days/<series>/journey` | 网站地图、列表卡片 |

不另抄一份。网站 Day 页的课文是**生成**的，改课文只改 `jr-ai-learning`，再重新生成。

## 1 课文写成人话（Owner 2026-12-09：“很多内容莫名其妙根本看不懂”“没用就不要展示”）

改 `jr-ai-learning` 课文时逐天、逐行按这几条读一遍：

1. **一句人话**：有主语有动词，不写名词堆（❌“将发布条件切到缺少必填配置”“权重读回”“healthy → gate”）。术语当天第一次出现就用括号解释：“发布门禁（上线前自动检查的一关，不通过就不放流量）”。
2. **不写给做课的人看的话**：删掉制作 / 测试 / 审核备注，如“不要求付费图片模型”“无旁白、不发布”“保存、刷新、重开通过”“不自动标记掌握”“参考片不等于自己的执行结果”。
3. **不写只有桌面版才有的按钮**：“右侧导师”“作品 → 编辑内容”“保存尝试”“素材区”“练习页”一律改成工具无关的说法（“保存成一个文件，关掉再打开确认内容都在”）。
4. **每个字段做自己的事**：“做到这样就行”= 结果长什么样；“怎么检查”= 这一步专属的具体检查，写不出有用的就别写；**禁止模板句**（“对着通过检查再核对一次：…”“把你写的内容读一遍，和今天的通过检查逐条对照：…”“读回「X」和对应证据…”“对照上面的预期，看看这一步实际显示了什么”）。课程 schema 要求 `check` 非空时写真检查，别用模板凑。
5. **事实不动**：数字、日期、文件名、列名、命令、代码、数据一个不改；步骤数量和顺序不改（课堂和配音依赖它）。检查里写到的数字要能在当天成品或练习文件里找到。
6. **中英同义**：英文版不能有中文（代码注释也是），除了真实的文件夹名。
7. 不写营销腔、AI 腔，不写“示例 / 虚构”。

`jr-ai-learning` 是子模块：在临时 worktree 里改，**每条 git 命令前 `export GIT_WORK_TREE=<worktree>`**，只按路径 add 自己的文件，push 前 `git show --stat HEAD` 确认只有这些文件（曾有一次提交把整个仓库删了）。推 main 带 `[skip ci]`。

## 2 生成网站 Day 页

```bash
cd jr-academy-web-zh
node scripts/generate-thirty-days-day-lessons.js --app ../jr-ai-learning   # 读 origin/main
node scripts/generate-thirty-days-day-lessons.js --app ../jr-ai-learning --check   # 过期就 exit 1
```

- 输出 `src/content/thirty-days-web/day-lessons/<series>.generated.json`（标明生成，不手改），只有服务端 `index.server.ts` 读，页面只拿当天一份；未登录只给“为什么”一行和时长，步骤、材料、成品不进 HTML。
- 生成器里 `STOCK_CHECKS` 会把模板式“怎么检查”丢掉（页面不显示）。课文里出现新的模板句，先在第 1 步改课文，别只往过滤表里加。
- 生成后扫一遍：`右侧导师|作品 →|保存尝试|素材区|对着通过检查|逐条对照：|读回「` 应为 0；英文里无中文。
- 测试：`npx jest --runTestsByPath src/__tests__/careeros/ThirtyDaysWebLearn.test.tsx src/__tests__/careeros/ThirtyDaysJourney.test.tsx src/__tests__/StudyCenter/ThirtyDaysTab.test.tsx`。

Day 页从上到下：首屏（这一段的小地图、标题、为什么、时长 / 小飞老师 / 小测、主按钮“和小飞老师一起上这一课”、右侧“做完你手里会有”）→ 今天学什么 / 这节课谁做什么 → 今天的资料（每个文件一张卡：下载 + 预览）→ 一步步做 → 做完是这样（可下载完整成品）+ 做完对一对 → 常见错误 → 换个条件再做一次 → 上完课这一天点亮 → 前一天 / 后一天卡片；右栏“这一段”。

## 3 登记系列（新系列才需要）

1. web-zh `series/<series>.ts`：名称、一句话主题、6 段章节、30 天标题 + 做出什么 + 图标（`dayIcons.ts` 里选）。系列身份（颜色、徽章）在 `series/identity.ts`。
2. web-zh `CareerOSLearnPage/paths.ts` 的 `CLASSROOM_SERIES` 加一行：网站系列 id → 后端课堂 id（跟课件目录前缀走）。加了这一行：学习空间 30 days 列表、系列地图、Day 页、首页“30 天”区块会自动出现这个系列，不用另改。
3. 生成器 `generate-thirty-days-day-lessons.js` 加这个系列的来源文件。
4. 课件上线后，每天登记一次：`PUT https://api.jiangren.com.au/admin-cms/thirty-days-classroom/<后端课堂 id>/days/<n>`，body `{"deckId":"<课件目录>"}`（超管登录，用员工登录 token，不让 Owner 发 key）。

## 4 学习空间里的样子（不改 URL）

- 入口：`/study-center?tab=30days`（列表）→ `&series=<id>`（30 天地图）→ `&day=<n>`（Day 页）→ `&classroom=1`（课堂全屏）。旧地址 `/careeros/30-days/<series>/day/<n>` 永久跳转到学习空间；`/careeros/30-days/<series>` 只做介绍与购买，不放课文。
- 列表卡片只有一个按钮（开始学 / 继续学），都进系列地图；不放“接着学 Day N”这种直跳。
- 地图：6 段彩色路线、每天一个图标、3D 小台座、牛小匠站在今天、Day 30 宝箱；前方路线点点慢慢流动，只有两个移动箭头指向今天（不放固定的“>”）；没走到的段淡一些，当前段有光圈和“进行中 · n/5”，走完的段“✓ 完成”；牛小匠按真实进度说一句话；悬停走过的一天显示“你做出了：…”；宝箱上“还有 N 天开宝箱”。
- 打卡：上完课堂、交了下课小测就算；后端按账号记，网站、CareerOS 一份。

## 5 首页

首页“30 天”区块（web-zh `HomePage/CareerOSHome/HomeThirtyDays.tsx`）按 `CLASSROOM_SERIES` 自动列出系列：徽章、名称、一句话、30 格进度条、Day 1 / 15 / 30 做什么，点卡片进系列介绍页。系列没登记就不会出现。

## 6 AI 动手区（随堂练习交给 AI 检查）

- 规则见根仓库 `docs/prd/AI_CLASSROOM_COURSE_WORKFLOW_PRD.md` §5.3：AI 由后端发起、走匠人网关；对话和检查按学员 AI 额度扣；检查只看结果，输出 `{items:[{id,pass,reason}]}`，交回课堂 `correct` / `wrong:<检查项>`。
- 每节课要有机器可读的检查项（写在课件 `narration/script.json` 的 practice 和 `classroom.config.ts`，参考 `thirtydays-ai-d01..d03-classroom`）。没有检查项的课，课堂保留“看做好的样子 / 自己勾选”。

## 6.5 嵌入互动 Lab（Owner 2026-12-10）

某一天需要学员动手时，先查根仓库 `docs/labs/LAB_REGISTRY.md`（全部 Lab 的唯一登记表）。Lab 是模板容器：表里没有合适的，就按登记表第 2 节单独做一个新 Lab、登记，再嵌进这一天；不必只从现有 Lab 里挑。课文里只写 Lab 的 id 和第几步用，不写 URL；只嵌“可嵌入”的，每天 1–2 个，嵌入前有人打开核对内容一致。

## 7 发布顺序（只在 Owner 说“部署 / 发布”时做）

1. **后端**（进度、课堂登记、动手区接口有改动时）：`jr-academy` `Deploy Production`，`confirm=deploy`，从 main。
2. **网站**：`jr-academy-web-zh` `deploy-prod-native.yml`，`confirm=deploy`，从 main；核对 run 的 headSha = 当时 origin/main。
3. **课件**：Curriculum `Deploy Curriculum to Server`，`deck_slug` 填改过的课件目录（逗号分隔，最多 40 个）。发布前看一眼这几个目录最近有没有别人正在改的提交，有就先问，别把别人做到一半的东西带上线。
4. **admin**（课堂数据页等有改动时）。
5. 每天登记（第 3 节第 4 条），新系列才需要。

部署前确认后端 / admin 是否已被别人部署过（`gh run list` 看最近一次 headSha 是否包含需要的提交），已包含就不重复部署。

## 8 验收（线上、登录后）

- 首页“30 天”区块出现这个系列，点进介绍页，再进学习空间。
- 学习空间列表 → 地图 → 某一天：首屏、资料卡下载与预览、步骤读得懂、成品可下载、没有模板句。
- 课堂：课件出来、小飞老师、刘飞声音在播；提问答错再答对；练习一条没做到再完成；小测；回到地图这一天点亮。
- 动手：第一次出现新工具的天，请没学过的人不看提示做到交出成品（`hands-on-first-time.md` 第 8 节）；结课页能直接进下一节；举手问“这一步为什么要做”“草稿写什么”，回答对应当天任务。
- 未登录打开 Day 页只看到首屏和登录提示；未登录打开 `/curriculum/lessons/<deck>/` 跳登录。
- 电脑 1440 宽和手机各截图看一遍（截图放 `tmp/`，不进 `docs/`）。
- 报告写：上线提交、它在 origin/main 上、run 地址、验收结果；没做的明确写没做。
