- 更新 CCDV-P 第 18、19 天课件：Day 18 评估系统设计 23 页约 26 分钟，Day 19 大模型当评审 20 页约 23 分钟，把删掉的讲解全部补回；小测题干、选项和答案没动；未配音、未部署 (`lessons/thirtydays-ccdv-p-d18-classroom`, `d19`)

## 2026-12-20 · CCAR-P Day 22–25、27 课件把讲解补完整

- `lessons/thirtydays-ccar-p-d22-classroom` 到 `d25` 各从 10 到 13 页加到 21 页，`d27` 从 10 页加到 18 页。Day 22 间接注入的三层防护、读写拆开和被注入后的处理；Day 23 风险按谁碰得到、碰到会怎样排序，四类风险和接受风险的签字；Day 24 一句保留 90 天落到八站、审计和隐私分开存、成对样本查分组差异；Day 25 SLA、决策记录和交接包逐句审，三次半夜演练；Day 27 时间路标、四招和一道完整材料题。
- Day 24 换掉一道题，Day 25 换掉一道小测。Day 27 的七域题数改成和模考一致。未配音、未部署。

## 2026-12-20 · 单人录音脚本遇错自动重试

- `record-voice.py` 生成失败或请求卡住时，换新的 Idempotency-Key 重试，每句最多 2 次，重试的字数计入 TTS_CHAR_CAP；断网时用原 key 重试。8 次都没拿到录音就停下，不会把上一句的录音写进这一句。没有录音、没有部署。

## 2026-12-20 · CCAR-F 30 天课：阶段测和两套模考

- 新增 `cca-f-cert-pack/thirty-days/exams/`：第 25 天阶段测 15 题、模考 A 和模考 B 各 60 题。域分布按官方权重取整为 16 / 11 / 12 / 12 / 9，每题有中英文题干、答案、每个错误选项为什么错、官方依据和复习哪一天。41 题选自考证匠题库里匠人自己出的题，94 题新写；三份卷子互不重题，遮住答案重做 135 题全部一致。
- `check_exams.py` 查题数、域分布、id、答案位置和重题；大纲里的题数、时长和素材出处同步改到这三份卷子。还没接到网站，没有动线上题库。

- 更新 CCDV-P 第 16、17 天课件：Day 16 复杂故障诊断 20 页约 28 分钟，Day 17 事故响应 22 页约 28 分钟，把删掉的讲解全部补回；小测题干、选项和答案没动；未配音、未部署 (`lessons/thirtydays-ccdv-p-d16-classroom`, `d17`)

- 更新 CCDV-P 第 20、21 天课件：Day 20 线上质量测量 18 页约 22 分钟，Day 21 规模化成本 19 页约 22 分钟，把删掉的讲解全部补回；小测题干、选项和答案没动；未配音、未部署 (`lessons/thirtydays-ccdv-p-d20-classroom`, `d21`)

- 更新 CCDV-P 第 22、23 天课件：Day 22 延迟工程 20 页约 25 分钟，Day 23 运行时护栏 19 页约 23 分钟，把删掉的讲解全部补回；小测题干、选项和答案没动；未配音、未部署 (`lessons/thirtydays-ccdv-p-d22-classroom`, `d23`)

## 2026-12-20 · CCDV-F 每日时长写成实际时长

- 第 2 天旁白、页面和讲稿里的每日讲解时长从 15 分钟改为 22 分钟左右；大纲和第 4、22、28 天讲稿的时长一并对齐，内容没有删减。未部署（`lessons/thirtydays-ccdv-f-d02-classroom`、`ccdv-f-cert-pack/thirty-days`）

## 2026-12-20 · CCAO-F 30 天课：讲解补全，阶段测试和两套整卷出好

- `lessons/thirtydays-ccao-f-d01-classroom` 到 `d30` 按官方考试指南 v1.1 把压缩掉的讲解补回来：每天从 9、10 页加到 14 到 19 页，旁白从一千字左右加到三千多字。补上分析顺序、验证办法、脱敏和匿名化的区别、记忆的作用范围、第三方 Skill 和连接器怎么判断等内容；11 道和别处重复的小测换成新题。
- `ccao-f-cert-pack/thirty-days/exams/` 新增第 15 天阶段测试（15 题）和两套整卷（各 70 题、120 分钟），附答案、逐项讲解、复习天数和出处，说明见目录里的 README。`coverage.md` 列出每个官方考点在哪天哪一页讲。
- 第 15、28、29 天的讲稿和大纲改成指向这三份卷子，时长按实际旁白改准。没有配音、没有部署，卷子还没有导入网站。

## 2026-12-19 · CCDV-P Day 11–12 把讲解补全

- Day 11 MCP 当生产依赖管、改动怎么上线（24 页、30 分钟）：清单、工具说明与改版、固定清单、身份与令牌、超时、网关、平台对照、模型标识、影子与灰度、整组回滚。Day 12 检索与依据（23 页、26 分钟）：切块、补背景、混合检索、重排序、检索评估、新鲜度、权限、引用、两种搜法。题干、选项、答案没有改动。未配音、未部署。

## 2026-12-19 · CCDV-F 课件不把自己出的题叫真题

- 第 3、7、10、14、15、18、23、26、29 天的旁白和页面标题里，把自己出的题统一叫「考试风格的题」；第 2 天不碰「真题」的提醒保留。模考 B 第 46 题的模型换成仍在服务的 Claude Haiku 4.5（原来写的 Sonnet 4.5 已于 2026-11-30 停用）。未部署（`lessons/thirtydays-ccdv-f-d*-classroom`）

## 2026-12-19 · CCDV-F 模考 A、B 两套卷

- 新增 `ccdv-f-cert-pack/thirty-days/exams/`：模考 A、B 各 70 题、120 分钟，域分布按官方考试指南 v1.1；91 题新写，49 题选自我们自己的题库，每个选项都写了对错原因，附说明和检查脚本
- 新增 `COVERAGE.md` 官方考点对照表；大纲写明小测 5 道、没有阶段测、两套卷还没有网站入口
- 未部署

## 2026-12-20 · CCAR-P Day 18–21 课件把讲解补完整

- `lessons/thirtydays-ccar-p-d18-classroom` 到 `d21` 各从 11、12 页加到 21、22 页。Day 18 评委的几种偏差、七步校准和评估接入发布流程；Day 19 波动、重复跑、配对比较和按 trace 顺序找根因；Day 20 账单四种拆法、缓存命中率、长尾请求、延迟和模型下线的八周迁移；Day 21 四条滥用路径、拦截率和误拦率、三把尺子、审批阈值、拆单、版本绑定和超时。
- Day 20 换掉两道题，Day 21 换掉两道课堂提问。Day 3–17 统一改一句通用的小测反馈，不再说「看右边」。未配音、未部署。

## 2026-12-19 · CCDV-F 30 天课件按官方考纲核对

- 把考纲点名的英文名词在课上讲出来：orchestrator、harness、input sanitization、defensive parsing、guardrails、Files API
- 第 17 天外来内容的放法按官方文档改为先用 tool_result；第 30 天标题和大纲统一为「考前清单，和明天的模考 B」

## 2026-12-19 · CCDV-P Day 9–10 把讲解补全

- Day 9 降级、熔断与备用路径（21 页、24 分钟）：四档降级、熔断三个状态与参数、三种备用的差别、拒绝与过载分开处理、切换演练；成功率统一为 61%。Day 10 限流与吞吐（19 页、24 分钟）：三个额度表、缓存提升吞吐的完整算式、令牌桶、有上限的队伍、批处理对号、按租户分桶；改正一条练习反馈。题干、选项、答案没有改动。未配音、未部署。

## 2026-12-19 · CCDV-F 第 23–30 天课件补全讲解

- 第 23–27 天（密钥与访问、Claude Code 权限与 CI、Skill／hook／plugin、评估、排错）按完整讲稿补回考点、原因、例子、演示和易错点，旁白每天约 5,000–5,500 字
- 第 28–30 天（模考 A 与复盘、线索词与补强、考前清单）按内容需要约 3,700–4,500 字
- 30 天讲解全部补完；小测每天 5 题，答案重新核过，课文同步
- 已推送，未部署

## 2026-12-19 · CCDV-P Day 5–6 把讲解补全

- Day 5 长任务持久执行（19 页、23 分钟）：四种断法、状态放哪儿、检查点写什么、幂等键、等审批、自己写还是托管。Day 6 架构怎么选（17 页、20 分钟）：三层做法、收回与放开的信号、按路径拆数据、灰度、租户与合规约束。题干、选项、答案没有改动。未配音、未部署。

## 2026-12-20 · CCAR-P Day 12、14、15、16、17 课件把讲解补完整

- `lessons/thirtydays-ccar-p-d12-classroom`、`d14` 到 `d17` 各从 10、11 页加到 21、22 页。Day 12 凭证五处泄露、替谁办事和租户隔离；Day 14 三种连接方式逐个系统讲理由、交接单和六种状态；Day 15 一晚故障从头查到尾，限流、重试、幂等、降级逐个装上；Day 16 时间拆分和错误分类、改法排队、五类监控；Day 17 六个评估维度、召回和误报、成功标准和测试集。
- Day 15 换掉一道和课堂提问重复的英文小题，Day 1 时长改准为 22 分钟。未配音、未部署。

## 2026-12-19 · CCDV-P Day 1–4、7–8 把讲解补全

- 六天的旁白按完整讲稿和官方考纲逐项对照后补写，共 118 页：Day 1 考试形式与 720 量表分、Day 2 报名与改期重考、Day 3 九条前提逐条讲、Day 4 多 agent 编排、Day 7 上下文与记忆、Day 8 失败分类与重试。时长字段按实际旁白改为 20–26 分钟。
- 小测与课堂提问的题干、选项、答案没有改动。未配音、未部署。

## 2026-12-19 · CCDV-F 第 16–21 天课件补全讲解

- 第 16–21 天（长会话、提示词、输出格式、资料问答、工具设计、MCP）按完整讲稿补回考点、原因、例子、演示和易错点，旁白每天约 4,700–5,900 字
- 考题逐项讲为什么错；小测每天 5 题，答案重新核过，课文同步
- 已推送，未部署

## 2026-12-19 · CCAR-P Day 1、9、10、11 课件把讲解补完整

- `lessons/thirtydays-ccar-p-d01-classroom`、`d09`、`d10`、`d11` 各从 10、11 页加到 20、21 页。Day 1 讲清三个数字的原因、七个领域各自难在哪、幂等键怎么挡住重复退款；Day 9 补缓存价格、断点和有效期；Day 10 补失忆的三层原因、清记压三种办法和五档 effort；Day 11 把十四个工具逐个说清删、收窄还是换。
- 时长按实际旁白改准，Day 1 换掉一道和课堂提问重复的英文小题。未配音、未部署。

## 2026-12-19 · CCAR-P Day 2–8 课件把讲解补完整

- `lessons/thirtydays-ccar-p-d02-classroom` 到 `d08-classroom` 补回被压缩掉的原因、例子、演示步骤、易错点和不适用的情况，每天从 10–12 页加到 17–21 页，旁白从 1,100–1,700 字补到 4,800–6,300 字，一个案例从头讲到尾。
- Day 2、Day 7 换掉和课堂提问重复的英文小题，时长按实际旁白改准。未配音、未部署。

## 2026-12-19 · CCDV-F 第 11–15 天课件补全讲解

- 第 11–15 天补回界面差异、设置层级、token 与推理、模型升级、缓存与账单的原因、例子和易错点，旁白各 21–25 分钟
- 小测重写并核对答案，英文考题逐项讲为什么错

## 2026-12-19 · CCDV-F 第 6–10 天课件补全讲解

- 第 6–10 天按完整讲稿补回考点、原因、例子和易错点，旁白各 20–25 分钟，新增多页互动和逐项讲评的英文考题
- 小测重写并核对答案；第 22 天考题反馈文案统一

## 2026-12-19 · CCDV-F 30 天课：Day 1–5 补回完整讲解

- Day 1–5 的旁白从每天约 1,300–1,900 字补到 3,500–4,800 字，页数增到 15–19 页：每个考点补上原因、具体例子、不适用的情况、考法和逐项错因；同步改写 `thirty-days/day-01.md` 到 `day-05.md`，课后小测换成对应新讲法的 5 题并重新核对答案。
- Day 1 的旧考纲比例改成 3.1% 和 2.6%；Day 4 写清上下文窗口写满要减输入，调高 max_tokens 没用；Day 3 按官方文档改正 prefill 的适用模型。
- 未配音、未部署。

## 2026-12-19 · CCDV-P Day 15 统一抽样口径

- 抽样、贴标签、排行榜、群体对比几页统一为：失败的一千条全留，另配二百条正常的做对照；排行榜只算失败的一千条。时长字段改为 24 分钟。未配音、未部署。

## 2026-12-19 · CCDV-P 30 天课：Day 15 把讲解补全

- Day 15（考点 3.3 Trace Analysis at Scale）从 10 页扩到 22 页：读单条记录的五个问题、聚合、抽样、贴标签、群体对比逐个讲透，补上头部抽样和尾部抽样、按抽样比例还原失败率、相关不等于原因、四个选项逐项拆解和考试问法。时长字段按实际旁白改成 23 分钟。未配音、未部署。

## 2026-12-19 · CCDV-F 30 天课：补回 Day 22 被压缩的讲解

- `lessons/thirtydays-ccdv-f-d22-classroom` 补回 prompt injection 的原因、完整例子和考试解法：旁白从约 1,370 字加到约 4,200 字，共 20 页，新增越狱防护、外发出口、先筛一遍、代码把关、最小权限、人工确认和两页英文题讲解。
- 改正讲稿 `ccdv-f-cert-pack/thirty-days/day-22.md`：外来内容放进 tool_result，不放 user 消息。未配音、未部署。
## 2026-12-19 · CCAR-P Day 13 课件把讲解补完整

- `lessons/thirtydays-ccar-p-d13-classroom` 从 10 页加到 21 页，旁白从 985 字补到 4,400 多字：三种检索架构、contextual retrieval、混合检索和 reranking、兜底、评估两头看、英文题逐个选项讲为什么错，都用同一家公司的三张需求单讲到底。
- 换掉一道和课堂提问重复的英文小题，时长改成按实际旁白算的 22 分钟。未配音、未部署。

## 2026-12-19 · CCDV-P 30 天课：Day 3–30 互动课件，30 天做齐

- 新增 `lessons/thirtydays-ccdv-p-d03-classroom` 到 `thirtydays-ccdv-p-d30-classroom` 共 28 节，和 Day 1–2 同一套画面和语气。每天有为当天内容设计的动手互动、课堂提问、一份能复制带走的练习成果和 5 道英文小测，没有声音也能翻页，手机竖屏单独排版。
- 修正 Day 9、12、13、15 课后小测第 5 题标错的正确答案；对照 Claude 官方文档改正 `ccdv-p-cert-pack/thirty-days/` 里停止原因、拒绝处理、缓存计数等过时说法。
- 未配音、未部署；开卖前不进 `lessons.html`。

## 2026-12-19 · CCAR-P 30 天课：Day 3–30 互动课件，30 天做齐

- 新增 `lessons/thirtydays-ccar-p-d03-classroom` 到 `thirtydays-ccar-p-d30-classroom` 共 28 节，和 Day 1–2 同一套画面和语气。每天有为当天内容设计的动手互动、课堂提问、动手练习和 5 道英文小测，没有声音也能翻页，手机竖屏单独排版。
- 修正 Day 6–15 部分课后小测和 Day 27 第 4 题标错的正确答案；`ccar-p-cert-pack/thirty-days/` 里没有来源的亲身经历和过时的权限模式说法一并改掉。
- 未配音、未部署；开卖前不进 `lessons.html`。阶段测和两次整卷模考的题还没有入口，课件只讲怎么考、怎么复盘。

## 2026-12-19 · CCAO-F 30 天课：Day 3–30 互动课件，30 天做齐

- 新增 `lessons/thirtydays-ccao-f-d03-classroom` 到 `thirtydays-ccao-f-d30-classroom` 共 28 节，和 Day 1–2 同一套画面和语气。每天有为当天内容设计的动手互动、课堂提问、一份自己动手的练习和 5 道英文小测，没有声音也能翻页，手机竖屏单独排版。
- 使用政策、连接器权限、Skill 分享、Project 记忆等内容对照 Claude 官方文档核对，课件按核对后的说法讲。
- 未配音、未部署；开卖前不进 `lessons.html`。第 28、29 天的整卷模考题还没有核实到入口，课件只讲怎么考、怎么复盘。

## 2026-12-19 · CCDV-F 30 天课：Day 3–30 互动课件，30 天做齐

- 新增 `lessons/thirtydays-ccdv-f-d03-classroom` 到 `thirtydays-ccdv-f-d30-classroom` 共 28 节，和 Day 1–2 同一套画面和语气。每天有为当天内容设计的动手互动、课堂提问、一份能复制带走的练习成果和 5 道英文小测，没有声音也能翻页。
- 对照 Claude 官方文档改正 `ccdv-f-cert-pack/thirty-days/` 里过时的说法（Claude Code 权限模式、slash command 并入 Skill、key 类型、评估用例数量等）。
- 未配音、未部署；开卖前不进 `lessons.html`。第 28、31 天的模考题还没有入口，课件只讲怎么考、怎么复盘。

## 2026-12-19 · CCAR-F 30 天课：Day 3–30 互动课件，30 天做齐

- 新增 `lessons/thirtydays-ccar-f-d03-classroom` 到 `thirtydays-ccar-f-d30-classroom` 共 28 节（每节 14–19 页），和 Day 1–2 同一套画面和语气。每天有为当天内容设计的动手互动、2 次课堂提问、2 件动手任务和 5 道英文小测，没有声音也能翻页，手机竖屏单独排版。
- 对照 Claude 官方文档改正 `cca-f-cert-pack/thirty-days/` 的 Day 12、13、29、30 几处说法（`/memory` 与 `/context` 的用途、命令参数从 `$0` 开始、改名一年一次、卡 90 秒与 3 分钟的关系）。
- 未配音、未部署；开卖前不进 `lessons.html`。

## 2026-12-19 · AI 规则再精简

- `CLAUDE.md` 改为引用 `AGENTS.md`，不再重复；大纲 / lesson 规则和营销文档说明移到 `.claude/rules/`，改到对应文件时才加载。删掉通用命令、过时的课程列表和字体说明。
- 题目解析规则更新：中英文各一份，按页面语言显示；30 天课堂小测保持中英双语。

## 2026-12-19 · 课件列表：收费课和未开卖的认证课不再公开列出

- 修复 `lessons.html`：「30 天入门 AI Engineer / Agent」恢复为只列免费的 Day 1–3（`47b692390` 重跑脚本时误列了全部 30 课）；去掉 CCAR-F、CCAO-F、CCDV-F、CCDV-P 的卡片，课件目录不动。现在列出 11 个系列、303 课。
- `scripts/build-lesson-series.py` 固定这两条规则，重跑不会再改回去；认证课配音并开卖后，从 `UNLISTED` 去掉对应系列即可。未部署。

## 2026-12-19 · CCAR-F 30 天课：Day 1、Day 2 互动课件

- 新增 `lessons/thirtydays-ccar-f-d01-classroom` 和 `thirtydays-ccar-f-d02-classroom`（各 17 页）：邮箱试门、抽场景、倒排考试日历、走 agent 循环、调轮数上限、改终止判断和英文小测都能点，没有声音也能翻页和互动；已登记 `lessons.html`。未配音、未部署，Day 3–30 还没做。

## 2026-12-19 · CCDV-P 30 天课：Day 1、Day 2 互动课件

- 新增 `lessons/thirtydays-ccdv-p-d01-classroom`（11 页）和 `thirtydays-ccdv-p-d02-classroom`（12 页）：课堂提问、25 个考点自评、报名路线、改期倒推、考试日历和小测都能点，没有声音也能翻页和互动，手机竖屏单独排版；已登记 `lessons.html`。未配音、未部署。
- `ccdv-p-cert-pack` Day 1、Day 3 删掉“选多选少都不得分”，我们的官方资料里没有这一条。

## 2026-12-19 · CCAO-F 30 天课：Day 1、Day 2 互动课件

- 新增 `lessons/thirtydays-ccao-f-d01-classroom` 和 `thirtydays-ccao-f-d02-classroom`（各 9 页，单独打开时末尾多一页小测）：六域立体柱图、报名的门、六要素拼装、演示核对、动手练习和小测都能点；没有声音也能翻页和互动，手机竖屏单独打开是一列排版。未配音、未部署。

## 2026-12-19 · CCDV-F 30 天课：Day 1、Day 2 互动课件

- 新增 `lessons/thirtydays-ccdv-f-d01-classroom`（10 页）和 `thirtydays-ccdv-f-d02-classroom`（11 页）：讲稿按页切好，提问、自评表、报名清单、5 道小测都能点。未配音、未部署。
- `ccdv-f-cert-pack` Day 2 两次模考改为第 28、31 天，和 Day 29“隔两天以上”一致。

## 2026-12-19 · CCAR-P 30 天课：Day 1、Day 2 互动课件

- 新增 `lessons/thirtydays-ccar-p-d01-classroom`（10 页）和 `lessons/thirtydays-ccar-p-d02-classroom`（11 页）：七个 domain 自评表、退款日志选项排除、报名邮箱、agent 循环、上下文桌子、12 步 trace 贴标签和英文小测都能点。没有配音，未部署，没有登记 `lessons.html`；Day 3–30 还没做。

## 2026-12-19 · Claude 五门认证课：YouTube 改为推荐观看

- 五门课 30 天里的 75 条官方 YouTube 视频移到每天末尾的「推荐观看」，只留原视频链接，删掉嵌入地址；推荐语改成不看也能完成当天内容。旁白正文和其他官方内容没动。未部署。
- `CLAUDE_OFFICIAL_RESOURCES.md` 的 YouTube 用法改为推荐观看、只放链接（owner 2026-12-19）。

## 2026-12-19 · 设计说明改为 JR Craft，更新全栈班说明

- `DESIGN.md`、23 门课的 `DESIGN.md`、AI Engineer 和 AI Programming 的设计说明去掉旧的 3px 黑边加硬阴影，改为 JR Craft（以 `jr-academy-brand` 为准）；各课主题色不变，现有课件和页面没改。
- `web-code-bootcamp-or-learn-to-code-1/CLAUDE.md` 更新课名、期数和大纲现状，删掉已经完成的 5 月重构计划。

## 2026-12-19 · 精简 AI 规则文件

- `CLAUDE.md` 删除重复的 Lesson Deck 登记段、通用技术说明、package.json 和目录样板；旧 Neo-Brutalism 说明改为 JR Craft；push 说明与 Owner 2026-10-29 规则一致。

## 2026-12-19 · Claude 五门认证 30 天课：每天配官方免费内容

- 新增 `CLAUDE_OFFICIAL_RESOURCES.md`：Claude Academy 30 门公开课、官方 YouTube、GitHub 教程和文档的目录，写明每类能下载、能嵌入还是只能放链接，以及依据原文。
- 五门课 `thirty-days/day-01…30.md` 末尾各加一节「今天配套的官方内容」，每天 1–3 项，共 340 项；旁白正文没动。可下载的开源文件放在各包 `official/`，带许可证和来源。未部署。（`cca-f`、`ccao-f`、`ccdv-f`、`ccdv-p`、`ccar-p` 的 `cert-pack`）
- YouTube 政策不许收费才让看嵌入视频，网页上放播放器还是原视频链接待 owner 定。

## 2026-12-18 · 30 天入门 AI Engineer / Agent：30 节课堂课件

- 新增 30 节课堂课件（3D 版），每节 8 页，配三人对话讲稿、课堂提问、练习和 5 道小测。课件里的命令和输出都来自课程配套的售后 Agent 项目在练习模式下实际跑出的结果，没有调用模型。讲稿状态为 script-only，还没录音。lessons.html 只登记免费的 Day 1–3，Day 4–30 登录学习空间后才能打开。未部署。（`thirtydays-ai-engineer-agent-d01…d30-classroom`）
- 重新生成 thirty-days-series 的 course-structure.md，这门课改为即将开课（upcoming）。

## 2026-12-18 · AI Engineer 第八期价格与开班日

- owner 2026-12-18 定第八期：标准价 AUD $4,600，早鸟价 $3,800（截止 2027-01-10），2027-01-17 开班。PROMOTION_PLAN 写入已确认字段并把 T-42…D+14 换成具体日期；FUNNEL_PLAN、PERSONAS 的 $3,850 / $3,000 和产品目录的 $3,500+GST 标为历史价；COHORT_ECONOMICS 按新价补算开班人数。线上课程页未改。
- 美国先不开美东时间直播班，只做英文／中文 SEO 和自学产品（owner 2026-12-18）；PROMOTION_PLAN.us.md 顶部注明直播班计划暂缓。

## 2026-12-17 · Claude 课动手区：要 Projects、连接器、扩展的练习改成匠人 AI 能做的

- 动手区只有匠人 AI 文字对话，12 天的练习原来要学员在动手区用 Projects、Drive 连接器、Chrome 扩展、Cowork、Artifact、Excel、Research、技能或记忆，做不下去。现在第一条消息直接带上今天的资料全文：Day 16、17 把项目指令和四份资料写在第一条消息里当作项目；Day 19 把三份文件当作“拾光练习”文件夹，权限和断开位置由学员从自己的 Claude 抄来填进去；Day 20 新旧四份资料分三轮回答同一组问题；Day 23 贴四个网页源码，订单改为列出每一栏和操作清单让学员审；Day 24 贴九个文件，出不删文件的计划和改动清单，学员自己挪；Day 11、12、14、15、18、28 真功能仍在自己的 Claude 里做，动手区负责出标准答案、公式、简报或整理记录，学员把结果贴回来核对。检查项、课件上的检查清单和步骤同步改；检查项 id 不变，已录的反馈语音和讲稿配音一句没动，仍全部对得上录音。未部署。（`thirtydays-claude-for-work-d11/d12/d14/d15/d16/d17/d18/d19/d20/d23/d24/d28`）

## 2026-12-17 · 30 天课堂动手区：不能上传就贴进来

- 动手区不能上传文件，练习提示改成“从今天的资料复制、贴进来”：Claude 课 Day 2 第一句换成白板文字版（划掉的用 ~~ 包起来），课件提示加了“发不了照片就贴白板文字”；Day 5 第一句直接带上 sales-nov.csv 全文，课件改说复制粘贴；Day 16、19、23 课件里“上传到对话里”改为从今天的资料复制全文贴进去；SEO Day 3 和零基础编程 Day 18–21 的第一句写明自己贴上文件全文。只改了不配音的文字，讲稿配音没动。`check-classroom-practice.mjs` 检查 `spec.attachments`（只能是本课 `public/images/` 里的图）。未部署。（`thirtydays-claude-for-work-d02/d05/d16/d19/d23`、`thirtydays-seo-with-ai-d03`、`thirtydays-coding-from-zero-d18…d21`）

## 2026-12-17 · AI Engineer W12 精简为 17 页

- AI Engineer W12 17 页精简版已部署并线上回读（课件与 PRD / 讲师流程 / 讲义 / 来源表 200，noindex）
- AI Engineer W12 课件精简为 17 页（约 45 分钟）：讲师反馈 36 页讲不完。删掉目录、七样证据清单与打勾页、两个角色、三级审核页、W11 复习、弱介绍、三组追问链与强回答、Router 位置图、capability matrix、五种失败、事故单 #16、routing decision 记录、第 4 段选择边界；三级审核、Router 位置、硬过滤改为在保留页的讲法里口头交代；同步 PRD / RUNSHEET / WORKSHEET / SOURCE_MAP / README / `lessons.html` / `deploy.yml` 注释

## 2026-12-16 · CCDV-F、CCAR-F 课堂换成 Vivi 3.0 新声音

- CCDV-F 10 个课堂换回 v1.1 新考纲画面和讲稿，354 段全部用豆包 Vivi 3.0 重新配音，统一语速和音量；已从 main 发布并绑定到各章节。CCAR-F 7 个课堂（263 段）同样换声音，第 1 章和考前冲刺章用 v1.2 讲稿和画面。课件目录去掉 12 处“经典课堂”说明，CCDV-F 卡片的讲师和时长改为新值。（`ccdv-f-*`、`lessons.html`）

## 2026-12-16 · Claude 课 Day 4–30 课堂

- 「30 天用 Claude 做好你的工作」其余 27 节课堂课：课件、三人对话讲稿、课堂提问、练习讲评和小测，内容按真实跑 Claude 的结果写。分批录音，语速约 280 字/分；已录好：Day 4–30。`record-dialogue.py` 遇到识别工具崩溃会换个留白长度重试。未开售，未部署。（`thirtydays-claude-for-work-dNN-classroom`）

## 2026-12-16 · CCAR-F 课程包按现行文档改了几处技术说法

- 第 7、9、10 课：工具名长度上限改成 128；补上强制 `tool_choice` 在 Fable 5.2、Opus 5.5、Sonnet 5.5 上返回 400 的说明和替代做法；temperature 一段改成现行行为（非默认值返回 400），去掉查不到出处的引文；上下文窗口按现行模型更新。自测题答案不变，只在两道题的解析里补一句。未部署。（`cca-f-cert-pack`）

## 2026-12-15 · Claude 课 Day 3 配音完成

- 36 段全部录好并核对，约 280 字/分。实测 Seed Audio 不听语速描述（各页 190–306 字/分），`record-dialogue.py` 加 `--pace auto`，按页调到一致，以后每课录完都跑。累计用量 29.6 分钟。未部署。（`thirtydays-claude-for-work-d03-classroom`、`ai-classroom-course`）

## 2026-12-15 · Claude 课 Day 1、Day 2 配音提速

- 两课从每分钟约 220 字提到约 280 字，和刘飞 2.0 的课一致：缩短停顿、说话快 15%，用原录音处理，没有重录；字幕和换人时间一起对齐。`record-dialogue.py` 加 `--pace` 和语速检查（低于 255 字/分不能收尾），三位人物的录音描述改成语速明快。未部署。（`thirtydays-claude-for-work-d01/d02-classroom`、`ai-classroom-course`）

## 2026-12-15 · CCAR-F 直通包：第 10 课自测题换成考纲点名的考点

- `cca-f-cert-pack` 第 10 课 4 道考 context editing、prompt caching、memory tool、服务端 compaction 的自测题，换成 v1.2 Domain 5 点名的考点：滑动窗口与事实块、工具定义占用上下文、升级决策、人工复审校准。正文把这四个接口功能标成「了解即可」，补了考纲点名的做法（事实块、scratchpad 文件、状态清单、`/compact`）；第 12、13 课同步。
- 与官方样题考点相同的几道题（第 6、7、9、13 课）保留考点和答案，情景或选项改开，不再和样题的选项组合相同。未部署。

## 2026-12-15 · CCAR-F 直通包：早先的中文自测题改成英文

- `cca-f-cert-pack` 第 1、6、7、8、9、10、13 课的 35 道自测题和第 8 课的 1 道追加题，题干、选项、解析全部改成英文，答案和考点不变，按 Exam Guide v1.2 核对；一眼就能排除的干扰项换成了要靠考点才能判断的。中文教学正文没动。`public/outline.json` 和 `drafts/` 同步。未部署。

## 2026-12-15 · Claude 直通包：考试语言、考试指南链接、自测题解析改英文

- 考试语言改成「英文和日文，没有中文版」（CCAO-F、CCDV-F、CCAR-P、CCDV-P 的考试形式课）。考试指南一律直接链接公开 PDF，不再写「在认证页下载」；注册课和 CCAR-F L01 同步补上链接。
- 课里的自测题解析全部改成英文（CCAO-F 7 道加 L14 的 10 条判断练习、CCDV-F 8 道、CCAR-P 11 道、CCDV-P 10 道），题干、选项、解析都是英文，中文教学正文没动。CCDV-P 课程介绍里的「中文逐项解析」同步改掉。
- 对照四份考试指南 PDF 逐项核了新写的正文：域名、权重、考点、题数、改期和重考规则都一致，没有需要改的事实。CCAR-F 原有的域课自测题（题干到解析都是中文，早先写的）这次没动。未同步生产，未部署。（`ccao-f-cert-pack`、`ccdv-f-cert-pack`、`ccar-p-cert-pack`、`cca-f-cert-pack`、`ccdv-p-cert-pack`）

## 2026-12-15 · 四个旧 Claude 直通包补齐课时正文

- CCAO-F、CCDV-F、CCAR-P 三个包原来 16 节都只有介绍和步骤，现在每节都有正文：域课按官方考纲的考点写规则、对照表、动手任务和一道英文自测题（附中文解析和官方文档链接），实战课给完整的操作步骤和练习材料，模考课给读题动作、复盘表和考前清单。CCAR-F 补上原来空着的 L03、L04、L14、L15。五个包的注册课和预约课统一补了操作说明。（`ccao-f-cert-pack`、`ccdv-f-cert-pack`、`ccar-p-cert-pack`、`cca-f-cert-pack`、`ccdv-p-cert-pack`）
- CCAR-F 两份阶段测试选好了题：阶段一 15 题、阶段三 60 题，全部取自考证匠 CCAR-F 题库里匠人自己出的题，按 27/18/20/20/15 分配，题目编号见 `cca-f-cert-pack/STAGE_TESTS.md` 和 `stage-tests.json`。线上的空测验和「必须通过才能继续」没有改，处理办法写在同一份文档里。未同步生产，未部署。

## 2026-12-15 · CCDV-P 考试直通包

- 新增 `ccdv-p-cert-pack`：18 节（2 节考试说明、2 节注册与预约任务、1 节路线图、10 节逐域精析、1 节发布评审实战、2 场模考），八个域按官方权重 17/20/12/10/12/8/11/10 分配课时，25 个考点逐个落到课时（对照表在 `SYLLABUS_OFFICIAL.md`）。每节有正文、动手任务、英文自测题和官方文档链接，配套考证匠 CCDV-P 十章。包价和账户管理费未定，期次保持 PLANNING，不开售。课程目录和 `CLAUDE_CERT_FAMILY.md` 同步写明五门都有直通包。未同步生产，未部署。（`ccdv-p-cert-pack`、`CLAUDE_CERT_FAMILY.md`、`.github/workflows/deploy.yml`）

## 2026-12-15 · 30 天入门 AI Day 11 不再复制海报代码

- Day 11：练习改成让 AI 发一个能直接打开的海报文件，不贴代码；删掉讲“贴进作品、别带代码框线”的录音，其余沿用原录音。Day 9 文件名跟网站资料一致（notice-card.png）。未经零基础试学。（`lessons/thirtydays-ai-d11-classroom`、`lessons/thirtydays-ai-d09-classroom`）

## 2026-12-15 · 30 天用 Claude 做好你的工作：Day 1–2 配音完成，三节改成真实跑出来的结果

- 用 Claude 网页版把三天的任务真做了一遍，课件、讲稿和小测按真实结果改写；Day 1 加“从打开到存好”、Day 2 加“第一次传照片”的真实界面带做。Day 1、Day 2 三人对话配音录完并检查通过（Seed Audio 1.5）；Day 3 还差 10 段，等火山引擎账户恢复后补录。未经零基础试学，未部署。（`lessons/thirtydays-claude-for-work-d01–d03-classroom`、`lessons.html`）
- 课件制作说明写明：手机上课件固定 16:9，整页等比缩小，不为手机重新排版。（`talk-deck`）

## 2026-12-15 · 30 天入门 AI Day 3 改成用一句话改图

- 按学员反馈去掉代码改图：换成真实聚餐插画，学员看着图写一句话、点「改图」，对照四条检查；原录音保留，只剪掉讲代码的句子。未经零基础试学。（`lessons/thirtydays-ai-d03-classroom`）

## 2026-12-15 · 30 天课按测试反馈补上真实界面带做（七节）

- 数据分析 Day 2–5：截图全部换成现在的 SQL 练习台（十张表）；Day 2 加直达按钮和 5 行小表讲 SELECT、FROM、COUNT(*)；Day 3 任务框写明交什么，加接手订单表的带做（缺失、重复、日期覆盖各影响哪个结论）；Day 4 加第一条查询五步带做和查重复的三层中间结果，统一在练习台里运行；Day 5 加能答和不能答的填好例子，写明不用附 CSV。老师讲解仍用录音里的小数据，练习页说明以练习台数字为准，录音没改。
- DevOps Day 1–2：加发布控制台真实截图带做，写明今天只看清单和初始流量、哪些按钮不点；Day 2 先讲用途，演示一次 200 但版本不对的不通过。
- SEO Day 1：加两个用途例子和 Search Console 真实界面（添加网站、网址前缀）；选验证方式和验证成功两步先用文字，缺截图。
- 七节都未经零基础试学。

## 2026-12-15 · 五门 Claude 证书：课程包、课堂讲稿和目录按现行考纲统一

- CCAR-F 直通包改到 Exam Guide v1.2：L01、L02、L05–L12、L16 课文和考纲事实表更新，补上会话接续、结构化报错、内置工具选择、plan mode、CI/CD、升级与人工复审，以及 v1.2 新增的轮数与花费上限、system prompt 参数、`REVIEW.md`、滑动窗口和工具定义占用；L10 写明 prompt caching 实现细节不考。（`cca-f-cert-pack`）
- 四个直通包和实战冲刺班的报名实战改成新流程：Partner Academy 注册 → Pearson 选时间并付款；改期线上 1 小时、考场 48 小时；“四门”改为五门证书；伙伴身份统一为徽章原话。（`*-cert-pack`、`cca-f-claude-code-bootcamp`、`CLAUDE_CERT_FAMILY.md`）
- CCAO-F、CCDV-F、CCAR-P 对应课时补入 Skills 与 effort、记忆与数据保护、流式事件与 Files API、权限模式、幂等与备用路由、模型迁移、租户隔离等考点。
- CCDV-F 10 节和 CCAR-F 7 节配音课堂保留原版声音、讲稿和画面，作为经典内容继续使用；其中 12 节有旧考试信息，目录卡片加说明并链接到新版章节正文。改好的 v1.1 讲稿和画面留在分支 `ccdv-f-classroom-v1-1-pending-audio` 备用。（`lessons.html`）
- 课件首页和 Lesson 目录里的旧题数、旧权重一并更新。（`.github/workflows/deploy.yml` 的首页卡片、`lessons.html`）

## 2026-12-15 · 30 天用 Claude 做好你的工作：Day 1–3 AI 课堂样课

- 新增 Day 1 结构化 Prompt 五要素、Day 2 白板照片变会议纪要、Day 3 反向提问三节课堂课件，各 8 页，三人对话讲稿、课堂提问、动手练习和 5 道小测；电脑和手机排版已看过截图。未配音、未部署。（`lessons/thirtydays-claude-for-work-d01–d03-classroom`、`lessons.html`）

## 2026-12-15 · 30 天课制作规则：第一次用操作台要带着做完一题

按员工 12 月 15 日测试反馈（SEO、数据分析、DevOps 前几天），新增 [动手环节规则](.claude/skills/ai-classroom-course/references/hands-on-first-time.md)：动手前要答得出的六个问题、真实界面完整带做、新语法先用小例子、任务旁放填好的一条、上线前找没学过的人试做。课件规则里的“不放截图”改清楚：代码和结果用真组件，教工具用真实界面截图。四个制作 Skill 都指到这一份。课件本身还没改，缺口记在 jr-ai-learning 逐日安排里（`ai-classroom-course`、`ai-classroom-deck`、`thirty-days-series`）

## 2026-12-15 · 匠说 Vol.12 线上圆桌

新增 [FDE 做什么？怎么转型？](lessons/jiangshuo-vol12-fde/PRD.md) 15 页观众版，含三位嘉宾、八道议题、观众问答、第 13 期报名预告及独立致谢页。[在线放映版](https://jracademy.ai/curriculum/lessons/jiangshuo-vol12-fde/)已部署，已从官网目录打开并核对翻页、手机横屏和第 13 期报名码。

## 2026-12-15 · CCDV-F、CCAR-P 考试直通包换成 v1.1 考纲

- 按 Anthropic 2026-12-07 生效的 Exam Guide v1.1 改两门直通包：CCDV-F 53 → 70 题，八域权重 17/20/8/10/12/15/8/10，删掉已不在考纲里的子技能权重表、第三方框架专题和「Claude Code 只占 3.1%」话术，改成新旧考纲对照和诊断题型；CCAR-P 63 → 70 题，七域 18/13/21/17/16/7/8，删掉「不是加难版、F 里 0 次出现的 40%」话术（v1.1 明说以 Foundations 为已知前提，GDPR/HIPAA/FedRAMP、A/B 测试已不在考纲），实战课改为检索架构选型与审 ADR / 交接包。考纲事实表、DESIGN、PERSONAS、PROMOTION_PLAN、大纲、介绍页同步，课时数和课程代号不变。四门共用的 CLAUDE_CERT_FAMILY.md 改题量与改期规则（线上监考考前 1 小时、考场 48 小时），三门直通包大纲里的改期说法一并更正。未部署（`ccdv-f-cert-pack`、`ccar-p-cert-pack`、`ccao-f-cert-pack`、`CLAUDE_CERT_FAMILY.md`）

## 2026-12-15 · CCAO-F 考试直通包换成 v1.1 六个考试域

- 按 Anthropic 2026-12-07 生效的 CCAO-F Exam Guide v1.1 改课程包：考纲事实表改为 70 题（60 题计分）、六个域（15/20/15/18/15/17）及 v1.0 对应关系；大纲 L05–L11 换成新域名和权重，原 Domain 7 排障那节改为跨域排查专题（v1.1 并入 D1 与 D5），课时数、课程代号不变；L02、L15、L16 改为 70 题；介绍页、DESIGN、PERSONAS、PROMOTION_PLAN 的权重话术同步，不再引用 v1.1 已删去的“不需要开发或 API 经验”原话；outline.md 由 outline.json 重新生成。生产课程未同步，未部署（`ccao-f-cert-pack`）

## 2026-12-14 · 30 天入门数据分析：屏幕和录音说法一致，Day 6–17 练习页直接打开起始文件

- Day 2 讲解页的配图说明改成和录音一样的说法（“新建一个文件：在课程模板里点 q1.sql，练习台会帮你建好”），7 步演示按练习台新版（模板按 Day 折叠）重新实拍；Day 6、7、8、9、12、15、16、17 练习页写明“在 SQL 练习台里写和运行，结果发给 AI 助手”，任务说的是“在课程模板里点 xxx.sql（今天的起始文件）”，与录音里的“起始文件”对得上，另加“打开起始文件 xxx.sql”按钮，发给 AI 的话不再说“存成”。讲稿和录音未改。未部署（`lessons/thirtydays-ai-data-analysis-d02/d06/d07/d08/d09/d12/d15/d16/d17-classroom`）

## 2026-12-14 · 30 天入门数据分析：Day 1–3 课堂补齐看参考、练习台用法和写作模板

- Day 1 练习页每条检查写清看哪份资料、怎样算过，新增“看参考：AI 列出的列名”面板（六个 CSV 的真实文件名和列名、customers.customer_id → orders.customer_id 关联例子、另外两张表从哪来）；Day 2 用 7 张真实 SQL 练习台截图逐步演示（打开 → 跑 first_look.sql → 打开 q1.sql 模板 → 填空 → 运行 → 复制结果 → q2、q3 照样做），练习页给出“打开 SQL 练习台 / 直接打开 q2.sql / q3.sql”入口并写明哪一步用练习台、哪一步发给 AI；Day 3 新增三块写作模板、一段用 q2 真实数字写成的坑和 Day 2 参考结果（q1/q2/q3 全表）。讲稿和录音未改，不需要重新配音。未部署（`lessons/thirtydays-ai-data-analysis-d01/d02/d03-classroom`）

## 2026-12-14 · AI Engineer W12 System Design & Model Routing

- AI Engineer W12 System Design & Model Routing 课件已部署并线上回读（36页，课件与 PRD / 讲师流程 / 讲义 / 来源表可打开，页面与响应头均为 noindex, nofollow，控制台无报错），目录卡片改为「已部署」；讲师逐字稿未部署（`lessons/ai-engineer-cohort-07-w12-system-design-routing` / `lessons.html`）
- 新增 AI Engineer W12 Production AI System Design & Model Routing 36页理论课课件（90分钟，Zoom 线上，页面不放讲师指令、不用备注，讲法与完整答案放讲师本地 PDF 逐字稿）：全课是一轮项目深挖面试，学员拿 CareKind 当自己的项目，轮流当面试官和候选人，提示逐段减少；七样证据清单贯穿全课，接 W13 release evidence pack；讲清 CareKind 流水线与三级审核，production architecture 总图，Model Router 的位置与不能绕过的六件事、task taxonomy、capability matrix 先硬过滤再排序、四种路由方式与 cache 失效，五种失败、fallback 规则与 human escalation、router 评测与 routing decision evidence，Prompt / RAG / Tools / Memory / Routing / Fine-Tuning 选择边界，最后按真实条件完整模拟；事故单 #15–#16 与所有数字为虚构教学示例；附 PRD / RUNSHEET / WORKSHEET / SOURCE_MAP / QA，登记课件并补构建与复制步骤（`curriculum/lessons/ai-engineer-cohort-07-w12-system-design-routing` / `lessons.html` / `deploy.yml`）

## 2026-12-14 · 30 天零基础编程、30 天 SEO：Day 15–30 配音完成

- 新增零基础编程和 SEO Day 15–30 共 32 节的课堂录音（小飞老师、小花老师、小林三人对话，Seed Audio 1.5，Owner 2026-12-13 批准、上限 300 分钟，实用 224.1 分钟）；课件清单带上说话人和每句开始时间，32 节构建和清单校验全部通过。两门课 Day 1–30 录音已齐。未部署。(`lessons/thirtydays-coding-from-zero-d15–d30-classroom`, `lessons/thirtydays-seo-with-ai-d15–d30-classroom`)

## 2026-12-12 · 30 天零基础编程：对话版讲稿

- 更新 Day 15–30 讲稿为小飞老师、小花老师和小林的课堂对话（未配音，课件清单还没带说话人）；Day 12–13 刘飞 2.0 录音入库，Day 1–13 录音已齐。未部署。(`lessons/thirtydays-coding-from-zero-d12–d30`)

## 2026-12-12 · 30 天入门 AI 知识库：对话版讲稿与配音进度

- 更新 Day 9、Day 17–30 讲稿为小飞老师、小花老师和小林的课堂对话（未配音）；Day 15–16 刘飞 2.0 录音入库，Day 1–8、10–16 录音已齐。未部署。(`lessons/thirtydays-ai-knowledge-base-d01–d30`)

## 2026-12-12 · 30 天课堂可以写成三个人的对话

- 新增对话版讲稿约定和录音工具 `record-dialogue.py`（一页录一条、按停顿切段、写每句开始时间、核对念的字和音量）；讲稿检查支持对话；零基础编程 Day 14 改成小飞、小花、小林三人对话，课件清单带上说话人。未配音，未部署。(`.claude/skills/ai-classroom-course` / `lessons/thirtydays-coding-from-zero-d14-classroom`)

## 2026-12-12 · 30 天 AI 知识库课件在网页上就能做练习

- 30 天入门 AI 知识库：24 节课的练习页新增「打开纸港知识库」，在课件上层打开网页 Lab（`llm-lab / knowledge-base`）；30 节讲稿和做法不再指向只有 CareerOS 才有的位置；Day 27、Day 30 练习页附可复制的工作区副本。未配音，未部署。(`lessons/thirtydays-ai-knowledge-base-d01–d30`)

## 2026-12-12 · Lesson 列表作为全部课件的默认总目录

- 更新 lessons.html：补登记 30 天系列 9 个系列 270 课、标记 10 份 CCDV-F 课件、列出 5 份尚未提交的课件，新增搜索框；新增 `scripts/build-lesson-series.py` 与 `check-talk-decks.py --coverage` 漏登记检查。(`lessons.html` / `scripts`)
## 2026-12-12 · 30 天入门 AI 求职：动手练习都在网页课堂里做

- 更新 30 节课堂课：随堂练习接进网页课堂的动手区，材料和第一条消息已放好，4 个检查项逐条检查并说明差在哪里；练习讲稿改写，去掉 CareerOS 才有的位置；课件清单补上小飞老师、讲评音频和正式网址。未配音，未部署。(`lessons/thirtydays-ai-job-search-sprint-d01…d30-classroom`)

## 2026-12-12 · MCP 入门课件

- 新增「MCP 是什么：给 AI 接上公司的工具」13 页 Talk Deck 3D（45 分钟，非技术学员），附 PRD、讲师流程、工作单、来源表，登记 lessons.html，未部署。(`lessons/mcp-introduction`)

## 2026-12-12 · 企业 AI 自动化实战营第四次课

- 新增第 10 页「多人一起改内容」branch 原理图（五步对齐分支图、Pull Request 审核、冲突处理），课件增至 22 页；同步 lessons.html、PRD 与讲师备注，未部署。(`lessons/enterprise-ai-automation-content-tools`)

## 2026-12-12 · 30 days 全系列课程结构写进 Skill

- 更新 `thirty-days-series` Skill：加上课程结构（系列 → 6 段 → 每天 → 一节课堂 8 页）和动手练习的做法；新增 `references/course-structure.md`，9 个系列 270 天每天学什么、做完手里有什么，由 jr-ai-learning 的逐日安排生成，核对脚本会比对。

## 2026-12-12 · 30 天入门 SEO Day 14/16/17/19 AI 课堂：原图可下载、真实官方来源

- 修改 30 天入门 SEO 四节 AI 课堂（`lessons/thirtydays-seo-with-ai-d14/d16/d17/d19-classroom`）：Day 14 练习页点旧文件名可下载 guide-1.html 的 5 张原图（`public/practice/`，体积与 image-list.csv 一致，合计 10190 KB），开场和讲稿不再让学员用自己手机里的照片；Day 17 讲解页可下载刹车片对比照片 brake-pads-oil.jpg；Day 16 / 19 的两条 .example 来源换成 SRAM Disc Brake Troubleshooting 和 Liqui Moly Bike Chain Spray 产品页，“原文”按页面原话改写，链接文字改为“SRAM 的碟刹磨合说明”。照片用 Codex 生成，内容与 jr-ai-learning 课文同步。讲稿检查、类型检查（除 vite.config 缺 node 类型外 0 错）通过；未重新截图，未配音，Local，未部署

## 2026-12-12 · 30 天入门 SEO Day 1、Day 24 课堂和课文对齐

- 修正 30 天入门 SEO Day 1 AI 课堂（`lessons/thirtydays-seo-with-ai-d01-classroom`）：标题按逐日安排改成“接上 Google Search Console 并验证网站”（封面、页面标题、讲稿、package 描述）；讲稿来源说明改为依据课文 seo-with-ai-days-1.ts；验证记录按课文补成 7 行（加资源类型、改了哪里，明天读数写 pages.csv），演示第二步加“选网址前缀”，练习检查和完成样例同步。讲稿检查、类型检查通过，缩略图已重拍。Day 24（`thirtydays-seo-with-ai-d24-classroom`）完成样例里的速答段字数按课文的数法（汉字、数字、字母、标点各算 1 个，空格不算）改成 71 / 67 / 78。只有讲稿，未配音，Local，未部署

## 2026-12-12 · 30 天零基础编程 Day 12–16 AI 课堂

- 新增 30 天零基础编程 Day 12–16 五节 AI 课堂课件（`lessons/thirtydays-coding-from-zero-d12..d16-classroom`，沿用 Day 1 的 3D 版式，小飞老师讲稿，每节 8 页，未配音，五节共用同一份 `src/styles.css` 和 `src/jsLab.tsx`）：Day 12 做一个迷你计算器（学员把 AI 给的 calculator.html 贴回页面，程序按 12 和 3 点四种运算，查 id、type="text"、15 / 9 / 36 / 4，"12"+"3"="123" 单独讲评）、Day 13 用数据自动生成卡片（在页面上给 script.js 写 projects 列表和循环，程序数卡片、查 className 和深色按钮，再加第 4 项；少逗号的真实 SyntaxError、只剩最后一张、没有边框三种错都在沙盒里真跑）、Day 14 输入框为空时给提示（学员加三道检查，程序把 day14-test-cases.txt 的 7 种输入和原来的算式都试一遍；0 / NaN / Infinity、没 trim、少 return 都是现场算出来的）、Day 15 让 AI 解释代码再自己改一处（学员自己改第 73 行并填行号，程序查 3.33 / 0.3、原来的结果和提示、只改了一行、行号对得上，可下载填好“改了哪一行”的 day15-change-note.md）、Day 16 写一页记账工具说明（页面上填字段表、汇总、第一版不做，程序查 3–5 个字段、“长什么样”是真实的值、汇总最多两条、不做至少 3 件，再把整页填进挑毛病的 AI 要求，学员确认改过后下载 tool-spec.md）。计算器、主页和说明模板逐字取自课文 coding-from-zero-code.ts / days-3.ts / days-4.ts。讲稿检查、类型检查、vite 构建、桌面与手机截图、review-slides、交互走查（先错后对）通过，缩略图已生成；`build:classroom` 因没有音频清单按预期停在配音检查。付费日不登记 lessons.html。Local，未部署

## 2026-12-12 · 30 天入门 SEO Day 22–26 AI 课堂

- 新增 30 天入门 SEO Day 22–26 五节 AI 课堂课件（`lessons/thirtydays-seo-with-ai-d22..d26-classroom`，沿用 Day 1 的 3D 版式，小飞老师讲稿，每节 8 页，五节共用一份 `src/styles/day.css`）：Day 22 死链和 404（在页面上改 old-page.html 和首页那行链接，DOMParser 查删掉春季活动链接、0 秒跳转到 pricing.html、内链直指新地址、链接文字不写“点击这里”）、Day 23 规范链接（改首页和价格页的 head，程序查 canonical 是正式 https 地址、价格页指向自己、每页只有一个）、Day 24 速答段（给价格页写 40–80 字速答段，上面的页面实时跟着变，程序查字数、第一句给价格、数字都在价格表里、不靠上下文不写口号）、Day 25 AI 搜索引用（审 4 行观察记录：没出现却写了来源、网址不是复制来的、下一步没法下手）、Day 26 和 Day 2 对比（填“抓取在改动之后吗”、给 3 页选判断、验算 23 ÷ 1510 的点击率）。课堂提问与练习按错法讲评，内容和数字取自 jr-ai-learning 逐日安排、课文和课程资料；第 4 天起是付费内容，不登记 lessons.html。讲稿检查、类型检查、vite 构建、桌面与手机截图、review-slides、交互走查（先错后对、显示答案）通过，缩略图已生成；只有讲稿，未配音（`build:classroom` 因没有音频清单按预期停在配音检查），Local，未部署

## 2026-12-12 · 30 天零基础编程 Day 22–26 AI 课堂

- 新增 30 天零基础编程 Day 22–26 五节 AI 课堂课件（小飞老师，讲稿未配音，`voiceStatus: script-only`）：Day 22 修好“12.5元”算成 NaN（九行对照表，学员在页面上改 app.js，程序真的跑一遍九行）、Day 23 对比 AI 改动并拒绝一处（三处逐处留或撤回，按选择拼出 app.js 真的打开试）、Day 24 用 git 存下 5 个版本（终端输出是真的跑 git 2.51.0 记下的，贴 git log 逐条检查，点任一版本看那一版的页面）、Day 25 自己加一个想要的功能（9 页：先写 3 条验收标准并检查，再放进导出 CSV，程序记 6 笔、导出、查表头、两位小数和 \uFEFF、删一笔看总计）、Day 26 放到网上（检查网址样子并真的打开学员的 GitHub Pages 网址）。记账小工具代码逐字取自课文 coding-from-zero-code.ts；各课附 5 道中英小测和缩略图。付费天不登记 lessons.html。Local，未部署（`lessons/thirtydays-coding-from-zero-d2{2..6}-classroom`）

## 2026-12-12 · 30 天零基础编程 Day 27–30 AI 课堂

- 新增 30 天零基础编程 Day 27–30 的 AI 课堂课件（`lessons/thirtydays-coding-from-zero-d27..d30-classroom`，沿用 Day 1 的 3D 版式，小飞老师讲稿，每节 8 页，未配音）：Day 27 找 3 个人试用、记下卡点，Day 28 根据反馈只改一处（删除前先确认），Day 29 把记账小工具写进个人主页，Day 30 结课展示（2 个网址 + 一页结课记录，系列结束）。记账工具、个人主页的 index.html / style.css / script.js、试用和结课模板逐字取自课文；画面里的记账小工具和个人主页都在沙盒里真的在跑（填“15块”被拦住、删除时弹出确认框、主页卡片用学员自己的第 3 项画出来）。四节共用一份 `src/components/live.tsx`。练习由程序检查：Day 27 查试用记录（三人各一节、卡点具体、原话加引号、共同问题标人、不写手机号），Day 28 查贴回的 deleteEntry（确认在第一行、别处没改），并在预览里点删除、先取消再确定，Day 29 查 projects 第 3 项（引号没坏、AI 和自己分开写、https 网址），Day 30 查 wrap-up.md（两个 https 网址、至少 3 条写了第几天的具体问题、AI / 我 / 拒绝过的一处、下一步）；“网上那一版”和“手机上打开过”由学员自己确认。讲稿检查、类型检查、桌面与手机截图、review-slides 与练习走查（先错后对）通过，缩略图已生成；`build:classroom` 因没有音频清单按预期停在配音检查。付费日不登记 lessons.html。Local，未部署

## 2026-12-11 · 30 天零基础编程 Day 17–21 AI 课堂

- 新增 30 天零基础编程 Day 17–21 的 AI 课堂课件（`lessons/thirtydays-coding-from-zero-d17..d21-classroom`，沿用 Day 1 的 3D 版式，小飞老师讲稿，每节 8 页，未配音）：Day 17 能新增一条记账记录、Day 18 能删除并自动算总计、Day 19 刷新页面后数据还在、Day 20 按分类统计花费、Day 21 给 AI 写一份问题描述。记账工具的 index.html / app.js 和 6 笔测试数据逐字取自课文代码，画面里的工具都是在沙盒里真的在跑（真实 local storage 面板、刷新按钮和 Console 红字）。Day 17–20 的练习由程序检查学员贴回的 app.js（按课文步骤自动记账、删除、刷新后核对条数与 55.40 / 50.90 / 99.50 / 74.50 等数字），Day 19 另写一句“数据存在哪”；Day 21 学员先在页面里的工具上填 12.5元把毛病做出来，再按 bug-report.md 小标题写描述，程序逐段检查，最后一条自己确认新 AI 对话复述对了。修正沙盒里点「添加」不触发提交的问题（iframe 没有 allow-forms 时浏览器会直接丢掉提交）。各课讲稿检查、类型检查、桌面与手机截图、review-slides 与练习走查（先错后对）通过，缩略图已生成；付费日不登记 lessons.html。Local，未部署

## 2026-12-11 · 30 天入门 SEO Day 27–30 AI 课堂

- 新增 30 天入门 SEO Day 27–30 四节 AI 课堂课件（`lessons/thirtydays-seo-with-ai-d27..d30-classroom`，沿用 Day 1 的 3D 版式，小飞老师讲稿，每节 8 页，四节共用一份 `src/styles/review.css`）：Day 27 哪些变化还太早（8 条改动逐条点“现在能说／再等等”并填两个回头看的日期，程序检查）、Day 28 一页月报（框里写月报，程序查一句话里的数量、原数对比不自己算百分比、还太早写了日期不承诺排名、下月 4 周都写具体页面）、Day 29 下月清单（12 件事排进 4 周或“不做”，每周分钟数实时加，程序查每周 2–3 件、不超 180 分钟、该放弃的放弃、复查不排第 1 周）、Day 30 结课归档（对照原始记录给 AI 核对表的 8 行标一致／不一致，程序找网址 http、发布日期、guide-1 点击率三处冲突）；课堂提问与练习按错法讲评，表格数字取自课程资料 compare-14-days.csv、url-status-day26.csv、queries.csv。讲稿检查、类型检查、构建、桌面与手机截图、交互走查和缩略图已过；课件仅讲稿、未配音（`build:classroom` 因没有音频清单按预期停在配音检查），Local，未部署

## 2026-12-11 · 30 天零基础编程 Day 7–11 AI 课堂

- 新增 30 天零基础编程 Day 7–11 的 AI 课堂课件（各 8 页，小飞老师讲稿，未配音）：Day 7 搭出三块结构的网页、Day 8 手机和电脑宽度都不乱、Day 9 加上 3 张作品卡片、Day 10 把个人主页放到网上、Day 11 做一个浅色/深色切换按钮。页面、样式和 script.js 逐字取自课文代码，画面里的网页都是真实排版出来的（375 / 1440 宽度、真实 Console 红字）；练习由程序检查学员贴回的代码（Day 8 在 375 和 1440 下真实排版后量尺寸，Day 11 在预览里真的跑按钮、学员亲手点两次），只能自己确认的一条用「做到了 / 没做到」。各课讲稿检查、类型检查、桌面与手机截图和练习走查通过；付费日不登记 lessons.html。Local，未部署（`lessons/thirtydays-coding-from-zero-d07…d11-classroom`）

## 2026-12-11 · 30 天入门 SEO Day 17–21 AI 课堂

- 新增 30 天入门 SEO Day 17–21 五节 AI 课堂课件（`lessons/thirtydays-seo-with-ai-d17..d21-classroom`，沿用 Day 1 的 3D 版式，小飞老师讲稿，每节 8 页）：Day 17 让 AI 写初稿（贴回初稿，程序查 5 个以上小标题、【我补的】标记与来源表、不留【待补】、不出现材料里没有的数字）、Day 18 去套话（点句子删掉，按事实不动、开头直给、删空话、删夸大、结尾给行动的顺序检查）、Day 19 作者块和官方来源（点选作者块说法，剔掉资料里没有的头衔；两条来源选对位置、链接文字写清来源）、Day 20 发布并提交收录（贴文章 HTML，DOMParser 查 title/description、1 个 H1、作者日期、来源链接、图片 alt，最后一条自己确认 200 和已请求）、Day 21 robots.txt 和站点地图（改对 Sitemap 一行，6 个网址点留／删，填要加的数量 11）。内容和数字全部取自 jr-ai-learning 逐日安排、课文和课程资料；第 4 天起是付费内容，不登记 lessons.html。讲稿检查、类型检查、桌面和手机截图、review-slides、交互走查（答错再答对）通过，缩略图已生成；只有讲稿，未配音（`build:classroom` 按设计因无音频不通过），Local，未部署。

## 2026-12-11 · 30 天入门 SEO Day 2–6 AI 课堂

- 新增 30 天入门 SEO Day 2–6 五节 AI 课堂课件（`lessons/thirtydays-seo-with-ai-d0{2,3,4,5,6}-classroom`，沿用 Day 1 的 3D 版式，小飞老师讲稿，每节 8 页）：Day 2 前 10 页面（课堂里算整站点击率、前 10 占比并点出低点击率页面，程序检查）、Day 3 收录清单（10 个没收录网址逐条判断不用动／要处理）、Day 4 测速（6 行测速数据点出没达标的格子并标谁来改）、Day 5 网站健康卡（核对一张草稿卡，点出 4 行找不到出处的）、Day 6 客户问题清单（AI 第一版 8 条判断留下／删掉）。数字全部取自 jr-ai-learning 课文和课程资料。讲稿检查、类型检查、桌面和手机截图、互动走查通过；只有讲稿，未配音（`build:classroom` 按设计因无音频不通过），Local，未部署。

## 2026-12-11 · 30 天入门 SEO Day 7–11 AI 课堂

- 新增 30 天入门 SEO Day 7–11 的 AI 课堂课件（各 8 页，3D 版，小飞老师讲稿，未配音）：Day 7 对照搜索控制台查询词（下拉框把 6 个问题对到 queries.csv 的词或“待验证”，页面检查）、Day 8 按搜索意图分组（9 个词点了解 / 对比 / 购买，页面检查）、Day 9 关键词地图（给 5 个页面选唯一主词，查重复、意图、相关词）、Day 10 本月 5 个关键词（10 个候选勾 5 个，查数量、同页、新写、排名 8–20）、Day 11 重写 3 页标题和描述（编辑 head，DOMParser 拿每页正文核对主词位置、数字出处、夸大词和重名，再自己确认已上线）。内容和数字全部取自 jr-ai-learning 的逐日安排、课文和课程资料；第 4 天起是付费内容，不登记 lessons.html。讲稿检查、类型检查、桌面和手机截图、交互走查通过；只有讲稿，没有配音。Local，未部署（`lessons/thirtydays-seo-with-ai-d07..d11-classroom`）

## 2026-12-11 · 30 天零基础编程 Day 2–6 AI 课堂

- 新增 30 天零基础编程 Day 2–6 的 AI 课堂课件（talk-deck-3d 风格，小飞老师，各 8 页，讲稿与讲评齐全、未配音）：Day 2 给网页每一行加注释、Day 3 不用 AI 自己改 3 处、Day 4 用样式换个样子、Day 5 故意改坏 3 处再修好、Day 6 写个人主页内容草稿。每节一道课堂提问，加一次在课件里直接动手的练习，由程序检查：Day 2–5 在页面上的编辑器里改真实代码、右边实时画出网页（Day 4 读浏览器算出的样式，Day 5 自动认出三种坏法并带 Chrome 控制台报错），Day 6 在页面上写草稿并查手机号、证件号、门牌号，可下载 homepage-draft.md。逐日内容按 jr-ai-learning 的 coding-from-zero 逐日安排与课文。Local，未部署（`lessons/thirtydays-coding-from-zero-d0{2..6}-classroom`）

## 2026-12-11 · 30 天入门 SEO 课堂 Day 12–16

- 新增 30 天入门 SEO Day 12–16 五份 AI 课堂课件（按 Day 1 的 3D 课堂样式，小飞老师单人讲，各 8 页）：Day 12 在页面上直接改 guide-1 的标题层级并实时看大纲；Day 13 在页面上填内链记录表，看孤立页面的入链数变化；Day 14 填图片优化前后表，照片在浏览器里压缩并用新文件名保存；Day 15 写页面上的常见问题和 FAQPage JSON-LD，逐条对照两边是否一字不差；Day 16 对照 queries.csv、工单记录和店主说明写一页内容简报。练习都由程序检查，发布、校验、打开链接这类页面外的步骤由学员自己确认；每种结果都有讲评。讲稿通过 check-narration，类型检查、构建、1440×900 与手机版截图和课堂交互走查通过，缩略图已生成；只有讲稿，未配音，未登记 lessons.html（付费日），未部署（`lessons/thirtydays-seo-with-ai-d1{2,3,4,5,6}-classroom`）

## 2026-12-10 · talk-deck-3d 双屏演讲

- 新增 3D deck 左上角「演示工具」按钮：点开即可进入演讲者视图、开关讲师备注、打印讲义、全屏，不用记快捷键；观众窗口、打印和截图模式（`?view=preview`）不显示。安装脚本支持从上一版双屏运行时升级。公司介绍已升级并通过 17 项双窗口浏览器检查，未部署（`.claude/skills/talk-deck-3d`）
- 新增 talk-deck-3d 的双屏演讲者视图（讲师窗口看当前页、下一页、逐页讲稿和计时，观众窗口只放幻灯片，两窗口同步翻页）：运行时取自老师的 talk-deck-presenter-kit 1.0.0，放在 `assets/presenter/`，附带按引擎哈希核对的安装脚本 `scripts/install-presenter.py`、接入说明和通用双窗口测试；预览框改为固定 16:9。公司介绍 deck（presentations 仓库）已按此接入并通过 15 项双窗口浏览器检查。不改 `lessons/_template`，未部署（`.claude/skills/talk-deck-3d`）

## 2026-12-10 · 企业 AI 自动化实战营第四次课

- 新增第四次课 21 页 Talk Deck 3D 课件（120 分钟，讲师 Lightman）：Skills 与 Workflow 的关系、contents/ 与 status 文件头、AI 开发七步与内容网站 PRD、部署到 GitHub Pages（六步跟做、验证三件事、自动更新、四个状态、回滚、常见卡点）。登记 lessons.html，附 PRD 与讲师备注；本地构建与 21 页截图检查通过，未部署。(`lessons/enterprise-ai-automation-content-tools`)

## 2026-12-09

- 新增 AI 课堂的 App 模式（`?mode=classroom&shell=app`，七个 30 天系列 210 节共用一份 `src/classroomBridge.ts` / `App.tsx` / `appMode.css` / `phoneLayout.ts`）：AI 匠人 App 里课件不画网页页眉，改成手机版面（560 宽按手机缩放、单栏、字号放大、表格和流程图适配手机宽度、一页放不下在课件里上下滑、自动滚到老师刚讲到的那一块），用 JR_DECK_LAYOUT 告诉 App 想要 1:1，App 横过来全屏时发 JR_CLASSROOM_LAYOUT wide 换回 16:9；网页课堂（不带 shell=app）一像素不变（Day 1 / Day 20 截图逐像素比对）。Day 9 三步卡补了手机规则。Local，未部署（`lessons/thirtydays-*-classroom`）
- 删除 30 天入门 AI Day 1–30 的原生课件（各课 `native/`、`scripts/check-native-slides.mjs`、`classroom.config.ts` / `vite.config.ts` 里的 `nativeOf` / `nativeSlidesVersion`、发布校验里要求原生课件的一段）以及 `_template/NATIVE_SLIDES.md` 和模板检查脚本：Owner 2026-12-09 决定 AI 匠人 App 课堂改回在 App 里打开每节课自己的网页课件，课件和 manifest 回到原生工作之前的样子。Local，未部署（`lessons/thirtydays-ai-d*-classroom`、`lessons/_template`）
- 新增 30 天入门 AI Day 1–3 练习的机器可读检查数据 `practice.spec`（要做什么、动手区第一条消息含材料、四条检查项及做到的样子、做好的样子 Markdown），从课件原有内容抄来，检查项 id 与课件和讲评一致；课堂清单的练习一步带上 `spec`，供网页动手区和 AI 检查使用。讲稿配音不变。Local，未部署（`lessons/thirtydays-ai-d0{1,2,3}-classroom`）

## 2026-12-07

- AI Engineer W11 Governance 课件已部署并线上回读（40页，PRD / 讲师流程 / 讲义 / 来源表链接可打开，页面与响应头均为 noindex, nofollow），目录卡片改为「已部署」（`lessons/ai-engineer-cohort-07-w11-governance` / `lessons.html`）
- 新增 AI Engineer W11 AI Governance, Evals & Risk Management 40页理论课课件（90分钟，Zoom 线上；按讲师要求由53页压缩，页面不放讲师指令、不用备注，讲法与完整答案放讲师本地 PDF 逐字稿）：全课是一道系统设计面试题，开场 5 道改了条件的 W10 面试题，先讲目的、六个词和 ADLC 六道关卡，学员用前几周的控制卡搭第一版方案，再由七张虚构事故单（#8–#14）压测立项、谁负责、数据与供应商、A2A、发布门槛、运行与退出六部分，收尾对比方案并做 60 秒模拟面试；主画板（状态存 localStorage，可存开题版本对比）与四个小画板用 pointer 事件实现拖拽和“先点卡再点栏”，讲师操作，学员用瀑布式聊天和 Zoom 投票交答案；按讲师要求不用任何真实公司事件；附 PRD / RUNSHEET / WORKSHEET / SOURCE_MAP / QA，登记课件并补构建与复制步骤（`curriculum/lessons/ai-engineer-cohort-07-w11-governance` / `lessons.html` / `deploy.yml`）

## 2026-12-05
- 新增 CareKind 第七期 W7 Policy RAG 实践课件（Alex Ou，120分钟，26页）：六轮prompt驱动跟做、讲师备注、合成政策、教师参考与学生起步包；词汇检索/模型桥接与真实API范围分开标注。Local，未部署。（lessons/ai-engineer-cohort-07-practice-w7）
- 更新 AI 课堂：下课小测中英两份、按网站语言显示；30 天入门 Day 1–3 的课堂提问也随网站语言切换；讲稿检查要求小测带中英两份 (`lessons/*-classroom`, `.claude/skills/ai-classroom-course`)
- 新增 AI 课堂整课工作流 skill `ai-classroom-course`（读课 → 教学设计 → 像人说话、带点幽默的讲稿 → 讲稿自动检查 → 课件 → 练习与按错法讲评 → 5 道小测 → 上一遍课），讲稿检查脚本 `check-narration.mjs`；Talk Deck 的 AI 课堂说明指向它 (`.claude/skills`)
- 新增 30 天入门 AI Day 2「让 AI 帮你读一条聚餐通知」、Day 3「改一张聚餐邀请图」AI 课堂课；Day 1 讲稿按新风格重写；SQL 第 1 课两处讲稿过检查 (`lessons/thirtydays-ai-d0*-classroom`, `lessons/sql-l01-classroom`)
- 新增 30 天入门 AI Day 1 的 AI 课堂课「用 AI 帮你安排一顿朋友聚餐」（8 页，约 20 分钟）：小花老师讲 AI 出草稿、你来拍板，课堂提问（按几人准备），老师演示怎么问，学员在自己的 AI 里做并对照 4 条自查（哪条没做到老师就讲怎么改），核对金额与时间，下课 5 道小测；课文依据 jr-ai-learning Day 1（Local，未部署，未进 curriculum 部署清单）
- 更新 SQL 第 1 课（AI 课堂）：下课的 2 道作业改为 5 道小测（英文题干、中文解析，每题标明讲它的那页），课堂清单带上小结与小测；Talk Deck skill 课堂版统一叫“AI 课堂”，写明 5 道小测和课堂笔记（Local，未部署）

## 2026-12-04 · SQL 数据分析入门第 1 课（AI 课堂版）

- 新增 9 页 Talk Deck 课堂版「第一条 SQL 查询」（约 10 分钟）：讲稿驱动、按环节逐步展开，含课堂提问、老师现场演示、浏览器内 sql.js 判题的随堂练习（按错法分别讲评）和课后作业；封面与 WHERE 页配图由 Codex 生成。登记 lessons.html。Local
- 新增 Talk Deck 课堂版做法 `.claude/skills/talk-deck/references/classroom-lesson.md`，SKILL.md 加入口；以本课为参考成品。

## 2026-12-04 · 企业 AI 自动化实战营加讲

- 新增 22 页 3D Talk Deck「多时段 Schedule 接力、多 Agent 分工与内容上网流程」（120 分钟，讲师 Lightman），内容来自 enterprise-ai-automation-bootcamp/TEACHER_NOTES.md 加讲一节，配套 PRD、RUNSHEET、WORKSHEET、SOURCE_MAP、QA，登记 lessons.html。Local · 未部署。(`lessons/enterprise-ai-automation-schedules`)

# 2026-12-01 · AI Engineer W10 Harness Engineering（已部署）

更新（2026-12-01）：已部署并线上回读：52 页、四套字体与子路径资源正常，PRD / 讲师流程 / 讲义 / 来源表链接可打开，页面与响应头均为 noindex, nofollow；目录卡片改为「已部署」。

新增第七期 W10「Harness Engineering for Production AI Agents」（L138）52 页 Talk Deck（90 分钟，讲师 Jessie）：开场是足迹地图与 W7 / W8 / W9 三道复习；第 1 部分讲 Agent、Agent SDK、Framework、Harness 的边界（注明 Anthropic 对 harness 的用法），给出 Harness 总图和六条不变量；第 2–8 部分各以一张事故单开场（W7 退款 Agent 的合成订单，教学示例），依次讲受控 loop 与 run 状态机、context assembly / compaction / result injection、tool registry 与七关流水线、hooks 三条规矩、副作用分级 / sandbox / 可持久化审批与参数绑定、四种 budget 与 termination、checkpoint / retry / resume / replay 与崩溃窗口（意图记录 + harness 生成幂等 key + 恢复时对账）、structured trace / metrics / eval hooks / routing 插入点；第 9 部分用六问做 architecture review、面试表达与取舍。全课只用一个类比（客服中心的运营制度），五个聊天框检查点，不布置作业。Claude Agent SDK、Claude API context editing、OpenAI Agents SDK、LangGraph、Temporal、OpenTelemetry GenAI 约定按 2026-12-01 官方文档核对；崩溃窗口与 trace 节选来自讲师备课用参考 runtime 的真实运行（不在本仓库）；W7 demo 代码只引用不修改。附 PRD、RUNSHEET、WORKSHEET、SOURCE_MAP、QA；接入 deploy.yml 并登记 lessons.html（`lessons/ai-engineer-cohort-07-w10-harness-engineering`）

# 2026-11-26 · 一场讲懂 FDE 公开课（已部署）

更新（2026-11-26 晚）：第 17 页改为保险公司 Realtime Voice 客服 System Design 架构图，含 Agent Harness、Memory & Knowledge 层（Customer／Session Memory、Enterprise Knowledge · RAG、Product Catalog）、3 个异步 Context Agent、Tool Gateway 与业务系统、Guardrails、Human Handoff、Eval 与 Governance 标记，组件名用英文；第 18 页改为 17 个 Agent（通话中 8、Context 3、转人工后 2、挂断后 4）；第 9 页墓碑增至 29 个（补 Middle Manager、Scrum Master 等），Developer without AI Coding 改为 Software Engineer。

新增「一场讲懂 FDE」37 页 Talk Deck（60 分钟线上公开课，讲师 Lightman Wang），按五部分讲：AI 落地与 2026 年裁员（带来源的数据切换图、澳洲 AI 时间线、五职能落地进度、2027 岗位墓碑、AI Coding 门槛、厨房比喻、毕业生就业、Job Ready 146 项 vs UNSW）；FDE 做什么（接走整段工作、直接对接 C-level 与传统顾问对比、保险公司 Realtime Voice 客服六步、背后 7 个 Agent 的 3D 架构）；岗位地图（AI 系统七层 3D 岗位塔、FDE Business／Tech、中澳美市场、澳洲薪酬）；怎么练成（FDE Tech 十项能力、两门课周次与 30 项练习墙）；怎么入行（两个入口、按背景补经历、作品集、为什么是匠人、课程分流与 Amelia 小花二维码）。参照 talk-deck-3d 加入 3D 封面（星空、3D 地球、环绕真实岗位卡片）、工作流自动轮播与流动虚线、立体卡片入场。登记 lessons.html，附 PRD、RUNSHEET（60 分钟版）、WORKSHEET、SOURCE_MAP、QA。

# 2026-11-25 · AI Engineer W9 Agent Memory

新增第七期 W9「Agent Memory & State Management」（L133）44 页 Talk Deck（90 分钟，讲师 Harris）：State 与 Memory 的区别；task state、session state、working memory、session memory，压缩方式对照与事实 vs 摘要；长期 memory 用 CoALA 的 episodic / semantic / procedural（与大纲的 episodic / semantic / preference 不同：preference 归入 semantic 并要 consent，procedural 只能由人写或批准）；write / read policy、scope、TTL 与 retention、更正与级联删除、consent（澳洲 APPs）；冲突、过期、provenance、memory poisoning；Coding Agent Memory 架构、现成实现对照与面试。例子全部用 Claude Code，实践课 L119、C7P10 仍用 CareKind 场景，规则相同；没有 code demo。接入 deploy.yml 并登记 lessons.html（Draft / Local，部署后核验再标已部署）（`lessons/ai-engineer-cohort-07-w9-agent-memory`）

# 2026-11-25 · System Design 实战课互动页（本地，待部署）

L01 新增三个互动页：容量计算器（P06，拖动上传量、文件大小、处理时长实时算并发、存储、带宽并提示组件）、3D 架构视图（P14，CSS 3D，v0 到 v4 逐步加组件，可拖动旋转和重置视角）、请求时间线（P18，同步、异步、Worker 中断三个场景，可拖动或播放，显示用户此刻看到什么），共 21 页。L02 新增 CDN 带宽计算器（P10），L03 新增镜头生成时间线（P08，模型并发上限、第二镜退回、调用次数），各 16 页。互动组件拦截触摸事件，拖动时不会误翻页。lessons.html 同步页数和 L01 成果页链接（?page=19）。

# 2026-11-25 · System Design 实战课第一期修订（本地，待部署）

L01 按「方法 + 核心组件」重写为 18 页：System Design 要回答什么、5 步分析法、需求与估算、常用数字，从单机讲到数据库与对象存储、负载均衡、缓存和消息队列，再讲故障、重试与幂等；课堂练习换成新题「订单报表导出」。原 L01 的 outbox、租约、条件更新移到 L03。L02、L03 各增加一页复习 L01 的 5 步，L02 新增一致性页，L03 新增任务可靠性页，均为 15 页。lessons.html 同步页数、成果页链接和 L01 描述，data-release-status 标为 Local。

# 2026-11-24 · System Design 实战课第一期上线

三节课件和目录已通过 GitHub Actions 部署。线上从目录逐节打开，在桌面与手机核验每节 13 页、配套资料和成果播放。

# 2026-11-19 · System Design 实战课第一期

新增 Lightman 主讲的三节 120 分钟 Talk Deck，共 39 页。L01 系统设计基础，L02 Video Streaming 与 FFmpeg 双档 HLS 实操，L03 AI Video Generation 与单镜替换、字幕和成片导出。登记课件目录、讲师流程、课堂工作单与成果入口。

# 2026-11-22 · AI Engineer W6 实践课

- 新增第七期 W6 实践课「Build the Evaluation Pipeline First」（C7P07）Talk Deck（`lessons/ai-engineer-cohort-07-practice-w6`），共 54 页；登记 lessons.html（Draft / Local，未部署）。

# 2026-11-19 · 2027 澳洲职场分享

## 2026-11-21 · 企业 AI 自动化 L02 Design System 与报价单

- 抽取 AI 一人创业营 W4 第 13–15 页，复用品牌规范单元，并新增完整报价单案例、范围和金额核算、版本修改与打印导出教学。


新增 33 页 Talk Deck，含 ABS 裁员互动图、内转／同岗跳槽／相邻转岗、四个 AI 职业方向（FDE 分 Business 与 Tech）、分城市与职级的薪酬口径、逐岗位能力和面试证据、澳洲招聘说明和个人工作单，直接复用 AI Engineer 第七期公开课的门槛、路径、公式与自测四张原页。已上线并从 lessons.html 核验课件入口、33 页运行、图像与字体资源。现场审阅修订补入 10–11 月企业重组公告及 ABS 全国裁员发布日期，招聘广告使用动态柱形和条形图，第 12 页明确 Business 面向中小企业、Tech 面向中大型企业。第 13 页讲中小企业销售线索，第 14 页采用官网三项训练成果，第 16 页结合 Google Cloud Staff FDE 和 OpenAI Sydney FDE 讲大型客户的生产责任。第 17 页按官网原序列出 FDE Tech 十项能力、中英文释义与 10 周训练安排，第 18 页合并 Claude FDE 与 OpenAI PartnerU 截图并加入伙伴标志。第 21 页对照传统 PM 与 AI PM，第 24 页对照 IT Sales、住宅房产销售与美妆销售，第 27 页加入 OpenAI 与 Claude 企业销售实训。第 16 页用 A$180k–400k 作资深岗位年薪目标。按第七期 AI Engineer 页的教学标准重写其余方向，加入具体转岗路径、能力公式、现场自测、雇主 JD 和薪资口径，并补齐讲师备注与练习。相关页新增可点开的雇主标志，补入 Google Cloud 澳洲 Staff FDE 与 AI Sales Specialist 的原始 JD。封面与 FDE Tech 页使用匠人官网同款 OpenAI Select Partner 和 Claude Certified Services Partner 标志。第 5 页使用四张全幅拼接的工作场景图，画面缓慢推近或拉远，四个岗位名称固定。第 12–15 页补齐匠人 FDE Business 毕业生路径、课程作品、两份澳洲毕业生招聘与 ADAPTOVATE 合并报价。

# 2026-11-19 · AI Engineer W8 课堂代码公开

- 将 W8 CareKind Multi-Agent 演示代码作为课件配套资料公开，增加网页文件索引和完整 ZIP 下载；代码仅含合成数据与空白 `.env.example`，不含凭据。

# 2026-11-18 · AI Engineer W8 Multi-Agent

新增第七期 W8「Multi-Agent Architectures · CCAR-F Alignment」43 页 Talk Deck（90 分钟，讲师 Harris）：W7 两页回顾、拆分理由与成本、五种编排模式一张表与 fan-out、message passing 与 blackboard、BDI / Contract Net / Blackboard、按子任务选模型、Claude Agent SDK 与 Managed Agents（coordinator / roster / thread）、context isolation、委派契约（对齐 W7 交接单）与汇总、七种失败模式（含错误累积、协调开销）与停止、交给人、审计与单 Agent 基线对比、系统设计面试，Harness Engineering Framework 作例子；例子为 CareKind 交班（合成数据，AI 只写 Draft）；demo 代码在课程代码仓库 w8/，不随课件部署；接入 deploy.yml 并登记 lessons.html（Draft / Local，部署后核验再标已部署）（`lessons/ai-engineer-cohort-07-w8-multi-agent`）

# 2026-11-16 · 课件定向发布

按push差异或手动指定slug选择课件，只构建与覆盖选定目录；列表单独发布，跨课改动保留全量。修复L01成果阅读页完整head；目录页不再触发四证课件重建。

# 2026-11-16 · 企业 AI Workspace L01

新增30页 HTML Talk Deck，直接复用用户指定 W12 原页及 kit / deck 组件，讲解 SoT、记忆、Workspace 与工作成果更新；同步第一节课程包及目录、云端发布配置。后四节未改。

## 2026-11-09 — 补齐课件根站链接

- 修正课程海报与校招页面中不带路径的旧站链接及展示文字。
- 保持课件禁止抓取、禁止索引、不接入统计；本条发布前状态为待部署。

## 2026-11-13 · CareKind Voice AI 课件部署

- 将 `care-kind-workshop` 接入 Curriculum 自动部署，公开路径为 `/curriculum/lessons/care-kind-workshop/`；课程目录同步增加“打开课件”入口。

## 2026-11-09 · 前端域名链接复核（本地，未部署）

- 目录、课程公开资料与课件中的现行官网链接改为 jracademy.ai，保留 URL 路径、参数及锚点。
- 保留历史研究、发布快照和课程备份中的原始来源地址；API、邮箱不变。
- Curriculum 继续独立执行根 robots 禁抓取、响应头及 HTML noindex,nofollow、公开 sitemap 排除和不接入 GA 的规则。

## 2026-11-08

- 新增 AI Engineer 第七期 W7「Agents 基础 + The ReAct Framework」53 页 Talk Deck（90 分钟，讲师 Harris）：谁决定下一步、ReAct、Claude Agent SDK、State、停止条件、失败处理、副作用与审批、框架选型；沿用 W6 退款客服例子，附可运行 demo（合成数据，写操作只返回 simulated，67 项测试）与讲师备注（N）；接入 deploy.yml 并登记 lessons.html（Draft / Local，部署后核验再标已部署）（`lessons/ai-engineer-cohort-07-w7-agents-react`）
- 新增并发布 OPC 创业营 W12「让生意自己运转」37 页 Talk Deck：主线为 GitHub 记忆仓库 → 话题调查 → 生成公众号文章与网页 → Eval 打分与发布后反馈 → PR 批准后自动发布，另含六种自动化形态、三种 Codex 实现、失败方式与重跑；配记忆仓库课程包（每日内容与 GitHub Pages 发布工作流）、本机与 GitHub 两套 6 任务练习包、讲师演示仓库、讲师流程与任务书；接入 deploy.yml 并登记 lessons.html（`lessons/ai-solo-founder-w12`）

## 2026-11-07 · 课程目录链接修复

- 清理 11 个考证课件的未发布静态入口及同组无效讲稿、PRD 链接，保留正式 CCDV-F Classroom 与 CCAR-F 源码入口；Claude Skills Workshop 改链现有课程源码。

## 2026-11-07 · CareKind Voice AI Tutorial 08/11（Local，未部署）

- 新增 `care-kind-workshop` 22 页英文 React Talk Deck（独立 Vite 项目，自带 SlideEngine），覆盖录音到护士确认转写的功能流程、技术设计、测试策略与 coding agent 基础；附课件需求与 README，登记 lessons.html。未加入 deploy.yml，未触发 CI 或部署。

## 2026-11-02 · 企业内训 AI at Work（Local，未部署）

- 新增 enterprise-training 独立入口及 AI at Work 教学包，26 页 Talk Deck、完整成果、英文工作单和迁移任务、逐页讲师流程及参考答案。登记 lessons.html；不创建 Bootcamp、招生、支付或模型调用。
- 本地制作与验证；未提交、未推送、未触发 CI 或部署。发布状态记录在本日志与 QA 文档，不在教学页面显示工程提示。

## 2026-11-01 · AI Engineer 工程衔接课

- 发布66页、225分钟网页课件，含技术栈、CORS、AWS/Firewall/IaC、Agent Runtime/VM/microVM/AgentCore、System Design/Queue、Docker/CI/CD与排障；配套讲义、实操包与云端目录。

## 2026-10-30

- 清理官网课程预览与下载资料的展示标签，同步页面和下载生成器，保留内容来源、课程范围与 URL；本次仅合并代码，未部署、未触发 CI。（企业 AI 自动化课程）

- AI Engineer W6 Tool Calling, MCP & CLI Integration 课件已部署并线上回读（41页，PRD / 讲师流程 / 讲义 / 来源表链接可打开，页面与响应头均为 noindex，示例代码 demo/ 未上线），目录卡片改为「已部署」(`lessons/ai-engineer-cohort-07-w6-tool-calling-mcp` / `lessons.html`)
- 修复生产部署在 noindex 步骤中断：第七期大纲审核页 `cohort-7-review.html` 缺少 `<head>`，补上 head 标签，页面内容不变；本地对全部可部署 HTML 跑 `enforce-curriculum-noindex.mjs` 通过（456 个文件）(`ai-engineer-bootcamp`)
- 修复 Curriculum 发布产物缺失 HTML noindex 与 L13 漏构建/复制，增加新旧域名逐项只读验收；本地验证通过，未部署、未触发 CI (`curriculum` / 域名迁移)

## 2026-10-29

- 新增 AI Engineer W6 Tool Calling, MCP & CLI Integration 41页理论课课件（90分钟，线上互动只用聊天框，Local / 未部署）：第2页目录，全课分八个部分，第2–8部分前各一张过渡页；开场是足迹地图与三道 W5 复习；按讲师要求先讲目的与定义（这节课要解决什么、八个词、一张总图），全课只用一个类比（前台客服派工单给后台窗口）；讲 tool calling 一来一回、模型输出的只是一张 tool_use 条子（Anthropic 文档格式示例）、业务参数不收任意 SQL、实习生测试（OpenAI function calling 指南）、status / data / error、schema 不代替授权、MCP 三种能力与边界、FastMCP 只读 server 与 fastmcp list / call、command / args / env / cwd / stdio、initialize 生命周期、stdout 只放协议、env 不自动继承、四条真实启动报错、四道闸与 simulated、Pi 三层，三个聊天框检查点；终端输出全部来自本机实测（FastMCP 4.1.4 / MCP SDK 2.3.0），附只读示例 server 与合成数据；附 PRD / RUNSHEET / WORKSHEET / SOURCE_MAP / QA，登记课件并补构建与复制步骤（`curriculum/lessons/ai-engineer-cohort-07-w6-tool-calling-mcp` / `lessons.html` / `deploy.yml`）
- 新增 Seven 主讲的《创业财税与合规进阶课》30 页 HTML Talk Deck（150 分钟），将用户提供的 PowerPoint 转换到 Curriculum 的统一 SlideEngine，覆盖公司架构与财税、政府补助、商业模式、商业边界、竞争壁垒与 30 天行动计划；同步 PRD、来源表、QA、Lesson 目录卡片与部署流程。当前通过非 main 分支提交，待 PR 合并部署。
- 新增《我指挥了 65 个 AI 助手：用 Claude 搭一套信息核验系统》23 页公开课课件（讲师 Bowen Jia，45 分钟，Local / 未部署）：按搭建顺序分七部分（先看成品、先画图再动手、让 AI 自己拿数据、一个人指挥 65 个 AI、AI 会犯错怎么管住它、每天自己跑、宣传片也让 AI 做、带走练习）；数字全部来自讲师项目真实记录，公司名只作查证样例；附 PRD / RUNSHEET / WORKSHEET / SOURCE_MAP / QA / research，登记课件（`curriculum/lessons/claude-65-agents-verification` / `lessons.html`）。已推到非 main 分支 `lesson/claude-65-agents-verification` 供预览，未合入 main、未部署，deploy.yml 未加构建步骤。

## 2026-10-26

- AI Engineer W5 RAG Quality 课件已部署并线上回读（35页、讲师署名、Logo、四套字体与子路径资源正常，PRD / 讲师流程 / 讲义 / 来源表链接可打开，页面与响应头均为 noindex, nofollow），目录卡片改为「已部署」（`curriculum/lessons/ai-engineer-cohort-07-w5-rag-quality` / `lessons.html`）
- 移除 Curriculum GA4 注入脚本与发布调用，改为拒绝课件中实际运行的 GA/GTM 脚本；明确课件不采集 GA、长期禁止抓取和索引（本地修改，未部署、未触发 CI）。

## 2026-10-22 · Enterprise AI Automation Bootcamp

- 新增 5 课、22 步、600 分钟课程源，早鸟 899、正常 1,099；主要术语保留英文。
- 保存完整大纲、招生稿、虚构案例、页面预览与验收；官网 Custom Page 随独立官网发布，静态站本次不全量部署。
- MP4、真实定时运行与班次信息待确认；不宣称课程成果全部就绪。

## 2026-10-19

- 新增 AI Engineer W5 RAG Quality, Testing & Controlled Improvement 35页理论课课件（90分钟，线上互动只用聊天框，Local / 未部署）：第2页目录，全课分七个部分，第2–7部分前各一张过渡页；开场按讲师要求分两部分，先放 W1–W12 足迹地图，再做四道重要概念测试；讲四类失败（retrieval / grounding / citation / no-answer 两个方向）、golden case 五个字段与覆盖、读报告（指标对层、faithfulness 满分仍答错、N/A 与样本量、裁判错判）、单变量实验与五个旋钮（metadata filter、按小节切块、hybrid、top-k、rerank），三个聊天框检查点；例子与数字全部来自 reference RAG 真实运行（完整运行的作答与裁判为本地 qwen3:14b / bonsai-2，页面已标注）；附 PRD / RUNSHEET / WORKSHEET / SOURCE_MAP / QA，登记课件并补构建与复制步骤（`curriculum/lessons/ai-engineer-cohort-07-w5-rag-quality` / `lessons.html` / `deploy.yml`）
- AI Engineer W4 RAG Fundamentals 课件已部署并线上回读（30页、讲师署名、Logo、字体与子路径资源正常，PRD / 讲师流程 / 讲义 / 来源表链接可打开），目录卡片改为「已部署」（`curriculum/lessons/ai-engineer-cohort-07-w4-rag-fundamentals` / `lessons.html`）
- 新增 AI Engineer W4 RAG Fundamentals 30页理论课课件（90分钟，线上互动只用聊天框）：第2页目录，全课分八个部分，每部分开始前一张过渡页回到目录；开场是架构分层测试与 W3 连线复习，定位用开放问题引出三种取知识方式；按离线、在线、组装作答、兜底、排错讲 ingestion、permission-aware retrieval、grounded answer、programmatic citation、四种回答状态与 no-answer，排错只讲 Retrieval / Generation 两层（recall@k vs faithfulness），两个聊天框检查点，后续地图放 Hybrid / Query rewrite / Rerank / RAGAS；每个 contract 课上只讲一个字段，完整字段、failure taxonomy 与面试检查放讲义（WORKSHEET），不布置作业；例子用 CareKind 虚构探视政策，外部资料只引用 Anthropic；附 PRD / RUNSHEET / SOURCE_MAP / QA，登记课件并补构建与复制步骤（`curriculum/lessons/ai-engineer-cohort-07-w4-rag-fundamentals` / `lessons.html` / `deploy.yml`）

## 2026-10-18 · AI Engineer 第七期 W3 实践课件改版（19 页）

- ai-engineer-cohort-07-practice-w3 改为 19 页，按 ADLC 五步（需求 → PRD → 开发 → 部署 → 反馈）重排：新增非领域专家补领域知识、按角色的用户画像（标为待验证假设）、产品逻辑顺序、本周范围；三个端的高层架构图、按功能的详细架构图、AI 部分架构图（Agent、RAG、记忆、Harness、模型路由、评估，依据 outline.json C7P04–C7P12）、Super Admin 的作用与功能、架构决策、王奶奶业务链示例；starter 核查、环境与 key、CI/CD 与 GitHub Actions workflow、先让 Claude 出计划。
- 按 owner 意见删除原开发实操、版本、audit、出错、测试、演示与交付等抽象页，课件到开发准备结束，之后按工作单实操；技术栈改为 React + Vite + 独立 API（不用 Next.js）。学员工作单按 ADLC 五步重写，根目录与 public 副本一致。本地截图检查与单课件类型检查通过；大纲 C7P03 的库清单仍列 Next.js，未改。

## Local · 2026-10-18 · SEO / GEO通用基础课重整

- founder-seo-eeat按完整授课大纲重整为81页八部分；移除放映路径中的Maple Slot，改用匠人、MDN、Simon与原PPT历史案例。
- 内容、操作路线、真实案例、8组英文练习与讲师转场配套；独立裁取历史对象与当前网页局部，新增可直接阅读的完整成果材料。
- 保留原URL与共享引擎；海报未修改。仅本地预览，未提交、未推送、未部署、未触发CI，未运行全量构建。

## 2026-10-25

- 删除SEO / GEO原第57页，课件调整为80页，同步后续页码、章节跳转和讲师备注（`curriculum/lessons/founder-seo-eeat`）

- 补充SEO / GEO第54页个人网站域名选择，说明独立域名与平台页面、托管和SEO的关系（`curriculum/lessons/founder-seo-eeat`）

- 展开SEO / GEO第53页Trustworthiness，增加可信度、文章写法、合作披露、更正更新4个视图及完整讲义（`curriculum/lessons/founder-seo-eeat`）

- 展开SEO / GEO第52页Authoritativeness，增加4个视图讲解领域认可、Simon/Django记录、积累方法与网站展示，并附完整讲义（`curriculum/lessons/founder-seo-eeat`）

- 重写SEO / GEO第50页Experience，以活动报名页说明亲手操作、测试记录、问题修正与文章写法（`curriculum/lessons/founder-seo-eeat`）

- 补充SEO / GEO中Core Web Vitals定义，以LCP/INP/CLS解释加载、响应和布局稳定，并配具体体验例子（`curriculum/lessons/founder-seo-eeat`）

- 清理SEO / GEO课件中内部制作、审核和执行状态提示，删除机械讲师备注并精简相关页副标题（`curriculum/lessons/founder-seo-eeat`）

- 删除 SEO / GEO 全课页底串场文案、案例页应用提示框及备注中的接下一页提示，保留实际教学内容（`curriculum/lessons/founder-seo-eeat`）

- 扩展 SEO / GEO 第32页为Structured Data概念、10种Google用途及Product/Offer代码示例，补Shopping和Merchant Center区别及完整讲义（`curriculum/lessons/founder-seo-eeat`）

- 重写 SEO / GEO 第30页 Canonical，以同一商品的广告参数地址解释首选URL，默认展示正确关系，补HTML示例及与Redirect区别（`curriculum/lessons/founder-seo-eeat`）

- 替换 SEO / GEO 第23页匠人URL案例为MDN官方文档列出的真实搜索地址，逐项解释组成并说明可选Fragment（`curriculum/lessons/founder-seo-eeat`）

- 改写 SEO / GEO 第20页，用页面地址、功能来源、教程链接与交付检查解释 Content brief 修改单（`curriculum/lessons/founder-seo-eeat`）

- 审核 SEO / GEO 全81页英文术语，更新49页术语表达并补72条统一术语表；第19页新增 sponsored、ugc、nofollow 解释及HTML链接示例，仅本地修改（`curriculum/lessons/founder-seo-eeat`）

- 专业化改写 SEO / GEO 第19页引用与出站链接规范，明确 sponsored、ugc、nofollow 及 noindex 的区别（`curriculum/lessons/founder-seo-eeat`）

- 补充 SEO / GEO 第18页 Breadcrumbs 英文、层级路径及定位和返回上级的作用，区分正文链接（`curriculum/lessons/founder-seo-eeat`）

- 重做 SEO / GEO 第16页，用论文和网页结构图解 Title、H1/H2/H3、图片与链接，区分正文摘要和 meta description（`curriculum/lessons/founder-seo-eeat`）

- 修正 SEO / GEO 第12、14页概念，区分页面内优化、落地页与单页网站，用教程文章和预约落地页对照替代抽象写作步骤（`curriculum/lessons/founder-seo-eeat`）

- 删除 SEO / GEO 课件八个章节的分钟数标注，同步讲师备注（`curriculum/lessons/founder-seo-eeat`）

- 解释 SEO / GEO 第10页 SERP 的全称、搜索结果页与落地页区别，并用具体查询贯穿检查步骤（`curriculum/lessons/founder-seo-eeat`）

- 改写 SEO / GEO 第8页，以咖啡机的了解、选购和除垢解释搜索任务与页面内容，同步讲师备注（`curriculum/lessons/founder-seo-eeat`）

- 清理 SEO / GEO 投屏课件的原稿页码、图片裁取和素材说明字幕，保留来源数据归档（`curriculum/lessons/founder-seo-eeat`）

- 删除 SEO / GEO 课件全部重复页脚与结尾修订日期提示（`curriculum/lessons/founder-seo-eeat`）

- 优化创业营 SEO / GEO 课件第一页封面，新增双搜索入口教学主视觉、讲师与完整成果直达，保留81页及共享引擎；仅本地修改，未部署、未触发 CI（`curriculum/lessons/founder-seo-eeat`）

## 2026-10-18 · 创业营SEO课件授课审校（Local / 待部署）

- 按62页授课顺序审校图像、文字与案例迁移；先观察SERP意图再排优先级。手袋页改为独立照片与可读结构，P2责任记录和手机阅读布局替换不匹配的历史截图，精简页面摘要，补齐六章产物衔接与62页具体讲解备注。修复第14页链接/图注、第44页边界和第57页页脚样式。
- 保留完整六部分教材、P1/P2/P3全文、成果档案与英文工作簿。26个素材归档、20个用于课堂；桌面/手机横屏逐页与打印、练习状态检查见课件QA。仅本地修改，未部署，未触发CI；未提交或推送。

# Changelog

## 2026-10-23

- 修复 GA4 发布产物注入对无 `head` 历史 HTML 的兼容：优先写入 `head` 末尾，无 `head` 时写入 `html` 开始标签后，并继续校验所有 Curriculum HTML 都含 GA4 标记（`Curriculum GA4`）。

## Local · 2026-10-20 · Curriculum GA4 coverage

- Add a deployment-output step that injects the existing JR Academy analytics configuration into every assembled curriculum HTML page. The legacy property keeps continuity, while requests on `jracademy.ai` also report to `G-CKXMYNX5QL`.
- Fail deployment before publication if any assembled HTML file is missing the analytics marker or cannot be injected because it has no closing `head` element.
- Source change committed for merge with deployment intentionally skipped; no CI was triggered.

## 2026-10-13 — AI风险治理与AI审计实战课

- 新增 `ai-audit-risk-bootcamp` 4周双语实战课，面向澳洲华人审计、会计、风险、合规从业者与相关专业学生。
- 补齐4阶段、12节课结构化大纲，覆盖AI基础、澳洲监管地图、AI风险与控制测试、用AI辅助审计、银行Capstone与双语报告。
- 新增完整课程介绍页与1242×1660可下载PNG海报，并接入 `posters.html`、部署组装流程和课程中心首页。

## 2026-10-11

- 修复 W2 生产课程目录入口：移除127.0.0.1本地预览按钮，明确指向68页线上课件的HTTPS地址（`lessons.html`）。

- 发布 AI Engineer 第七期 W2 68页课件，核验线上页数、来源图解、412个构建文件和CareKind交互，并同步Lesson目录、发布状态与公开来源台账（`lessons/ai-engineer-cohort-07-practice-w2`）。

## 2026-10-11

- 补充 AI Engineer W2 六页公开图解与案例，重绘微软合作模式、团队实验、Anthropic委派、GitHub交付和Skills结构并逐页标来源/改编；本地68页，保留UI/Design System与CareKind实操（`curriculum/lessons/ai-engineer-cohort-07-practice-w2`）。

- 重组 AI Engineer 第七期 W2 网页课件为62页本地版，融入旧 ADLC、Agent/员工协作与 Skills，新增混合团队总图和 CareKind 可操作合成案例，保留 UI/Design System 并同步课堂地图、工作单与来源（`curriculum/lessons/ai-engineer-cohort-07-practice-w2`）。

- 发布OPC W11用户增长65页双语图解：新生节三轮迭代、拼多多、薅羊毛App实战、增长基础设施、9组36动作Skill与方向箭头动画，同步目录和讲师资料（`lessons/ai-solo-founder-w11`）。

- 新增Dropbox、Canva、Notion和Zapier四个真实增长案例各两页，拆解启动与回流并给出OPC实验、适用前提和指标成本；课件62页，同步一手来源、备注、地图及90分钟练习（`lessons/ai-solo-founder-w11`）。

- 补充 OPC 用户增长课件7页原理与飞轮，加入三种回流、推力与摩擦、价值/留存、OPC首圈、互动模型和诊断；54页、90分钟，同步备注、方法地图、练习和来源（`lessons/ai-solo-founder-w11`）。

- 新增并接入部署 OPC W11「用户增长的方法」47页网页课件，包含36种方法、案例、讲师备注和练习单，同步课程目录与构建产物（`lessons/ai-solo-founder-w11`）。

## 2026-10-14

- AI Engineer W3 Context Engineering 课件已部署并线上回读（21页、Logo、字体与子路径资源正常，PRD / 讲师流程 / 学员复习单链接可打开），目录卡片改为「已部署」（`curriculum/lessons/ai-engineer-cohort-07-w3-context-engineering` / `lessons.html`）
- 重做 AI Engineer W3 Context Engineering 课件为精简版（21页，90分钟）：开场四道上节课复习题，之后按摆资料、挑、排、防、检查、换六件事讲 Inventory、Selection Policy、Assembly、Trust Boundary、Observability、Lifecycle 与五种机制，收成 Blueprint 五步；一页一件事，例子来自「客服 agent 处理退款」；外部资料只引用 Anthropic 文章与文档（`research/sources.md`）；替换此前的 9 块生活例子版（20页）；更新 PRD / RUNSHEET / WORKSHEET / SOURCE_MAP / QA 与课件卡片；Local，不部署（`curriculum/lessons/ai-engineer-cohort-07-w3-context-engineering` / `lessons.html` / `deploy.yml`）

## 2026-10-13

- 新增 AI Engineer W3 Context Engineering: Selection, Assembly & Lifecycle 20页理论课课件（90分钟，线上互动），页面面向学生：按 9 块用考试、食品标签、装书包、纸条、书桌等生活例子讲术语，结尾五步 Blueprint 与 CareKind 三个场景；附 PRD / RUNSHEET / WORKSHEET / SOURCE_MAP / QA，登记课件并补构建与复制步骤；Local，不部署（`curriculum/lessons/ai-engineer-cohort-07-w3-context-engineering` / `lessons.html` / `deploy.yml`）

## 2026-10-06

- AI Engineer W2 Tokens & Cache课件已部署并线上回读（37页、资源与入口正常），目录卡片改为「已部署」；学员实验说明改名为`lab/GUIDE.md`（线上README.md被CloudFront统一返回403）（`curriculum/lessons/ai-engineer-cohort-07-w2-tokens-cache` / `lessons.html` / `deploy.yml`）

- 将AI Engineer W2 Tokens & Cache课件迁移到Talk Deck模板2.0：引擎与engine-manifest与模板一致、改为Register B圆角课程视觉、本地字体、37条讲师备注与打印视图；补PRD / RUNSHEET / WORKSHEET / SOURCE_MAP / QA，讲师登记为Jessie；不部署（`curriculum/lessons/ai-engineer-cohort-07-w2-tokens-cache`）

- 补齐合并时main新增的5个旧课件运行时哈希基线，不修改课件内容、不运行CI、不部署（`lessons` / `talk-deck`）

- 统一HTML在线Talk Deck与共享Skill，禁止PPTX和Canva替代；补课件登记、工作单、本地字体、备注打印与验收工具；合入main并跳过Actions，不部署（`talk-deck` / `lessons`）

- 修复AI Engineer实践W1–W3课件目录的课次与已部署状态，统一线上入口文案，并补充Talk Deck列表登记、同步发布与线上回读规则（`lessons.html` / `.claude/skills/talk-deck`）

## 2026-10-05

- 新增 AI Engineer W2 Tokens, Context Windows & Cache Efficiency 37页课件（90分钟），用 Claude Code / Codex 跑真实实验，附大纲、学生实验手册，登记课件与构建配置（`curriculum/lessons/ai-engineer-cohort-07-w2-tokens-cache`）

## 2026-10-04

- 重组AI Engineer实践W1为60页项目管理主线，拆分CareKind商业模式、移除个人AI OS/重复Context/Mini CRM/Repo Map，补五步ADLC、多Agent与SDD，按PRD→Rules→CLAUDE.md整理执行顺序；将八页UI概念与整组18页进阶材料完整迁入W2（47页），同步来源、讲师资料与修订登记（`curriculum/lessons/ai-engineer-cohort-07-practice-w1~w2`）

- 拆分AI Engineer实践课为W1/W2/W3三个独立入口，新增W2与W3各21页课件、封面、工作单与讲师流程，登记课程映射和构建配置（`curriculum/lessons/ai-engineer-cohort-07-practice-w1~w3`）

- 重做AI Engineer实践第一课为86页完整迁入版，补正式封面/目录/章节页，直接迁入63个旧教学页的图解、案例、模板与Lab，更新逐页来源、讲师流程和课件登记（`curriculum/lessons/ai-engineer-cohort-07-practice-w1`）

- 新增创业营AI视频47页Talk Deck，前置ElevenLabs配音，覆盖HyperFrames/Remotion动态PPT、Seedance/MiniMax、原创剧本、素材剪辑及video-shotcraft等Skills，登记课件与构建配置（`curriculum/lessons/ai-solo-founder-ai-video`）

## 2026-10-03

- 新增 AI Engineer 第七期实践第一课24页组合课件、120分钟讲师流程与学员工作单，复用 SoT/PRD/Rules 并统一七步 ADLC，登记本地入口与构建部署配置（`curriculum/lessons/ai-engineer-cohort-07-practice-w1`）

## 2026-10-02

- 更新企业 AI 自动化讲座为 31 页发布版，保留真实 Skills、管理 Agent 协调、人员职责及审批边界，同步课件源码、PRD 和 lessons.html（`lessons/ai-marketing-talk`）

## 2026-10-01 · Shirley 嘉宾页增加小红书账号

- 按用户提供的截图，在第 8 页头像下方加入昵称“尽我所汲（学习版）”及小红书号 c1818811，保留原头像、介绍与过往实习 Logo。


## 2026-10-01 · 简化活动尾页说明

- 删除第25页用户指定的展示时长、主持人停止展示与自由交流中英文文字，保留群介绍与完整二维码。

## 2026-10-01

- 优化墨尔本讲座四位嘉宾名片，统一居中圆形头像、主题色细环、姓名身份和演讲入口布局（`lessons/melbourne-ai-work-system-2026-10-01`）

- 更新墨尔本10月1日讲座封面与四位嘉宾介绍页头像为圆形，保留原始照片与演讲入口（`lessons/melbourne-ai-work-system-2026-10-01`）

- 按新版 Talk Deck 重做大师课第一课40页视觉，统一网格纸、圆角与品牌阴影，重排第6页并保留URL及Classroom契约（`lessons/vibe-coding-master`）

## 2026-10-01 · Michael AI营销演讲原版在线入口

- 第19页Michael介绍右下角新增“查看分享ppt”，直接在线打开用户提供的AI-ROI.pdf，原文件内容与版式不变。
- PDF随活动资源部署至匠人域名，不设置自动下载；另外两位缺少链接的嘉宾继续留空。

## 2026-10-01 · 隐藏嘉宾资料占位提示

- 尚未提供PPT链接的嘉宾页留空，不再显示“演讲资料待补充”；已提供的李敏“查看分享ppt”入口继续显示。

## 2026-09-30 · Lightman介绍旁加入匠人logo

- 第20页Lightman的名字介绍旁添加官方黑色匠人学院logo，复用嘉宾公司logo布局并保持原图比例。

## 2026-09-30 · 产品与服务页移到第4页

- 按用户要求，将10月1日活动原第15页“匠人的产品与服务”移到第4页，紧接匠人学院介绍。
- 原第4–14页顺延至第5–15页；总页数仍为25页，嘉宾和结束部分页码不变。

## 2026-09-30 · Michael Yang照片统一矩形

- 封面与第22页取消Michael Yang的圆形照片遮罩，统一使用其他嘉宾的18px圆角矩形外框。
- 通过CSS等比近景裁切避开原图圆形黑边，用户原JPG与25页顺序保持不变。

## 2026-09-30 · 10月1日活动调整页序与AI圈介绍

- 删除原第13页，将用户指定9月稿的实际第7–17页原序插入匠人学院介绍后，第24页放在尾页，主控共25页。
- 原样复制MetaTree、AI圈介绍、八城总览与详情、尾页社群二维码及相关资源；9月参考目录不改。
- 保留嘉宾照片、公司logo及“查看分享ppt”按钮；李敏原版在线页返回链接随主控页序更新到第21页。

## 2026-09-30 · 嘉宾介绍补充公司logo

- 在李敏与Michael Yang的姓名介绍旁，分别加入用户提供的ML Tax Solution与ANZ原logo，等比显示。
- 保留嘉宾原图、主控14页顺序和李敏原版在线PPT入口。

## 2026-09-30 · 嘉宾PPT改为在线查看

- 主控第10页与目录中的李敏PPT入口改为匠人在线链接，取消自动下载。
- 李敏独立路由通过Microsoft PowerPoint直接展示讲者原始15页PPTX，提供在线翻页、全屏和独立窗口，原文件字节不变；旧React改版仍不加载。
- 其他三位嘉宾尚未提供链接，保留真实的待补充状态。

## 2026-09-30 · 简历活动封面精简主办方文字

- 按用户要求删除封面 UoM Blockchain Association 文字，保留 UMBA Logo，其他页面保持不变。

## 2026-09-30 · 简历活动封面字体对齐参考稿

- 通过真实 Chrome 字体检查，对齐老板封面的 83px / 900 / -3px 字距 / 1.22 行高 / 深蓝黑标题，改为末行黄色下划线与右侧深色简历诊断重点区。
- 随课件提供参考页使用的 Bricolage Grotesque、DM Sans、Space Mono 原始字体及 OFL 许可，避免依赖浏览器系统回退；保留 Noto Sans SC 中文字体。
- 18 页均通过字体加载后的浏览器边界与图片检查，现场诊断、嘉宾资料及活动信息保留。

## 2026-09-30 · 10月1日活动补充主办方与产品介绍

- 在联合主办后依次加入用户指定的匠人学院介绍、产品与服务，以及ANZ、Bupa独立介绍页，主控从10页扩为14页。
- 三家机构使用相同的左logo、右中英文介绍版式。ANZ/Bupa文案来自澳大利亚官网，附官方介绍入口。
- 保留原始嘉宾顺序、照片、二维码及李敏原版PPTX下载；更新目录和逐页规格。

## 2026-09-30 · 墨尔本简历与职场答疑活动公开放映

- 新增 10 月 2 日墨尔本大学活动的 18 页 talk-deck / JR Register B 演示稿，包含机构介绍、四位嘉宾、圆桌、现场简历诊断、Q&A 与行动页。
- 使用用户提供的照片及 JR、UMBA、CoinW Logo；Ethan 页加入 Wobitech，Shirley 页将 Deloitte / EY 明确标为过往实习经历。
- 按线上参考稿统一暖色网格、黑色粗体、黄色下划线与圆角白色面板，内置中文字体；为现场简历诊断增加突出双栏版式。
- 将独立活动入口登记到 lessons.html，并加入官网构建与部署流程。

## 2026-09-30 · 10月1日主控对齐老板9月稿视觉

- 使用用户指定的9月39页成品为直接范本：完整talk-deck skill和参考稿DeckFrame，统一淡暖网格、140px内容边距、双圆角主面板及黄色图片说明区。
- 调整10页主控的封面、联合主办、主题、四位嘉宾、Q&A、入群与感谢页。真实照片、二维码与原始内容保留；李敏仍直接下载用户原版PPTX。

## 2026-09-30 · 李敏演讲恢复原版入口

- 按用户纠正，主控第6页和课件目录直接下载用户提供的原始PPTX；旧李敏网页不再加载改版，转为原版下载入口。
- 原文件字节、15页内容、版式和备注保持不变；活动主控稿的嘉宾照片保留。

## 2026-09-30 · 企业 AI 分享嘉宾照片替换

- 将10月1日主控稿四位嘉宾页、封面及李敏独立演讲封面换成用户提供的真实原始照片，保持等比展示；Michael Yang使用原圆形照片的CSS视窗去除外围黑边。
- 保持原照片文件字节、嘉宾文字、演讲入口及暖色网格纸视觉。

## 2026-09-30 · 10 月 1 日企业 AI 实战分享网页版

- 根据用户 Canva 原稿新建独立 10 页活动主控 deck，保留 Michael → Lightman → 李敏 → Michael Yang 的嘉宾顺序，以及联合主办、Q&A、原始活动群二维码和收尾合影。
- 新增李敏《AI 对会计行业的影响》15 页 JR 网页版；保持原稿案例与专业判断边界，保存原始 PPTX 和讲者备注，主控李敏页右下角可打开完整演讲。
- 使用当前 talk-deck 视觉：暖色网格纸、marker 下划线、24px 圆角主面板和品牌色偏移阴影；五个运行时文件逐字来自 `_template`。
- 嘉宾链接集中在数据文件维护；另外三位未提供 PPT 地址，页面保留明确的待补充状态，不绑定无关课程。
- 将两个新路由注册到 `lessons.html` 与现有服务器部署流程；保持 9 月创业展示交流目录独立。

## 2026-09-30 · 墨尔本展示交流 talk-deck 视觉重做

- 新增匠人产品与服务总览、MetaTree AI Consulting / FDE介绍，保留活动海报为最后两页（`curriculum/lessons/melbourne-ai-startup-showcase-networking`）

- 追加用户提供的DevFest与AI Engineering原始活动海报为整份课件最后两页（`lessons/melbourne-ai-startup-showcase-networking`）

- 补充伙伴与七个项目介绍的简明英文，AI圈介绍保持中文（`lessons/melbourne-ai-startup-showcase-networking`）

- 更新开场、扫码、流程、匠人学院与AI圈介绍为中英双语（`lessons/melbourne-ai-startup-showcase-networking`）

- 修复墨尔本展示课件右上角Logo白底，直接替换为官方透明黑色SVG（`curriculum/lessons/melbourne-ai-startup-showcase-networking`）

- 重做22页React课件，采用当前talk-deck暖色网格纸、marker下划线、圆角语义面板及品牌偏移阴影；同步打印视图、登记卡片和编辑说明，保留活动事实与URL。

## 2026-09-30 · 墨尔本展示交流现场文案删减

- 移除流程页底部地址、语言、报名及餐饮说明；分享顺序页保留每项约 15 分钟，删除附加 Demo / 问答说明；删除 Olav OS 与 Vela 的同一位 Builder 提示。

## 2026-09-30 · 墨尔本展示交流预告页简化

- 10 月及 11 月预告页将月份纳入大标题；删除顶部「提前报名」小字及底部项目 Demo 描述。时间、地址和报名二维码保留。

## 2026-09-30 · 墨尔本 AI 创业项目展示交流 9月场现场放映版

- 新增 `lessons/melbourne-ai-startup-showcase-networking/editions/2026-09/` 的 22 页 React Talk Deck，供 9 月 30 日 17:30–20:30 活动现场通过浏览器放映。
- 7 个项目严格按 Furday → Deerbit AI → AirBotix → Olav OS → Vela → 留小伴 → Ponyknows 排序；合作伙伴分别独立介绍，项目页包含最新提供的留小伴与 Ponyknows Logo，开放讨论页只保留大标题。
- 保留 AI圈介绍与入群二维码、新金山加入链接与二维码；末尾加入 10 月 28 日和 11 月 25 日的活动宣传，两场时间均为墨尔本当地 17:30–20:30，并提供完整地点及各自报名二维码。
- 在 `lessons.html` 登记活动定位、各项目 Builder、3 小时时长、22 页、月度系列复用映射、放映入口、PRD 和源码；将该期 deck 接入现有静态站发布流程，使用独立月份目录。

## 2026-09-27（续五）· L13 课前包移出课程仓库

- **讲师要求把课前包放到 `~/Desktop/team-ops/`，不放在 `lessons/vibe-coding-master-l13/` 下。** 已移，44 个文件，**在新位置重跑验收通过**（六个原样全绿 + 六个弄坏全红）。
- **两个后果写进讲稿和蓝图，别以后才发现：**
  - **它不跟课件一起进版本管理** —— 改了没记录，也回不去上一版。课前包里有六个 `check.mjs` 和一套虚构设定，跟 deck / 讲稿是强耦合的；deck 改了检查顺序而课前包没跟上，学员覆盖过来会直接看到红的。
  - **`lessons.html` 没法链接到它** —— 原来加的 GitHub 链接已撤掉，换成一行「不在本仓库，在讲师本机，需要请找讲师要」。运营在页面上拿不到它。
- 讲稿 §N 加了一条待决：**N1b 决定课前包要不要进版本管理。** 现状是讲师本机单副本。
- 顺带把讲稿里学员视角的路径统一成 `step-1/`（课前包解开后 step-N 就在顶层），讲师视角的统一成 `~/Desktop/team-ops/`。

## 2026-09-27（续四）· L13 课前包：check.mjs 骨架 + 六个救生艇

- **六个救生艇做完了**（`lessons/vibe-coding-master-l13/rescue/`）。每个目录是「那一步做完之后的**完整状态**」，学员卡住超过两分钟就整个覆盖过去继续跟 —— **线上无助教的唯一兜底。**
  - `step-1` 仓库骨架 + 空索引（①）· `step-2` 加裁决表（①②）· `step-3` 花名册 + 两个角色（①②③）· `step-4` 值改成 `[to supply]`（①②③④）· `step-5` 六条全在（⑤ 是提示、⑥ 查花名册名字）· `step-6` 加八行 workflow。
  - 另有 `skeleton/check.mjs`（P08 里「课前包里有」的那个）、发给学员的 `README.md`、**不发给学员的 `INSTRUCTOR.md`**（K.3 虚构设定已预填 + 每步该说的那一句 + 打包命令）。

- **`verify.mjs`：课前一个命令验收，而且它验的是两件事。**
  - ① 六个目录**原样跑必须全绿** ② 六个目录**被故意弄坏必须变红**。
  - **只验 ① 是不够的 —— 一个永远不会红的检查，和一个不存在的检查，是同一个东西。** 这正是课上翻车② 在讲的事，所以验收脚本自己也得守它。
  - **它第一次跑就咬到一条，而且咬的是我。** 破坏动作写的是「建一个 `sops/` 目录」，结果是绿的 —— **因为裁决表里本来就给 `sops/` 留了位置**（P10 特意讲过「先写进表里是对的」）。检查没坏，是破坏动作写错了。**验收脚本自己也会给你一个错误的绿灯**，这条已经写进讲师页。

- **三个刻意的设计，写进讲师页防止后人当疏漏改掉：**
  - **`step-3` 的角色文件里留着两个编的数字**（5000 元 / 3 个工作日）。它是 P13「那个数字是谁定的」的实物 —— `diff -ru step-3/rules step-4/rules` **只有两行，那两行就是那一整页的全部内容**：*前者看起来很专业，没有人同意过；后者难看，但它在等一个人。*
  - **`step-5` 的索引里有三个没写的角色**，让检查⑤ 打印三行「尚未创建」**而仍然是绿的**。学员一跑就看见 `note` 长什么样，不用讲师解释 `bad` / `note` 的区别。
  - **`people/ASSIGNMENTS.md`（谁戴哪顶帽子）放在 `people/`，不在 `rules/`**，而且文件自己写了为什么 —— 角色文件回答「这顶帽子答应什么」，换个人戴内容不变，**名字属于 `people/`**；所以离职那天 `rules/` 一个字都不用动，**检查⑥ 只扫 `rules/` 就是这个道理**。⚠️ 课上被问到再翻，主动讲会把第二幕拖长。

- **打包纪律写进讲师页**：用 zip 不用 tar（Windows 学员解不开）· `INSTRUCTOR.md` 和 `verify.mjs` 不许打进去 · **发之前确认 zip 里有 `step-6/.github/`**（隐藏目录最容易被打包漏掉）。已实测一次打包，66 个条目、`.github` 在、讲师文件没漏进去。

- 同步：讲稿 §0 清单 / §A4 整段重写 / §K.3 预填 / §N1 划掉 · 蓝图 §14 N3 划掉 · `lessons.html` 加课前包入口。**待做只剩 HANDOUT 和生成器骨架全文。**

## 2026-09-27（续三）· L13 v3.2 · 讲师两条反馈，一条拆掉了「最大的自毁按钮」

- **① 指令层（`AGENTS.md` / `CLAUDE.md`）排到最后做。** 讲师的理由：**一旦开始生效就改不了，或者没权限改了。**
  - 这条抓的是一个真实的时序陷阱：**指令层是唯一一份会反过来管住「你这次施工」的文件。** 你写完它那一刻，帮你建仓库的那个 agent 就开始受它管 —— 它里面一旦有「规则目录的改动必须走 PR」「agent 不许写 `governance/`」，**你后面每一步都要跟自己刚立的规矩打架，而且你可能已经没权限改那条规矩了。**
  - 正确顺序：**规则先定死、检查先跑绿、强制点先挂上，最后才告诉 AI「这些是你要遵守的」。** 一句话：**指令层是对前面所有东西的引用；被引用的东西还没定，引用就是空的。**
  - **顺带修掉一处旧的不一致：** 六层图上 L0 一直标着「今天做一点」，**而课上没有任何一步产出过它** —— 标签是假的。现在标「最后做」，是真的。
  - 落点三处：**P04 六层图 L0 改标 + 一个红框讲理由**（全课第一次出现「顺序本身也是设计」）· **P24 生成器第 6 步末尾明写「最后才写给 AI 的那一份 —— 不许提前写」**（学员回去唯一会重跑八步的地方，零课堂成本）· 八步表第 6 步同步。

- **② P18 整页翻面：不要从反面说，直接正面说应该怎么做。** 讲师指出**每个人的代码仓库不一样，那条检查不一定跑出红的结果**。
  - **这一条推翻了我自己立的「教学决定二」，而且它是对的。** 旧版 P18 是「这条检查我不解释，你先跑」，**整格押在它会咬到学员自己刚写的名字**上。但学员课堂上只写两个角色，角色模板那三段（答应什么 / 独自能决定什么 / 什么必须报批）**并不天然招人名** —— **很多人跑出来就是绿的，那一格对他们完全是空的。**
  - 判据一句话：**一个只在学员恰好犯过错时才成立的教学点，不是教学点，是抽奖。**
  - 新四层：**正面给规矩** → **给理由**（离职那天你只该改一份文件）→ **才跑去验证** → **讲师投屏自己的例子**。
  - **新增的那一半是「没抓到」也要有话说**：*两种可能，别急着高兴，你确实写对了，或者你今天只写了两个角色还没碰到 —— 回去写第十个的时候会碰到。* 不说，那批学员会得出「这条跟我无关」的结论。
  - **「检查从哪来」（第四道判断线）改由讲师自己的例子承重**，从「并行主路径」升成主路径：**学员中没中是随机的，讲师中过是确定的。**
  - **连带拆掉了「本 deck 最大的自毁按钮」** —— P11 原本要全程忍着不提人名，讲师一句好心提醒就整格作废，这条在蓝图 / 讲稿 / deck 源码里重复写了四遍。现在 P11 只是「顺序上没必要提前」，说漏嘴不再有结构性后果。**蓝图 §14 里一条严重度「高」的风险直接划掉。**
  - 四次红改成**「前三次必然，第四次是条件红」** —— 讲稿 §D 加了一列「保不保证发生」，§A2 第 91 分钟那个同步点从「⭐⭐ 支点」降成纯命中率读数，**全 `0` 也照常往下走**。

- **同步范围：** deck 4 个文件（P04 / P18 重写 / P24 / P11 注释）+ `deck.tsx` 纪律 2 + `App.tsx` 教学决定二与四次红 + 讲稿 7 处 + P18 整段重写 + 蓝图 §0.7 整段翻面 / §1.2 / §1.3 / §7.6 / §11.1 / §14 + `lessons.html` 卡片。**37 页重跑截图核对。**

## 2026-09-27（续二）· L13 讲稿整份重生成 v3.1

- **讲稿从 v2.5 的 23 个页头重写成 v3.1 的 28 页逐页口播。** 上一版从 P04 起全部错位（讲稿 P04 =「一个说应该怎样」，deck P04 = 六层图），挂着失效标记。**现在页序、标题、分钟数逐页对齐 deck 和蓝图 §11.1 逐页表**，失效标记撤掉。
  - **全部口播按 v3 的新主链重写**，不是把旧段落挪位置：立论换成「**规矩的力量，不在它写了什么，在谁改得了它**」、反转从第五幕前移到第三幕末、翻车① 的形态从「写不出来」换成「**它给你一段跑得通但查错的代码**」、CI 那页的理由从「现在它自己跑」换成「**刚才那个检查在你机器上，你改得了**」。
  - **新增 §A6 埋点与回收表（七条）。** 上一版只有四条埋点写在蓝图里，讲稿上没有一张表能让讲师课前自查「哪个埋点埋在哪、收在哪」。**漏一个，收口就散一块**，而收口是全节唯一不可压缩的四分钟。
  - **新增 P20 演示 B 的降级路径，并进 §K.5。** 「跟 agent 说『把 CI 弄绿』」这个演示的稳定复现方案仍然是 `[to supply]`（蓝图 N5），**而它是全节风险最高的一格**。讲稿现在写死三条路：现场跑 / 放预录 / 投屏上次的 diff，**并明说「绝对不要现编一个结果」** —— 这节课的价值观就是不许编造。
  - **时间表按 135 分钟重算，六个硬判断点改成八个同步点**（28 / 54 / 68 / 85 / 91 / 99 / 117 / 130）。**第 99 分钟那个点是最容易漏的**：第三幕超支要到第四幕中段才会被发现，那时候已经吃掉一半第四幕。
  - 讲飞点从七条扩到十条，新增的三条都是 v3 的新风险：**P20 讲成「防坏人」**（学员一想「我们公司没坏人」整幕就跟他无关）、**P26 被追问权限就开讲**、P11 说漏嘴那条从「第 34 分钟」改成按页定位（分钟数会漂，页不会）。
  - §C 的 check.mjs 补上**「第 6 条为什么用花名册精确匹配不用人名正则」**的完整理由；§M 附录表补上 v3 新增的 A7 / A8 两页。

- **deck 清掉四处版本残留**：封面「120 分钟」→ 135、`App.tsx` 课型注释「敲到第 116 分钟」→ 第 130 分钟、两处 SoT 版本号（v2.2 / v3.0）→ v3.1。**37 页重跑截图核对，全部干净。**

- **`lessons.html` 的 L13 卡片同步到 v3.1**：时长 135 / Slide 数 37 / 三句话整段换成 v3 版本 / 翻车① 换形态 / 讲稿按钮列出新的章节结构。**上一版卡片上写的立论和反转都还是被推翻的那两句**，运营照着做素材会做错。

## 2026-09-27（续）· L13 结构重排 v3

- **讲师连提七条反馈，前六条互相咬，第七条是其中几条的前提。** 收成两件事：补上「对象」（六层图 + SOP 定位 + 回路）、换掉「为什么」（威胁模型 + 脚本的新角色）。
  - **v3 最大的改动是全课主链。** v2 的理由是**勤勉**（你要记得、你要维护），v3 的理由是**信任**（谁改得了它）。链条：写下来不够 → wiki 谁都能悄悄改 → git 有个你改不了的远端 → **可是规则、检查脚本、给 AI 的指令全在本地，全可以改** → 本地跑检查是给自己的便利不是给别人的保证 → **唯一不在改动者机器上的执行点是远端 CI** → 所以检查放 CI、规则改动走 PR、agent 每次先拉。
  - **一换之后立论、阶梯分界线、CI 存在的理由、`CLAUDE.md` 为什么写拉取，全部跟着变。** 立论从「没有强制点就是许愿」换成 **「规矩的力量不在它写了什么，在谁改得了它」**；阶梯分界线从「上面是硬政策下面是约定」换成 **「上面不在你机器上，下面在你机器上」**。
  - **反转从第五幕前移到第三幕末**（检查挡得住的只有你说得清的），生成器那句降成回声，**避免两个反转互相稀释**。

- **新增五页正课 + 两页附录，重做九页，改五页。**
  - **P03 那就写下来？** 三层反驳，主链的入口。埋点 4：**「你改不了的远端」**。
  - **P04 六层图 + SOP 的位置。** 只给六层，**L6 留一个空格**（七层里 L6 就是阶梯，第一幕给全等于提前亮底），第四幕补上。这张图一次答三件事，最后一句是白送的：**L4 站在 L2 和 L3 上面，没有谁说了算，SOP 写出来也没人执行。**
  - **P07 被读还是被数。** 记录该进 git 还是数据库的判据，一句话。完整三方案进附录 A8。
  - **P16 四道判断线。** 第二道「**能不能转化成形状题**」是 v3 新增，全节最实用的一格 ,而课堂检查④本来就是它的例子，只是一直没被命名。
  - **P20 本地的都可以改。** 含那个演示：**跟 agent 说「把 CI 弄绿」，看它去改检查而不是改文件。** 这是 Vibe Coding 课独有的，而且续上 L12：L12 讲「它可以不读，读了可以不照做」，L13 讲「**它还可以把那条规矩本身改掉**」。
  - 附录新增 **A7 回路图**（六层只画了规则到执行，这是缺的那半边）、**A8 记录存储三方案**（纯 git / 纯数据库 / 混合 + 对账检查）。

- **核心技能重新定义：脚本不是给学员抄的。** 学员的动作从「敲 readdirSync 循环」变成「**说一句话，让 agent 写，然后判它对不对**」。deck 上代码的角色从「要抄的」变成「**要评判的**」，统一三栏。翻车①跟着重做：从「学员卡住写不出来」换成「**它给你一个跑得通、但查的不是你想查的东西**」,**这是静默失败，而且在第三幕就埋下了 L14 的收口**。
  - 这门课真正该留下的那句操作性的话：**改你的说法，不是改代码。**

- **新增两条 deck 纪律**：**页面上不写页码**（理由同不写分钟数）· **不用「它」**（同一页里「它」曾同时指四样东西，按蓝图 §0.6 拆词）。演示 A 补一句 **「这不是它的问题，换个人来结果一样」** ,这是 L12 到 L13 唯一一处把承接做实的地方。

- **37 页全部经 1600×900 实机截图 + 程序化核对。** 查出并修掉：
  - **`overflow: hidden` 被 flex 压扁这个 bug 第四次出现**（这次是 A0 的表）。**这次在源头扫了一遍**，八个文件的表格容器统一补上 `flexShrink: 0`。**一个 deck 里同类 bug 出现四次，说明它是这套布局的结构性风险，应该做成共享组件而不是逐页修。**
  - **「第 0 级」在 P19 出现，而阶梯在 P21** ,真泄漏。兜底三级最后一条改成「只能靠人记得」，**并在阶梯页加了一句回调**，反而多一个回收点。
  - 一处产品名漏进 deck、`as const` 可选字段类型报错三个数组、骨架代码过宽裁切、两页加了内容后撑破底部。
  - **纪律扫描全过**：无页码 · 无产品名 · 无精确计数指纹 · 无「原话」引用 · **P00–P20 无阶梯痕迹** · 角色页无「怎么写」提示。
  - **十二项「注释声明 vs 实际文件位置」逐条核对通过**（自毁按钮 P11 · 那一刀 P18 · 阶梯立论 P21 · 反转 P19 · 收口 P27 · 四次红 P12/P14/P17/P18 · 威胁模型 P20 · 六层图 P04 · 判断线 P16）。

- **蓝图升 v3.0（864 行），deck 37 页（135 分钟）。** 讲稿待整份重生成。

## 2026-09-27 · L13 立项

- **L13 立项：先解剖了一套真实在跑的运营仓库，再定课。** 产出三份内部设计文档（`_SOURCE_ANALYSIS` / `_RULES_REPO_DESIGN` / `_OUTCOME_SPEC`），全程脱敏。**这三份是内部文档，任何精确数字都不得进课件。**
  - **最硬的一个判断：那套东西不是「SOP 管理软件」，是一个 git 仓库被当成操作系统在跑**，规则是文件、权限是分支保护、校验是脚本、自动化是 skill、发布是 PR 合并，**零应用代码**。这直接决定了 L13 的产物形态。
  - **讲师要求把脊椎换掉**（第一版是「强制力阶梯 L0–L6」）：阶梯是归纳出来的框架，**在造这套东西的决定链里它是第 6 个决定**，提到第一位，学员学会的是「怎么给一条规则加强制点」，学不会「该有哪些规则、按什么顺序建」。改成**八个决定**当脊椎，学员按同样顺序为自己那摊事做同样的决定。
  - **讲师后续把单位放宽：「也不一定要是公司，也可以是自己的项目小组。」** 这一条把挂了整轮的学员画像问题基本关掉了，**执行岗答不出「公司审批额度谁定的」，但一定答得出「我们组谁能合主分支」**。新增按规模选形态表（三人 / 十人 / 公司）+ 第五条症状（「只有一个人知道那件事怎么做」，偏小组）。

- **两轮 sonnet 审查，查出的真问题比预期多，其中两条是设计级的。**
  - **① 人名检测正则是坏的（实测复现）**：`由某某审批`、`需要某某负责确认`、`某某总监审批` **全部漏掉**（负向前瞻要求名字后不是汉字，而中文里名字后面天然跟着动词），反而把「黄色」误判成人名。**而这条检查是全节 ⭐⭐ 那一格的开关。** 改成**花名册精确子串匹配**：中英文通吃、零误报，而且正好是参考系统的真实做法，顺带把「海外班怎么办」和「先建花名册教人和角色是两张表」一起解决。
  - **② 全节最重要的那条检查，课堂上从来没红过（实测复现）**：`标了 approved 不许残留 [to supply]` 的失败分支永不可达，因为整节课没教学员写 `Status:` 字段。**它被标成「收口所依赖的那一条」，却只靠讲。** 新增一个动作：让学员把一份自己觉得写完了的文件标成生效，跑，**红**。收口从「最后才听到」变成「中途亲手撞到一次」。
  - 另修：§12 检查样例库有三条跑不起来（缺存在性守卫会 ENOENT 崩溃、调用未定义的 `walk()`、假设了课堂没建过的目录）；检查条数 / deck 页数 / 埋点回收页码 / 砍法省时数四处记账矛盾；**讲评对照答案排在当场验证之前**（学员先看到标准答案，反转就没有意外感了）。
  - ⚠️ **自查出一条该脸红的**：两份文档都写「需要 Node ≥18，因为脚本用了 top-level await」，**而全部代码里一个 await 都没有**。**在一节教「不许编造」的课里编了一个技术理由**，已删，改成实话。
  - ⚠️ **订正两处我自己先说错、审查也跟着错的**：早先声称「CI 从未进过正课」「git 基本操作没教过」，**两条都错**，L4 正课有建仓、Actions、Pages、开 PR，而且立场是「那些 git 命令都是 Agent 的活，不用你背」。审查也判错，原因可查：**L1–L4、L8、L9 根本没有蓝图文件，只有 RUNSHEET，它只查了蓝图。** 订正后省下本来要花在 git 速通上的 8 分钟。

- **L13 蓝图 `VIBE_CODING_MASTER_L13_BLUEPRINT.md` v2.2 定稿，1434 行。** 120 分钟**线上直播动手课（无助教）**，硬产物 = 一个从空目录长出来的规则仓库 + 6 条检查 + **4 次学员自己造出来的红** + 1 个被 CI 挡住的 PR。
  - **三句话**：立论**「一条规则如果没有强制点，它不是规则，是许愿。」**· 反转**「生成器的好坏，看它留了多少空，不是填了多少。」**· 收口**「留白在等的那个人，就是你该去谈的那场话。」**
  - **教学决定：规矩不教，让它被抓到。** 写角色文件那一页**故意不说「不许写人名」**，后面那条检查抓到的是学员自己刚写的名字。**讲师一句好心提醒整格作废**，蓝图、讲稿、deck 源码里重复写了四遍，是故意的。
  - **教学决定：不发 starter kit，仓库当堂长出来。** 只发 `check.mjs` 骨架 + 六个救生艇目录。代价是全班同步难度上升，对冲手段是「每一步结束跑一次检查」，**这是把课从管理研讨拉回动手课的唯一手段**。
  - **线上无助教是结构性约束**：所有信号走聊天框数字（翻车③ 改成「抓到打 1 / 没抓到打 0」，**反而给了讲师一个精确的命中率读数**）；学员只贴终端输出不贴文件内容；每个等待点都写好话术，**直播最致命的是空等**。
  - **脱敏纪律约束的是讲师，不是学员**（这一条第一版写反了，已更正）：讲师全部材料脱敏；**学员写真名真金额真客户全都是对的**，而且这是教学必需，编的公司永远答得上「这个数谁定的」，也永远不疼。deck 因此不出现产品名（顺带国内班海外班共用一份）、不出现精确计数、**不出现任何「原话」式引用**。

- **架构层拆成 L14（讲师定方案 A）。** 讲师要求「把这套系统用的是什么技术和治理方案讲清楚，什么权限、什么 MCP、什么技能、怎么维护、有哪些仓库」。这块讲透要 10–14 分钟，120 分钟装不下，**而且顺序本身就是教学内容：地基错了，上面那层越强越危险。**
  - 内容库 `VIBE_CODING_MASTER_L14_ARCH_BRIEFING.md`（439 行，交底五问）+ 课程结构 `VIBE_CODING_MASTER_L14_BLUEPRINT.md`（596 行，《它能碰什么》）。**结构文件不复述内容，这是本课程自己的规矩用在自己身上。**
  - L14 收口：**「它最危险的时候，不是它做错了事，是它什么都没做，而你以为它做了。」**一句话收掉四格：查询失败报成 0 · 连接过期没人知道 · 有人点了合并没人读 · 离职残留的授权还在，**四件事是同一个形状：看起来发生了，实际没有。**
  - L13 因此新增 **P19 全景三仓图**（一分钟，不展开），接口句写死，deck 从 27 页变 28 页。

- **L13 deck 做完：29 页（封面 + 正课 P00–P21 + 附录 A0–A6），`npm run build` 通过，dev server 实机核对关键页渲染正常。** 引擎逐字拷自 L12（`SlideEngine` / `ui` / `CameraBubble` / `theme` / `main` 一行没动）；`deck.tsx` 换成本节构件：`SYMPTOMS` 五句症状 + `LADDER` 强制力阶梯 + `CRASHES` 三次翻车 + `SWITCHES` 分支保护五开关 + `SCALES` 按规模选形态 + `STEPS` 八步总表，新增 `Term`（终端输出块，视觉上跟代码块分开：这是「它说了什么」不是「你写了什么」）和 `ChatSignal`（线上信号条）。
  - **deck 纪律写在 `deck.tsx` 顶部共十条**，其中三条是本节特有的：**写角色那一页不许出现任何「怎么写」的提示**（最大自毁按钮）· **强制力阶梯只能从 P14 开始出现**（前十四页学员在动手和被咬，不在学框架）· **不出现任何产品名**。
  - 构建时修掉一处类型错误：`LADDER` 用 `as const` 导致可选字段在联合类型里不存在，改为显式 `LadderRow` 类型。
  - **28 页全部经 1600×900 实机截图 + 程序化核对**（scratchpad 里临时装的 puppeteer，**没进项目依赖**；检查项：超出 1600×900 画布 / `overflow` 非 visible 且内容更大的横向与纵向裁切）。**查出并修掉两类真问题**：
    - ① **P05 的 `AUTHORITY.md` 代码块右边裁掉 33px**，每行尾部挂的「（以后再建）」注记把行撑宽了。注记移到代码块下方的说明行，顺带把 `people/` 那行的「公司里有谁」改成「**这儿有谁**」（单位放宽之后，「公司」不该再漏进 deck），并给左列 `alignSelf: flex-start` 修掉纵向撑满。
    - ② **`Code` 组件被 flex 父级压扁时会静默裁掉代码行**（P15 两块各差 13px / 5px）。根因是 `overflow: hidden` + flex 默认可收缩，**而学员正在照着敲**。给 `Code` 加 `flexShrink: 0`：**宁可让它撑破画布（截图核对会抓到），也不能悄悄少一行。**
  - ⚠️ **第一版漏了封面。** P00 叫 `Cover`，但实际是第一页内容，**课名《造一套让规矩成立的系统》从头到尾没在屏幕上出现过**，只有一个「第十三节」小标签。补一页真封面（课名 + 副标题 + **「今天你带走什么」三行** + 承接句），**所有页码后移一位**，28 页变 29 页。
    - **线上直播尤其需要封面**：学员是陆续进来的，封面就是他们进来时看到的东西。而「带走什么」放封面而不是留到最后，是因为**动手课的出席动机在产物上，不在主题上**。
    - 补封面时又被核对脚本抓到一次：背景那条「阶梯」暗纹我让它出血到画布外 60px，**在 1600×900 固定画布里出血没有意义**，收进来了。
  - ⚠️ **讲师看完 deck 提了两条，都成立，而且第二条更要命。**
    - **① 「状态仓」这个叫法不对** ,它承重的性质不是「装当下状态」，是**只能追加、不能抹掉**。改叫**记录仓**。分支保护那五个开关为什么那么配，全部从这一条推出来；而**当下状态其实活在学员已经在用的工单系统里，这两个仓都不装** ,这一点原来完全没说。全仓 28 处改名。
    - **② 「这张图没有讲清楚这两个仓有什么区别」** ,原来那一页只摆两个框写「强制 PR / 不强制 PR」，**什么都没解释**。重做成四行对照（它回答什么 / 内容能不能改 / 谁写 / **最怕什么**），最后一行是支点：**规则仓怕「改了没人知道」，记录仓怕「写过的被抹掉」，两种怕法配出两套相反的保护。**
    - 连带把「不会 git 的同事」从主理由降成**后果**（真理由是「追加要零摩擦，而有摩擦的记录没人写」），并让五开关表回收那两句「最怕什么」，点出最反直觉的一格：**中间三行两边都是「开」，但理由不同**。
    - 改这一页时**又撞上同一类 bug**：五开关表加到 5 行之后，`overflow: hidden` 的表格在 flex 列里被静默压扁，**最后一行直接消失而且不报错**。跟 `Code` 组件那次是同一个根因，同样加 `flexShrink: 0`。**一个 deck 里同一类 bug 出现两次，说明它是这套布局的结构性风险，不是偶发。**
    - deck 纪律新增第 11 条：**页面上不写页码**（理由同不写分钟数 ,插一页就全错）。
  - **deck 纪律用源码扫了一遍**（脚本抓不到的那部分）：无绝对分钟数 · **写角色那一页无任何「怎么写」提示** · P00–P13 无阶梯痕迹 · 无待填空白 · 无产品名 · 无精确计数指纹 · 无「原话」式引用。全部通过。

- **按硬规则登记：`lessons.html` 新增 L13 卡片**（含蓝图 / 讲稿 / 三份设计文档 / slides 源码入口）。**待补**：HANDOUT、六个救生艇目录、生成器骨架、L14 的 RUNSHEET 与 deck；**待实测**：免费账号私有仓分支保护当前策略、国产平台能到强制力第几级、120 分钟 dry run。


## 2026-09-27

- 更新 AI 一人创业营 W10 为「AI 内容工厂与智能投流实操」：使用 Codex + Buffer MCP、JSON Schema、HITL 与异步状态回读，并补入 Little Henri、Google / Meta / LinkedIn / TikTok Ads、通用 Landing Page 和 5 层 AI 营销 OS（`ai-solo-founder-bootcamp`；本地与 production W10 课时）。

## 2026-09-23 — WorkBuddy AI 智能办公实战课程方案

- 新增 `WORKBUDDY_COURSE_PLAN.md`，提供面向澳洲华人职场人士的 4 小时 WorkBuddy 实操工作坊设计。
- 课程覆盖安装与安全配置、办公任务、个人 AI 专家、远程工作，并将微信群记录与 Blender 3D 项目划为独立进阶模块。
- 新增 `workbuddy-workshop` 线上直播课程页面、结构化大纲与 1242×1660 可下载海报，并接入课程海报中心和静态部署流程。
- 根据课程原始选题重新定位为《WorkBuddy AI 智能办公全能实战课》：安装缩短为 25 分钟，主体明确覆盖技能应用、AI员工、AI专家和远程操作四大主题；“别再只问 AI，让它开始交付”保留为宣传口号。

## 2026-09-11

- 新增三张可独立售卖的 AI 自动化课程竖版海报，分别聚焦中文媒体 AI 自动化、TikTok + Meta AI 自动化和 AI 全自动内容工厂；对外版本移除 W8-W10、OPC 与创业营内部上下文，仅保留课程价值、Michael Nie、日期与报名信息（`ai-solo-founder-bootcamp/public/promo/ai-automation-standalone`；本地）。

- 重构 OPC 创业营 W8-W10：W8/W9 分别讲清公众号、小红书、抖音与 TikTok、Meta 系平台的特色、内容形态、运营方法和 AI 私信边界；W10 改为现场搭建从单一资料源、自动选题到原生内容生成、自动发送、状态回读与反馈学习的全自动内容工厂；三周主讲统一确认为 Michael Nie，并同步静态课程页与师资排课（`ai-solo-founder-bootcamp`；本地）。

## 2026-09-10

- 新增 AI Engineer 第七期 48 页招生公开课与 MiniClaw Live Coding：覆盖课程安排、全球学员、校友证据、Product Thinking、OpenClaw / MiniClaw 架构、TUI、Harness、Memory、Skills、Provider Router、Trace 与人工审批，并接入 curriculum 生产部署工作流（`lessons/ai-engineer-cohort-07-miniclaw`）。

- 调整 OPC 营销三节课为 W8 中文媒体 AI 自动化、W9 英文媒体自动化、W10 内容工厂自动发布，将 X 配套自学迁至 W9，并同步教学计划与课程页面（`curriculum/ai-solo-founder-bootcamp`；本地）。

- 调整 OPC 创业营 W10 为 AI 内容工厂：实现 AI 自动化发布，将原 SEO & GEO 保留为 3 小时周中独立课（时间待定），同步课程大纲、教学计划与静态课程页（`curriculum/ai-solo-founder-bootcamp`；本地）。

## 2026-09-09

- 更新 `talk-deck` Skill 与 React Deck 模板，将第五期结课 PPT 的网格纸、marker underline、圆角主面板、克制描边和高密度课程排版设为新的视觉黄金范本，并新增可复用 `DeckFrame` / `Panel` / `RoleFocusSlide` 组件（`.claude/skills/talk-deck`、`lessons/_template`）

- 扩展 AI Engineer 第五期结课 deck 的第七期实践路线：新增 W1 ADLC 证据链并逐周展开 W1–W13 的 Design System、MVP、Voice AI、Evaluation、RAG、MCP、Agent、Memory、Harness、Model Routing 与 Production Readiness，同时重写 FDE 职责说明（`lessons/ai-engineer-cohort-05-final`、`ai-engineer-bootcamp`、`lessons.html`）

- 新增 AI Engineer 第五期结课总结课件的正式构建与云端发布路径，并更新 `talk-deck` Skill 及 React Deck 模板的圆角视觉规则（`lessons/ai-engineer-cohort-05-final`、`.claude/skills/talk-deck`、`lessons/_template`）

## 2026-09-08

- 完成第五期到第七期的逐条视频继承复核：第七期现保留 51 个可播放历史录像，补齐前半段 GenAI、Transformer、Embeddings、AI Coding、RAG、LCEL、Production RAG 与求职内容，修正 Prototype 错挂 GPT Store，并排除标题与实际录像不符的旧 RAG 条目（`ai-engineer-bootcamp`）

- 修复第七期往期录播继承范围，将第五期后半段 23 个已转码的 RAG、MCP、Agent、Memory、Harness、Model Routing、Fine-Tuning 与 Evaluation 视频映射到当前课程，并排除一个不可播放的重复转码队列记录（`ai-engineer-bootcamp`）

## 2026-09-06

- **L12 立项：先做了一次官方文档覆盖度比对，找出系列真正的缺口。** 拉了 `code.claude.com/docs` 的完整索引（28 个大区、130+ 页）对着 L1–L11 逐区扫。最硬的发现不是「哪个功能没讲」，而是**系列自己写下的欠条没还**：`L5_BLUEPRINT.md:64` 和 `L6_BLUEPRINT.md:82` 的非目标里都写着「不讲 MCP / **Hooks** / Schedule / Subagent（放后续）」，Subagent 由 L7 兑现、Schedule 由 L11 兑现，**Hooks 和 MCP 欠到现在**。
  - ⚠️ **顺带查出一处已交付材料里的事实错误**：`L9_BLUEPRINT.md` 有三处写着「学员已经学过 Skills、Agents、MCP」「不需要预习 MCP」，**MCP 至今没有任何一节课讲过**。已写进 L12 蓝图 §0.6 备案，**L9 文件本身未动，需另开票修**。
  - 其余确认的缺口（本次未做，留档）：Plugins / marketplaces · permissions / sandboxing（L11 §8.2 拿来用了但从没教）· security 与注入 · costs / monitoring / analytics（全系列「成本」一词都是「代价」的意思，`用量` 零命中）· dynamic workflows · 自动 code review（L4 讲了让它**开** PR，没讲让它**审** PR）。
  - **讲师定：L12 走 Hooks，课名就叫《Claude Hook》**（不做 L10 / L11 那种封面悬念，悬念留给第三幕「它会咬你」）。

- **L12 蓝图 `VIBE_CODING_MASTER_L12_BLUEPRINT.md` 写完，1975 行 / 22 节。** 96 分钟**动手课**，硬产物 = **一个学员自己写的、当堂拦截成功过一次的 hook**。
  - **全节立论**：前十一节交给学员的东西有个没说破的共同性质，**全都是「说给它听」的**（L1 的 PRD · L2 的 CLAUDE.md · L5 的 Skill · L7 的 brief · L11 的七段任务书），它可以不读、读了可以不照做。L12 第一次给一个**它不能不照做**的东西。支点是官方原文逐字引用：*deterministic control: certain actions **always** happen rather than relying on the LLM to choose to run them*。收口立论：**「hook 挡得住的，只有你说得清的那部分。」**，说不清的那部分还在，而且现在你以为它被挡住了（与 L11「绿灯不等于成功」同构）。
  - **🔴 教学决定一：先让它成功，再让它咬人，不再用第三遍「先撞墙再给尺子」。** L10 图在第 32 分钟、L11 闸在第 36 分钟都用了这个形态；**第三次学员会认出套路，戏剧性归零，而且会开始表演「我答不出来」**。而 hook 是这个系列里**第一个能在 90 秒内跑给人看的东西**（L10 是理论、L11 是判断，L12 有可运行产物），不用它是浪费。于是顺序反过来：数一数你说过几遍 → 演示「CLAUDE.md 里写着它照样犯」→ **全班挂上第一个、当场违反、看它被拦**（全节高光）→ **那个东西开始咬他** → 判断线到第 58 分钟才出现（比 L10/L11 都晚，因为前 58 分钟学员在动手不是在听）。
  - **🔴 教学决定二：三次翻车形态不同，且全部由学员改自己的 hook 触发（老师不演）。** ① 拦太宽 → 它干不了活了；② **`PreToolUse` 改 `PostToolUse` ⭐⭐ 本幕支点**；③ `exit 2` 改 `exit 1` → 冒红字然后照做。**②是唯一没有声音的失败**：脚本跑了、判据判对了、它也收到了 `Blocked`，**而那一行已经在文件里了**。官方依据：*PostToolUse hooks can't undo actions since the tool has already executed*，`Can block? = No`。①③ 的共同结局是「你回去三天内会把它关掉」，**一个被关掉的 hook 和没挂过是一回事**，这不是花絮，是「为什么你回去三天后就不用了」的预演。
  - **两笔老账在这一节结清，课上要明说**：L6 铁律「它说完成了不算完成」→ `Stop` hook 的 exit 2 = *Prevents Claude from stopping* ，**铁律从原则变成机制**；L6「context 会被压缩丢东西」→ `SessionStart` + `compact` matcher 自动灌回去。
  - **接 L11 的接口是一整页**：L11 §8.2 那三条让它不卡住的做法，最大代价是「你放开的时候把该拦的也一起放开了」。hook 是**唯一能让「我放开权限」和「这几件事你永远别碰」同时成立**的机制，*PreToolUse hooks fire **before any permission-mode check**… blocks the tool **even in bypassPermissions mode***；反过来 *Hooks can **tighten** restrictions but **not loosen** them*（**这是设计，不是限制**：一个能放宽的 hook 等于把安全边界交给每个能改配置文件的人）。
  - **最值钱的一格是「挂在哪个文件 = 谁受它管」**：项目级 `.claude/settings.json` **能提交进仓库，克隆的人自动受管、不需要同意**，前十一节唯一一次跨过「你自己」。反面同样讲透（**你克隆一个仓库，就接受了它每一条会在你机器上自动执行的 shell**），并送学员一个新习惯：**克隆陌生仓库先敲 `/hooks` 看一眼**。
  - **按讲师要求，§12 用法样例库和 §13 代码结构解剖做成两个独立重章节**（占 574 行）：样例库覆盖拦 / 补 / 灌上下文 / 验收 / 提醒 / 审计 / 团队 / 更远的八类，**每条标明「官方」还是「本课写法」**（混着给，学员分不清哪些有权威背书）；解剖含六步骨架 · stdin 字段 · 三条输出路 · `Can block?` 全表 · 五种 type · 配置两层数组结构 · matcher 全表 · 排错八条。
  - **系列固定要求都落实了**：§9.2 原理页（为什么 stderr 要写清「为什么」· 为什么 matcher 要窄 · 为什么判据不能写「合不合理」）· §8.7 受限环境退让阶梯（**只用 git hook / CI 这类通用机制，不依赖也不点评任何具体产品的功能宣称**，先讲清 hook 依赖的能力维度再退让）· §21.2 不用本仓库自己的 `.claude` / Skill / hook 当例子。
  - **§21.3 列了 9 条必须开课当天重新核对的项**，其中 `PostToolUse` 是否仍 `Can block? = No` 变了半节课要改；判断线、时点二维图、三行机制、六步骨架**都写明是本课的教学设计，不是官方文档的分法**。

- **L12 讲稿 `RUNSHEET.md` 写完，1517 行，43 个代码块全部内嵌到对应页**（讲师要求：带课时不用另开文件）。
  - **§A2 全场同步表是本节最要紧的一张**：第 20–52 分钟学员一直在敲键盘，四个「全班同时动手」的点各有过关信号（举手 / 群里打 1 / 助教点头），**第 26 分钟是硬判断点**，举手不到一半立刻降级，等到 30 分钟就晚了。这节课的风险和 L10 / L11 相反：前两节怕讲太多，**这一节怕全班不同步**。
  - **写讲稿时发现蓝图 §20 的砍法判断点定错了**：原写「第 44 分钟决定翻车①③砍不砍」，但翻车①就是 P08（40–44），到 44 分钟它已经讲完了，**砍不动**。改成 **44 分决定砍 P10 · 62 分决定砍 P14 · 74 分决定砍 P17**，每个都落在被砍那页**开始之前**；蓝图和讲稿两边同步。
  - 附录 K 六个空里 **K.6 要求讲师亲手试出 `disableAllHooks` 的实际行为**（官方只写了一句 *a project's settings file can override yours*，这条关系到 P18 三条安全纪律的准确性，**不许凭文档字面推断**）。

- **L12 deck 做完：28 页 P00–P27（25 正课 + 3 附录），`npm run build` 通过。** 引擎逐字拷自 L11（`SlideEngine` / `ui` / `CameraBubble` / `theme` / `main` 一行没动）；`deck.tsx` 换成本节构件：`GATES` 四道判断线 + `CRASHES` 三次翻车 + `LOCATIONS` 七个存放位置 + `EVENT_GROUPS` 事件名字云，阶段徽章按五幕配色。
  - **代码是本 deck 的一等公民**（与 L10 / L11 不同）：25 个代码样例集中在 `src/data/code.ts` 作唯一事实源，用 Python + `json.dumps` 生成，因为 `${...}` 和反斜杠直接写进 TSX 会被模板字面量吃掉，转义交给编码器算比手写可靠。
  - **`Code` 组件支持按行高亮**（用来指「就改这一个词」）**和软换行**，后者是实测出来的需求：投屏上宁可折行，也不能把代码藏起来。
  - **28 页全部经 1600×900 实机截图核对**（scratchpad 里临时装的 puppeteer，**没进项目依赖**）。查出并修掉四类真问题：① `motion.div` 的 `animate` 会覆盖内联 `translateX(-50%)`，P02 / P06 的居中失效 → 改用 `left:0/right:0 + justifyContent`；② `white-space: pre` 把 flex 父级撑宽导致 P05 / P17 / P25 溢出画布 → `Code` 加 `minWidth:0` + 各容器补 `minWidth:0`；③ **P05 是学员照着敲的地基页，两行代码被裁掉** → 实测字符宽度（Space Mono 0.598em/字）后压平 JSON 缩进、列宽等分、脚本 17px / JSON 16px，`scrollW === clientW` 验证无裁；④ P09 / P17 / P20 / P25 长行裁字 → 开软换行。最终 28 页**无溢出、无裁字**（剩余 3–14px 报告是大字号行高的假阳性，已逐页截图确认）。
  - **deck 纪律用截图和源码双查**：P00–P11 无判断线 / 四步图 / 时点二维图 · 全 deck 无绝对分钟数（沿用 L10 / L11 教训）· 无 `___` 待填空白 · **任何一页都没有填好的样例 hook**（给了范文，收上来全是它的变体）· 附录三页不带阶段徽章（挂个「讲」和「课上不讲」自相矛盾）。
  - **登记与部署都接上了**：`lessons.html` 加了 L12 卡片（CLAUDE.md 硬规则）；`.github/workflows/deploy.yml` 补了 Build 步骤和 Assemble 的 cp 块（YAML 已校验）。⚠️ **既有缺口仍未补：L7 / L8 / L9 至今没进 `lessons.html` 也没进 `deploy.yml`**，源码分散在三条未合并的分支上（本次未动）。

- **全部脚本从 bash + `jq` 改成 Node（`.mjs`），讲师的演示与学员仓库都是 Node 项目。** deck / 讲稿 / 讲义 / 蓝图四份同步，脚本 SoT `src/data/code.ts` 整份重写，四份文件的 bash/jq 残留**全部清零**。
  - **原来的做法对 Node 团队是双重负担**：既要先装 `jq`（还专门写了一节「没装 jq 的人用这个」当兜底），又要让 JS 团队去读写 shell。
  - **换完顺手去掉了两个课堂障碍**：① `jq` 这个前置依赖没了，**Node 项目本来就有 `node`，零额外安装**，课前环境自查第一步从 `jq --version` 改成 `node --version` ② **`chmod +x` 没了**，`node xxx.mjs` 调用不需要执行权限，**bash 版的「排错第一名」在 Node 版里根本不存在**。
  - ⭐ **连带一个意外收获：P03 的标题「三步，跟我一起做」终于名副其实。** 原来页面上是四步（建脚本 / `chmod` / 挂配置 / 验证），标题和内容对不上；`chmod` 那步消失后正好是三步。
  - **新的排错第一名换成了 `.mjs` 扩展名**（写成 `.js` 会让 top-level await 报 `SyntaxError`），讲稿 / 讲义 / 蓝图的排错表都改了。三次翻车的指令也跟着换：`PROTECTED = ['.']` · `PreToolUse → PostToolUse` · `process.exit(2) → process.exit(1)`。
  - **保护名单换成 Node 项目真会被误改的东西**：`.env` · `package-lock.json` · **`node_modules/`** · `.git/`。
  - 🔴 **出处纪律没放松（蓝图 §21.1）**：**官方文档的示例是 bash + `jq` 版**，本课用的是 **Node 等价实现**，deck 代码块标签、讲稿第一步、讲义 §5.A-1 三处都写明了，「学员翻官方文档会看到 bash 版，不写明他会以为对不上」。
  - ⭐ **这个替换本身成了教学材料**，讲稿在 P03 和 P05 各埋了一句：
    - P03：「我们不装 `jq`，因为**它从来不是这个机制的一部分**。」
    - P05 三行机制：「官方那段是 bash 写的，我们这段是 Node 写的，**你对一下：收、挑、判、说、拦，一模一样。语言不是机制。**」
  - 蓝图删掉了「A-1b 免 jq 版本」整节（不再需要），§16 附录 A.5 的学员环境统计从「`jq` 有 ___ 人」改成「`node` 可用 ___ 人」，§6.4 一级降级从「发免 jq 脚本」改成「帮人装 Node / 把扩展名改成 `.mjs`」。
  - 26 页重新实机截图核对，无溢出无裁字。

- **补上第二个窟窿：验证是单向的（讲师问「怎么验证有没有保护」时发现）。** 讲稿原来所有验证动作都只验「该拦的拦住了」，`/hooks` 看得到 · 触发一次看见 `Blocked` · `echo JSON | script` 期望退出码 2。**全是正面。**
  - ⚠️ **后果很实在**：一个在最外层写死 `exit 2`、什么都不判的脚本，**能通过原来的全部检查**，而那正是翻车①「拦太宽」的形态：百分之百有效，也让你一件事都干不成。**换句话说，原来的验收动作查不出本节自己演示过的那种失败。**
  - **新增 §O「四级验证阶梯」**，每级写清**证明了什么 / 没证明什么**：① `/hooks` 看得到（只证明 JSON 被解析了，**什么都没证明**）② 离线喂 JSON 测脚本（**正反两条**）③ 端到端正向触发 ④ **端到端反向：让它做一件不该被拦的事**。外加可选的第 5 级，在 `--dangerously-skip-permissions` 下再拦一次，**当场证明 hook 在权限体系之外**，比讲十遍官方原文管用。
  - **判据收敛成一句**：**「该拦的拦住了 → 它有效；不该拦的放过了 → 它可用。只有前者你三天内会关掉它，只有后者它等于没挂，两条都有才算立住。」**
  - **课堂上补了 30 秒实做**：P04 在看到 `Blocked` 之后，让学员**再改一个不在保护名单里的文件**，确认没被拦。这是**闸④在课堂上唯一的一次实做**，也给下一页翻车①做了对照组（讲稿加了埋线）。
  - 同步改了五处：P03 第四步（讲清 `/hooks` 的边界，防止学员以为「看到了 = 挂好了」）· P04 反向验证 · P08 排错第一板补反面用例 · P18 硬产物骨架第 7 格拆成双向两个勾 · §I.1 助教巡场第一查改成双向（**只查正面会漏掉「拦太宽」那一类**）。§G 加「争议 7」、顶部导读加 §O 指引。
  - **讲义同步**：§4 完整示例的验证步骤改成四步双向并附「一律拦」的反例脚本；§7 自查清单第一条拆成两个勾。
  - **deck 未改。**

- **补上全课最大的一个窟窿：讲稿从没讲清「它读到了为什么还不照做」（讲师指出）。** 整节课立在 P01 那句「**读到，不等于照做**」上，而原来的解释是「CLAUDE.md 进它眼里就是一段可以被权衡的文字」，**那是比喻不是机制**，学员追问一句「可它明明读到了啊」，讲师就没词了，地基就塌了。
  - **新增 §N「机制底座」，把它拆成四层诊断**（从「它没看见」到「它看见了但选了别的」）：**① 根本没在 context 里 · ② 在但被淹没 · ③ 和别的冲突 · ④ 就是没选**。**顺序不能倒**，大多数人一上来就跳到④（「这模型不听话」），于是去挂 hook 解决一个其实是①的问题，挂完还是犯。
  - **第①层找到了硬依据，比原来的说法强得多**：官方 `InstructionsLoaded` 事件的 matcher 过滤的是**加载原因**，五个值 `session_start` / `nested_traversal` / `path_glob_match` / `include` / `compact`，**这五个值本身就证明规矩是「按需加载」的，不是「一直都在」**。你在 `src/api/CLAUDE.md` 写的规矩，它改 `src/ui/` 时**根本不在它眼前**。再加官方那句「compaction … **This can lose important details**」：长会话后半程，你早上说的规矩可能已经被摘掉了。
  - **第④层落在官方的用词上**：`rather than relying on the LLM to **CHOOSE** to run them`，**choose**。**你写进 CLAUDE.md 的每一条，都是在等它选。** 「它这次照做了」不构成「它下次也会」的证据，而规矩之所以叫规矩，是因为你要的是**每次**。
  - **给了三个判断动作**（讲师被追问时用）：直接问它 / **同一个请求跑三次**（三次都犯=③有稳定冲突，有时犯有时不犯=④概率，上 hook）/ 挂 `InstructionsLoaded` 记日志看它到底加载了什么。**第二个最有用。**
  - ⭐ **附带修好了一个一直很虚的设计**：判断线闸①「说过三遍以上才值得挂」原来是个拍脑袋的数字，**四层诊断给了它机制依据**，前三层再说一遍**真的有用**，只有第四层说一百遍也没用。**所以闸①问的不是「你烦不烦」，是「你到第四层了没有」。** 已回写到讲稿闸①讲解处。
  - **P01 口播改成三句机制版**（约 1 分钟）+ 投官方 `choose` 原文，深的留 §N；§G 止争句加「**争议 0**」（标为全课最高频）、顶部导读、P01 页内提示三处都接了指路。
  - **讲义 §0.1 里是同一段比喻，一并改成四层机制**（讲师只点了讲稿，但学员拿到的是讲义，同一个毛病不能只修一半）。讲义版另附「怎么判断自己在第几层」表和闸①的机制解释。
  - **出处分得很清**（蓝图 §21.1）：五个加载原因 / 压缩丢细节 / `choose` 那句 = **官方原文**；**「四层诊断」这个分法和三个判断动作 = 本课教学设计，不是官方分法**；「它的目标是完成任务，不是保护你的意图」= **L11 立论**，标明是上节课的。
  - **deck 未改。**

- **讲稿加 §M 番外：「PR 收到 review 能不能让它自动改？」（只改讲稿，deck 未动）。** 讲师要的功能，写成讲师答疑用的备好答案，学员学完 hook 一定会问这个。
  - ⚠️ **先纠一个前提：这件事不是 hook 干的。** hook 只在 **Claude Code 自己的生命周期时点**触发，那 33 个事件里**没有一个是「GitHub 上有人提交了 review」**，**hook 监听不到外部世界**。这一点必须先说，否则学员会去找一个不存在的事件。
  - **触发靠 `anthropics/claude-code-action@v1`**（官方 GitHub Action），给了两套可跑的 workflow：**方案 A 半自动**（reviewer 在 review 里 `@claude`，走官方的「交互模式」，无 `prompt` 输入时等触发词，官方明确支持触发词出现在 pull request review 里）·**方案 B 全自动**（给 `prompt` 输入，任何 review 提交都跑）。**B 连代价一起讲**：你失去了「这条 review 要不要照做」那一次判断，reviewer 写的问句会被当成要求，**和第 40 分钟那次「拦太宽」是同一个毛病**。
  - **hook 在这件事里的位置才是落点**：CI 里跑起来的是一个完整的 Claude Code 会话，用 `settings: ".claude/settings.json"` 把仓库里那份 hook 传进去，`PreToolUse` 管边界（别碰 `.github/`、别推 main）、`Stop` 管验收（测试过没有、每条 review 回应了没有）。**收口接 P14 那条铁律**：这个 CI 会话是无人值守的，没有权限框弹给谁看，而 `PreToolUse` 的 `deny` 在所有权限模式之前触发，**恰恰是在没人看着的地方，hook 是唯一还生效的那道闸**。
  - **三个坑写进表**：① 死循环，官方**内置防护**，action 拒绝 bot 发起的触发（除非列进 `allowed_bots`）② CI 不在它的 commit 上跑，**别传 `github_token: ${{ secrets.GITHUB_TOKEN }}`** ③ 触发者必须有 write 权限，外部贡献者的 review 默认不触发。外加两条：`--max-turns` 必设（两份账单：Actions 分钟 + Claude 用量）、公开仓库 fork PR 拿不到 secret。
  - **顺带澄清一个学员会混的东西**：Routines（`/schedule`）干不了这个，它的 GitHub 触发**只支持 Pull request 和 Release 两类事件**，「提交了一份 review」不在里面。**定时的事找 Routine，PR 上的事找 GitHub Actions。**
  - §G 止争句加了「争议 6」指向 §M（**别临场编**），§0 开课前清单加第 10 条（要答这题就去核 github-actions / routines 两页的当天版本），顶部导读加了 §M 指引。
  - **deck 未改**：构建产物哈希与改动前完全一致（`index-5VQCo-0_.js`），可证 deck 一个字节没动。

- **L12 deck v1.2：再删一页开场铺垫（26 页），并补全事件全表。** 讲师看过 v1.1 后指出「新的第二页也很突兀」，连着两页开场铺垫拖慢了第一幕。
  - **删的是原 P01「往回翻记录，数你说过几遍」。** 这一页是第一幕的教学发动机（蓝图原话：**那个数字是本节全部的教学动力**），删掉有代价，已在蓝图 §5.2 逐条写明：**失去课堂上那个「哦，我说过五遍」的笑场**，且 §2.3 的三条兜底不再能现场救人。
    - **动作本身不废，挪到课前**，§2.2 入场券本来就要求带一条说过三遍以上的规矩，现在 §2.4 课前通知把「往回翻记录、写下原话和次数」写成硬要求，P00 口播保留一句回收（🔥 **埋点 0**，到 P10 闸①「这条你说过几遍」时回收）。讲稿加了警告：**讲师必须课前点名回收，课上没有第二次机会补**。
  - **第一幕现在是「封面 → 老师演示它不照做」，直接进第二幕动手**，节奏明显更紧。
  - **省下的 6 分钟没有平移，而是塞进两个最吃紧的环节**：演示 A 从 8 分钟加到 **10 分钟**，全班挂 hook 从 10 分钟加到 **14 分钟**（这一段的同步风险是 §10 密度警告点名过的）。**第 30 分钟之后的时间表一分未动**，只改了 4 行流程表。同步口令三个检查点前移到 21 / 24 / 28 分，§J 硬判断点从第 26 分改到 **第 24 分**。
  - v1.1 那个正则坑这次绕开了：改用「以当前文件名为准建 `tail → 编号` 映射，再用 `L12P\d\d_(\w+)` 反查重写」，一次过。

- **补全事件全表（讲师指出「这个表你没有写全」「接 L6 是什么」）。** 原来的名字云只列了 29 个事件、拿 `…` 收尾，且 `SubagentStop` 在两组里重复。
  - **补到官方全量 33 个 / 13 组**，`TaskCreated` · `WorktreeRemove` · `PostModelSwitch` · `ElicitationResult` 四个漏的都补上，重复项清掉。**deck、讲稿、讲义、蓝图四处同步，脚本校验四处各缺 0 个。**
  - **「接 L7 / L8」「接 L6」原来是黑话**，只写了「接」，没写接的是什么。改成一句话说清，并在 deck 上单独做成两个说明块：
    - **分家（`SubagentStart` / `SubagentStop` / `TeammateIdle`）→ L7 / L8**：**你的规矩默认只管主会话**，派出去的子 agent 和 teammate 不自动继承你的 hook，要在这三个事件上单独挂。⭐ **这其实是「说得清也未必挡得住」的一个具体形态**，正好呼应本节收口立论，之前完全没讲出来。
    - **context（`PreCompact` / `PostCompact` / `InstructionsLoaded`）→ L6**：L6 说「它没有记忆，只有 context」，而 context 会被压缩、压缩会丢东西，这三个（加 `SessionStart` + `compact` matcher）是你能在压缩前后插手的全部位置。其中 **`InstructionsLoaded` 是你唯一能确认「它到底读没读到」的地方**，而「读到没照做」和「压根没读到」是两个问题、处方不同，这条直接接第一幕的「读到不等于照做」。
  - 顺带把这一页的字号整体放大（事件名 12.5 → 18px，高亮项 15 → 23px）并改成两栏，吃掉原来右侧和中间的大片空白。

- **L12 deck v1.1：删掉第二页，整套重新编号。** 讲师看过 deck 后要求去掉屏幕上 `02` 那一页（原 **P01「今天结束时你手上会有什么 + 还债开场」**）。**28 页 → 27 页**（正课 24 + 附录 3）。
  - **内容没丢，改成口播。** 完成标准（「今天结束的时候你手上会有一个……」）和还债开场（L5 那行「不讲 MCP / Hooks / Schedule / Subagent」）**都值得说，但不值得单独占一页**，移到 P00 封面上讲，P00 因此从停 2 分钟改成停 4 分钟、说三段（承接 / 完成标准 / 还债），讲稿 P00 段落已重写。
  - **必须整套重编号，不能留空号。** 否则讲稿写 P05、屏幕显示 `06/27`，带课时会错乱。P02–P27 → P01–P26，同步改了：27 个 slide 文件名与组件名 · `App.tsx` · 蓝图（逐页表、96 分钟流程表、节奏铁律、三级砍法、最终检查表）· 讲稿（页标题、§C 同步口令、§E 三次翻车、§F 埋点台账、§J 五个判断点）· `lessons.html` 页数三处。
  - ⚠️ **重编号时踩了一个正则的坑，记一笔**：用 `P(\d\d)\b` 匹配页码时，**`P02_CountThem` 匹配不上**，下划线是单词字符，`\b` 在 `2` 和 `_` 之间不成立，于是组件名和 import 路径全没改到，`tsc` 报 30 处模块找不到。改成以**当前文件名**为准建 `tail → 编号` 映射，再用 `L12P\d\d_(\w+)` 反查重写，一次过。
  - **流程表时间轴补上了被删行的缺口**（P00 从 `0–2` 改成 `0–4`，接 P01 的 `4–10`），27 页重新实机截图核对，无溢出无裁字。
  - 顺带修了一处此前没发现的问题：**P01 / P05 底部的提示文字压在 SlideEngine 的翻页圆点上**（圆点固定在 `bottom:24`），两页底部元素统一上移。

- **L12 学员讲义 `HANDOUT.md` 写完，1227 行 / 14 章，蓝图 §19 的 11 项逐项自检通过。** 38 个代码块，**[官方] 14 处 / [本课] 7 处全部标注到位**（混着给，学员分不清哪些有权威背书）。
  - **两章是讲义独有、deck 上没有的**：**§4 一份填好的完整示例**（「别直接推 main」，过四道判断线的记录 + 脚本 + 配置 + 三步验证 + 「这份示例里值得学的四处」）· **§7 反面案例**（一份写得很像但会出事的 hook，让学员先自己找问题再翻答案，三处分别对应**时点挂反 / matcher 是空的 / 判据在动脑且 stderr 只写了一个词**，末尾给交作业前的六条自查清单）。课堂上不给范文是因为给了范文交上来全是变体；课后给，是因为学员需要一份能照着抄的。
  - **§9 安全单独成章**：hook 压得过 `--dangerously-skip-permissions`（两句官方原文各落一个「所以」）· 七个存放位置谁受它管 · **反过来也成立**（你克隆一个仓库就接受了它每一条会自动执行的 shell）· Skill 与 Subagent frontmatter 的 **workspace trust 门槛不一样**（反直觉，标注需按当天文档核对）· `disableAllHooks` 的边界 · **提交前的一句话测试**（「这个 PR 会让所有克隆本仓库的人的 Claude Code 自动执行以下脚本」，写不出来就说明还不该提交）。
  - **末尾附了一节「本讲义里哪些是本课自己的东西」**：四道判断线 / 时点二维图 / 三行机制 / 六步骨架 **都不是官方文档的分法**，写明「好用，但不要拿去当官方口径引用」，否则学员回去翻文档会发现对不上。
  - `lessons.html` 的 L12 卡片同步更新：状态徽章改为「四件套齐」，加了讲义入口。


## 2026-08-31

- 将逐周技术栈从 Practice 工具表升级为 Theory + Practice 的完整 AI Engineering Stack，增加模型机制、Token/Context/Cache、AI OSS、RAG/Eval/Agent/Memory/Governance，并降低通用全栈技术的视觉权重（`ai-engineer-bootcamp`）

- 将 13 场 Practice 的“本周实践工具”扩展为 20–25 个独立技术 Tag，区分课堂实作、AI-native 新能力与 Platform/Cloud，并将 Langfuse 和各项 AWS 服务分别列出（`ai-engineer-bootcamp`）

- 优化 10-Layer Skills Tower 的技术栈视觉：全部技术点改为胶囊 Tag，有正式 Logo 的品牌或工具在 Tag 左侧显示 Logo，概念类能力保持纯文字（`ai-engineer-bootcamp`）

- 将详细大纲 10-Layer Stack 重做为官网 Skills Tower 的 PDF 静态版：英文层名为主、中文为副，并展开 10 层的 50+ 具体技术标签（`ai-engineer-bootcamp`）

- 将第七期全部 Practice 页面改为中文优先的“实践课 Live”，强调老师现场带做、调试和验收，并逐周增加四节点 System Design 关系图与实践技术栈（`ai-engineer-bootcamp`）

- 将 W03 Context Engineering Theory 从一页拆为两页，分别呈现 Context 选择与组装、Lifecycle 与 Trust/Observability/Blueprint，避免压缩字号；详细大纲调整为 32 页（`ai-engineer-bootcamp`）

- 将 AI Engineer 第七期每场课的技术视觉扩展为 8 个 Core + Popular OSS 标识，实践周页改成两排大型 Logo 卡，覆盖模型、AI Coding、UI、RAG、MCP、Agent、Memory、Observability 与 Production 生态（`ai-engineer-bootcamp`）

- 优化 AI Engineer 第七期详细大纲营销版：隐藏内部 Lesson Code，逐周展示真实技术 Logo 与实践 Build Stack，并重新生成可点击、Mac 兼容的电子书 PDF（`ai-engineer-bootcamp`）

## 2026-08-30

- **L11 蓝图 `VIBE_CODING_MASTER_L11_BLUEPRINT.md` 写完，1095 行 / 21 节。** 主题由讲师定：**让 Agent 定时 / 自动替你干活**。90 分钟框架课，硬产物 = **一份七段「无人值守任务书」**。分支 `feat/vibe-l11-blueprint`（基于 `feat/vibe-l10-quadrant-protocol`，L10 源码在手）。
  - **全节立论**：前十节所有技巧都建立在一个没说出口的前提上，**你在旁边看着**。L6 的打断信号要人看、L7 的汇总是你的活、L10 的四问是你开工前自己过一遍。L11 第一次把这个前提抽掉。收口立论：**「你消灭的不是那个问题，是那次提问。」** 提问被取消了，那个决定并没消失，它被交给 Agent 自己做了，这就是任务书存在的理由，不是一句总结。
  - **和 L10 的接口写实了**：**L10 的隐藏区 = 它会来问你的地方**。定时任务不给它问的机会，所以隐藏区必须在出发前搬空。L10 那节理论课在这里第一次变成硬性动作（判断闸④），也给了任务书第 4 段「预答」出处。
  - **教学决定一：先让学员交一件不合格的任务。** 0–7 分钟写下「我想让它每天替我做的事」，7–22 分钟用四个问题逐个打回来，**判断闸到第 36 分钟才出现**（沿用 L10「图不许提前上屏」的铁律形态）。全课支点是第二问「**它做错了，你多久会知道？**」，多数人答不出，因为手工做的时候那一眼检查是免费且隐形的，自动化把它拿掉了。追问三句写死在 `§5.3`，不许救场。
  - **教学决定二：演示必须翻车两次，翻法不同。** 学员进教室时只怕「它停下来等你批」，真正会伤人的是「**它没停，它绕过去了，然后报告说做完了**」。演示 A（只给读权限让它做要写文件的事 → 它绕道 → 当场打开文件让大家看见它没变）不许砍，演示 B 可降级为口述。
  - **按讲师中途追加的两点重写了第四幕**：**中途会遇到的问题**（网络断 / **凭证过期** / 环境没准备好 / 限流超时，四种断法共同点是**全都给你一个「跑完了」的外观**）+ **脚本重试与结果契约**。由此把「卡住」和「断掉」明确切开：卡住是它还活着不往前走，断掉是它没活到最后，**处方完全不同，混着讲学员回去只会加超时不会加契约**。
  - **硬产物因此从六段升级成七段两块**：**A 给它看的**（目标 / 判据 / 边界 / 预答 / 出口）+ **B 给脚本看的**（回执契约 / 重跑规则）。这是本节的真实架构：**无人值守从来不是「一个 Agent 自己跑」，是「一个 Agent + 一个盯着它的东西」。**
  - **结果契约定死三个状态 `done` / `skipped` / `needs-human`**，理由写进原理页：只有成功 / 失败两档时，它会把「我没做」也塞进成功里（它确实正常结束了），**第三档是第 59 分钟那条铁律的机器形态，给它说实话的余地**。并写明「什么都没交回来 = 报警」，因为那多半是断在半路。契约在 `§19.1` 标明**是本课的教学约定，不是任何工具的内置功能**。
  - **重试排在契约之后，不许颠倒**：没有契约的重试是盲目的，你都不知道上次是成是败。落点是**幂等**，「重试不是勇气问题，是幂等问题」，判「不安全 → 第一版只提议不生效」在评分表里是**满分答案**，不是失败。
  - **机制层全部按 `code.claude.com/docs` 当天版本核实过**（三条通道对照表、云端运行中无审批提示、本地任务在人工批准档会挂起等待、`-p` 起始为手动档、不询问模式连 `AskUserQuestion` 也拒、绿灯只代表进程正常退出）。但 `§19.1` 定了纪律：**deck 只写能力描述，不写死参数名 / 版本号 / 数值**，因为这块产品行为变化快且部分仍在预览；`§19.3` 列了**七条必须开课当天重新核对**的项，其中「云端是否仍然运行中不弹审批」变了整节课要改。
  - **讲师说不确定学员能不能建云端 routine，按可解的方式处理**：`§2.4` 加了**课前 72 小时三步通道自查**（敲 `/schedule` → 有无桌面端 → 能否写系统调度），课堂按结果分流；**硬产物与通道解耦**，一条通道都用不了的人照样交得出任务书。`§8.7` 的受限环境退让阶梯逐级标明**失去哪一项能力维度**，收口是「通道会变、会被墙、会改名、会涨价，**任务书不会**」。
  - `§10` 留了**密度警告**：第四幕 47→78 连讲 31 分钟，中间只有一处学员自问。试讲撑不住的正确处理是**加时到 105 分钟展开 P17–P20**，不是砍页，那四页是这一版新增的骨干。`§10.2` 三级砍法里「凭证过期」标为必须留（唯一会静默三个月的一种）。
  - **蓝图写完后自查了一遍，修掉 8 处**（含 3 处会让讲师照着做就出事的真矛盾），文件 1095 → 1121 行。
    - **① 演示 B 的形态三处打架**：`§6.4` 和 `§10.1` 铁律写「两次演示都现场跑」，`§15.1` 却写「提前一天挂住、课上直接展示」。**按 `§15.1` 定案**，演示 B 要证明的是「它等了一夜也没人理」，**这件事在五分钟的课堂时段里物理上演不出来**，现场建一个再等只会等到一个刚挂住三十秒的会话。流程表、逐页表、铁律、检查表四处同步。
    - **② 评分表惩罚了蓝图自己指派的兜底路径**：`§2.3` 明说走公开仓库兜底的学员「闸④几乎是空的」，`§13.1` 却写「闸④空的不给分」，过关线 10/12 意味着这类学员丢 2 分后再丢一项就挂。补了例外口径：说清「我这一格为什么填不满」同样满分。
    - **③ 动手环节八分钟写不完七段**：P23 原理页要占掉 2 分钟，学员实际动笔只有 6 分钟。补了课堂交付线，**A 块五段写实，B 块两段各写到关键行（三状态 + 幂等结论），细化进作业**。不写这条线，学员会想把七段都写完美，然后一段都没写完。
    - **④ 两条机制断言我写超了**：云端「错过了会怎样」我填的是「按计划继续」，**但官方文档根本没写补跑规则**，改成「文档没写，别替它承诺」并进课前核对；`§6.1` 把「它会绕道」说成了机制保证，实际文档保证的只是**「会话不会因此停下」**，「绕道」是行为预期，措辞收紧，并注明这正是 `§6.4` 一级降级存在的理由。
    - **⑤ 补了第五种断法：额度用完**（文档明确写了到上限后 run 会被直接拒）。它和前四种性质不同，前四种是**跑了没成**，这一种是**压根没跑**，而「压根没跑」在你的回执里和「跑了但什么都没交」长得一模一样。
    - **⑥ 顺带找到一个让演示 A 更确定的做法**：与其靠「反复被挡」触发绕道，不如直接把写文件那类工具从它的可见范围里摘掉，工具不在它眼前，它根本不知道有这个选项，必然去找别的路。比依赖阈值行为可靠得多。
    - **⑦ 「三条通道」是本课的教学分类，不是官方分法**（官方第三种是会话内循环，本节换成了命令行 + 系统调度，因为前者随会话消亡、还会自动过期）。`§19.1` 补了这个替换和理由，否则学员翻官方文档会发现对不上。
- **L11 deck 做完：27 页 P00–P26，`npm run build` 通过，base 与标题都验过。** 引擎逐字拷自 `lessons/_template`（`SlideEngine` / `ui` / `CameraBubble` / `theme` / `main` 一行没动，按「引擎只拷不重写」）；`deck.tsx` 从 L10 的构件改造：`QUAD` 四格 + `MOVES` 换成 **`GATES` 四道判断闸 + `STUCK` 卡住三形态 + `BREAKS` 五种断法 + `STATUS` 三状态契约**，阶段徽章改为 讲/问/演/写。
  - **讲师要求：deck 里不留任何待填空白页。** 原计划把 `§16` 附录 A 的三个空（那次静默失败隔了几天发现、演示用哪个项目、演示 B 的会话）做成显式占位，讲师明确否掉，改成**讲师个人素材只进 RUNSHEET**，slide 全部发完整版。`DemoBoard` 因此设计成「引导语 + 盯着看的三件事」，不依赖具体项目名也讲得通。
  - **铁律用脚本验，不靠肉眼**：剥掉注释后检查**渲染内容**，① P00–P09 十页没有「定时 / Schedule / Cron / 自动化 / 判断线」任何一词，也没有 `GateChain`/`GateRow`/`GATES`/`StatusBox`/`STATUS`/`BREAKS` 任何组件（封面叫**「你不在的时候」**，`index.html` 的 `<title>` 也不用真名，比蓝图口径严一档，省掉「课前检查标签页有没有暴露在投屏区」这个动作）· ② 全 deck 没有绝对分钟数（沿用 L10 的教训，动作页只给**时长**）· ③ 没有 `___` / TODO / 待填 · ④ P19 三状态写死为 `done` / `skipped` / `needs-human` 且无「等等」这类模糊词。四项全过。
  - **P22 硬产物页分 A / B 两块**，页面上直接写明「前五段写给它看，后两段写给盯着它的那个脚本看」，并把**课堂交付线**印在页脚（A 块五段写实、B 块两段各写到关键行、细化进作业），不写这条线，学员会想把七段都写完美然后一段都没写完。骨架完整可读，但**全 deck 没有一份填好的样例任务书**（给了范文就变成填空题）。
  - **修了一个 `as const` 联合收窄的编译错**：`GATES` / `BREAKS` / `STATUS` 上的可选字段（`pivot` / `star` / `alone`）在 `as const` 下只存在于部分联合成员，`tsc` 报 18 处 TS2339。改成显式 `type` + `readonly T[]` 标注。顺带清了 10 处未使用 import。
  - **登记与部署都接上了**：`lessons.html` 加了 L11 卡片（CLAUDE.md 硬规则）；`.github/workflows/deploy.yml` 补了 Build 步骤和 Assemble 的 cp 块（YAML 已校验）。⚠️ 顺带记一笔既有缺口：**L7 / L8 / L9 至今没进 `lessons.html`，也没进 `deploy.yml`**，且源码分散在三条未合并的分支上。
- **L11 讲稿 `RUNSHEET.md` 写完：1136 行 / 39 节**，蓝图 `§18` 要求的 9 项全部覆盖（脚本验过逐页时间与 `§10` 流程表逐行一致，P00–P26 一页不缺）。`HANDOUT.md` 仍待写。
  - **写的时候查出蓝图自己的一处硬伤：砍法判断点和被砍的页对不上。** `§18` 原文要求判断点设在第 61 / 71 / 78 分钟，但三级砍法砍的是 **P11（第 40 分钟那页）**，到 71 分钟才看表，那页早讲完了，**砍不动**。改成四个判断点，每个都早于它要砍的内容：**29**（决定 P08）· **36**（决定 P11，全课最硬的关口）· **61**（决定 P17）· **78**（保 P22 的六分钟，必要时砍 P25）。蓝图 `§18` 同步改掉。
  - **`§C` 把 P04 的 60 秒拆成秒级脚本**（0–15 有人抬头看你不许回应 / 30–45 最难熬你会想说「比如说」/ 45–60 有人小声互问不要制止），配三句顺序不能改的追问，收在「**这件事到今天没出过问题，是因为你每次做的时候顺手看了一眼，手工做的时候那一眼是免费的，你甚至不知道自己看了。自动化第一件事就是把那一眼拿掉**」。并写明这 60 秒的账在哪还：**P19 的说服力全部来自这里，省下的每一秒都要在 P19 加倍还回去。**
  - **`§D` 演示五种走向**比蓝图的三级降级多出一种：**走向三「它绕过去了，但绕法你没预料到」**（去改了另一个有权限的文件 / 把内容塞进 commit message），这种比预期更好用：「我原以为它会打印出来，它没有，它找了另一条路。**你猜不到它会绕到哪去，你能控制的只有告诉它不确定时该停下。**」另外把「预录必须明说是预录」列成硬规矩，理由和 L10 同源：**这节课整节在讲「绿灯不等于真的」，讲师自己在这里含糊一下，全课可信度归零。**
  - **`§E` 三个埋点全部配了回收台词**：P07 末「一会儿回来算这笔账」→ P18「凌晨三点跑的，你早上看到的就是一个绿灯」· P15 末「那个决定还在，只是换人做了」→ P22 动手前「第 4 段就是你把那个决定拿回来的地方」· P17「我隔了 ___ 天才发现」→ P19 末「那几天我的回执里什么都没有，而我没有一条规则去管『什么都没有』」。
  - **`§K` 五个空全部落在讲稿里，deck 一个空都没有**（按讲师要求）。其中 K.3「你自己那次静默失败」标为最重要的一个空，且**必须说得出具体天数**，说不出的换素材，或用 §D.4 的现场故障顶上。
- **L11 讲义 `HANDOUT.md` 写完：567 行 / 11 节，蓝图 `§17` 十项全覆盖。L11 四件套齐（蓝图 / deck / 讲稿 / 讲义）。**
  - **起因是讲师点出的一个真窟窿**：deck 的 B 块写着「后两段写给盯着它的那个脚本看」，但**那个脚本长什么样、怎么写，全课一个字没有**，学员会直接问「什么脚本？我没有脚本。」蓝图把它放进了 `§17-7` 而讲义一直没写，所以这个洞一直挂着。
  - **`§7` 因此做成了讲义里最实的一节**，四层：**7.1** 一张图说清「判成败的那个人不能是被判的那个人」· **7.2 伪代码骨架**（通道无关，先看懂这个）· **7.3 一个能跑的 shell 样板**（`bash -n` 校验过）· **7.4 怎么写的八条规则**。八条里最关键的三条：**① 跑之前先删旧回执**（不删，断在半路时你读到的是上次那份 `done`，而且**它长得像成功**，你永远发现不了）· **③ 不要 `set -e`**（Agent 非零退出是正常情况之一，`set -e` 会让脚本在读回执之前就死掉，而回执里恰好写着为什么）· **⑤「没有回执」必须是独立的报警分支**，不是 `else` 里的兜底，五种断法**全都**走这一支。
  - **样板的唯一必填项 `AGENT_CMD` 不填就 `exit 2` 并大声报错**，理由写在旁边：「不填就跑，等于跑了个空壳还给你个绿灯」，让样板自己示范一遍本节那条铁律。具体参数不写死（`§19.1` 数据纪律），以当天官方文档为准。
  - **`§7.5` 补了云端通道的特殊问题**：托管定时里**你没有外层进程**，插不进一个 bash，而**看门狗不能和被看的任务是同一个进程，它自己断了也报不了警**。所以云端要反过来做：不是「收到坏消息才报警」，是「**该收到的没收到就报警**」（任务 A 每次都写回执，检查 B 隔天只看那份回执在不在）。这也说明了「什么都没交回来 = 报警」为什么必须写进契约，在云端那是你唯一能发现「它根本没起来」的办法。
  - **`§9` 反面案例**：一份七段齐全、格式也对、但会在某个凌晨三点吃亏的任务书，三处问题折叠起来让学员先自己找（判据自证 / 回执是自然语言脚本没法判 / 没判幂等就开重试）。另外两处「不算错但会让它变弱」的也标了：边界写成态度而不是否定句 · 第 4 段空着且理由是「这个任务比较标准」。
- **补上讲师指出的两个真窟窿：deck 从没说过「那个脚本」是什么，也从没说过任务跑完你该拿到什么报告。deck 27 → 28 页，课程 90 → 93 分钟。**
  - **窟窿一：全 deck 有 8 处提到「脚本」，从没露过脸**（P19 外面那个脚本 / P20 你的脚本 / P22 盯着它的那个脚本 / P23 不留给脚本），硬产物的 B 块等于写给一个学员没见过的读者。**修法：P21 原来的「三层重试表」换成看门狗三层架构图**（调度器 / 看门狗 / Agent），讲的本来就是同样三个角色，换图信息量更大、**不加分钟**。页眉换成「判成败的那个人，不能是被判的那个人」，页脚补了云端的特殊问题（**托管定时里你没有外层进程**，所以要反过来做「该收到的没收到就报警」）。
  - **窟窿二（讲师亲自列的六项）：回执只够脚本分支，人读了还是不知道昨晚发生了什么。新增 P20「回执的第二个读者是你」**，进度 / 文件修改列表 / 错误 / **决策** / **决策原因** / 测试结果。中间两行标红，因为它们是全节立论的落点：**「你把提问取消了，那个决定并没有消失，它被交给它自己做了。那些决定如果它不写下来，就哪儿也没去。」** 配两条硬要求：每条决定必须带 why；它自己没把握的要标 `low`，**那种情况哪怕状态是 done 也要叫人**，「跑完了」和「跑对了」是两件事，低置信决定是这两者之间最常见的那道缝。
  - 时间因此 90 → 93（P20 占 3 分钟，其后全部后移）。蓝图 `§10` 流程表 / `§11.2` 逐页表 / `§20` 检查表、讲稿 28 节逐页口播与 `§H` 四个判断点、`lessons.html` 全部同步，脚本复验：流程表区间连续终点 93、逐页表 P00–P27 全齐、讲稿 28 节一节不缺。**密度警告随之加重，第四幕现在从 47 连讲到 81 分钟，加时到 105 分钟的建议比之前更硬。**
- **按讲师要求在 deck 末尾加了一页附录：本地通道断网之后，把会话拉回来接着跑。deck 29 → 30 页（29 正课 + 1 附录），96 分钟不变。**
  - **做成附录页是刻意的**：课上不讲、不占那 96 分钟，下课前投屏停在这一页给想拍照的人拍。也因此它是**全 deck 唯一允许写具体命令行参数的一页**（正课页按 `§19.1` 只写能力描述），页面上写明「参数会变，以当天官方文档为准」。它**不带阶段徽章**，挂个「讲」和「课上不讲」自相矛盾（第一版挂了，截图里看出来的）。
  - **这一页真正要防的误解是「续跑 = 重跑」**：重跑从头再来、**要求幂等**；续跑从断的地方接着做、**不要求幂等，但它把上次的 context 一起拖过来**，那正是 L6 诊断出来的稀释和错误累积。所以 **续跑两次封顶**：无限续跑 = 你在用一个越来越脏的 context 硬撑。这条把附录页接回了 L6，不是一段孤立的运维技巧。
  - **只有本地 / 命令行通道能续**，云端每次重新克隆，没有本地会话可续。页面第一行就写明了。
  - starter kit 同步实现：新增 `lib/session.sh`（会话 id 捕获 + `{{SESSION}}` 模板替换）· `config.env` 加 §9（`CONTINUE_ON_BREAK` 默认 **0**，`MAX_CONTINUE=2`）· watchdog 的 `NO_RECEIPT` 分支接上续跑，**成功后把会话 id 清掉**不留给下一周期。讲稿加 `§B2` 说明这一页怎么用（包括有人当场问「重跑不就行了」时那 30 秒的答法）。
  - **过程中修了两个真 bug，其中一个是复发：**
    - **中文标点又一次被 bash 吃进变量名**，`"（会话 $sid）"` 里的全角括号让 `sid）: unbound variable`，导致续跑分支直接死掉。这是同一个坑的**第二次**（第一次在 `exit_code）`）。**这次把它锁成了自检第 19 项**：`grep -P '\$[A-Za-z_]\w*(?=[^\x00-\x7f])'` 扫全部脚本，有裸变量紧跟中文标点就红。以后不可能再悄悄回来。
    - **`continue` 会回到循环顶部重跑整个任务**，把刚拿到的续跑结果丢掉。改成 `next_mode` 标志：续跑那一圈不递增 `attempt`、不重跑完整命令。
  - 自检 16 → **20 项全绿**（新增：续跑成功且清 session · 续到上限停下报警 · 默认不开续跑行为不变 · 中文标点回归测试）。讲义 `§7.7` 补了这一节，附录 A 重生成为 **11 个文件**，`HANDOUT.md` 1575 → 1782 行。
- **补掉全套材料里最大的一处断裂：`needs-human` 叫醒你之后没有下文。deck 28 → 29 页，96 分钟（讲师明确说不用压缩课时）。**
  - **这是自查时发现的最严重一条**：`needs-human` 是本节自己设计的核心一档，P16 / P19 / P20 三页论证它为什么必须存在，然后**它叫醒你之后就没了**。重跑整个任务？从断点继续？改任务书再跑？三份材料 grep 下来 **0 命中**。学员照着做，第一次被叫醒就卡死，而那恰恰是无人值守的日常。
  - **新增 P22「它叫醒你之后」**，三条路径：**回灌**（答案发回去，任务带着它重跑）· **改任务书**（写进第 4 段预答）· **手动接手**。
  - **讲师提的 webhook 方向是对的，但只是三条里的一条，而且有两笔代价**（已按官方文档核实）：① 你回灌的内容**不会被当成指令**，它被包成 `<routine-fire-payload>` 并标为不可信数据，任务书第 5 段必须**显式 opt-in** 才会读；② **谁拿到那个凭证谁都能往里送东西**，这正是本节 P17 讲过的注入面，**你为了闭合回路开的这扇门，也是别人可能走进来的门**。
  - **收口是这一页的全部重量：「回灌是止血，改任务书才是治本。」** 只用回灌，你会每周被同一个问题叫醒一次。再往回接一层，**它问你的每一个问题，都是第四道闸没过干净的证据**：回答一次是止血，写进第 4 段才是真的把那一格搬走。这条把 P22 接回了闸④ 和 L10 隐藏区。
  - **starter kit 同步实现**：新增 `resume.sh`（webhook / rerun / manual 三种模式）；`config.env` 加 §8 恢复配置；**watchdog 的 `needs-human` 报警里直接带上「回答：./resume.sh "你的答案"」**（半夜被叫醒不用再翻文档）；任务书第 5 段模板补上**成对的两句**，一句让回灌能被读到，一句挡住别人从同一个口子送指令进来。
  - **`resume.sh` 的设计刻意把「记账」放在「发送」之前**：它先把「问 + 答」记进 `answers.log` 并提醒你搬进第 4 段，再去回灌。**记账那步比发出去更重要**，不记，你下周还会被同一个问题叫醒。自检加了 3 项覆盖它（13 → **16 项**，全绿）。
- **新增可运行的 `starter/`，学员改一个 `config.env` 就能用，不用从讲义里抄代码。**
  - 9 个文件：`config.env`（唯一要改的）· `watchdog.sh`（看门狗主脚本）· `lib/{receipt,report,notify}.sh` · `task-brief.md`（七段模板）· `receipt.example.json` · `README.md` · **`selftest.sh`**。
  - **`selftest.sh` 是这套东西里最有用的一个**：用假回执把看门狗每一支都走一遍，**不碰项目、不消耗额度**，13 项断言。其中两项是课程内容的直接验证，**「上次留了 done、这次没写 → 仍报没有回执」**（证明旧回执被删了，对应讲义 §7.4 ①，这个 bug 一旦有就永远发现不了，因为它长得像成功）；**「done 但有低置信决策 → 仍然叫你」**。它同时也是作业第 2 条「故意让它断一次」的工具。
  - **写的时候踩到一个真 bug 值得记：中文标点会被 bash 吃进变量名。** `"…（exit_code=$exit_code）…"` 里的**全角右括号**被当成变量名的一部分，报 `exit_code）: unbound variable`，导致「没有回执 / 回执坏了」这几支**全部静默失效**，而那正是最重要的几支。自检从 5/13 变 13/13 就是修了这个。凡是变量后面紧跟中文标点，一律加花括号。
  - **讲义附录 A 收录全部 9 个文件源码**，由脚本从真实文件抽取生成（改了代码重跑一次就同步，不会漂移）。`HANDOUT.md` 因此 567 → 1394 行。
  - **`§5.4` 新增「回执有两个读者，别混」**：status/evidence 给脚本，其余六项给第二天早上的你；`lib/report.sh` 负责把这份 JSON 渲染成三十秒能读完的样子（已实测渲染）。
  - **`§4.2` 给了一份填好的完整范例**（每周合并改动汇总成周报草稿），并标出四处「真正起作用的地方」：判据里那条**不用读内容就能跑的数量检查** · 边界全是否定句 · 预答第三问给的是**兜底动作**而不是让它自己判断 · 第 7 段写清了**为什么**安全而不是只写「安全」两个字。范例**只在讲义出现，课堂不给**。
  - **一条留给讲师的决定**：第四幕从 47 分钟连讲到 78 分钟，中间只有一处学员自问。蓝图 `§10` 的密度警告仍然成立，试讲若撑不住，正确处理是**加时到 105 分钟展开 P17–P20**（新增的骨干四页），不是砍页。


## 2026-08-29

- 扩展 AI Engineer 第七期推广计划为全球分区执行体系，加入澳洲、中国大陆、港澳台/新加坡、北美、英国/欧洲的时区与本地化策略，以及短期冲刺、长期品牌、五类增长、实验矩阵和衡量框架（`ai-engineer-bootcamp`）
- 新增 AI Engineer 第七期 Seedance 短视频 Campaign：用 12 个连续机制与事故叙事覆盖教学方式、13 周 Build、RAG、Memory、Harness、A2A Governance、Model Routing 与面试证据（`ai-engineer-bootcamp`）
- 明确 Seedance 短视频矩阵是可协商候选池，不锁制作数量、顺序、语言、片长、视觉隐喻或 CTA（`ai-engineer-bootcamp`）

## 2026-08-28

- Vibe Coding 大师课（`ai-builder`）删课 3 节：Phase 3 的 L78《企业自动化落地：把重复业务流程交给 Agent 跑通闭环》、Phase 4 的 L84《Claude 自动生成 UI 布局与样式系统》和 L87《Claude 实现后端 API 与前端联调》。L84 的内容已被 Phase 1 的 L110《用 AI 生成 Design System：UI 布局与统一样式语言》覆盖，L87 的前后端内容保留在 L85 / L88 / L91 三个 Lab 与自学材料里；L78 删除后把 L77 结尾指向下一节的那句话改写成自足结论，Q05 毕业项目描述里的课程区间由 `L84-Q05` 改为 `L85-Q05`。其余 lesson 的 `code` 保持原编号不重排，避免打乱 production 已同步的映射。同步更新统计口径：总课时 111 → 108、步骤 137 → 126、直播 20 → 17、预计学时 107.3 → 101.3、`timeLength` 改为「8 周（108 节课）」，互动 Lab 仍为 32；`outline.md` 与 5 个静态页（`curriculum.html` / `outline.html` / `phase1-4.html` / `learning-plan.html`）的头部统计条、课程亮点和 Phase 4 计数（26 节 · 6 直播 → 24 节 · 4 直播）一并对齐（`ai-builder/public`）

## 2026-08-27

- 调整第七期 A2A 排课，从 W8 编排内容移到 W11 Governance，补齐身份、信任、授权委派、数据共享、审计、撤销和责任边界（`ai-engineer-bootcamp`）
- 重构第七期 W8 Practice 为 Data Sources → Repository/Data Layer → Domain Services → Permission/Audit → MCP Adapter → CLI，禁止在 MCP handler 内堆 ORM 与业务规则（`ai-engineer-bootcamp`）
- 增强第七期 W8 Multi-Agent Theory，对齐 CCAR-F orchestration domain，并加入 Claude Agent SDK 与 Managed Agents 架构模式、隔离、委派、失败和成本判断（`ai-engineer-bootcamp`）
- 调换第七期 W6/W7 Practice，改为 Evaluation Pipeline First → Build and Prove Policy RAG 的市场主流 Eval-Driven Development 顺序（`ai-engineer-bootcamp`）
- 增强第七期 W7 Agents/ReAct Theory Live，加入 Claude Agent SDK 的 sessions、tools/MCP、permissions、hooks、streaming、interrupt 与跨框架选型（`ai-engineer-bootcamp`）
- 新增 AI Engineer 第七期 25 场 Live 的 Core Stack / Popular OSS Ecosystem 选型表，W6 Core 加入 FastMCP 并补充 Pi Agent Harness 的 CLI/runtime 定位，覆盖 AI Coding、UI、RAG、MCP、Agent、Memory、Harness、Governance、Routing 与 Evals（`ai-engineer-bootcamp`）
- 重构 AI Engineer 第七期 W5 Practice 为 Spec-to-Work 与 Living Documentation 工程工作区，加入 Wiki、Architecture Diagram、ADR、Hooks 和 Project Skills 交付（`ai-engineer-bootcamp`）
- 重写 AI Engineer 第七期 W3 Context Architecture Blueprint，删除把 Context Engineering 等同于固定 Prompt Template 与 CareKind 字段的旧定义（`ai-engineer-bootcamp`）
- 修正 AI Engineer 第七期 W3 Practice 为 Claude Code Rapid MVP Build，删除 W3 实践接入模型的旧口径，明确 W4 才第一次接入 Voice AI（`ai-engineer-bootcamp`）
- 加入 AI Engineer 第七期 W2 Claude Code frontend design workflow、Design Brief、方向比较、截图反馈和人工 Product Design Review（`ai-engineer-bootcamp`）
- 补强 AI Engineer 第七期 W2 的 LLM Efficiency 内容，加入 KV Cache、Prefix Cache、Response Cache、安全失效策略及 TTFT/命中率/Tokens Saved 验证（`ai-engineer-bootcamp`）
- 重构 AI Engineer 第七期 W2 理论侧重点：以 Token Budget 与 Context Window 工程判断为主线，补齐可进入/应排除的上下文内容及长上下文质量、延迟、成本边界（`ai-engineer-bootcamp`）
- 修正 AI Engineer 第七期 A4 大纲 W1 的课程定位，由“AI 产品”改为“AI 系统”，并补齐系统组成表达（`ai-engineer-bootcamp`）
- 新增 AI Engineer 第七期 A4 大纲的 macOS Preview 兼容渲染流程，从已验证 HTML/PDF 生成高清扁平版，规避 Type 3 中文字体显示差异（`ai-engineer-bootcamp`）
- 扩展 AI Engineer 第七期 W1 岗位地图，加入 Applied AI Engineer、FDE、AI Builder、AI Solutions Engineer 等 title 变体及与 ML/Data/Software 岗位的职责边界（`ai-engineer-bootcamp`）

## 2026-08-25

- 统一 AI Engineer 第七期总览页、主海报、设计规范与推广计划为 Editorial Premium 柔和技术栈风格，重制 1242×1660 主海报 PNG，并以 6 个宣传点、5 个内容方向、30 天节奏和渠道原生格式替换第五期旧口径（`ai-engineer-bootcamp`）
- 恢复 AI Engineer 页面原定 Editorial Premium 视觉：以已确认的 A3 V5 十层技术栈海报为风格基准，加入无文字紫橙玻璃 3D Stack Hero、官方 Logo、奶油渐变、圆角卡片与柔阴影，移除误用的 Neo-Brutalism（`ai-engineer-bootcamp/public`）
- 统一 AI Engineer 第七期全部当前课程 HTML：课程总览、系统架构、四个交付阶段、学习方式与面试能力均读取同一份第七期排课口径；旧版长页面、Review 与美国第六期 Landing 原样归档并保留兼容 URL（`ai-engineer-bootcamp/public`）

- 新增第七期数据驱动大纲网页、主宣传海报与无字 Agent 系统主视觉，登记第七期入口并保留第五/第六期历史资产（`ai-engineer-bootcamp`、`posters.html`）
- 强化第七期定位为“每周理论 + 独立实践双 Live”，明确实践从 W1 在同一 CareKind repository 从 0 搭建完整 production Agent 产品，而非理论课附属 Lab（`ai-engineer-bootcamp`）
- 保存第七期最终总结与质量审计，记录 78.1/100 GOOD、10 项亮点、P0/P1 缺口、Advanced Track 和外部依据，并补齐正式 Live 的 week/track/order/level/knowledge/status（`ai-engineer-bootcamp`）
- 合并第七期延长实践为 W13 一场 180 分钟 Production Readiness Review & Demo Day，标准 Remote MCP/Auth/部署/CI/CD 由学生课前完成，正式排课更新为 25 场 Live、45 小时（`ai-engineer-bootcamp`）
- 确认第七期 W12 Production AI System Design/Model Routing 理论与 CareKind Model Router 实践，旧 Demo Day 移为延长实践线最终候选（`ai-engineer-bootcamp`）
- 修正第七期 W11 实践为 `Build the CareKind Production Agent Harness`，将原 8 项 production evaluation/safety 内容完整移动为 W13 延长实践候选（`ai-engineer-bootcamp`）
- 确认第七期 W11 `Productionize the CareKind Agent` 实践，记录 8 项 production eval、tracing、red-team、threshold 与 release hardening 内容（`ai-engineer-bootcamp`）
- 更新第七期 W10 为 production Agent Harness 理论与 CareKind 安全长期 Memory 实践，加入 write gate、scope、lifecycle、permission、audit 和 poisoning 测试；Model Routing 实践回到待排池（`ai-engineer-bootcamp`）
- 确认第七期 W9 Agent Memory/State 理论与 bounded CareKind Agent 实践，补齐 tool loop、termination、fallback、human review 和 trace（`ai-engineer-bootcamp`）
- 确认第七期 W8 Multi-Agent 理论与 CareKind MCP/CLI 实践，补齐 tools、权限、audit 和故障排查边界（`ai-engineer-bootcamp`）
- 恢复第七期 W3–W7 已确认理论线，明确理论与实践独立排课，修正 W3/W4 被误标为待讨论的问题（`ai-engineer-bootcamp`）
- 重排 AI Engineer 第七期 W1–W7 实践节奏：W3 非 AI 业务底座、W4 Voice STT 首次 AI、W5 Structured Documentation、W6 Policy RAG、W7 RAGAS 与 MVP 验收；W8 以后重新待排（`ai-engineer-bootcamp`）

## 2026-08-24

- 更新 AI Engineer 第七期 W5–W7：RAG 主线锁定为 W4–W5 两周，W5 必修 RAGAS 基础测试，W6 改为 Tool Calling/MCP/CLI，W7 只锁定 Agents/ReAct 理论课并保留实践课待讨论（`ai-engineer-bootcamp`）
- 升级 AI Engineer 第七期 Phase 10，新增 AI Governance & Risk Management 直播课与 ISA Governance Pack Quest，同步课程大纲、介绍 Deck、概览页和架构页（`ai-engineer-bootcamp`）
- 落地 AI Engineer 第七期正式大纲与 `outline.json`：12 周每周理论/实践双 Live，新增 CareKind 连续项目、Production RAG、Compliance-aware Model Routing，收束为 24 场正式直播并保留旧内容为录播/Lab/Quest/选修（`ai-engineer-bootcamp`）
- 更新 AI Engineer 第七期 W1 理论课，聚焦 GenAI 基础、Applied AI 系统全景与 AI Engineer 岗位边界，Ops 降为生产意识预告（`ai-engineer-bootcamp`）
- 更新 AI Engineer 第七期 W2 理论与实践排课，建立 Transformer 课前录播 + Live 工程理解，并将 CareKind Care Note Drafting 的 Design System、角色权限、业务状态与 UI 验收写入课程 SoT（`ai-engineer-bootcamp`）
- 更新 AI Engineer 第七期 W3/W4 为 Context single-model baseline → CareKind Policy RAG 的连续递进，保留 Chain of Thought，记录 Memory/Tool Calling/完整 Prompt Injection 的后续排课边界，并移除无证据的效果百分比（`ai-engineer-bootcamp`）
- 建立 AI Engineer 第七期 W0–W4 Required/Conditional/Pool 学习顺序，将 94 个候选条目收束为 29 个固定主线、14 个诊断补齐和 51 个待排 Pool，明确每周前置、后置、Quest 与学习时长（`ai-engineer-bootcamp`）

## 2026-08-23

- **deck 上的绝对分钟数全部清掉，37 处。** 讲师指出「硬停 52 分钟这种不要出现」—— 对的，而且不只是观感：**① 它把讲师架上被公开计时的位置**（屏幕写 52、实际讲到 58，全场都知道你落后 6 分钟，压力转移到讲师身上、学员注意力从内容转到进度）· **② 上课晚开始 5 分钟全 deck 当场失效**（绝对刻度只要一个环节移位就全错）· **③ P05 尤其不能有**（那页整个设计是 90 秒沉默，屏幕上挂个钟只会让人盯钟不动脑）。
  - **清的范围**：25 个 `PageHead` 的 `time=` · P08 / P19 两个手写页眉里的 · 7 个动作页的「硬停 84 min」。`PageHead.time` 改成可选并标废弃，注释写明不要再传。
  - **动作页改成给时长，不是给刻度**：「硬停 84 min」→「**限时 10 分钟**」，7 页分别是 2/3/4/5/3/6/10 分钟。条上的字从「硬停」（讲师术语）改成「限时」。写进蓝图的理由：**学员需要知道「我有多久」，不需要知道「现在是第几分钟」。**
  - **阶段徽章（讲 / 做 / 演 / 写）保留** —— 它告诉学员「现在该听还是该动手」，是有用信号，不是进度条。
  - **规则写进蓝图 `§11.1` 当铁律**（含三条理由），并在 `deck.tsx` 文件头和两个 `stopAt` 的 JSDoc 上都留了禁令，防止后面手滑加回去。
  - **讲稿 `§0` 清单加了一条**：**计时靠你，不靠 deck** —— 时间表要么摆在面前要么设闹钟，关键三个是 **32 分钟（图必须上屏）· 74 分钟（必须切 P22）· 90 分钟（收第 7 题）**。
  - ⚠️ **L9 的 deck 是同样的做法**（`PageHead` 逐页传 `time="26–31 min"`）。本次只改 L10，**L9 没动**，要不要一起清等讲师定。
- **L10 讲稿加了 14 个比方 + `§K` 比方索引**（1213 → 1380 行）。**L8 / L9 的讲稿里比方是 0 处** —— 那两节教的是动作（跑这段 prompt、建这道门），照做就行，不用打比方。**L10 教的是「信息在谁那里」，这东西没有形状，学员点头不代表接住了**，所以这一节第一次需要它。
  - **两条路子，看房间选**：🫱 生活路子 11 个（身体动作 / 日常场景）· 🔧 技术路子 3 个（一屋子工程师时落得更快）。**三个最难的概念各备两条，明写「不要同一个概念两条都上」** —— 都上学员会开始比较两个比方，而不是想那个概念。
  - **挂在教学难点上的，不是段子**：教游泳（§A，给讲师自己的：为什么你今天大部分时间在池边站着）· 填错收货地址（P09，**同一个错快递员你不怪、模型你就怪**，三句能力归因当场失效）· 地图和路（P11）· **注释写 what 还是 why**（P12 🔧，「写 what 的没人看因为代码本身就写着，why 是唯一不在代码里的东西，**隐藏区就是 why**」）/ 交接班的纸条（P12 🫱）· 打车四种说法（P14，「**说到第三个红绿灯右转，你等于在替他开车**」）· 装修师傅（P15，「不需要给他你家的房产证」）· **新人照着 README 走**（P16 🔧，「那一步你看不见他看得见，**AI 就是那个每次都是第一次的新人**」）/ 后视镜（P16 🫱）· ⭐**看病先说结论**（P17，「你花挂号费买的是他的判断，**结果判断你自己做完了，他只是帮你签了个字**」）· ⭐**DNS 的 TTL**（P19 🔧，机制层：「DNS 假定缓存一定会过期所以强制它回来问，**你的 CLAUDE.md 没有 TTL，所以它永远不刷新**」）+ ⭐**药箱**（P19 🫱，感官层：「**过期的药盒子看着一模一样**，不变色不响不提醒」）· 带不带伞（P21）· 面试里不说话的停顿（§C.4，给讲师）。
  - **`§K` 写了用法四条**，关键两条：**先讲正文看脸，有人皱眉再补**（比方是补丁不是主线，每个都上这节课会变成脱口秀）；**不许自己现场编新比方**（举错了学员会顺着错的往下推，你要花三倍时间往回拉）。⭐ 的默认要讲：看病必讲，退化那一对至少一个，**时间够就 TTL 在前药箱在后** —— 机制铺完再落到感官上最狠。
  - **过程中修掉两个自己造的伤**：① 后视镜和看病最初插进了 P16 口播**中间**，把引用块截断，导致「这条你其实早就学过」变成比方的一部分 → 两条都挪到各自段落末尾，看病顺势搬到 P17（那一页讲的就是「你一开口把答案说了」，本来就是它的家）；② 挪的时候删除模式没匹配上，后视镜**重复了一份** → 已删，并复验 `🫱 11 / 🔧 3 / §K 表 14 条` 三处计数一致。
- **去掉「下周二」这个编造的具体日期，全局 23 处。** 这个说法是我在设计成败判据时自己编的，不是任何真实排课日 —— 我当时想找一个比「回去以后」更有杀伤力的说法，就挑了个具体的日子。它有三个问题：**① 可能对不上**（这节课不是周一上的话，学员当场会算出来）；**② 学员会问「为什么是周二」而没有答案**，违反本系列自己的数据纪律（`§19.2` 不编造）；**③ 它已经出现 23 次**，从 P01 完成标准、P11、P22 一直到评分表「收口」维度和附录 B 讲评词，**一个编的东西重复 23 次就会被当成框架的一部分**。全部换成不绑日期的「回去做下一个真实任务时 / 一段你回去真会用的话 / 你回去之后的动作」，deck / 蓝图 / 讲稿 / `lessons.html` 四处同步，脚本复验一处不剩。顺带记一笔当初的不一致：蓝图 `§12` 那句讲评词写的是「这段话你**明天**真会粘贴吗」，跟「周二」本来就没对齐 —— 那句保留，因为课堂上说「明天」是字面为真，不是编造。

## 2026-08-22

- **L10 讲稿 `RUNSHEET.md` 写完：1213 行 / 54 节**，蓝图 `§18` 要求的 10 项全部覆盖（脚本验过）。`HANDOUT.md` 仍待写。
  - **第一幕每页都标了「🔇 闭嘴点」—— 精确到念完哪句话之后不许再出声。** 这是这节课和前九节最大的操作差别：**讲师的本能是全课最大的风险**，所以 §B 开头就写死「0 到 3 分钟之外你只问、只演示，不讲解，连续说话不超过 3 分钟一段」，并在 P03/P04/P05/P06 各标一个闭嘴点。P04、P06 还各加了一条**「忍住不纠正」**的现场提示（学员会把问题二写成技术细节、把问题四写成对 AI 能力的猜测，这两个错分别留到 P12 和 P18 用**他们自己的答案**当反例，比当场纠正有效十倍）。
  - **`§C` 第三问的 90 秒做成了秒级脚本**：0–20s 站讲台侧面**不看学员屏幕**（盯着看会被理解成在等答案）· 20–45s 有人抬头只点头 · 45–60s 教室出现笑声**让它发生**（那是压力的正常释放，制止和加入都不行）· 60–80s 有人问出声**只把原问题一字不改重念一遍** · 90s 只说「写不出来的举手」并**把人数写在纸上**。三句追问给了逐字答案，其中「能举个例子吗」只答 **「不能。举了例子这一问就没了。」** 收尾三句台词顺序不能改，**第三步最容易破功**（你会很想说「因为其实……」，而 P07 就是那个「因为」）。
  - **`§D` P07 的五种走向各配台词**，比蓝图的三级降级多出一种：**走向三「它说的三条里有错的」**。这个走向讲好了比抓到更深 —— 「它说错了这件事本身也是有用的，因为它告诉我：**这段代码会让一个认真读它的人产生这个误解**，那说明这里缺一条注释或缺一份文档。**盲区这一格给你的不一定是真相，有时候是别人会怎么误解你。**」另外把「预录必须是第三个模块」和「必须明说是预录」列成两条硬规矩，理由写在旁边：**这节课整节都在讲「你不说它就编」，讲师自己在这里含糊一下，全课可信度归零。**
  - **`§E` 埋点与回收台账**：三个「先埋不点」的东西（P13 那笔账 → P19 回收；P10「一会儿有一条你们没见过的」→ P19 末回收；P05 举手人数 → P24 优先抽他们 / §D.5 当替代证据），**并写了一句自查：翻到 P19 之前先默数这三个埋点埋了没有，少埋一个 P19 就少一层。**
  - **`§F` 止争句的使用时机**：争议不会等到 P21 才发生，给了四条触发条件（有人问「只有一半算哪一格」/ 问「两格是不是重叠」/ 两个学员开始互相争 / **你自己也说不清**），动作是三步 20 秒 —— 翻到 P21 念、补一句代价对比、翻回原页。明写**不许现场即兴回答边界问题**：答得再好都会引出下一个，这条路没有底。
  - **`§G` 讲评四种典型回答的追问方式**（只问依据不判对错）：对「四段语气一样」问「AI 读完会做四件不同性质的事吗」· 对「盲区那段先给了结论」问「你在这一格已经给了答案，它还能告诉你什么」· 对「抽象复读」只问 **「这段话你明天真会粘贴吗」** · 对「有一格标了空的」**要表扬**（空着说明还没查，不说明它不存在）。**优先抽谁给了顺序**：第三问填不出来的人排第一，写得好的排最后 —— 因为**填不出来的原因才是那一格真正的内容**。
  - **`§H` 三级砍法 + 四样不许砍**（四个问题的动手 / P07 演示 / P19 退化反转 / P22 写四问的 10 分钟）；三级砍完还超时的兜底路径也写了（那说明 P07 严重超时，直接从 P10 跳 P11，把 P12–P15 压成 8 分钟）。铁律收尾：**74 分钟必须切到 P22，无论前面讲到哪，硬产物比讲完更重要。**
  - **`§I` 助教巡场只查两件事**（四格有没有留空 / 四问是不是抽象复读），并明确 **P05 第三问留空是正常的、不许干预**，其余时段留空才要走过去说一句。`§J` 收作业写了四项各判什么，其中「三个任务的四格图**没有那一行『事后发现哪一格填错了』的不算完成**」「『我不知道』清单**全标一种的打回**」。
  - **`附录 A` 五个空**（四格定名与判定 / 你自己最常掉进哪一格 / P07 项目与三个模块 / 你自己 CLAUDE.md 的过期条数 / 一次你判断错的协作记录）。其中 A.4 附了一句理由：**你不报自己的数字，学员报数字的意愿会低一半。**
  - **`附录 B` 做砸了对照**：编了一份 4/12 分的完整课堂产出（盲区空着 / 隐藏区写成事实 / 未知区是对 AI 的猜测 / 四条指令都是「请你……」/ 审计跳过 / 边界只写「公司代码不能外传」/ 四问是 deck 原样抄一遍），逐条标了砸在哪和对应扣哪一维，并给了讲评这一份时说的话：**「最关键的是这两行 —— 盲区空着，和四问是抽象复读。这两条都是 0 分，不是因为我严，是因为这两条一错，你下周二的动作就跟没来一样。」**
  - **顺带把 deck 三处时间徽章对齐到讲稿的块内细分**：P01 `0–3` → `2–3`（P00 占 0–2）· P26 `88–90` → `88–89` · P27 `88–90` → `89–90`。脚本复验：28 页徽章起点与讲稿逐页时间全部一致（P00 封面无徽章，与 L9 惯例相同），讲稿时间单调且终点正好 90。
- **L10 deck 开发完成：28 页 P00–P27**（React 19 + Vite + framer-motion · 1600×900 SlideEngine），接入 `deploy.yml`（Build + Assemble 两处）并登记 `lessons.html`。`RUNSHEET.md` / `HANDOUT.md` 仍待写。
  - **引擎逐字拷自 `lessons/_template`**（`SlideEngine.tsx` / `ui.tsx` / `CameraBubble.tsx` / `theme.ts` / `main.tsx` 一行没动，按 `_template/README.md` 的规矩「引擎只拷不重写」）。`deck.tsx` 从 L9 拷来改造：`DEBT` 三债换成 **`QUAD` 四格 + `MOVES` 四条搬运**，`PageHead` 去掉硬编码的 `/ 15` 改成自由 `mark`，阶段徽章从 讲/看/做/讲评 换成 **讲/做/演/写**（对齐蓝图 §11.2 逐页表）。
  - **`QUAD` 里 hidden 用紫色是刻意的**：L9 的知识债也是紫色，而「隐藏区 = 知识债」正是本节承接 L9 的那句话（§1.1）。**学员换课不换色。**
  - **新增两个本节专用构件**：`AskBoard`（第一幕 P02–P06 的四问页，同版式 + 同中性色 + 顺序编号，**不分组不加分类标题不排 2×2**）和 `QuadGrid`（2×2 四格图，**P08 之前一次都不许出现**，`cells` 可注入学员刚填的那四问，让揭示变成「原来我填的是这个」而不是「老师给了我一个新框架」）。
  - **铁律用脚本验过，不靠肉眼**：剥掉 `//` 注释后检查第一幕八页的**渲染内容**，确认没有「象限」二字、没有 `QUAD`/`QuadGrid`/`QuadChip`/`MoveRow` 任何四格组件、**没有任何 `gridTemplateColumns`**（连布局层面都不给 2×2 的暗示）。「象限」在渲染内容里的**首现页 = P08**，和图同时上屏。封面按 review 结论叫 **「你以为它知道」**，`index.html` 的 `<title>` 也一并不用真名（比蓝图的许可口径更严一档，省掉「课前检查标签页有没有暴露在投屏区」这个动作）。
  - **28 页逐页 headless Chrome 走查（1600×900），抓到并修掉两处真实溢出**：**① P27 Exit ticket** 八行装不下 900px，副标题被题目列表压住、第 8 题被底部黑条盖掉一半 → 压行（gap 8→6、行内边距 10→7、序号 34→30、正文 22→21）；**② P12** 两个白卡的**第四条被裁掉一半** → 压正文（行高 1.75→1.5、字号 23→21）+ Verdict 去掉 label，**四条一条没删**。其余 26 页无裁切、无出界、无 flex 压盖。截图里若干深色块偏灰是 headless 抓帧早于 framer-motion 收敛的产物，不是真问题（`initial`/`animate` 必然收敛到 opacity 1，与 L1–L9 在产线上的写法一致）。
  - **本地 `bun` 不在 PATH，用 npm 构建**（`tsc -b` 零错误 + vite build 通过）。L7/L8/L9 的 `package-lock.json` 也都是同样来的（git 未跟踪）。CI 侧仍走 `deploy.yml` 里的 `bun install && bun run build`，不受影响。
  - **另修蓝图一处残留紧张**：`§8.1` 第一步现在写明 **P11 过场页那 1 分钟从这一步里出**（原表把 44–55 的 11 分钟全分给了 §8.1 三步，P11 没有分到时间），并重申**第四条搬运不许在 P11 提前说**。
- **L10 蓝图过了一遍 Codex 无头 review，修掉 9 处（7 条真 bug + 2 条无歧义缺陷），命名口径与休息安排两项按讲师意见保留原样。** 文件从 868 行到 918 行。
  - **① 封面直接破了那条唯一不可协商的铁律。** 蓝图规定 32 分钟前不许出现「象限」二字，但 P00 封面标题就叫「四象限 AI 协作协议」，**开场第一页就把第 32 分钟那次揭示破掉了**。改成 **P00 = 「你以为它知道」**，真名首现挪到 P08 和图同时上屏；`§11.1` 补了三条：约束覆盖封面标题本身、浏览器标签和 `lessons.html` 卡片可以用真名（投屏看不见）、**但讲师不全屏时要确认标签页标题没暴露在投屏区**。
  - **② 搬运图把退化的箭头画反了。** 正文定义退化是「开放 → 隐藏」，图里印的是 `开放区 ◀── … ─── 隐藏区`，箭头从隐藏指向开放，**把本节最核心的新机制画反了**。改成 `开放区 ──▶ 隐藏区`，标注从「唯一反向的一条」改成「唯一一条流出开放区的」（前三条都是流入，这条是流出，原措辞在四条并列时容易再读反）。
  - **③ 两处 `§` 交叉引用指错地方**：`§1.5` 的「见 §14.1 铁律第 1 条」实际在 `§10.1`（§14 是作业）；`§4` 非目标的「只讲能力维度差异（§11）」实际在 `§8.2`（§11 是 slide 蓝图）。会把做 deck 和 runsheet 的人送到无关章节。
  - **④ 有一项必交产物完全没有考核。** `§3` 学习目标第 8 条和 `§3.1` 过关证据第 6 项都要求「一条数据边界声明」，但评分表五维和 Exit ticket 七题都没查它，**学员可以完全按文档规则过关却没做这件被写成必做的事**。评分表补第六维「边界」（0 分没有 / 1 分只是「公司代码不能外传」这种笼统话 / 2 分指名哪一类信息不搬 + 给出「搬形状不搬内容」的替代写法），过关线 8/10 改 **10/12**；Exit ticket 补第 8 题，改成八题至少六题正确、第 1、5、7、8 必须正确。
  - **⑤ 70 到 72 那两分钟严重超配。** 原来 2 分钟要装退化揭示、退化循环图、三句收口、止争页和四种代价对比，deck 还要在同一格塞 P19 到 P21 三页，**止争页实际没有分到时间**。重排成 **退化 5 分钟（67–72）+ 止争独立 2 分钟（72–74）**。补时来源：映射表 7→6、搬运一 13→11（粒度 5→3）、讲评 4→3、出处 2→1，**前 32 分钟一格没动**（第一幕是地基）。新表 15 行连续无缝、合计正好 90，并把「为什么这么改」写进表下，防止后面改回去。
  - **⑥ 88 到 90 两分钟装不下那份 Exit ticket**（7 道实质题、要求至少 5 题正确、3 题必须正确，答不完更收不完）。改口径：**课堂上只收第 7 题（那段开场四问，硬产物，不许带回家补），其余七题课后 24 小时内线上提交，判卷在课后。**
  - **⑦ 现场调用只有「它说的三条我全知道」一种兜底，没有断网 / 工具挂掉 / 权限被拒 / 超时无响应的任何路线**，而 P07 又被列为不许砍。这是相对 L7（离线兜底）/ L8（环境降级矩阵）/ L9（预录输出 + runsheet 恢复流程）的实质倒退。新增 `§6.4` **三级降级**：一级换备用模块重跑（仍是现场）→ 二级投**第三个模块**的预录并**必须明说是预录、不许假装现场** → 三级只讲不演，**用 P05 第三问填不出来的举手数当替代证据**（那个数字本身就证明盲区存在）。同时点明一句关键区分：**「不许排练」只约束当天要用的那个模块，不豁免运维兜底**，所以二级预录必须是第三个模块，否则排练禁令形同虚设。课前清单、`§12` 失败模式表、`§18` RUNSHEET（P07 三种走向改五种）、`§20` 最终检查同步。
  - **另外修掉两条 Codex 没归类但无歧义的缺陷**：`§5` 说第一幕 0 到 20 分钟「老师只问，不讲」，而流程表 0 到 3 分钟教学方式写「讲」，**自相矛盾** → 明写 0 到 3 分钟开场是唯一例外，P02 之后才进入只问模式；`§8.1` 第二步给 6 分钟让每个学员逐条标自己的 `CLAUDE.md`，**没有规模上限**，长文件会吃掉整个 `§8.1` → 加上限「最多标 15 条，更长的只标你印象里最常被它违反的那 15 条」。
  - **按讲师意见保留原样、没有改的**：「四条搬运」与「四条 + 一条退化」的叫法不统一、Johari 出处算「一处扩展」还是「两处」（这两条是命名口径，等讲师拍）；不排中场休息（L5 到 L9 每节都排了 5 分钟，L6 同样 90 分钟也排了，**这是本系列的明确例外**，理由是保护第 32 分钟的揭示；`§10.1` 铁律第 6 条补了「若不认这个取舍，改法是放在 44 分钟并从动手段借 5 分钟，不许放在 44 分钟之前」）；P07 不许提前跑（Codex 判为「可能是有意的，不能安全归为 bug」，讲师的教学判断，保留）。

## 2026-08-21

- **新增 L10《四象限 AI 协作协议》蓝图 v1.0（868 行）。deck / RUNSHEET / HANDOUT 尚未开工，`lessons.html` 待 deck 完成后再登记。**
  - **系列首次从机制层转向理论层。** L1 到 L9 全是机制（SoT / 交付链路 / Skills / 诊断 / Subagent / Team / 老项目），九节课给了几十条规则，而规则只在教过的场景里有效。L10 换的是层次不是话题：**前九节给你动作，第十节给你一张能自己推出动作的图。** 蓝图 `§0.1` 明写了这个转向的代价，防止后面自我欺骗：**这节课不会让学员多一项能力**（四格里三格对应的动作学员已经会做），它唯一的价值是**让学员在没教过的第十种情况下做对**。因此全节只有一条成败判据：「一个学完的人，下周二做真实任务时，动作和没学的人不一样吗」。离场状态是「思路更清楚了」即判定失败。
  - **核心不是四个格子，是四条搬运动作。** 四格（开放 / 隐藏 / 盲区 / 未知）本身是一页纸，讲完加举例 30 到 35 分钟就见底，90 分钟必然注水。撑住时长的是格子之间的搬运：**隐藏 → 开放 = 落盘（L1–L3）· 盲区 → 开放 = 先让它说你别先下结论（L6/L9）· 未知 → 盲/隐藏 = 设计实验不是设计 prompt（L7）· 开放 → 隐藏 = 退化**。第四条是本节最值钱也最原创的一页：**开放区不是你达成的状态，是你维护的状态**，而且它退化时**没有报错**。Johari 原型里没有这条（人际关系里信息不会自己过期，代码库里会），蓝图要求 deck 明写这是本课扩展。
  - **最重要的教学决定：四格图必须到第 32 分钟才第一次出现**（`§0.3` + 节奏铁律第 1 条，全课唯一不可协商）。理论课只有一种死法：图在第 8 分钟上屏，之后 80 分钟都在解释一张已在屏幕上的图，学员从「我在想」变成「我在听」再也回不来。所以顺序是反的：**0–20 分钟学员回答四个并列问题（不给任何框架）→ 20–32 分钟老师用自己那个老项目现场暴露一次盲区 → 32 分钟图出现，台词固定为「你们刚才填的东西有名字」**。连带约束写进 deck 检查：P00–P07 不许出现任何 2×2 布局、四格配色或「象限」二字，四问不许排成方阵。
  - **第三问（盲区）学员会卡住，卡住就是教学内容。** 硬性要求 90 秒沉默、不举例、不换说法（举例等于把答案给了），然后立刻切老师演示。**老师演示承认的是「无知」，比 L9 承认「遗忘」更重一档**，并且蓝图明写 **P07 那次调用不许提前跑**（排练过的惊讶是假的），同时给了「它说的三条我全知道」的兜底台词和第二模块方案，还不行就承认「今天没抓到」往下走，不许硬演。
  - **隐藏区不教「要落盘」，教「你以为你落盘了」。** 学员学过三节 SoT，这一格最容易被敷衍过去。破法有三步：用他们自己第二问的答案当反例（**真正的隐藏区是理由和约束，不是事实**，事实它能读，理由只在你脑子里，直接接 L9 的 `status == 7`）→ 现场打开自己的 `CLAUDE.md` 数过期条目（**这是退化反转页的引信，先埋不点**，老师要先报自己的数字）→ 粒度问题（意图 / 规格 / 判据 / 实现，**只给 L11 埋点，不许展开**）。
  - **硬产物是一段「你下周二真会粘贴」的开场四问**，deck 只给骨架不给范文（给范文四格就变成填空题），并配一页「为什么这么组词」原理层（四段分开写 / 有冲突以这里为准 / 先说结论不要直接改 / 提最小实验先别做 / 明确说不知道不要猜）。收口接 L5 那条判断线：**同一段话说到第三次，它就该是个 Skill**，作业第 2 项硬性要求交 `SKILL.md` + 一次调用记录。
  - **课堂规则两条写进 deck**：① 讲评**只问「你这一条属于哪一格、依据是什么」，不判对错**（一判对错学员就转向猜老师想要的答案，框架当场退化成考试题；而且学员的任务在他自己的隐藏区里，老师本来就没有判对错的信息）② 边界争议一句话止住：**格子的边界不重要，搬运动作才重要；分不清就当隐藏区处理**，因为四种错判里它的代价最小（错当开放区它会编且你不知道，错当盲区白问一轮，错当未知区白做一个实验，错当隐藏区只是啰嗦）。
  - **出处放到第 86 分钟才说**（Johari Window, Luft & Ingham 1955）。开场说「这是 1955 年的模型」，学员立刻归档成旧东西，注意力当场掉一半。先用完再标出处，并明写两处扩展：用于人机协作不是 Johari 原意、退化方向是本课新增。
  - **国内与企业环境独立一页**：隐藏区搬不过去时**搬它的形状，不搬它的内容**（「有一类客户走特殊结算路径，标记在 X 字段」而不是真实客户名）。四问本身不依赖任何特定工具，能力差距只出现在盲区（对陌生代码库能看多深）和未知区（能不能自己设计并跑实验）两格，**只影响搬运效率，不改变协议**。学员的 `CLAUDE.md` 属于个人材料，只交「过期几条」这个数字和改动对照，**不许要求投屏或上交内容**。
  - **`§0.5` 明确标出一处本蓝图无法代填的空**：四象限是讲师原创框架，本蓝图按其「用法」（四格 + 结尾单独留「只有你能回答的问题」= 隐藏区）反推骨架，四格中文定名、每格判定标准、以及**讲师自己最常掉进哪一格**（开场第一句的素材）必须讲师课前填，收进附录 A 的五个空。
  - **L11 到 L14 的排布和剂量刻意未锁**（`§0.4`）。已知判断：五个候选框架里只有四象限、委托与可验证性、系统杠杆点三个能产出「下周二会做的动作」，抽象阶梯和不可委托更像洞察而非协议，可能应并进别节。所以 L10 收口**只埋点不承诺**，deck 不许出现「下节课讲 X」。

- 新增 `opc-offer-mvp`、`opc-shipping-review`、`opc-first-dollar`、`opc-customer-acquisition` 四个学生 Skill 与共享 Founder OS，生成中文安装包并绑定生产课程附件（`ai-solo-founder-bootcamp`）

## 2026-08-19

- 新增 AI 一人创业营 W3《这是不是一门好生意 · Prove the Business》网页版讲课 deck：32 张 React SlideEngine slide，讲师 Stan Luo（Ex-McKinsey），对应 `outline.json` 的 `L09`（2026-08-23 周日 14:00–17:00）。主题是「算账」不是「做东西」——全程不产出对外物料，只产出判断。六个环节照 outline L09 逐条做、不自创：顾问看生意的三个动作（拆成可算的部件 → 找结构性约束 → 看约束解不解得开）+ indie hacker 三种自我欺骗 + 证据梯度 L0–L4（把 W2 那 5 场访谈摆上尺子，「0 就写 0」）；七条变现路径全景 + 赚钱算式（客单价 × 目标单量 − 可变成本 = 月毛利）+ $1k / $10k 反推表 + 单量四来源产能上限；麦肯锡四把尺子（市场规模自下而上算不甩 TAM / 竞争看「钱现在正付给谁」并把 Excel 与实习生算进替代方案 / 单位经济算两套贡献并把创始人时间折成钱 / 一人公司只有行业积累·分发渠道·数据流程沉淀三种现实护城河）+ 现场四维打分；中段 30 分钟 Founder Exchange；Stan 主刀现场拆 3–4 个学员 idea（赚钱算式 / 形态 / 结构性风险三层追问，台下同步做十问答题卡）+ 想改方向就改 W1 那份 SoT 原件、不新建文档（六个业务字段取自 `W1_RUNSHEET.md` §1.2）；形态四选一 + 定价五选一 + 三维决策框架 + 价格 anchor 四步 + 组合挑错（订阅 × 一年用两次 = churn 必死）并映射到 W7 的收款方式；最后现场 20 分钟写一页裁决书，继续 / 调整 / 换三选一并明写「允许写换」。数据纪律从严执行 `HANDOVER_DECKS.md` §2.3：deck 内不出现任何具体金额、转化率、市场规模或案例收入，需要数字处一律留白由学员现场填，反推表明标「这是算术，不是承诺」，outline 里的 Freemium 转化率 1–5% 与早鸟 30–50% 只标注为课程大纲经验区间而不印成结论，L10 的「6 个月做出 $1k MRR」按不承诺金钱结果改述为「半年内第一个收入目标」，一个案例都不写（`W1_CASE_STUDIES.md` 不在本仓库、来源无从核对），22 页带 `SourceNote` 出处条。引擎 `SlideEngine.tsx` / `ui.tsx` / `CameraBubble.tsx` / `theme.ts` / `main.tsx` 逐字从 `lessons/_template` 拷贝未改动，`DeckTable.tsx`（含 `FitBox` / `SlideHead` / `Punchline` / `SourceNote`）复用 W4 版本，新写的只有内容层。按 `HANDOVER_DECKS.md` §4.1 把中段 30 分钟交流排进时间表（outline 六个 step 一个不删，按比例压到 140 分钟，step ⑥ 现场只写 20 分钟、余下落到课后 L11 自学）。配 `PRD.md`（180 分钟节奏表、逐页 spec、数据纪律说明与 4 条上台前未决项）与 `README.md`（上台前四件事：讲师署名待本人确认 Principal 拼写与能否实名、课前指定上台被拆的学员、补主场城市、落实混合班 Tutor 排班）。32 页逐页实测 FitBox scale 全为 1、无内容裁切、无元素超出 1600×900 画布。已登记 `lessons.html` 并接入 `deploy.yml` 的 Build 与 Assemble 两处（`lessons/ai-solo-founder-w3`、`lessons.html`、`.github/workflows/deploy.yml`）
- 本期 W3 / W4 排期对调留痕：W4「把想法做出来」已于 08-16 先上，W3 排在其后（08-23）。W3 deck 的 15 周路线页、定调页与下周预告均按对调后的顺序写；`outline.json` 未改动（沿用既定处理：只换排期、不动大纲）。同时修正路线页中 W3 那格的文案——W4 deck 写的是「访谈真实客户」，那其实是 W2 自学 `L08` 的动作，本 deck 改为与 `L09` 一致的「算清楚它到底赚不赚钱，写下继续、调整还是换」（`lessons/ai-solo-founder-w3`）

## 2026-08-09

- **L8 蓝图从零重写为 v1.0《Agent Team —— 从「多开 context」到「共同完成任务」》，并据此重建 deck 与讲稿。** 蓝图抬头写死：Deck、`RUNSHEET.md` 与 `HANDOUT.md` 必须以它为唯一事实源重新生成，**旧版拍次、旧版双实验与旧版角色编号全部作废**。
  - **为什么推翻重来**（蓝图 §0）：旧版「先撞墙、再解释」+ 浅题/深题双线造成四个问题——① 学员还没建立 Agent Team 心智，就被要求同时管理角色文件、三个会话、任务板、消息协议和两条根因线；② 角色 `C` 在 config 与唱反调之间换身份，角色/任务板/讲稿无法保持一致；③ 课堂把「发现某个预设答案」当成功，反而弱化了真正应学的结构与设置；④ 大量概念靠课后解释，学员做的时候不知道自己在观察什么。**新版不靠隐藏答案制造戏剧性：先把尺子讲清楚，再要求学员用尺子做出一个可验收的 Team。**
  - **课型改为「先讲后做」两幕**：第一幕先讲（0–50）→ 过渡（50–60 老师 smoke test + 休息）→ 第二幕后做（60–113）→ 结尾（113–120）。节奏铁律：**0–55 分钟不让学员创建 Team；60 分钟后不再插入新概念；最小 Team 验证不过不进正式 Lab；不以「找到根因」替代「证明真实协作」。**
  - **立论换成**：Agent Team 的价值不是多开几个 Agent，是**让一名成员的新证据在任务结束前改变另一名成员的下一步**。并配一条**必须讲清的诚实边界**——Team 不会让某个结论「在结构上只有 Team 才能发现」，优秀的 Lead 也能手动转发证据；**选 Team 是收益与协调成本的比较，不是能力等级判断**。（旧版「交界处的 bug 在结构上不可能发现」的说法随之作废。）
  - **课堂硬产物变成「亲手做出真正的 Team」**：最小可用单位 **Lead + 2**（不是 Lead + 1——只有一名 teammate 就没有成员间通信），五条缺一不可，其中 **teammate → teammate 直接消息是唯一不可通融的过关证据**；只有 Lead ↔ 成员往返按 Subagent 处理。
  - **deck 整体删除重建：21 页拍次版 → 20 页 P00–P19**，严格按蓝图 §12 实现。新增 `deck.tsx` 统一构件（`PageHead` / `Verdict` / `Code` / `NumRow` / `PracticeBoard` + `FS` 字号常量），`TopoDiagram` 按 §11.2 重画（Team 侧改为 A↔B / ↘↙C / ↕Lead + shared task list），删除 `PromptBox`（§12.1：完整 prompt 不上 deck）。**落实三条硬约束**：① **字号下限**（主正文 26 / 代码 22 / 脚注 16）——建常量统一管，做完自检发现 43 处偏小全部抬升；② **实践页 P14–P18 只显示「现在做什么 / 完成判据 / 硬停时间」，不出现标准答案**——自检脚本扫案例关键词，**发现 P18 把蓝图 §9.6 的「用两个只在大小写或空白上不同的具体输入核对」搬上了 slide，等于在 99 分钟给案例方向，已改为「按 HANDOUT 的 Lead 验收 Prompt 独立核对」**；③ **禁止按时间自动出现答案**——全部用拆页，无 delay 揭晓。另将 P17 的两个底部警告合并进 `PracticeBoard`，避免一页同时堆代码/表/prompt/警告。
  - **P05 六张任务卡第一张原为「查 `MAX_RETRY` 定义」**——这个常量课上从未出现过，学员看到只会卡在「这是什么」上，而这六张卡考的是**任务形状**。改为「查一个常量定义在哪个文件」，与蓝图 §7.3 组合选择表首行口径一致（deck / 蓝图 §11.3 / RUNSHEET 三处同步）。
  - **RUNSHEET 按蓝图 §19 九项重写**（625 → 1302 行）：逐分钟口播与硬停、smoke-test 正常/异常画面对照、环境路由表、助教巡场检查顺序、正式 Lab 标准证据链（行号待锁 commit 后填）、**不透露根因的 0–4 级提示阶梯**、学员提前找到答案时的追问方式、三类故障恢复步骤、评分与收作业。三处现场最容易走样的地方写成硬约束：**76 分钟 smoke test 不过不放行**（放行等于本节没过关）、**提示阶梯到第 4 级也不给根因**（并明写「没找到根因但协作证据齐全算过关」）、**「没有改变我的下一步」是合格答案**（不要为了实验好看让学员假装被说服）。
  - **新增附录 H「创建 Agent Team 的完整流程与全部 Prompt」**：从启用能力到 Lead 收口 9 步端到端，每步给「什么时候 / **在哪个会话敲** / prompt 全文 / 敲完应该看到什么」。单列一张「在哪个会话敲」对照表——**PING 和 DISCOVERY 必须在成员会话里发，敲进 Lead 会话就变成 Lead 转述，整节课白跑**。收尾附老师彩排掐表清单（自己跑超过 45 分钟，学员在 53 分钟里一定跑不完）。
  - **新增附录 I「完整使用实例」**：一个组 53 分钟的实录（时间线 / 每步敲什么回什么 / 依赖未满足时 T3 显示 blocked 是对的）+ 三条关键消息填好的样子 + **一份「做砸了」的对照**——同一道题、**也找到了正确答案**，但所有消息都是成员 → Lead、Lead 自己拼根因、C 只验证 Lead 的结论、全员同意就收口，判定不过关：**「这是一支长得像 Team 的 Subagent，花了 Team 的钱，拿到 Subagent 的结构。」** 另给 `[CONFLICT]` 一个好样板——不是「我觉得你错了」，而是指出对方结论**解释不了症状的全部细节**。
  - **附录 H 改写为「用 Agent Team 开发一个新功能」的完整走查**（原为通用创建流程）：以本地 `star-mansions` 为对象，从建 teammate → 建 Team → 到交付，做一个**塔罗牌占卜**功能（78 张牌打乱，用户输入三个 1–78 的数字抽三张并给分析）。这个例子不是硬凑的——摸完仓库发现 `types/contract.ts` **前后端各一份且必须逐字段一致**，后端定的字段形状直接决定前端能不能渲染，**契约就是那条把两个人绑在一起的中途依赖**，正是蓝图 §11.3 第 3 张任务卡「前后端持续协商接口并分别实现 → Team」的真实版本。编队用蓝图 §7.2 标准单位 Lead + 3（`tarot-backend` / `tarot-web` / `tarot-verify`），并对齐该项目自己 `CLAUDE.md §9` 的纪律（Lead 是编排者不写产品代码、dev→test 最小编队、走 PR 不自合并）。三处做重：**① H.4 文件所有权表**——这是写入任务与课堂只读题最大的区别（蓝图 §6.3），并点出唯一高危点「两份 contract.ts 不是同一个文件所以不会触发写冲突，但会静默不一致」，处理办法写进 charter；**② H.11 契约协商**——B 的 CONFLICT 不是「我觉得不好」而是「我照这份写会渲染不出来」+ 三条具体证据，Lead 的裁决判据是「哪一侧持有能避免两份数据漂移」，且 `unchecked_scope` 里留了一条没定的事并指定后续谁定；**③ H.12 那条 seed 消息**——后端发现 serverless 存不住洗好的牌、seed 随响应返回，**这直接改变前端「再抽一次」按钮的做法**，是本节立论「一名成员的新证据改变另一名成员的下一步」的实物。另补 **H.12.1「成员可以自己创建和调用 subagent」**——teammate 本身是独立会话，L7 那套委派在成员内部原样成立（配两层结构图：L8 的成员互通 + 每个成员内部各自 hub-and-spoke），但三条边界要讲死：**teammate 可以开 subagent、不能再开 teammate（加成员只能 Lead 做，这是「角色不漂移」的另一面）、而且 subagent 的产出只回给它的父 teammate —— 不进共享任务板，也不会自动传给别的成员**，所以跨边界的证据仍要成员自己点名发 `[DISCOVERY]`（**subagent 帮成员省力，但不替成员承担通信责任**）。判断线不新增，就是 L7 第一问换个主语。本例两处真实用法正好对齐项目 `CLAUDE.md §9.2`：`tarot-backend` → `research-agent` 查证 78 张牌释义出处（项目规则要求「释义出处先 research-agent 出带出处的结论」，而且取证噪音留在成员主线里会挤坏后面写代码那几轮——L7 的隔离收益）；`tarot-verify` → `test-agent` + `codex-test-agent` 并行双验（API 契约属项目定义的高风险区，且**不互相传阅结果**，传阅了两个验收就退化成一个）。**并把这条能力接回创建口径**（Rick 指出的缺口：H.12.1 说了成员能开 subagent，但 H.6/H.8 的创建 prompt 一个字没提）——委派能力**不是默认送的**：自然语言直接建的成员通常继承默认工具集能委派，但**用 `.claude/agents/` 角色定义建的成员，其 `tools` 会生效（蓝图 §6.4），窄 `tools`（如只有 `Read, Grep, Glob`）会把委派能力一起切掉**。因此三处同时改：① H.6 创建 prompt 显式写死「可以调用 subagent、不得再创建 teammate」并把「有没有委派能力」加进必须报告的第 4 项（逐句表补两行说明：两个方向都要写，不写前半句成员会把大活硬扛在自己 context 里，不写后半句它可能自己扩编、Lead 失去编制控制）；② H.8 明确 **verifier 的委派能力是硬需求不是可选项**——项目 §9.2 的高风险区双验就是靠它开两个 subagent 实现的，没有这项 H.13 的验收直接降级成单验；③ charter §2 补一行成员可调用 subagent、不得创建 teammate、subagent 产出只回父成员。另在 H.12.1 顶部加**能力自检**（20 秒的一条 prompt + 判定表），并点明这是「**L7 那句『不假设继承，先做 capability check』在 L8 里要再做一次，只是检查对象从子 Agent 变成队友**」。**H.9 补「有 PRD 了 charter 还要写吗」**（Rick 的问题）：答案是要、但会短很多，而短掉的恰好不是重要的那几项 —— 两者**正交**：**PRD = 做什么（产品真相源）／charter = 这几个 agent 怎么协作（编队协议）**。配覆盖表：第 1 项 Outcome ✅ 被完全覆盖（改成**指向 PRD 路径**）、第 5 项 Done 🔶 覆盖一半（PRD 的验收 = 产品对不对；charter 还要问冲突裁决了吗 / 外部验收执行了吗 / 未检查范围标了吗），而**第 2、3、4 项 ❌ 一条都不覆盖**，其中**第 4 项通信触发器正是 charter 存在的全部理由**。并标一条硬警告：**绝不要把 PRD 抄进 charter** —— 项目 `CLAUDE.md` 写死「产品的 SoT = PRD.md」，复制一份就制造了第二份产品真相源必然漂移；项目 §9.3-2 的做法才对（**派活带的是需求 SoT 的路径，不是内容**）。charter 示例随之改成「PRD 已存在」的版本：第 1 项只留 PRD 路径 + 歧义时停下来问 Lead，第 5 项明确只写 PRD 管不到的「协作完成没完成」。**新增 H.1.5「顺序与职责分界：谁决定什么」**（Rick 的问题：是不是建完 Team、出了 PRD 就让主 agent 自己分配）—— **分配确实该让 Lead 做，原附录把 Lead 的活替它干了**（蓝图 §8.6 Lead 四项责任第一项就是「结构」，而 H.3 编队、H.4 所有权、H.10 拆任务全是预先写死的，学员照抄学不会拆）。但前面两步不能交给 Lead：**① 写 PRD 用单 Agent 不用 Team**（过一遍三问就知道：需求澄清是你和一个 agent 来回对话，没有跨成员中途依赖，用 Team 是过度组队），**② 三问判断必须人做**——**不能问 Team「你需不需要存在」，那是循环论证**。正确顺序：PRD（人拍板/单 Agent 起草）→ 三问（人）→ 建最小 Team + smoke test（固定起点，不需要方案）→ **编队/所有权/任务拆分（Lead 起草 → 人批）** → 契约裁决与验收（Lead 执行，人收口）。配职责分界表、PRD 起草 prompt、**让 Lead 出编队方案的 prompt**（五问，第 5 问是「你预判最可能出现的一次跨成员依赖是什么」——**让 Lead 自己给出「为什么要用 Team」的证据，答不出来就说明这题可能根本不需要 Team**）、以及人只验三件事的清单（重叠 / 缺口 / 第 5 问答不答得出来）。H.3 / H.4 / H.10 相应改标为**参考答案而非模板**，并加「文档顺序 ≠ 执行顺序」说明。演示脚本加一条（8 → 12 分钟）：**展示 Lead 出的编队方案原文 + 人批的意见**，说「编队不是我规定的，是 Lead 读完 PRD 自己提的，我只批了有没有重叠、有没有缺口」。另加 H.15 演示脚本（8 分钟，重点不是塔罗牌是协作过程：功能 → 名单 → 所有权表 → CONFLICT/DECISION → seed 消息 → verifier 独立输出 → 未合并的 PR）与 H.16 彩排清单（顶一条警告：**不要在课堂现场跑这整套**，它是课前做好的成品）。附录 I 相应改名为「课堂 Lab 完整实例」并在抬头写明与 H 的分工（H 写入 / I 只读）。**附录 H 引用的 11 个文件路径与 4 条 npm 命令均已对照 `star-mansions` 实际结构核过。**
  - 同步更新 `lessons.html` L8 卡片（v1.0 全新描述 / 20 页 / 先讲后做 / 须锁 commit / 三个入口文案）（`lessons/VIBE_CODING_MASTER_L8_BLUEPRINT.md`、`lessons/vibe-coding-master-l8/`、`lessons.html`）
  - ⚠️ **已知缺口**：`HANDOUT.md` 仍是旧版内容，与 v1.0 不一致，待按蓝图 §18 的 12 项重写；正式 Lab 的 `文件:行号` 待锁定 commit 后填入（蓝图 §13.2 不允许凭旧行号上课）。

## 2026-08-08

- 新增 AI 一人创业营 W2《你的 AI 员工上岗 · Agents at Work》网页版讲课 deck：35 张 React SlideEngine slide，沿用 W1 的引擎与 Register B 视觉。主线是把 W1 的「懂你的秘书」升级成「替你干活的员工」——四条 agent 路线现场选型（Hermes / 龙虾 OpenClaw / Codex / Claude Code，只对照定位与适用场景，价格与系统要求标注以官方页面为准）、装机四检查点、五类权限的授权边界与审计要求、敏感行业本地路径与数据红线、agent 工作说明书（JD）五段写法与合成示范、JD 与 SoT 的分工（agent 读 SoT 不改 SoT）、中段 30 分钟 Founder Exchange 与 W2 首次组队及半页组内契约、Agent Schedule 五段结构与五个案例（竞品监控 `0 7 * * *` / SEO 周报 `0 9 * * 1` / 财务月报 `0 8 1 * *` / 周报 `0 18 * * 0` / git 日报 `0 22 * * *`）、cron 速查、跨平台定时机制「关机还跑不跑」对照、五个失败模式兜底、责任边界、agent 产出不等于市场证据、Mom Test 访谈口径与本周作业。新增 `ScheduleCase.tsx` 模板 + `data/schedules.ts` 承载五个同构案例页；配 `PRD.md`（含 180 分钟节奏表、逐页 spec、红线自查与 5 条上台前未决项）与 `README.md`。按 `HANDOVER_DECKS.md` §4.1 把中段 30 分钟交流排进时间表（outline 六个 step 一个不删，各压缩 5–10 分钟腾出）。已登记进 `lessons.html` 并接入 `deploy.yml` 的独立构建与 Assemble 路径（`lessons/ai-solo-founder-w2`、`lessons.html`、`.github/workflows/deploy.yml`）

## 2026-08-06

- **L8 蓝图升 v0.2《做一步讲一步 · 手动 Team 主线版》**，并新增 `lessons/vibe-coding-master-l8/` 的 **RUNSHEET.md**（12 拍分钟级带课手册）与 **HANDOUT.md**（学员讲义，含课堂全部 prompt 及逐句「为什么这么写」）。三处结构性改版：
  - **① 课型从「讲 64 分钟 + 一次大实验」改成 12 拍做/讲交替**，第 6 分钟就动手，立论页挪到第 30 分钟（学员刚看完结论翻转的那一刻）。v0.1 把立论页和 charter 全排在唯一一次实验之前，重复了 L7 v0.3 已经付过学费的错误——**尺子先于撞墙**；且 v0.1 唯一的「撞墙」只是幻灯片上的一个故事，学员没有亲历。每一拍的「讲」必须解释学员**刚亲手做出来的那个东西**，配硬停点、兜底产物、「贴一行到群里」checkpoint，以及提前写死的可砍顺序（拍 9 → 拍 10 → 拍 8 的做 → 拍 5 压缩；**拍 1/2/3/6 不可砍**）。deck 从 18 页讲义改为 **22 页节拍器 + 白板**：一拍一页、每页底部固定三行页脚（现在做什么 / 什么时候停 / 贴什么到群里）、**4 页留空由课堂填满**、只有 2 页大字页（拍 3 的口令和立论）。
  - **② 主教具从自动 Agent Team 改成「手动 Team」**（三会话 + 学员自己当消息总线 + 一个 md 当任务板），自动 Team 降为拍 9 的 8 分钟投屏对照。三条理由：**自动 Team 一开跑就是黑盒、喊停停不住，结构上不支持「做一步讲一步」**；Team 的价值全在消息里，而消息自动飞过去就看不见了（手动粘贴看到的不是「结果不一样了」，而是「**这一句话改变了什么**」）；全班同步无门槛。连带效果——**本节不再有开课门槛**，v0.1 那三条 🔴（协作开关 / 显示模式 / 权限预批）全部降级为「只影响拍 9 那 8 分钟」，§15 从「国内学员降级方案」升格为**全班主路径**。
  - **③ 实验题换成两道预埋题**，因为 v0.1「课堂脚本必须制造一次通信有价值的时刻」靠嘱咐保不住、必然退化成分工。现在把对抗时刻做成**题目本身的结构性事实**：**浅题**（拍 2–4，**零制作成本，真实存在于 `star-mansions` 的 `main` 分支上**）——前端只 trim 不改大小写「是对的」+ 后端用邮箱原文派生 user.id「也是对的」，交界处两个大小写派生出两个账号导致历史记录消失；**深题**（拍 6–8，**只需一页现象报告，不改任何代码**）——时间线诱导三路一致得出「部署导致丢失」这个错误但自洽的结论，真因是生产配置没生效走了内存回落，部署只是**共因不是因果**，拆穿它只有「专职找反例」一条路。**两道题教两件不同的事：浅题教「不通信就发现不了」，深题教「不通信会一起错、而且错得很自信」。**
  - **立论升级**：从「锚定」（**概率问题**，派得够多有可能碰上）升级为「**交界处的 bug**」（**结构问题**）——「A 没问题」+「B 没问题」+「C 没问题」=「都没问题」≠ 真相，**不管派多少路、每一路 brief 写得多好，这个和永远算不出真相**。全课最重要的一句：**交界处的 bug，互不通信的调查者在结构上不可能发现——不是漏了，是算不出来。** 两种病排成递进（先 A 后 B，顺序不能换），各由一道题演出来。
  - **课程从「搭一个 agent」开始**（Rick 要求）：拍 1 用 8 分钟让学员从零写角色文件，**今天的三个队友就是这三份自己搭的文件**，一路走到拍 9「同一份文件当 teammate 再跑一次」——那句「一个字没改」的对照才有主语。暗线是 `tools` 字段：**你砌的那道墙挡住噪音（L7 的收益），也挡住证据（今天的代价）**。
  - **课堂仓库锁定 `star-mansions`（与 L7 同一个）**，蓝图 §17 待确认项 1–4 全部关闭。新增 §3.0 记录三条结构性事实（前后端跨域天然形成调查边界 / `token` 就是由邮箱派生的 `user.id` / `history` 有一条内存回落分支）以及「**小仓库的边界从哪来**」这段必讲内容——**盲区的成因是边界，不是仓库大小**。
  - **新增操作纪律「传证据，不传结论」**（规律 7）：原文转贴不做二次总结，否则对方翻转的是「同意你」而不是「发现矛盾」。这条贯穿拍 3/4/5，也写进 charter 通信规则。
  - **§19 新增「课堂全部 prompt（逐句拆解）」**（Rick 要求讲义含全部 prompt 并讲清为什么这么写）：七条通用规律 + 9 组 prompt 逐句「这一句在治什么」，含**唱反调 prompt 的四种常见错法对照表**（「批判性看一下」是态度不是任务 → **唱反调不是性格，是有具体检索目标的任务**）。讲义第一页印着「**考试不考 prompt，考右边那一列**」，理由是 prompt 会过期、组词的理由不会。
  - RUNSHEET 含：课前素材表（含「没有的话」降级列）、分钟级 12 拍表、逐拍可直接念的讲稿、拍 3 的三条纪律与「B 不翻转」救场话术、拍 6 的实验管理手册（两句节拍问题 + 巡场只记三类典型）、救场降级表、**讲这节课的三个注意**、以及**附录 A 可直接发的《线上现象报告》fixture**（诱饵 / 反例 / 噪音 / 留白四块的设计说明与彩排判据）、附录 B 三份兜底产物。
  - 同步更新 `lessons.html` 的 L8 卡片（状态改为「蓝图 v0.2 + Runsheet + 讲义已就绪 · deck 未开工」，22 页，补 Runsheet / 讲义 / 课堂仓库三个入口）（`lessons/VIBE_CODING_MASTER_L8_BLUEPRINT.md`、`lessons/vibe-coding-master-l8/`、`lessons.html`）

- **实现 L8 deck（21 页 React SlideEngine）**，接入 `deploy.yml`（Build 步骤 + Assemble cp 块），并按 Rick 现场反馈做了两轮删减：
  - **删掉每页底部的 BeatFooter 三行节拍页脚**（现在做什么 / 什么时候停 / 贴什么到群里）。初版按蓝图 §11.1 把它做成强制页脚，Rick 判定太抢。**保留的判断：节拍信息是老师要看的，写在投屏上等于把操作手册投给学员**——现在它只在 `RUNSHEET.md` 的分钟级表里。同时把为它让位而移到顶部的页码 / 圆点导航改回底部，与 L6/L7 引擎完全一致。
  - **删掉 4 页课堂填空表**（三类消息 / charter / 任务板 / 验收清单）。Rick 判定「填写的表格太多」。**任务板页整页删除**（22 → 21 页，其后 8 页重编号，文件名同步 rename）；**三类消息页和 charter 页的空格改成填好的样例**——三类消息用学员刚做的那两次粘贴当例子，charter 用 §19.5 那份填好的；验收清单去掉打勾框改编号列表。**空白模板一律留在 `HANDOUT.md`**，投屏上只给样例：一格空白等于 60 个人盯着一片空，填好的样例反而讲得动。
  - 保留的 deck 性质：**白板不是讲义**——只有 P07（拍 3 口令）/ P08（拍 3 立论）两页是大字页，那 9 分钟不许被多余信息稀释；P15 共因≠因果用手写 SVG 因果分叉图；P17 两张拓扑图**到这里才第一次同屏**（复用 L7 的 `TopoDiagram`，学员两种都亲历过了对比才有基础）。
  - **🔴 页序修正三处**（deck 做完投屏才发现，全部违反 §8.1「先撞墙，再给尺子」——而那正是 v0.2 拆课时批评 v0.1 的同一条）：
    - ① **「`tools` 是一道墙」从拍 1 移到拍 3 立论之后**——它一说破「边界也挡证据」，等于在学员撞墙前 40 分钟剧透立论。现在性质从**预告**变成**回收**（「回头看你一小时前亲手写的那一行」），而这句话的分量全在「**你自己砌的**」五个字上，只有被这道墙坑过之后才成立。拍 1 讲评改为四格收口 + 比对仓库自带的 4 个角色文件，结尾只留一句白：「记住你 `tools` 那一行写了什么，一小时后我们回来看它。」
    - ② **「小仓库的边界从哪来」从拍 2 移到拍 3 结尾**——拍 2 讲评收尾是「记住这个感觉，这不是质量问题」，情绪必须直接推到拍 3 的口令，**中间插一页方法论把气泄掉了**。拍 2 现场只用 30 秒挡一句「好问题，先记着，一会儿回答它」。
    - ③ **「价值发生在消息里」从拍 6 移到拍 7 揭穿之后**——深题硬停时全班手里揣的是**错答案**，而那个错答案恰恰是**互相通信之后**达成的；此刻问「通信有什么价值」，诚实的回答是「好像没帮上忙」，这一问就废了。挪到揭穿之后，答案变成两层，而**第二层才是真正要教的**：浅题里不通信＝没有答案，深题里通信了＝更快地一致地错，**所以通信是必要条件，不是充分条件**。拍 6 讲评降级为口播过程诊断（传递记录几行 / 几条 CONFLICT / 点名巡场典型），不占页。
    - 净效果：**拍 2 讲 4→2 分钟、拍 3 讲 6→10 分钟、拍 6 讲 4→2 分钟、拍 7 讲 7→9 分钟——时间从铺垫段挪到两个高潮段，总时长 120 分钟和页数 21 页都不变。** 蓝图新增 §11.2.1 页序修正记录、§8.1 补三条铁律（6/7/8），§9.2 / §9.3 / §9.4（新增 9.4c 回收那道墙 / 9.4d 边界从哪来）/ §9.7 / §9.8（新增 9.8c）逐段改写；RUNSHEET 分钟表与逐拍讲稿同步。
  - 蓝图 §11 整段重写（21 页逐页表 + 「为什么不放空白填写表」的判断记录 + 被挤下 deck 的 8 项去向），`App.tsx` 头部注释记录 12 拍映射与五条顺序铁律（含三条本次修正的来龙去脉）（`lessons/vibe-coding-master-l8/`、`lessons/VIBE_CODING_MASTER_L8_BLUEPRINT.md`、`.github/workflows/deploy.yml`、`lessons.html`）

- **RUNSHEET 收敛为纯讲稿**（848 → 548 行）。原来它是「带课手册」——讲稿 + 课前素材表 + 分钟级表 + 救场降级表 + 四个附录混在一起，而**其中多数与蓝图重复**（课前素材表 ≈ §12.1、救场表 ≈ §13、讲义清单 ≈ §12.4）。现在它只剩一件事：**从头念到尾的逐字讲稿**，「」里的话直接照念，其余是舞台指示；时间和页码写进每一拍的标题（`拍 3 ｜ 30–43 分钟 ｜ …` / `P05 → P06 → P07 → P08`），不再单列分钟表。三处内容按「谁用它」重新归位，一行没丢：
  - **《线上现象报告》fixture → `HANDOUT.md` §6.4** —— 它是**发给学员**的深题素材，本来就该在讲义里；同时补了两句留白说明（这一页里没有 `memStore`/`SUPABASE`/`env` 任何字样、也没有任何结论，**因为诱饵要由学员自己得出，他才会为它辩护**）。
  - **兜底产物（拍 2 三份报告标准版 + 拍 6 任务板中期快照）→ 蓝图 §12.5** —— 老师**课前**备的东西，归到「老师课前准备」下。
  - **fixture 的埋法说明（诱饵 / 反例 / 噪音 / 留白四块 + 彩排判据）→ 蓝图 §12.6** —— 明确标注「老师看，不发学员」，与 §6.4 的正文分离。
  - 「讲这节课的三个注意」不再单列一节，**折进对应那一拍的行内 ⚠️**：① 拍 3 不许压缩挤到 10 分钟以内 → 拍 3 抬头；② 「这三份里有错的吗」**必须真的停住等答案，不能自问自答**（一带而过学员会理解成「他们不够仔细」，后面立论就是空的）→ 拍 2 讲评；③ **唱反调不是一种性格，是一个有具体检索目标的任务** → 拍 7 讲评。写在动作旁边比单列一节更可能被读到。
  - 附录 D 的 3 分钟口播稿**直接内联进拍 11**（口播稿本身就是讲稿），交叉引用同步：蓝图抬头、§20、§12.1/§12.4、`HANDOUT.md` 抬头、`lessons.html` 按钮文案改为「🎙 讲稿（12 拍逐字手稿 · 从头念到尾）」（`lessons/vibe-coding-master-l8/RUNSHEET.md`、`HANDOUT.md`、`lessons/VIBE_CODING_MASTER_L8_BLUEPRINT.md`、`lessons.html`）

- **新增「如何和 Agent 对话生成专家 Agent」（Agent 架构师五阶段访谈法）**：讲义 `HANDOUT.md` §12（完整方法 + 逐句拆解 + 可直接复制的完整提示词）、蓝图 §20 附录 C（教学决策）、`RUNSHEET.md` 拍 11（3 分钟口播稿 + 学员必问的两个问题 + 砍掉时的补救）、作业第 9 题（选做）。
  - **核心反面例子**：直接说「帮我创建一个安全专家 Agent」只会拿到一段人设提示词——**等于一个没有 `tools` 字段的角色文件**（回收 L7：人设不是边界，权限才是）。正确做法是让 Agent 先当架构师：定义任务（命脉是「**请先不要生成最终提示词**」+「每次只问一个最重要的问题」）→ 给三个真实案例 → 反推能力并交缺口清单（「**不要自行假设关键业务规则**」）→ 生成 12 项 Specification（**暂不写 Prompt**）→ 才生成 System Prompt → 六类测试场景 + 审计员。
  - **🔴 教学决策：绝不能提前到拍 1**（蓝图 §20.2，三条不让步的理由）——① **你不会审规格，就不该让 AI 替你写规格**，学员必须先亲手写过 `tools`／出口／产出合同；② 拍 9 那句「一个字没改」需要「这是**你**写的」这个主语；③ 违反系列一贯的「先撞墙，再给工具」。所以课堂只用拍 11 的 3 分钟预告，完整方法进讲义、作业里选做。
  - **补了一条原材料没有的判断线**（§20.3 / HANDOUT §12.1）：五阶段访谈认真做要半小时，**不是每个 agent 都值得**——只读 / 一次性 / 自己用 → 手写四格；要交给别人用 / 长期复用 / 碰得到权限 → 才走五阶段。与「Team 门槛必须比 Subagent 高」同一种判断，防的是「学完什么都走五阶段」。
  - **它和本节四条判断一一对应**（§20.4，这是它能进 L8 而不是外挂的理由）：**规格先于 Prompt = charter 先于开跑**（规格能逐条审，Prompt 是散文审不动；且失败模式一样——临场判断的人恰恰最没资格判断）；**第三阶段风险检查那 10 条全是交界问题**（职责重叠 / 权限超职责 / 输出没人消费，单看都合理合起来才出事）；**「让另一个 Agent 当审计员」就是拍 7 的唱反调成员**（同样不能说「审计一下」，要给具体检索目标——「找一个它会越权的具体动作」，**态度 ≠ 任务**本节第二次出现）；**「别只问抽象的风格或角色定位」= L7 的 `tools`**。
  - 另标两条风险（§20.5）：AI 会很乐意替你填 Severity 定义和升级门槛而那些恰恰只有你知道，拿到规格要把「AI 填的」和「你填的」分开标；不能跳过前三阶段直接要规格，否则业务规则全是它编的。
  - §17-10 记入待确认：内容量够半节课，且讲的是「**设计** Agent」而非「**用** Agent」，与 L1–L8 主线不同层，**若开 L9 这是候选主题**（`lessons/vibe-coding-master-l8/HANDOUT.md`、`RUNSHEET.md`、`lessons/VIBE_CODING_MASTER_L8_BLUEPRINT.md`、`lessons.html`）

## 2026-08-02

- 给 L7 补 **`RUNSHEET.md`**（带课手册，此前只有蓝图没有讲稿）：按 L6 体例写——课前素材表（含「没有的话」降级列）、分钟级 runsheet、逐段讲稿、**两段实验的课堂管理手册**（这节课和 L6 的根本差别是学员要自己跑，所以 §5 动手 A 和 §8 动手 B 两段比任何讲稿都重要：巡场抓四种人、到点统一停的话术、红灯段「差距不明显整节课就废了」的预警）、救场与降级表、讲这节课的三个注意（别在开场就给判断线 / 红灯那段别心软 / 「不假设继承」要讲三个不同的面）；附录 A 动手 A 材料 + 标准答案骨架、附录 B 红灯材料 + **老师课前验收表（合格线 ≥5 倍）**、附录 C 六份学员讲义清单、**附录 D 三个可直接抄的角色文件**（`readonly-investigator` 执行密集低力度 / `scoped-implementer` 判断密集 + `isolation: worktree` 写入隔离 + `maxTurns` 止损 / `readonly-verifier` 判断密集只读，三份共同点是**范围不靠正文嘱咐、靠 `tools` 字段物理限制**——这是六格 brief 里唯一一格能从「请求」变成「保证」的）（`lessons/vibe-coding-master-l7/RUNSHEET.md`）
- 给 L7 deck 补 `L7P12_HowToCreate`（21 页 → **22 页**）：**把它落盘——怎么建一个子 Agent**。三种建法（让它替你写 / 手写文件 / 临时传入）、`.claude/agents/` vs `~/.claude/agents/` 放哪决定谁能用（同名项目级赢）、三档调用语法，以及那个会浪费十分钟的坑：`/agents` 已经不是创建向导了、跑它只提示去问 Claude 或直接编辑目录。**这是全课唯一一页出现具体路径和命令**，页面底部明确标注，蓝图 §16.3 数据纪律同步加了这条例外说明（理由：不知道文件放哪、不知道怎么触发，学员回去就落不了地，判断线再对也没用；路径和调用语法是稳定的结构事实，会变的版本行为仍然只口播）。蓝图 §8 流程表与 §11 逐页表同步改 22 页并重排时间——42–56 段变四页，为**保住动手 A 的 17 分钟**，从底线段和收尾各挤 1 分钟（`lessons/vibe-coding-master-l7`、`lessons/VIBE_CODING_MASTER_L7_BLUEPRINT.md`、`lessons.html`）
- 给 L7 deck 补 `L7P09_Anatomy`（20 页 → **21 页**，其余整体顺延，保持连续编号）：**一个子 Agent 由什么构成**——最小定义只有 `name` + `description` 两项必填（正文即它的 system prompt），剩下全是运行时自动组装且你控制不了：它自己的 system prompt、**一条主 Agent 转述的委派消息（不是你的原话）**、项目规则全层级、git 快照自动到位，而**你的对话历史 / 输出风格 / 长期记忆拿不到**；它只还回来最终那段文字，中间读的每个文件、跑的每条命令都留在**它自己的 transcript 文件**里（`~/.claude/projects/{项目}/{会话}/subagents/agent-{id}.jsonl`，一个子 Agent 一个文件，主对话压缩动不了它——「独立 context」不是比喻）。这一页插在选档与六格 brief 之间，作用是让 brief 从「规矩」变成「必然」：学员看到「它拿不到你的对话历史」是运行时事实后，第 3 格「已知事实与已排除方向」不需要再解释。同时把 `L7P08` 从「谁用什么档」扩成「**谁用什么档、花多少力气**」——一张表两个旋钮（模型档 + 思考力度），同一条判断密度线；新增两条判断：力度控制的是「愿意花多少步」不是「有多聪明」（调低 = 工具调用更少更合并），以及**低力度会「想当然」**，所以那几路的 brief 里「附文件:行号」更不能省。蓝图同步：§11 逐页表改 21 页并加编号纪律说明，§6.9 标题与表格补力度列，§18 新增 **18.5「它到底怎么跑（以及会不会起两个）」**（执行链路、transcript 独立落盘、subagent 自身 auto-compact、context window 由自己的模型决定；以及「会不会起两个」的三条答案：每次 Agent 调用都是全新实例——想续必须走 `SendMessage` resume、内置 Explore/Plan 不返回 agent ID 根本不能 resume、v2.1.199 起同名再生成会被拒绝发送，这条设计本身证明同名两实例并存真实存在），§18.6 补按角色选力度的表和三条易踩点（`lessons/vibe-coding-master-l7`、`lessons/VIBE_CODING_MASTER_L7_BLUEPRINT.md`、`lessons.html`）
- 按 L7 蓝图 v1.0 §11 **重新组装 deck**：20 页，**连续编号、不再有 b/c 后缀**（旧版 b/c 页承载主干内容，老师看不出哪页可砍，§13 降级清单也对不上号）。构成：5 页直接复用（`L7P01` 钩子 / `L7P09` 六格 brief / `L7P10` 怎么派 / `L7P11` Lab A / `L7P12` 汇总矩阵）、9 页改写、3 页新写、1 页拆成两页。三页新写的是 `L7P02_ItsTheStructure`（**问题在结构不在你交得不好**——你按 L6 四格交得很好，但它得同时干「到处翻」和「下结论」，塞进同一个 context 就等于让下结论那一轮读到全部垃圾；指令再调也治不了）、`L7P06_TwoGates`（两层门 + 6 张任务卡快速分类，配「讲完再投第二次」的双投票格）、`L7P14_YourOwnLine`（**你自己的判断线**，该派/不该派各三条留空由学员从两次实验数据里填，配工具默认倾向校准）。重点改写：`L7P03_OneMoreContext` 从原「结构 A」升格为**全节立论页**（多一个独立 context 的对比图 + 四条推论：收益/代价/铁律/冲突全是它的推论），`L7P13_RedLightHandsOn` 从 5 分钟纸面估算**恢复为 12 分钟动手实测**（微任务 + 自己做/派出去两栏计时对照 + 「过关答案不是派出去也能做，而是三项强收益一项都没命中」），`L7P18_MinimalConfig` 把最小配置阶梯提到主位、异构降为附带，`L7P04_HubAndSpoke` 只留左图并把「它们之间没有连线」讲成能力与边界的同一句话（配学员必问的「那要互相说话呢」→「那是下节课」），`L7P18_ReceiptAndVerifier` 拆成 `L7P16_Receipt`（含坏回执三行反例表）+ `L7P17_IndependentVerify`（三件事对照 + verifier 模板）。Team 相关内容全部摘除，活跃页里只剩 P19 有意的 L8 预告；原 25 页仍完整保留在 `slides/_archive/`，Team 线 9 页等 L8 迁移（`lessons/vibe-coding-master-l7`、`lessons.html`）
- **拆课**：把 Vibe Coding 大师课第七节从「双结构版」（同时讲 Subagent 和 Agent Team）拆成两节——**L7 只讲 Subagent，Agent Team 整体移到新建的 L8**。拆分理由（记在 L7 蓝图 §0.1）：① 两侧无法对称，Team 侧天然多一层（charter / 成员通信 / 对抗设计 / 外部验收），deck 做出来 Team 侧 6 页 vs Subagent 侧 4 页，**视觉上暗示 Team 更重要，而本节核心判断恰恰相反**；② 120 分钟装不下两次实验 + 两套开课门槛，挤压的结果是过度分派红灯从动手实验降级成 5 分钟纸面判断，而那正好是最需要痛感的地方；③ 双结构版必须在实验前讲完决策树，尺子先于撞墙，违反 L4/L5/L6 一贯的「先撞墙，再给尺子」。原 25 页 deck **全部归档**在 `lessons/vibe-coding-master-l7/src/components/slides/_archive/`（一页没删，Team 相关页移交 L8 复用），`App.tsx` 换成重构期占位页并在注释里记录拆课决定与归档位置，`tsconfig.app.json` 排除 `_archive`（`lessons/vibe-coding-master-l7`、`lessons.html`、`CHANGELOG.md`）
- 重写 **L7 蓝图 v1.0（Subagent 单线版）**：主题从「多 Agent 协作」收回「**Subagent — 给 context 分家**」。立论恢复为 v0.2 那句「**子 Agent 不是多一个人手，是多一个独立的 context**」（双结构版把它稀释了），收益/代价/铁律/冲突全部作为它的推论展开；决策卡从两问收回一问，第二问移交 L8；**红灯实验从纸面判断恢复为 12 分钟动手实测**，判断线回到两次实验之后由学员自己的数据长出来；新增 §6.7 最小配置阶梯（1 verifier → 2 → 3，并说清为什么最小那个是 verifier——三项强收益里「独立视角」是唯一一个 1 个成员就能拿满的）、§6.9 按判断密度选模型档、§6.10 异构埋点；120 分钟流程重排（两次实验相邻、判断线后置）；§11 逐页表收敛到 20 页并标注可复用的归档页；§18 附录只留 Subagent 部分并补「模型与力度五个技巧 + 三个坑」（换档不炸缓存 / 别让 model 空着 / 先调力度后调档 / 给搜索型角色设天花板 / 环境变量统一压档；最便宜的档 context 最小、组织 allowlist 静默降级、fork 不是省钱工具）（`lessons/VIBE_CODING_MASTER_L7_BLUEPRINT.md`）
- 新建 **L8 蓝图 v0.1《Agent Team — 从分派到协作》**：开场把 L7 埋的那句「子 Agent 之间没有连线」变成痛点（三份「我这边看起来没问题」= 还是不知道根因）；核心是**对抗辩论**——它治的是**锚定**（单个 Agent 找到一个说得通的解释就停），并点破最容易做错的一步「**对抗 ≠ 分工**」（按模块切拿到的是覆盖，认领假设 + 专职反例拿到的才是收敛；没人有动机推翻别人的团队其实是 Subagent 只是更贵），配门槛的操作化版本「**没有廉价判据时辩论才值**」；含 Team charter 六项、三类关键消息（DISCOVERY/CONFLICT/DECISION）、Lead 收敛责任（任务板完成 ≠ 外部验收完成）、异构只能进 Subagent 的回收；§3.1 预检卡比 L7 多三行**开课门槛**（协作开关 / 怎么确认成型 / 消息看不看得见）；§12 硬要求含三条 🔴（先跑通、定投屏显示模式、课前预批权限）；§15 国内环境的**人肉信使方案**明确标为主路径而非降级；§18 附录含完整设置与生成方法及头号坑「工具会用 Subagent 冒充 Team 而面板上看不出来」。18 页逐页表已定，复用列指向 L7 的 `_archive/`（`lessons/VIBE_CODING_MASTER_L8_BLUEPRINT.md`、`lessons.html`）
- 修正 L6 蓝图 §15 待确认项 7 的下节预告：原写「L7 = Agent Team」是拆课前口径，改为「L7 = Subagent · 给 context 分家；Agent Team 拆到 L8」并注明变更缘由（`lessons/VIBE_CODING_MASTER_L6_BLUEPRINT.md`）
- 新增 Vibe Coding 大师课第七节《多 Agent 协作：Subagent 与 Agent Team 两种结构》网页版讲座 deck：20 张 React SlideEngine slide（P00–P19），按蓝图 v0.4 §11 逐页实现。新增 `TopoDiagram.tsx` 作为全课视觉主角——两张 SVG 通信拓扑图（Hub-and-spoke：成员之间没有连线，分工/补 context/冲突处理全经过主 Agent；Team：成员互通的紫色 mesh + 共享任务板与信箱），P03 两张同屏对比、P04/P05 各自放大讲。主干四段：① 两种结构总览（拓扑图 → 七维并排对照表 → 两问决策树）② 结构 A · Subagent（六格 brief + 坏 brief 现场改写 → Lab A 三路只读调查 → Hub 汇总矩阵 + 四个必答问题）③ 结构 B · Agent Team（Team charter 六项 → Lab B 三个竞争假设 → DISCOVERY/CONFLICT/DECISION 三类关键消息 → 任务板全绿 ≠ 外部验收完成）④ 共同底线（红灯：微任务三结构成本对照 / context 隔离 ≠ workspace 隔离五层矩阵 / 完成回执 + verifier）；P08 能力预检卡单独成页，9 项当天实测 + 三条必须当场明示的产品事实。遵守蓝图 §16.3 数据纪律：deck 上不出现任何参数名、开关字面量、版本号或并发上限，那些留在蓝图 §18 附录 A 的老师备课材料里。P19 按「L7 不是系列收尾」处理，下节预告用 `NEXT_LESSON` 常量控制，主题定了改一行即可（`lessons/vibe-coding-master-l7`、`lessons.html`、`.github/workflows/deploy.yml`）
- 给 Vibe Coding 大师课第七节 deck 补四页操作层（20 页 → 24 页），补上原版只讲判断、不讲「实际要打什么字」的缺口：`L7P08b_ModelChoice`（谁用什么模型——三个默认值陷阱：Subagent 默认跟随主对话 / Teammate 默认**不**跟随 Lead / Teammate 的档在 spawn 时就定死改不了；选档跟「判断密度」走不跟「重要性」走，Verifier 与 Team Lead 判断密集不能省、调查员执行密集便宜档够用；先扫思考力度再动模型档）、`L7P09b_HowToSpawn`（派一个 Subagent——三档调用强制力递增，①点名与②@提及的差别本身就是「我说了 ≠ 它照做了」的教学点；一次性委派 prompt 逐句拆解：边界用否定句显式收窄、证据格式前置否则只能拿到自然语言总结、以及最容易漏的「给『不知道』一个出口，不给出口它就编」）、`L7P12b_HowToSpawnTeam`（开一个 Team——spawn prompt 只有自然语言没有命令；「让它们互相对话、试图推翻彼此的理论」这半句就是 Team 的全部意义，去掉它拿到的是三份互不相干的报告即 Subagent 只是更贵；配开完必验的两个动作防「Subagent 冒充 Team」）、`L7P15b_Heterogeneous`（异构混用——成员只能是同一家的会话，想混只有「包成工具」和「只给 Bash 的包装层」两条路；结构性结论 **异构只能进 Subagent、进不了 Agent Team**，因为成员资格靠共享任务板 + 信箱，外部进程收不到消息也不出现在任务板，永远只能是一根 spoke；真该混的只有 verifier，换模型家族的独立性比换 context 硬；最小成员阶梯 1 verifier → 2 调查+验证 → 3 并行分支，最小那个是 verifier 因为四项强收益里「独立视角」是唯一一个 1 个成员就能拿满的）。四页均遵守蓝图 §16.3 数据纪律：只讲档位与判断线，不出现模型名、价格、版本号或开关字面量。同步更新蓝图 §11 逐页表与 `lessons.html` 卡片（`lessons/vibe-coding-master-l7`、`lessons/VIBE_CODING_MASTER_L7_BLUEPRINT.md`、`lessons.html`）
- 修 Vibe Coding 大师课第七节 deck 的静默裁切：`L7P01` 右栏写死 `height: 400` + 外层 `overflow: hidden`，12 行内容实际需要约 490px，底部被无声裁掉（不报错也不出滚动条）。改为按内容撑开并收紧行距；同时把共享 `ui.tsx` 的 `Inner` 从固定 `height: 85%` 改为 `minHeight: 85% / maxHeight: 94%`，把这类溢出从「静默裁切」变成「向下生长」（`lessons/vibe-coding-master-l7`）
- 给 Vibe Coding 大师课第七节蓝图补 **§18 附录 A：两种结构的设置与生成方法**（v0.3 → v0.4）：§18.1 Subagent 的四种生成方式与优先级、文件格式与教学要用的字段、三档调用方式、启动时 context 里有什么；§18.2 Agent Team 的 12 条（开关是前提、自然语言生成、复用 subagent 定义当 teammate 角色、计划审批、显示模式、任务认领、落盘位置与「怎么证明 team 真成型」、权限弹窗全部冒到 Lead、规模建议、已知限制、以及头号坑「Claude 会用 Subagent 冒充 Team 且面板看不出来」）；§18.3 学员课后自查清单、§18.4 老师开课前必跑的五条验收、§18.5 国内环境没有 Team 结构时的人肉信使降级方案。同步回填：§2 对照表补「写入隔离」「嵌套」两行，§3.1 能力预检卡补两行开课前提，§5 非目标为「默认关闭的结构开关」开唯一例外，§12.1 补三条 🔴 硬要求，§16.2 记入三条产品事实，§17 增补两条待确认项（`lessons/VIBE_CODING_MASTER_L7_BLUEPRINT.md`）

- 扩展 AI 一人创业营 W1 的 Founder Club 前置说明：在 15 周路线页直接列出 W14 融资准备、W15 Traction / Investor 双 Track、毕业后 Intro Desk 与 30 / 60 / 90 天持续运营；新增学院与 Founder Club 分工、双 Track 进入条件、Intro Desk 六步流程及边界页，以及 Salon、Mastermind、Office Hour、互为客户市场和毕业后行动表页，deck 更新为 45 页（`lessons/ai-solo-founder-w1` / `ai-solo-founder-bootcamp`）
- 统一 AI 一人创业营 W1 课程全景中的 W11 正式名称为“Growth Hacking · 增长黑客”，并按 PR #64 补清 AARRR 最大漏水环、推荐循环与一次 10 渠道 launch 的 Phase 2 收官动作（`lessons/ai-solo-founder-w1`）
- 重做 AI 一人创业营 W1 的 Sponsorship SoT 案例左侧：用拟真 Google Drive 路径、搜索框、Word 文档、Excel 表格与图表、PPT 图表缩略图和六份互相冲突的 final 版本，替代纯文件名列表，让版本灾难与右侧唯一当前 SoT 的对比一眼可见（`lessons/ai-solo-founder-w1`）
- 新增 AI 一人创业营 W1 前置“创业营为什么存在”页：明确有无 Idea 都从行动开始、第一周建立公开内容窗口、每周中段互评与真实支持，并把“课程期间真实业务收入覆盖并争取超过学费”写成经营目标而非收益保证；同步把 Phase 2 纠正为 Go To Market，把 AI 视频实操陪跑与小红书图文诊断室分别呈现为独立 90 分钟线上课，补入英文媒体 / Podcast / Founder feature 外联；把 Phase 4 统一为 Founder Club，新增资金形式、投资材料、Data Room、企业实体、股权、IP、合同与治理准备页，并明确专业建议边界（`lessons/ai-solo-founder-w1` / `ai-solo-founder-bootcamp`）
- 增加 AI 一人创业营 W1 的 Beachhead Market 教学：依据 MIT Sloan / Bill Aulet 的 Disciplined Entrepreneurship 框架，把“第一个用户”纠正为一群购买方式、价值判断与口碑网络相近的首个切入市场；同时把 LLM / SoT 页改成大型活动 Sponsorship Deck 的 Google Drive final-final 版本灾难案例，讲清价格、权益、名额、Logo 与联系人只应从当前 SoT 生成（`lessons/ai-solo-founder-w1` / `ai-solo-founder-bootcamp`）
- 调整 AI 一人创业营 W1 叙事顺序：把原本位于课尾的 15 周路线、阶段成果、每周 Skills 与时间投入四页整体移到封面和本节目标之后，让试听学员先看清完整课程安排，再进入创业、SoT 与个人 AI OS 主线（`lessons/ai-solo-founder-w1` / `ai-solo-founder-bootcamp`）
- 扩展 AI 一人创业营 W1 的 SoT 教学段：以“到底哪一份算数”建立需求，再拆解 Single / Source / Truth 三个承诺，新增 LLM 上下文冲突解释，并把 SoT 的客户问题、竞品流程、初步交付、验证动作、证据与版本边界分别映射到对应 AI Skill，让试听学员看到后续 15 周的能力增长路径（`lessons/ai-solo-founder-w1` / `ai-solo-founder-bootcamp`）
- 重做 AI 一人创业营 W1 第 11 页三道硬门槛：以 NOT YET 决策面板和 USER / MONEY / SPEED 三个连续闸门替代横向说明条，补清每道门的可观察过关标准与不过关后的缩小动作（`lessons/ai-solo-founder-w1`）
- 重做 AI 一人创业营 W1 第 9 页 Opportunity Scan：改为“本人提供真实经历 → AI 只追问事实 → 留下 3 个可验证问题”的单向扫描构图，明确 AI 不得发明用户、数据、痛点或付费意愿，并按 4 / 7 / 4 分钟完成课堂练习（`lessons/ai-solo-founder-w1`）
- 重构 AI 一人创业营 W1 为“搭起你的创业 AI OS”：将课程主线调整为理解创业价值交换、建立 Business SoT v0.1、搭建 Founder Workspace 并跑通 Weekly Skill 与 Human Review；Opportunity Card 提前到 SoT 之前，新增 SoT 管理层、个人 AI OS 四层结构、装修服务案例、数据与责任边界，统一 5/3/3/付费证据作业口径，课程全景移入附录，deck 更新为 40 页（`lessons/ai-solo-founder-w1` / `ai-solo-founder-bootcamp`）
- 新增 AI 一人创业营 W1 的 30 分钟机会筛选模型：三个候选机会按痛点、频率、付费、触达、创始人优势、AI 杠杆与 MVP 可实现性评分，再用三个一票否决圈定本周验证方向，deck 更新为 42 页（`lessons/ai-solo-founder-w1` / `ai-solo-founder-bootcamp`）
- 新增 AI 一人创业营 W1 的 30 分钟“创业机会从哪里来”模块：从熟悉行业、反复痛点、人工流程和已有付费四个入口寻找候选问题，并用 Opportunity Scan 圈出一个进入机会卡，deck 更新为 38 页（`lessons/ai-solo-founder-w1` / `ai-solo-founder-bootcamp`）
- 重构 AI 一人创业营 W1 为《Find a Problem Worth Solving》：新增七个创业误区、Canva 与 DoorDash 一手来源案例、六字段 Opportunity Card、问题与方案句式及 5 / 3 / 3 / 付费意愿验证承诺；把机会卡定义为 SoT v0.1，并将 AI OS 降为验证辅助工具，deck 更新为 34 页（`lessons/ai-solo-founder-w1` / `ai-solo-founder-bootcamp`）
- 恢复 AI 一人创业营 W1 的产品验证路径图，作为独立页面与通用生意验证路径并存，讲清 Idea → PoC → MVP → 付费证据 → PMF → Scale，并将 deck 更新为 30 页（`lessons/ai-solo-founder-w1` / `ai-solo-founder-bootcamp`）
- 重做 AI 一人创业营 W1 为 29 页学生讲课版：覆盖产品、公司、专业服务与传统生意，补齐 15 周逐周 Skills、生意验证路径、SoT 项目管理闭环与 4 道现场理解题；删除内部讲师话术，时间投入移到课尾，并把案例 A 改为现有会计服务的经营改造（`lessons/ai-solo-founder-w1` / `ai-solo-founder-bootcamp`）

## 2026-07-30

- 把 Vibe Coding 大师课第六节《Agent》从 130 分钟动手工作坊改版为 **90 分钟诊断课**（Rick：实操时间不够，主要讲会遇到的问题、怎么定位、怎么改）。主干重构为诊断链「① 会遇到的问题 → ② 怎么定位 → ③ 怎么改」：五条跑偏机制从中段素材升格为主干；新增 `L6P02_TodayMap`（三段地图）、`L6P10_FiveDeaths`（五条机制总览）、`L6P16_ThreeQuestions`（定位三问）、`L6P17_LookupTable`（症状 → 机制反查表，学员带走）、`L6P18_ABDemo`（A/B 预录对照，替代原课上实跑）、`L6P19_DiagnosisDrill`（10 分钟诊断单练习，替代长任务实操）、`L6P20_FixOverview`（机制 → 处方一一对应）、`L6P25_FixWriteToDisk`（落盘处方）、`L6P26_FixInterrupt`（打断，合并原两页）；删除 `L6P13_HandsOnA`（后台跑长任务）、`L6P09_ThreeBeatsOfTasking`（被处方段吸收）、原 `L6P22_ABDiagnosis`；交付单/计划先行/可执行验证三页重构为「处方」定位并按新编号重排。deck 24 页 → 28 页，蓝图升 v0.2（含 v0.1→v0.2 改版对照表），RUNSHEET 按新结构全篇重写（含分钟级节奏、逐段讲稿、救场表），同步更新 `lessons.html` 卡片（`lessons/vibe-coding-master-l6`、`lessons/VIBE_CODING_MASTER_L6_BLUEPRINT.md`、`lessons.html`）
- 新增 Vibe Coding 大师课第六节《Agent》网页版讲座 deck：24 张 React SlideEngine slide，讲清 Agent = 模型 + 工具 + 循环、循环的四拍与「它每轮重新读一遍 context 再决定」、核心立论「它没有记忆只有 context」（并把前五节所有 SoT 重新解释成 context 治理，作为系列收束页）、交任务三拍（计划 → 执行 → 验证）与铁律「它说完成了不算完成」、五条长任务跑偏机制（context 稀释 / 压缩丢细节 / 错误累积 / 目标漂移 / 进度幻觉，每条配学员认得出的症状）、该打断的三个信号与打断后怎么给新 context，以及 A/B 红灯实验（裸交 vs 任务交付单，过关标准是能指认跑偏机制）；新增 `MechPage.tsx` 作为五条机制页的共用版式；配 `VIBE_CODING_MASTER_L6_BLUEPRINT.md`（内容 SoT）+ `RUNSHEET.md`（含分钟级节奏、十段逐字讲稿、救场降级表），登记到 `lessons.html`（尚未接入 `ai-builder/outline.json`，待 bootcamp-sync；PRD.md 待补）（`lessons/vibe-coding-master-l6`、`lessons.html`）
- 新增 Vibe Coding 大师课第六、七节课程蓝图：L6《Agent —— 原理与驾驭长任务》与 L7《Agent Team —— 从一个 context 到一支队伍》。两节是「诊断 → 解法」关系：L6 诊断出 context 稀释 / 压缩丢细节 / 错误累积，L7 的 context 隔离正好治这三条；系列主线因此走完三步（L1–L5 往 context 里放对的东西 → L6 看懂 context 怎么被消耗 → L7 给 context 分家）。原 L6《从静态到动态 / Auth + Database》蓝图按 Rick 决定保持删除，内容留在 git 历史（`lessons/VIBE_CODING_MASTER_L6_BLUEPRINT.md`、`lessons/VIBE_CODING_MASTER_L7_BLUEPRINT.md`）

## 2026-07-29

- 将 CCAR-F YouTube 封面升级为固定 JR Academy 女性虚拟讲师版本，保留原 `v1` 并在发布 SoT 增加人物母图与身份一致性检查（`cca-f-cert-pack/video-ad-remotion-15s`、`cca-f-cert-pack/public/assets`）

## 2026-07-28

- 新增 CCAR-F 6 分 19 秒 YouTube 完整指南：用 12 个信息场景讲清考试结构、五大领域、16 节课程、30 项能力要求、近 480 道原创题、双模式模考、原创场景题和两周计划；补齐 Amy 配音、真实 Demo Exam 操作、配乐、字幕、逐字稿、image model 封面、联系表与 1080p 母版（`cca-f-cert-pack/video-ad-remotion-15s`、`cca-f-cert-pack/public/assets`）

## 2026-07-24

- 把 Vibe Coding 大师课 L5《Skills》deck 里所有"用本仓库 `.claude/skills/`（`talk-deck`/`xhs-poster`/其余 14 个 Skill）当教材"的例子，全部换成 Anthropic 官方文档（`code.claude.com/docs/en/skills`、`platform.claude.com/.../agent-skills/overview`）原文给出的真实例子：`L5P05_RealSkillTeardown`（summarize-changes/pdf-processing 的 frontmatter）、`L5P06_SkillMdStructure`（fix-issue + argument-hint、pdf-processing 的真实目录树）、`L5P09_MetaExample`（原"这套课的 deck 就是 talk-deck 做的"改为官方真实功能 `/run-skill-generator`——专门生成别的 Skill 的 Skill）、`L5P16_SkillLibraryGrows`（原本仓库 14 个 Skill 列表改为 Claude Code 9 个真实 bundled skill + 官方开源 `github.com/anthropics/skills` 仓库 + 插件市场）；同步重写 PRD.md 核心教学决策/数据纪律、RUNSHEET.md 全篇讲稿与 附一、`lessons.html` 卡片描述，课程内容与本课程仓库解耦（`lessons/vibe-coding-master-l5`、`lessons.html`）

- 给 Vibe Coding 大师课 L5《Skills》deck 的 `L5P06_SkillMdStructure` 把「支持文件」从笼统的"模板/脚本"拆成官方三类（Instructions 参考文档 / Code 脚本，代码不进 context 只有运行结果进 / Resources 素材模板示例），并补上通用目录树示意（不假称本仓库有真实案例）；RUNSHEET.md 同步展开三类讲法，并新增"有没有 YAML frontmatter，Level 1 token 上限是否一样"的澄清（结论：上限一样，都封顶在官方 1536 字符的 skill 列表预算里，差的是匹配精度不是 token），同步更新 PRD.md 逐页 spec 与数据纪律，并顺带把此前"career-bootcamp 等三个是旧格式"的不准确措辞改成"没写 frontmatter，退到正文首段当 description，是官方支持的合法简化写法"（`lessons/vibe-coding-master-l5`）

- 核对 Vibe Coding 大师课 L5《Skills》RUNSHEET.md 里渐进式披露/Project vs Personal Skill 的讲法与 Anthropic 官方文档（`code.claude.com/docs/en/skills`、`platform.claude.com/.../agent-skills/overview`）一致，补上官方给的精确 token 数字（Level 1 ~100 token/skill、Level 2 <5k token、Level 3 按需 0 token）与来源引用，并如实说明官方其实还有 Enterprise/Plugin 两层（今晚课程只讲对个人/小团队最常用的 Project/Personal 两层）（`lessons/vibe-coding-master-l5/RUNSHEET.md`）
- 给 Vibe Coding 大师课 L5《Skills》RUNSHEET.md 补充 Project Skill（`.claude/skills/`，随项目 git 共享）vs Global/个人 Skill（`~/.claude/skills/`，跟着用户走）的区别与设置方法，讲稿追加到 §4（拆真实 Skill）和 §6（落地前先定位置），并在附一加一条对应降级预案；只改 RUNSHEET.md 讲稿，不涉及 deck slide（`lessons/vibe-coding-master-l5/RUNSHEET.md`）

- 给 Vibe Coding 大师课 L5《Skills》deck 扩展 SKILL.md 组成格式并新增渐进式披露原理页：`L5P06_SkillMdStructure` 补上 `argument-hint`（本仓库 14 个 Skill 里 11 个真实在用）+ 支持文件说明，`L5P06b_ProgressiveDisclosure`（新增）讲三层加载模型（常驻 description / 触发时读正文 / 按需读支持文件）及 Skill 好处（可复用/一致性/高效/团队共享/可版本管理）；deck 由 22 页扩到 23 页，同步更新 `PRD.md`/`RUNSHEET.md`/`lessons.html`，并把 `L5P17b_DomesticAlternatives` 里的模型名同步更正为 Kimi K3（`lessons/vibe-coding-master-l5`、`lessons.html`）
- 给 Vibe Coding 大师课 L5《Skills》RUNSHEET.md 的「附一：现场卡住了怎么降级」从 6 条扩到 14 条，覆盖新增章节（prompt 原理页、国内替代方案）的降级预案，并按优先级给出时间不够时的取舍顺序（`lessons/vibe-coding-master-l5/RUNSHEET.md`）
- 给 Vibe Coding 大师课 L5《Skills》deck 加两页实战向内容：`L5P11b_PromptAnatomy` 逐句拆解投屏 prompt 为什么这样组词（上下文先行/产出形态先定/结构化字段拆开要/检查点前置），`L5P17b_DomesticAlternatives` 讲国内用不了 Claude Code 时的三条退而求其次路线及生态差距；deck 由 20 页扩到 22 页，同步更新 `PRD.md`/`RUNSHEET.md`/`lessons.html`（`lessons/vibe-coding-master-l5`、`lessons.html`）

## 2026-07-22

- 重做 CCAR-F 90 秒 YouTube 缩略图：改用图片模型完成图文一体设计，以陌生观众可直接理解的“Claude 架构师证书”为最大标题，并逐字校验中文与技术词（`cca-f-cert-pack/public/assets`）
- 新增 CCAR-F 90 秒 YouTube 干货型横屏视频：用原创退款场景讲解 prompt、PreToolUse 与重试的架构判断，复用真实题库和双模式模考录屏，补齐 Amy 配音、字幕、逐字稿、封面、联系表及发布规格验收（`cca-f-cert-pack/video-ad-remotion-15s`）
- 新增 Vibe Coding 大师课第五节《Skills》网页版讲座 deck：20 张 React SlideEngine slide，讲清 Skill 是什么、与一次性 prompt/rules 的区别、该不该做成 Skill 的判断线、`description` 触发命门、拆解本仓库真实 `talk-deck`/`xhs-poster` Skill，并带学员动手写一个 Skill、调用、迭代；配 `PRD.md` + `RUNSHEET.md`，登记到 `lessons.html`（尚未接入 `ai-builder/outline.json`，待 bootcamp-sync）（`lessons/vibe-coding-master-l5`、`lessons.html`）

## 2026-07-21

- 发布并绑定 CCDV-F 第 7–10 章重制 Production Release：70/70 张签名缩略图返回图片，140/140 段音频支持 `206 audio/mpeg` 分段播放，课程登记同步改为已发布（`lessons/ccdv-f-{prompt-context-engineering,security-safety,tools-mcps,exam-prep}`、`lessons.html`）
- 重做 CCDV-F 第 7–10 章完整配音：将 140 段旧版 Eleven v3 + 1.18 倍后处理替换为 Amy Multilingual v2、0.92 语速、固定 seed、上下文衔接且保留自然停顿；补齐 70 张同 Release 缩略图，并增加逐文件编码、时长、声线配置和五视口固定画布闸门（`lessons/ccdv-f-{prompt-context-engineering,security-safety,tools-mcps,exam-prep}`）
- 修复 CCDV-F Claude Code 云端固定画布 QA 在切换 Slide 后未等待新增中文字形加载的问题，避免 `settings-precedence` 标题被误判为跨视口重排（`lessons/ccdv-f-claude-code`）
- 修复 CCDV-F 第 2–6 章 Production Manifest 缺少 `thumbnailUrl` 的问题，为 77 张 Slide 接入同 Release 缩略图并增加构建文件存在性闸门（`lessons/ccdv-f-{agents-workflows,applications-integration,claude-code,eval-testing-debugging,model-selection-optimization}`）
- 修复 CCDV-F 第六课第一页权重条的双重边框与标题压线排版，并增加标题和轨道不得重叠的视觉 QA 闸门（`lessons/ccdv-f-model-selection-optimization`）

## 2026-07-20

- 修复 CCDV-F 第五课第 4 页中 429、500、529 HTTP 状态码的逐位数字朗读，并增加单段语音重生成入口 (`lessons/ccdv-f-eval-testing-debugging`)
- 配置 Classroom Deck 发布 Runner 安装 ffmpeg/ffprobe，使配音时长、编码规格与语速闸门在 CI 中可执行（`.github/workflows/publish-classroom-deck.yml`）
- 修复 CCDV-F 第一章配音过快与分段声线漂移：移除 1.18 倍速和全段静音裁剪，改用 Amy Multilingual v2、0.92 速度、固定 seed 与上下文衔接，重生成 41 段 15:34 配音并新增语速/声线配置闸门（`lessons/ccdv-f-exam-overview-pilot`）
- 发布 CCDV-F 十章 React Classroom Production Release 并绑定生产章节，补全线上登记；移除第一章页脚的本地试验标签（`lessons/ccdv-f-*`、`lessons.html`）
- 修复 CCDV-F 第四章 Claude Code 云端 QA 的字体加载竞态，在建立布局基线前等待 `document.fonts.ready`，并在失败时输出具体重排明细（`lessons/ccdv-f-claude-code`）

## 2026-07-19

- 更新 CCDV-F 第六至第十章的课程登记为 UAT Draft 已发布，保持 Production 未绑定（`lessons.html`）
- 新增 CCDV-F 第十章 Exam Prep 的 18 张内容驱动 React Slide、36 段 Amy 配音、18 张缩略图与 Classroom Bridge；完成 18 页 × 5 容器共 90 项固定 16:9 QA，作为独立 UAT Draft 发布候选，不绑定生产课程（`lessons/ccdv-f-exam-prep`）
- 新增 CCDV-F 第九章 Tools and MCPs 的 18 张内容驱动 React Slide、36 段 Amy 配音、18 张缩略图与 Classroom Bridge；完成 18 页 × 5 容器共 90 项固定 16:9 QA，作为独立 UAT Draft 发布候选，不绑定生产课程（`lessons/ccdv-f-tools-mcps`）
- 新增 CCDV-F 第八章 Security and Safety 的 16 张内容驱动 React Slide、32 段 Amy 配音、16 张缩略图与 Classroom Bridge；完成 16 页 × 5 容器共 80 项固定 16:9 QA，作为独立 UAT Draft 发布候选，不绑定生产课程（`lessons/ccdv-f-security-safety`）
- 新增 CCDV-F 第七章 Prompt and Context Engineering 的 18 张内容驱动 React Slide、36 段 Amy 配音、18 张缩略图与 Classroom Bridge；完成 18 页 × 5 容器共 90 项固定 16:9 QA，作为独立 UAT Draft 发布候选，不绑定生产课程（`lessons/ccdv-f-prompt-context-engineering`）
- 修复 CCDV-F 第六章云端 QA 的字体加载竞态，在建立首个布局基线前等待 `document.fonts.ready`，避免 CI 使用 fallback 字体后切换造成伪 reflow（`lessons/ccdv-f-model-selection-optimization`）
- 新增 CCDV-F 第六章 Model Selection and Optimization 的 18 张内容驱动 React Slide、38 段 Amy 配音、18 张缩略图与 Classroom Bridge；完成 18 页 × 5 容器共 90 项固定 16:9 QA，作为独立 UAT Draft 发布候选，不绑定生产课程（`lessons/ccdv-f-model-selection-optimization`）
- 新增 CCDV-F 第五章 Eval, Testing, and Debugging 的 13 张内容驱动 React Slide、28 段 Amy 配音、13 张缩略图与 Classroom Bridge；完成 13 页 × 5 容器共 65 项固定 16:9 QA，作为独立 UAT Draft 发布候选，不绑定生产课程（`lessons/ccdv-f-eval-testing-debugging`）
- 新增 CCDV-F 第四章 Claude Code 的 12 张内容驱动 React Slide、25 段 Amy 配音、12 张缩略图与 Classroom Bridge；完成 12 页 × 5 容器共 60 项固定 16:9 QA，作为独立 UAT Draft 发布候选，不绑定生产课程（`lessons/ccdv-f-claude-code`）
- 新增 CCDV-F 第三章 Applications and Integration 的 18 张内容驱动 React Slide、43 段 Amy 配音、18 张缩略图与 Classroom Bridge；完成 18 页 × 5 容器共 90 项固定 16:9 QA，作为独立 UAT Draft 发布候选，不绑定生产课程（`lessons/ccdv-f-applications-integration`）
- 新增 CCDV-F 第二章 Agents and Workflows 的 16 张内容驱动 React Slide、39 段 Amy 配音、16 张缩略图与 Classroom Bridge；完成 16 页 × 5 容器共 80 项固定 16:9 QA，作为独立 UAT Draft 发布候选，不绑定生产课程（`lessons/ccdv-f-agents-workflows`）
- 新增 CCDV-F 第一章 15 张内容驱动 React Slide、41 段 Amy 完整配音、真实 Classroom Bridge 自动翻页和逐段审核播放器，不上传、不绑定生产（`lessons/ccdv-f-exam-overview-pilot`）
- 重做 CCDV-F 第一章视觉为用户确认的 JR Course Studio 演播室语言：暖灰渐变外场、官方 Logo 顶栏、独立圆角白色教学主板、克制硬阴影和内容驱动版式；重生成 15 张缩略图，并通过 15 页 × 5 容器的 75 项固定 16:9 QA（`lessons/ccdv-f-exam-overview-pilot`）
- 修复独立 Classroom Deck CI/CD：把 MP3 上传到按 `deckId/releaseId` 隔离的 UAT/Production 专用音频桶，上传后校验对象数量与 206 Range，并让 narration、音频、缩略图和发布脚本变更都能触发 changed-deck 工作流（`.github/workflows/publish-classroom-deck.yml`）
- 修复 Classroom 发布角色无 `s3:ListBucket` 时的音频发布校验，改为逐个对象验证 `Content-Type` 与不可变缓存头，保持最小权限部署（`.github/workflows/publish-classroom-deck.yml`）

## 2026-07-17

- 更新 CCDV-F 第一张 Classroom Deck 的 UAT 音频地址、发布工作流和 Release Candidate 登记（`lessons/ccdv-f-exam-overview-pilot`）

## 2026-09-14 · Curriculum domain

- 更新课程资料、索引和发布模板的 curriculum 绝对链接为 jracademy.ai，增加上传前域名检查；保留原路径和非 curriculum 服务地址。

## 2026-10-18 · 发布Lightman SEO/GEO课程

- 发布81页Talk Deck、五段真实案例试看、五张内容图与完整工作材料；课程目录优先链接完整试看。
- 课程时间为10/25周日，布里斯班13:30、悉尼14:30，四小时线上；早鸟179至10/20 23:59，10/21起229。
- 仅通过GitHub Actions既有云端runner发布本课和课程目录，不带入其他本地改动。视频等待真人录音。

- 发布回读补充：公开浏览器从课程目录进入试看、五案例/图片和原81页课件已核验；目录标记已部署。云端回读使用不可变版本回执、跟随重定向与有界重试。


## 2026-10-25 SEO / GEO classroom release

- Publish 85-slide classroom revision with standalone paper analogy, Moz DA/PA, author E-E-A-T and Personal Brand; expand title/meta/schema, site structure and performance examples.
- Update course catalog and scoped cloud release assertions.
# 2026-10-29 · 创业财税与合规进阶课 Talk Deck 重构

- 将 30 页整页图片渲染改为可编辑的 React 文字、卡片与章节布局。
- 修复右上角 JR Academy Logo：纳入 Vite hashed asset，并为深色页增加可见底托。
- 完成封面、高密度内容页、章节页与末页的本地浏览器验收。

## 2026-10-30 · Codex 联名课程发布

- 增加混沌澳洲 × 匠人学院联名课程介绍、24 页课件与完整教学案例；接入既有云端 Ubuntu Actions 构建发布，保持 noindex 与无统计。

- 修复订单报告与生成器缺少标准 HTML head 的问题，课内全部 57 份材料通过统一 noindex 校验；首轮云端构建通过，发布被此项检查停止，修复后重新发布。

## 2026-10-30 · Codex 联名课程资料更新

- 更新混沌澳洲联名页：清理展示标签、采用宽时间段，新增三条工作流动画、图像模型素材及六份同页发票预览。澳洲发票统一AUD、Tax Invoice、ABN格式、GST10%及含税/未税核对；同步可下载输入、任务和台账。保留课程目录与既有URL；本次仅合入main并推送，使用既有skip-ci机制，不部署、不触发CI。


## 2026-12-11 — AI Engineer English employer training outline

Added 18-page Talk Deck 3D for training reimbursement review, using the English cohort curriculum. Includes ten phases, project outputs, delivery scope and suggested workplace transfer. Local preview and PDF; no production publication.


## 2026-12-11 — AI Engineer employer outline published

Published the 18-page English employer training outline and same-HTML PDF at https://jracademy.ai/curriculum/lessons/ai-engineer-employer-training-en/. Verified live Chrome rendering, navigation and the 18-page PDF. Updated the lesson catalog to Published and added a direct PDF link.
