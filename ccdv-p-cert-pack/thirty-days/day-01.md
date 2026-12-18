# Day 01 · 这张证考的是「上线以后」

| 项 | 内容 |
|---|---|
| 阶段 | 第 1–5 天 · 看清这张证，开始拆 agent |
| 考纲 | 全景：CCDV-P 的定位、考试形式、计分规则 |
| 学完能做到 | 说清 CCDV-P 和 CCDV-F 差在哪；说清 70 题（60 计分 + 10 不计分且不标明）、120 分钟、720 量表分及格、成绩单各域百分比只作诊断 |
| 今天的小练习 | 25 个考点自评表：每条标「线上做过 / 读过没做过 / 没接触过」，圈出最弱的两个域 |
| 讲课时长 | 约 15 分钟 |
| 老师 | 小飞老师 |
| 底稿 | public/outline.json L01、L02（考试形式、720 分、不计分题部分） |

## 旁白剧本

### 开场 · welcome

**welcome-01 · 这 30 天怎么学**

你好，我是小飞老师。接下来 30 天，我陪你把 Claude Certified Developer – Professional，也就是 CCDV-P，一天一天拆开。先把规矩说清楚。每天一节，大约 15 分钟。听完讲解，你动手做一个当天就能做完的小练习：一张表，一份配置，或者一段判断。不用熬夜，但别只听不做。这张证考的是「你做过没有」，光听，是听不出味道的。

**welcome-02 · 节奏**

整个节奏是这样的。第 1 到 3 天，先看清这场考试，把报名这道门打通，再把 Foundations 的前提补一补。第 4 到 27 天，按官方八个域的权重，一个域一个域地过，权重大的域多给几天。最后三天不学新东西：第 28 天做一次发布评审，把八个域串起来；第 29 天做一场全真模考，一题一题复盘；第 30 天是考前 48 小时，加上考场上怎么走。

**welcome-03 · 30 天后你手里有什么**

学完这 30 天，你手里不是一沓笔记，而是一本自己的「上线后运行手册」。里面有拆 agent 的派工说明，有失败分类函数，有降级阶梯，有变更发布单，有三条告警，有一页事故复盘，还有一张考前 48 小时的清单。它是你练出来的，以后在公司里也用得上。

我不会跟你说「学完就一定过」。Anthropic 自己在考试指南里写了，没有哪一份资料能保证通过，我也一样。我能做到的是三件事：每一天的内容都对着官方考纲；每一天你都会做出一样东西；到第 30 天，你清楚自己强在哪、弱在哪。这已经比很多人裸考踏实多了。

中间要是哪天落下了，也不用自责。每一节都是独立的一小块，隔一天补回来，照样接得上。你不需要完美的 30 天，你需要的是做完这 30 个小练习。

**welcome-04 · 今天做完手里有什么**

今天是第 1 天，不讲技术细节，只做一件事：看清这张证到底考什么。讲完你能回答三个问题。它和 Foundations 差在哪？考试长什么样，720 分是怎么回事？你现在站在哪个位置？最后一个问题，你会用一张自评表自己回答。

### 讲解 · idea — 这张证考的是上线以后

**idea-01 · 两级认证，分工不一样**

Anthropic 的开发者认证有两级。Foundations，简称 CCDV-F，考的是你能不能把一个 Claude 应用做出来，交付出去。Professional，也就是今天的主角 CCDV-P，考的是它上线之后归你管。

想象一下，你们组的工单助手上线第二周。半夜告警响了，谁来查？模型升级以后回复质量悄悄掉了，你怎么发现？这个月账单翻了一倍，是哪条路由干的？有客户在工单里藏了一句指令，想让 agent 把别的租户的资料发出去，你的系统拦不拦得住？这四个问题，就是 CCDV-P 的味道。

**idea-02 · 对照着看，差别在哪**

我们把两张证摆在一起看。F 的主轴是把应用做出来：Messages API、工具、提示词、Claude Code。P 的主轴是把应用运行好：可靠性、可观测性、评估门禁、成本和护栏。

