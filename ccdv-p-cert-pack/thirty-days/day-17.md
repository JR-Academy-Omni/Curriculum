# Day 17 · 先止血，再变成回归用例

| 项 | 内容 |
|---|---|
| 阶段 | 第 16–20 天 · 出事怎么查，质量怎么量 |
| 考纲 | 域 4 Advanced Debugging and Incident Response（10%）· 考点 4.2 Incident Response and Learning Loops |
| 学完能做到 | 定级、指定指挥、用事先演练过的开关缓解、保留现场、按时沟通；安全类事故多做几步；复盘的三条学习闭环 |
| 今天的小练习 | 一页复盘：同一次发布同时引入截断和 429 |
| 讲课时长 | 约 15 分钟 |
| 老师 | 小飞老师 |
| 底稿 | public/outline.json L11（4.2 Incident Response and Learning Loops） |

## 旁白剧本

### 开场 · welcome

**welcome-01 · 接上昨天**
昨天我们学了怎么查：八层地图，五步诊断。今天接着讲域 4 的第二个考点，Incident Response and Learning Loops。昨天的问题是「哪里坏了」，今天的问题是另一个：线上正在冒烟，你手上有五分钟，先做什么？

**welcome-02 · 今天做完手里有什么**
今天做完，你会有一份事故响应的顺序单，一份复盘的四段结构，还有一条我特别想让你带走的东西，叫学习闭环。小练习是写一页完整的复盘，场景是同一次发布里，同时带出了回复被截断和 429 两个现象。写完你会发现，这一页纸其实就是考试里这类题的标准答案骨架。

### 讲解 · idea — 先恢复服务，再弄明白为什么

**idea-01 · 优先级只有一句话**
事故响应的优先级，先恢复服务，其次才是搞清楚为什么。这句话听着理所当然，真到现场却最容易反着来。半夜告警响了，工程师的本能是打开日志，开始破案。破案很有成就感，可是客户还在那边收着坏掉的回复。

所以第一件事是止血。假设你们的工单助手每分钟要处理几十条工单，那么多花十分钟找原因，就是几百位客户多收了十分钟的坏回复。查原因这件事，等血止住了，有的是时间。

**idea-02 · 一个常见的误解**
有人会问：先止血，是不是就不用想原因了？不是。止血的时候你手里也在收集线索，比如是哪次发布之后开始的，影响了哪一类请求。区别只在于，不让「想明白」挡在「先恢复」前面。你可以把这当成一个分工：一部分人负责让用户马上好起来，另一部分人负责把现场留好。两件事同时进行，但优先级清楚，先让用户好起来。

**idea-03 · 响应的五件事**
底稿把事故中要做的事拆成五件。我按它们真实发生的顺序讲。

第一件，确认和定级。影响多少用户？是整个不可用，还是质量下降？有没有安全或者数据方面的影响？这三个问题的答案，决定你叫多少人起床，决定你要不要通知客户。

第二件，指定一个指挥的人。一个人负责协调和对外沟通，其他人负责排查。没有指挥的事故，会出现什么？三个人同时改配置。你改了温度，他回滚了提示词，她又重启了工具服务，最后谁也说不清是哪一下起了作用。

第三件，缓解。手头应该有一组事先准备好、事先演练过的开关：回滚到上一个提示词或者模型版本；关掉某个功能，或者某个工具；切到备用路径；把高风险动作改成需要人工批准；对某个租户限流。能回滚就先回滚，别在线上边猜边修。

第四件，保留现场。回滚之前，先确保相关的 trace、日志、配置快照都留下来了。回滚一按，现场就变了，你再想复现问题，就难了。

第五件，沟通。按固定的间隔更新状态，说清楚影响范围，说清楚当前在做什么。哪怕没有新进展，也要说「没有新进展，下次更新是半小时后」。沉默比坏消息更让人焦虑。想象一下，客服主管每隔十分钟就来问一次「好了吗」，如果你们早就约好每半小时发一次状态，他就不必问，你们也不必被打断。

**idea-04 · 安全类事故，多几步**
有一类事故，是上面五件事之外还要多做的：安全类。比如疑似被提示注入以后外发了数据，或者密钥泄露了。多出来的几步是：立即撤销并轮换相关凭据；冻结受影响的 agent 的写权限；保留审计日志；按规定通知相关方。

注意顺序：凭据先撤销再说，不是先调查清楚是谁偷的。因为每多留一分钟，凭据就多一分钟能被用。

**idea-05 · 事故之后：复盘追的是系统，不是人**
事故平息了，很多团队就翻篇了。可复盘才是这个考点真正的重头戏。复盘不追究个人，追究的是系统为什么允许这件事发生。一个人写错了一行，系统为什么没拦住？

一份有用的复盘有四段。

第一段，时间线：什么时候开始，什么时候被发现，怎么被发现的，是告警还是用户投诉，什么时候缓解。

第二段，根因和促成因素：技术上的原因，以及为什么没被更早拦住。

第三段，影响：多少请求，多少用户，多少钱。

第四段，行动项：每一条有负责人，有期限。没有负责人的行动项，等于没写。再补一句：写影响的时候，别只写「很多」。写多少请求、多少用户、多少钱，哪怕只是一个粗略的区间，也比一个形容词有用。

**idea-06 · LLM 系统的三条学习闭环**
对 LLM 系统，行动项里几乎总该有三条，它们合起来叫学习闭环。

第一条，把事故变成评估用例。出问题的那批输入，脱敏以后加进回归评估集。以后任何改动要上线，都得先过这一关。同一个坑，不会掉两次。

第二条，把发现手段补上。如果是用户先发现的，说明你缺一个指标，或者缺一条告警，补上。

第三条，把缓解手段补上。如果回滚花了一个小时，说明缺一个开关。去做出来，并且演练它。开关不演练，和没有差不多：真到半夜，没人记得它在哪、怎么用、用了会不会连累别的功能。

你可以这样记：评估用例管「以后不再发」，告警管「以后更早知道」，开关管「以后更快好转」。三条各管一个方向。

### 课堂提问 · check

**check-01 · 考考你**
做一道题。假设你们组的工单助手，一个租户的客服主管发消息说：昨晚开始，助手往外发的回复里，有一段看起来像是别的租户的订单信息。你们怀疑是被提示注入了，数据可能已经外发。值班的人有三个，现在是凌晨两点，没有人指定谁来指挥。你选一个，最先做的事是什么？

> **Question.** At 2 a.m. a customer reports that the ticket assistant sent a reply containing another tenant's order details. The team suspects prompt injection and possible data exfiltration. Three engineers are on call and none has been named incident lead. Which action should come first?
> A. Have all three engineers start reading logs in parallel to find the root cause quickly.
> B. Name one incident lead, then revoke and rotate the affected credentials and freeze the agent's write permissions while preserving audit logs.
> C. Wait until morning, write a full post-incident review, and then decide on the credentials.
> D. Add a sentence to the system prompt telling the model never to reveal other tenants' data.

**check-02 · 揭晓**
选 B。这是安全类事故，不只是质量事故。先指定一个指挥，避免三个人同时乱改配置，然后立即撤销和轮换凭据，冻结这个 agent 的写权限，同时把审计日志保留下来。

A 看着很勤奋，其实是加大了人手却没有指挥，也没动凭据，每多一分钟，风险就多一分钟。C 是事后补救：复盘当然要写，可它在最后，不在最先。D 是没对准问题，提示词里加一句话挡不住已经泄露的凭据，也不能撤回已经发出去的数据。事故里最先做的，是把能继续造成伤害的路堵上。

### 老师演示 · demo

**demo-01 · 把一页复盘的骨架搭出来**
我们用今天的练习场景，当着你的面搭一遍骨架。场景是这样的：周二 14:00 发布了一版。这一版里，系统提示加了一个「当前时间」字段，同时把 max_tokens 从 4096 调到了 2048。15:30 起用户投诉回复不完整。16:10 开始出现 429。

第一步，先把时间线摆出来，只写事实。

| 时间 | 事件 |
|---|---|
| 周二 14:00 | 发布：系统提示加「当前时间」，max_tokens 4096 调到 2048 |
| 周二 15:30 | 用户投诉回复不完整 |
| 周二 16:10 | 开始出现 429 |