评估这一项，F 要你会设计一套评估；P 要你的评估能拦住坏发布，评审模型还得对着人工标注校准。安全这一项，F 要你知道注入是什么、密钥别写死；P 要你搭分层护栏、做红队演练、给每个 agent 配身份和审计。Claude Code 这一项，F 要你会用、会配；P 要你管一队并行的 agent，让它们无人值守地跑，还要在全组织统一配置。

说白了，F 问「你会不会做」，P 问「出了事你扛不扛得住」。

**idea-03 · 谁适合考，要不要先考 F**

官方对目标考生写得很具体：资深和 staff 级工程师，把 SRE 那套做法延伸到 LLM 系统的平台工程师和可靠性工程师，对已上线 Claude 应用的可靠性、质量、成本和安全负责的解决方案工程师。指南里还有一句值得划线，说这些人越来越多地在指挥一队编码 agent。所以第八个域整整 10%，考的就是怎么带这样一队 agent。

门槛也写得清楚：至少在生产环境里部署过一个会用工具的 agent，不是聊天机器人，也不是摘要器。

要不要先考 F？官方写明没有强制前置，不要求你持有那张证。但官方也说了，F 的范围是这门考试的已知前提，题目会直接建立在它上面。所以我们的做法是：第 3 天专门花一节课，把 F 的前提速补一遍。没考过 F，也不用慌。

**idea-04 · 证书本身的规则**

先说有效期。证书有效期 12 个月，从授予那天算起。到期前，你在 Partner Academy 完成一次免费、不监考的续证评估，就能续上。要是过期了，就得全价重考。这笔账很划算，记在日历里。

另一件要提前知道的事：考试费由你本人在 Pearson 结账时付，金额以结账页为准。它不属于我们这 30 天的内容，也没有人能替你付。明天讲报名的时候，我们会把这条线走一遍，你就知道钱在哪一步付、付给谁、改期会不会作废。

### 讲解 · steps — 考试形式，一张表看完

**steps-01 · 70 题，其中 10 题不计分**

现在看考试本身。一共 70 道题，其中 60 道计分，10 道不计分。不计分的这 10 道，混在里面，不会告诉你是哪几道，也不影响成绩。

题型是情景式的单选题和多选题。每道题都会写明要选几个。选多了、选少了，都不得分。所以读题第一步，先找那个数字。

考试 120 分钟，监考制：线上监考，也就是 OnVUE，或者去 Pearson 考场。语言只有英文和日文，没有中文版。这一点要早点适应：你得用英文读一段带场景的长题干。

**steps-02 · 720 分是怎么回事**

很多人看到 720，下意识以为要答对 72%。不是的。720 是量表分，范围 100 到 1000，不是百分比。官方用的是标准参照计分：每个人对着同一条固定标准衡量，不跟别的考生比。这条线是一组学科专家通过正式的标准设定研究定出来的，衡量的是「刚好合格的考生」该有什么表现。

所以别拿 60 乘 0.72 去算要答对几题。官方没有公布这种换算，算出来的数字没有依据。

成绩单上有各域的答对百分比。它只是帮你看哪里弱，不参与判定。通过与否，只看总量表分。「每个域都要过线」这种说法，是错的。

**steps-03 · 时间怎么花**

70 题，120 分钟，平均每题约 1 分 43 秒。而 Professional 的题干普遍带一段场景，有的还附 trace 片段或者一张指标表。

那 10 道不计分的题，你分不出来，所以每道都要认真做。时间管理上的结论反而很实际：遇到读了两遍还没头绪的题，先选一个最可能的，做上标记，往后走。别让一道可能根本不计分的题，吃掉你五分钟。

**steps-04 · 题长什么样**

官方指南里给了三道样题，都注明不出自正式题库。我们不拿它们来练，但可以看它们的命题方式。