数一下，从发布到第一个用户投诉，过了 90 分钟。从发布到 429 出现，是 130 分钟。这两个数字本身就是复盘里的结论：发现靠的是用户，不是告警。这直接导出一条行动项：补指标。

第二步，两个现象，各自的根因。回复不完整，对上昨天的脸谱，是截断：max_tokens 从 4096 砍到 2048，长一点的回复就被拦腰截断。429，对上缓存失效引发限流：系统提示里加了一个会变的时间字段，缓存前缀每次都不一样，命中率归零，输入 token 的计量上去，撞上限流。

第三步，为什么这两个会被同一次发布同时带进来？这里是复盘里最有价值的一问。技术上两件事互不相干。但它们落在同一个版本里，同一天上线。这很可能说明，没有人把这两处改动拆开审，也没有一道发布前的评估，去检查「回复完整度」和「缓存命中率」。写复盘的时候，这一句要写成待核实的判断，再去翻发布单和评审记录确认。这就是促成因素：不是谁写错了，是流程允许了。

第四步，最快的缓解动作。把这次发布整体回滚，一个动作同时解除两个问题。回滚之前先把当时的 trace 和配置快照留下来。如果你的系统里有「回退到上一个提示词版本」的开关，这就是它派上用场的时候。

第五步，行动项。评估用例：把被截断的那批输入加进回归集，并且加一条检查，回复必须是完整结束，stop_reason 不能是 max_tokens。告警：给 stop_reason 里 max_tokens 的占比和缓存命中率各设一条告警，别再等用户来告诉你。流程：改提示词和改上限必须分开发布，或者至少分开审，发布前跑评估。

顺手再算一笔。假设你们每天有两万条回复，其中长一点的占一成，那么被截断的风险就集中在两千条上。这只是个假设的算术，目的是提醒你，复盘里的「影响」要尽量算成数字，而不是「部分用户」。

最后补一句诚实的话。「429 为什么比发布晚了 40 分钟才出现」，我们手上的资料没有给出这一段的原因，所以复盘里把它列成待查问题，写明负责人和期限，不编一个听起来合理的解释。

### 你来做 · practice

**practice-01 · 写这一页复盘**
轮到你了。上面我搭的是骨架，你来把它写成一页完整的复盘。写之前，先把你要回答的五个问题抄在页首：时间线，两个现象的根因，为什么同一次发布带出两个现象，最快的缓解动作，三条行动项。

> **任务**：按今天的场景写一页复盘。场景：周二 14:00 发布，系统提示新增「当前时间」字段，同时 max_tokens 从 4096 调到 2048；15:30 起用户投诉回复不完整；16:10 起出现 429。
> **交付**：一页纸，包含时间线、两个现象各自的根因、为什么被同一次发布同时引入、当时最快的缓解动作、三条行动项（评估用例、告警、流程），每条行动项有负责人和期限的位置。
> **检查**：
> - [ ] 时间线只写事实，写出了「发现靠用户投诉」这一点
> - [ ] 两个根因分开写，没有写成「提示词有问题」一句话带过
> - [ ] 缓解动作写了「回滚前先保留现场」
> - [ ] 三条行动项分别对应评估用例、发现手段、缓解或流程，每条有负责人和期限

**practice-02 · 给自己的系统打个分**
再花两分钟，拿你们组真实的系统对一下今天的五件事：有没有指挥的人，有没有回滚开关，开关最近演练过没有。写下一个你们最缺的，把它记成一条真正的行动项。

### 常见的坑 · verify

**verify-01 · 在线上边猜边修**
这里很多人会卡住。看到问题就想马上找到原因，于是在线上一个一个试。结果是现场被改得乱七八糟，原因反而更难找。能回滚就先回滚，原因回头在隔离环境里查。

**verify-02 · 复盘写成追责会**
这里的场景你大概率会遇到：事故刚过，大家情绪都紧，复盘一开口就是「是谁改的」。
复盘里写「某某没有仔细检查」，下次大家就会选择不说。写成「评审流程没有要求检查缓存命中率」，才是系统问题，才能产出行动项。追究的是系统为什么允许，不是谁犯的错。

**verify-03 · 行动项没人认领**
这一条看着最不起眼，却最常见。
复盘会上大家点头，说「要补告警」，散会就没人管了。每条行动项要有负责人，要有期限。三条学习闭环里，只要有一条没落地，同样的事故就有机会再来一次。

### 小结 · wrap

**wrap-01 · 今天就记住这几句**
第一句，先恢复服务，其次才是搞清楚为什么。第二句，事故响应五件事：定级、指挥、缓解、保留现场、沟通。第三句，安全类事故多几步：撤销轮换凭据、冻结写权限、保留审计日志、通知相关方。第四句，复盘四段：时间线、根因和促成因素、影响、行动项。第五句，三条学习闭环：评估用例、发现手段、缓解手段。

**wrap-02 · 明天见**
域 4 到这里讲完了。明天开始是域 5，Evaluation Engineering and Quality Assurance，官方权重 12%，一共三天。Day 18 的主题是：评估要能拦住坏发布。今天复盘里那条「把事故变成评估用例」，明天我们就讲这个评估集怎么建、怎么当门禁。

## 课后小测

**Q1.** During an incident, a team lead wants to roll back the latest prompt change, but the relevant traces and configuration snapshots have not been saved yet. What should happen first?

A. Roll back immediately and rely on memory to reconstruct the state later
B. Save the relevant traces, logs, and configuration snapshots, then roll back
C. Delay the rollback until the root cause is confirmed in production
D. Ask every on-call engineer to edit the configuration so the fix lands faster

- Answer: B
- Explanation: Mitigation should be fast, but evidence needs to be preserved before the rollback changes the system. Rolling back first loses the state needed for the review, waiting for the root cause prolongs the impact, and having several people change configuration at once is the situation an incident lead is named to prevent.
- 解析：缓解要快，但回滚会改变系统状态，所以先保留证据。先回滚会丢掉复盘需要的现场；等根因确认再回滚会拖长影响；多人同时改配置，正是要指定指挥来避免的局面。

**Q2.** A post-incident review lists the following action items. Which one is the weakest as a learning-loop action?

A. Add the truncated inputs to the regression evaluation set before the next release
B. Add an alert on the share of responses ending with stop_reason max_tokens
C. Remind engineers to be more careful when changing prompts
D. Build and rehearse a one-click switch that restores the previous prompt version

- Answer: C
- Explanation: A, B, and D map to the three learning-loop actions: an evaluation case, a detection method, and a mitigation method. C blames individual attention instead of changing the system, has no owner or deadline, and cannot be checked.
- 解析：A、B、D 分别对应评估用例、发现手段、缓解手段三条学习闭环。C 把原因归结为个人注意力，没有改变系统，没有负责人和期限，也无法检查。

**Q3.** Which TWO actions are specific to a security incident, such as suspected data exfiltration after prompt injection? Select two.

A. Revoke and rotate the affected credentials
B. Post status updates at fixed intervals
C. Freeze the write permissions of the affected agent
D. Name one incident lead
E. Write the review with a timeline

- Answer: A, C
- Explanation: Revoking credentials and freezing the agent's write permissions are the extra steps for security incidents. Fixed-interval updates, a single incident lead, and a timeline in the review apply to every incident, not just security ones.
- 解析：撤销并轮换凭据、冻结受影响 agent 的写权限，是安全类事故额外要做的步骤。固定间隔更新状态、指定一个指挥、复盘里写时间线，是所有事故都要做的。

---

## 今天配套的官方内容

1. **视频 · Hill climbing with Claude Code**（Anthropic 官方 YouTube，全长 5:58）
   - 看哪段：全片
   - 为什么看：坏例变成用例，分数一次往上爬一点。顺便提醒你五个会让分数骗人的坑。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/rjI-Xieb9v8>，原视频：<https://www.youtube.com/watch?v=rjI-Xieb9v8>

2. **官方 Notebook · The SRE Incident Response Agent**（anthropics/claude-cookbooks，MIT 许可，预留 15 分钟）
   - 看哪里：「Step 5: Safety Hooks — Guardrails on Write Operations」
   - 为什么看：事故里让 agent 动手前，先看它的护栏怎么装。
   - 打开方式：文件较大，直接在 GitHub 上看：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/claude_agent_sdk/03_The_site_reliability_agent.ipynb>