套路很统一：给你一个线上现象，附几条线索，比如一段日志、一张指标表、最近上线的变更。然后问你，哪项改动最能解决问题，或者第一步该做什么。四个选项往往个个「能做」，可是只有一个对准了根因。这就是为什么光背概念不够。你得先学会从线索里认出问题出在哪一层，再去选那个动作。接下来每一天，我们都会带着这个习惯去练。

**steps-05 · 为什么不是背书**

你可能会想：这些东西我读文档不就行了？文档当然要读。但 Professional 的题，是在问你「如果是你，会怎么处理」。灰度第二天指标不对，你是先回滚，还是先查？账单翻倍，你先砍模型，还是先看路由？这类判断，是靠做过一遍才有手感的。所以每天的练习都要产出东西，哪怕很小。

### 课堂提问 · check

**check-01 · 考考你**

来，先别急着往下听，自己选一个。假设你的同事刚考完，他拿到成绩单，上面写着：总量表分 735，通过；但其中一个域的答对百分比只有 48%。他很担心，跑来问你：这个域是不是没过线，证书会不会有问题？

> **Question.** A colleague passed CCDV-P with a scaled score of 735. The score report shows only 48% correct for one domain. What should you tell them?
> A. The result is invalid, because every domain must reach 72% to pass.
> B. The domain percentage is diagnostic only; passing is decided by the total scaled score against 720.
> C. They must retake just that domain within 14 days to keep the certificate.
> D. The unscored questions were all in that domain, so the result will be corrected later.

**check-02 · 揭晓**

答案是 B。通过只看总量表分，各域百分比是诊断用的，告诉你下一步该补哪里。

A 错在把 720 当成百分比，还捏造了「每个域都要过线」的规则。C 错在凭空造出了「只重考一个域」的做法，官方没有这回事；重考的等待期是 14、30、90 天，那是整门重考。D 最有迷惑性。不计分题确实有 10 道，也确实不标明，但它们不影响成绩，更没有「事后更正」这一说。你看，四个选项里，A 和 C 是在没对准规则的情况下硬套，D 是拿一个真事实去编一个假结论。这是命题人很爱用的做法。

### 老师演示 · demo

**demo-01 · 一张图看懂时间预算**

我们现场算一笔账，用最简单的数字。

120 分钟等于 7,200 秒。除以 70 题，每题 102.9 秒，也就是约 1 分 43 秒。假设你在一道题上卡了 5 分钟，那是 300 秒。300 除以 103，差不多 2.9。意思是，你为这一道题付出的时间，够平均做完将近三道题。

再看另一头。假设你每道题平均只用 90 秒，70 题用 6,300 秒，也就是 105 分钟，剩 15 分钟。这 15 分钟，就是你回头去看那几道标记过的题的本钱。所以考场上的目标不是每题都想透，而是把平均速度压在 100 秒上下，给难题留出回头路。

**demo-02 · 读一道场景题的第一眼**

再演示一下，场景题第一眼该看什么。假设题干是这样：灰度发布第二天，工单助手的 429 错误从 0.3% 涨到 4%，同时人工反馈回复变短了。选项里有四个都「能做」。

第一眼先找三样东西。一是题目问的是什么：第一步该做什么，还是哪项改动最能解决问题。二是要选几个。三是线索：日志、指标、最近的变更。这些东西我们后面几十天会一一练到。今天你只要知道，选项往往个个能做，但只有一个对准了根因。

**demo-03 · 自评表填一行是什么感觉**

我拿一行演示。假设你是工单助手的值班工程师。你们的 API 调用在遇到 429 时，会按间隔重试，上线以后真的调过两次参数。那么考点 Reliability Engineering for Claude Services，你可以标「线上做过」，因为你能拿出那份重试配置和调整记录。

再看另一行：Threat Defense and Adversarial Testing for Agentic Systems。你知道提示注入是什么，读过文章，但没有真的做过红队演练。那就标「读过没做过」。要是连注入的路径都没有认真想过，就标「没接触过」。三种状态没有高低，它们只是在告诉你，哪里需要多花时间。

### 你来做 · practice

**practice-01 · 25 个考点自评**

今天的练习不难，但很值钱。官方把考纲拆成 8 个域、25 个考点。你要把这 25 个考点抄成一张表，每条标一个状态：「线上做过」「读过文档没做过」「没接触过」。别美化自己，没做过就标没做过，这张表只有你自己看。

> **任务**：把下面 25 个考点抄成一张表，每条标一个状态；标完后数一数每个域里「没接触过」的条数。
> 域 1 · Advanced Agent Architecture and Orchestration：Multi-Agent Orchestration；Durable Execution and State Management；Architecture Selection at Scale；Context and Memory Architecture
> 域 2 · Production Integration, Reliability, and Knowledge Grounding：Reliability Engineering for Claude Services；Scale and Throughput Management；Production MCP and Change Management；Retrieval and Knowledge Grounding at Scale
> 域 3 · Observability and Production Monitoring：Telemetry and Instrumentation；Production Monitoring and Alerting；Trace Analysis at Scale
> 域 4 · Advanced Debugging and Incident Response：Complex Failure Diagnosis；Incident Response and Learning Loops
> 域 5 · Evaluation Engineering and Quality Assurance：Evaluation System Design；LLM-as-Judge Engineering；Online Quality Measurement
> 域 6 · Cost and Latency Optimization at Scale：Cost Architecture at Scale；Latency Engineering
> 域 7 · Runtime Guardrails and Production Security：Runtime Guardrail Systems；Threat Defense and Adversarial Testing for Agentic Systems；Identity, Secrets, and Audit at Scale
> 域 8 · Agent Fleet Operations for Software Delivery：Parallel Agent Orchestration for Engineering Work；Verification and AI Code Review Operations；Unattended and Event-Driven Agent Operations；Organization-Wide Coding Agent Configuration
> **交付**：一张 25 行的自评表，最后圈出「没接触过」最多的两个域。
> **检查**：
> - [ ] 25 条都有状态，没有留空
> - [ ] 标「线上做过」的，你能说出是在哪个系统、哪一次做的
> - [ ] 圈出了最弱的两个域，写了一句「为什么我觉得它弱」
> - [ ] 表放在以后每天都能翻到的地方

**practice-02 · 看一眼你的结果**

做完以后，看一下圈出来的两个域。别沮丧。你刚才做的这件事，是整个备考里性价比最高的一步：它决定了你接下来 29 天，哪里多花力气。第 3 天我们会用这张表来排复习顺序。

### 常见的坑 · verify

**verify-01 · 把 720 当成 72%**

这里很多人会卡住。看到 720 就想「那我要对 72%」，然后拿 60 道计分题去乘，算出一个必须答对的数字，心里就有了一条假的及格线。官方没公布换算，所以别算。你该盯的是每个域都练扎实，而不是掐着某个题数。

**verify-02 · 自评时高估自己**

第二个坑是自评。读过文档就标「线上做过」，是最常见的自欺。判断标准很简单：你能不能拿出一个真实系统里的配置、日志或告警规则？拿不出来，就老老实实标「读过没做过」。

**verify-03 · 想着先考 F 才能考 P**

还有人以为必须先拿 F 才能考 P。官方没有这个要求，只是把 F 的范围当成已知前提。第 3 天我们补，别在这件事上停下来等。

**verify-04 · 把不计分题当成可以放弃的题**

最后一个坑，和那 10 道不计分题有关。有人听说有 10 道题不计分，就想「那我遇到难的直接跳过」。可是你分不出哪些是不计分的，跳掉的可能恰好是计分题。正确的做法是前面说的：选一个最可能的答案，标记，往后走，有时间再回头。

### 小结 · wrap

**wrap-01 · 今天就记住这几句**

F 问你会不会做，P 问你出了事扛不扛得住。70 题，60 题计分，10 题不计分也不标明；120 分钟，平均每题约 1 分 43 秒；720 是量表分，不是 72%；各域百分比只用来诊断，通过只看总量表分。考试只有英文和日文，多选题会写明选几个。最后，你的自评表是后面 29 天的地图。

**wrap-02 · 明天见**

明天是第 2 天，我们讲报名。这件事个人没法一上来就自己做：Partner Academy 不对个人开放自助注册，要用挂在合作伙伴公司域名上的邮箱。明天我带你把报名链路、改期规则、重考间隔这些政策看清楚，再写一张属于你的考试日历。今天先去把自评表做完，我们明天见。

## 课后小测

**Q1.** A candidate says: "I need 72% of the questions right, so with 60 scored questions I must get about 43 correct." Which statement is the most accurate?

A. Correct; 720 is the same as 72 percent.
B. Correct, but only if no unscored questions are answered wrongly.
C. Not supported; 720 is a scaled score on a 100–1000 range, and the guide gives no conversion to a number of correct answers.
D. Not supported; the pass mark is 720 points out of 720 on each domain.

- Answer: C
- Explanation: The pass mark is a scaled score of 720 on a 100–1000 scale, set by a standard-setting study and applied to everyone in the same way. The guide does not publish a conversion from scaled score to a count of correct answers. Option A treats the scale as a percentage, B invents a link to unscored items, and D invents a per-domain requirement.
- 解析：及格线是 100–1000 量表上的 720，由标准设定研究定出，对所有考生一视同仁。官方没有公布从量表分到答对题数的换算。A 把量表分当成百分比，B 把不计分题硬扯进来，D 编出了每个域的要求。

**Q2.** Which TWO statements about the CCDV-P exam are correct? Select two.

A. The exam has 70 questions, of which 60 are scored and 10 are unscored.
B. The 10 unscored questions are clearly marked, so you can skip them.
C. Each question states how many answers to select.
D. The exam is offered in English, Japanese and Chinese.

- Answer: A, C
- Explanation: Seventy questions are delivered, 60 scored and 10 unscored, and each item states how many options to choose. The unscored items are not identified, so every question deserves a real answer. The exam languages are English and Japanese; there is no Chinese version.
- 解析：一共 70 题，60 题计分、10 题不计分；每题都写明要选几个。不计分题不会标明，所以每题都要认真答。考试语言只有英文和日文，没有中文版。

**Q3.** A team lead is deciding which role best fits the CCDV-P exam. Which person is the closest match to the official target candidate?

A. An engineer who has built several Claude demos but has never been on call for any of them.
B. A platform engineer who owns alerts, rollbacks and incident reviews for a production Claude application that uses tools.
C. A marketer who writes prompts in Claude Projects every day.
D. A student who has finished a Messages API tutorial.

- Answer: B
- Explanation: The guide targets people who run Claude applications in production and are accountable for reliability, quality, cost and security, with at least one tool-using agent deployed. A and D have not operated anything in production, and C is not an engineering role responsible for a live system.
- 解析：官方的目标考生是在生产环境里运行 Claude 应用、对可靠性、质量、成本和安全负责的人，并且至少部署过一个会用工具的 agent。A 和 D 没有运维经验，C 不是对线上系统负责的工程角色。

---

## 今天配套的官方内容

1. **官方页面 · [认证常见问题（Anthropic Partner Academy）](https://anthropic-partners.skilljar.com/page/faq-certifications)**（预留 10 分钟）
   - 看哪里：常见问题列表里和今天有关的几条
   - 为什么看：先看官方对几张证的说明，确认自己该考哪一张。
   - 打开方式：点链接到官网看

2. **视频 · Building the future of agentic infrastructure**（Anthropic 官方 YouTube，全长 16:33）
   - 看哪段：全片
   - 为什么看：P 考的是上线以后。听做平台的人聊 agent 真跑起来要操心什么，十几分钟进入状态。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/ksfm6jeTg3Q>，原视频：<https://www.youtube.com/watch?v=ksfm6jeTg3Q>
