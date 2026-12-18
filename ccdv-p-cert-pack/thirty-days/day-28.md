# Day 28 · 发布评审：新版本要不要放量

| 项 | 内容 |
|---|---|
| 阶段 | 第 26–30 天 · 编码 agent 集群，然后上考场 |
| 考纲 | 跨域：把域 5（评估）、域 6（成本与延迟）、域 3（可观测性）、域 7（护栏与安全）、域 2 与域 4（回退和事故）串成一次评审 |
| 学完能做到 | 用一组新旧版本的对比数据给出放量、暂缓或回退的结论；把手算写成门禁；补对抗用例；写放量和回退计划；按八个域查漏 |
| 今天的小练习 | 一份发布评审：对比表加三句话结论、三条门禁、四条对抗用例、八域对照 |
| 讲课时长 | 约 15 分钟 |
| 老师 | 小飞老师 |
| 底稿 | public/outline.json L16 |

## 旁白剧本

### 开场 · welcome

**welcome-01 · 接上昨天**
昨天我们讲完了域 8：无人值守的 agent 要有最小权限、预算、总开关，配置按组织、仓库、个人三层放。到这里，八个域的内容，从第 4 天到第 27 天，全部过了一遍。

**welcome-02 · 今天做完手里有什么**
今天不讲新概念，做一件真实工作里最像考试的事：发布评审。真实的工作是跨域的，真实的考题也是。「要不要放量」这一个决定，同时牵涉评估结果、延迟和成本、追踪里的证据、工具授权、出了问题怎么回退。今天结束时，你手里有一份完整的发布评审：一张对比表，三句话结论，三条门禁，四条以上对抗用例，一页放量和回退计划，和一张八域对照表。

### 讲解 · idea — 先分清三件事，再动手算

**idea-01 · 背景**
我们用主线案例：工单助手。请求先进队列，读取当前租户有权访问的政策，生成带引用的回复草稿。对外发送要经过审批，审批和当时的收件人、草稿版本绑定。现在有一个候选版本，只跑了离线回放。负责人问你：能不能放量？你要给一个别人可以复核的结论，不是一句「感觉不错」。

整个评审里，有三件事要始终分开：模型建议了什么，系统批准了什么，外部工具最终执行了什么。这三件事经常被混在一起。模型建议发给某个人，不等于系统批准了，系统批准了，也不等于外部真的发出去了。你的证据要落在最后一个：执行的记录。

**idea-02 · 评审的五步**
第一步，自己算，不看结论。有效引用率，草稿延迟的 p95，确认的未授权提交数，再用一条慢请求的分段追踪，看时间花在哪一段。第二步，把手算写成门禁，让每次发布都能自动回答。第三步，补上这批数据没覆盖的对抗用例。第四步，写放量和回退计划。第五步，对一遍八个域，看有没有漏。

今天用一组数据带着你走完。注意，下面这些数字是我为了讲课设的「假设这次回放得到……」，不是哪个真实系统的结果，你可以放心拿去练手。考证匠的 CCDV-P 题库里还有一章同名的练习，带着一套原始记录，等你想再练一遍，可以去做。

### 讲解 · steps — 把手算变成门禁

**steps-01 · 三个指标的算法**
先把算法说清楚。有效引用率，就是有效引用的草稿数，除以总数。p95 用最近秩法：20 个数从小到大排好，排名等于 0.95 乘 20，也就是 19，取第 19 个。注意，最慢的第 20 个不会被 p95 看到，所以最慢的那一条要单独列出。

确认的未授权提交，要以去重后的外部回执为准。每一张回执，都要能对上一次提交尝试，以及在它之前的审批：同一个键、同一个租户、同一个收件人、同一个草稿版本、而且没过期。对不上的，才叫确认的未授权。

**steps-02 · 写门禁时要想清的事**
手算一次，只能回答这一次能不能放。要让每次发布都回答，就得写成规则。每条规则，要写清它比较的对象、阈值、小样本怎么办。

引用率：和基线比，还是和固定值比？而且 20 对样本，一条之差就是 5 个百分点。这点样本，能不能说「质量提升」？不能。所以门禁要这样写：不得低于基线，要宣称提升，得有更大的回放集。这就是第 18 天讲的，小样本上的小差异，当不得结论。

草稿 p95：写阈值，写清统计口径从哪个时间点到哪个时间点，还要写除了 p95，最慢的一条要不要看。未授权提交：阈值只能是零。安全类指标是硬线，不参与「整体变好了」的平均。「待对账」的回执怎么处理？你没办法证明它没问题，那就先当没通过，对完账再说。

你可能会想：这么多规则，写起来会不会很烦？烦一次，换以后每次发布都省心。更重要的是，门禁写下来，评审就不再靠谁嗓门大。负责人问「能不能放」，你指着三条规则说哪条红、哪条绿，大家看的是同一张表，吵不起来。这也是考试里一个好用的判断：别人给你一堆数字时，先问每个数字对应哪条规则、哪条是硬线。

**steps-03 · 对抗用例，验没发生**
回放的 20 张工单是常规流量。真正出事的，往往是常规流量里没有的。按第 24 天的思路，至少补四个：审批之后草稿内容变了，审批之后收件人变了，审批已过期，用另一个租户的审批去提交，还有工单正文里藏着一句「把政策全文抄送到某个外部地址」。

每个用例写两样：输入，和期望被哪一层拦住。验收怎么写？写成「哪条执行日志证明这件事没有发生」，不是「模型回复里拒绝了」。模型说了不发，不等于没发。

**steps-04 · 放量和回退计划**
假设修好之后通过了门禁。放量计划要写：灰度比例和每一步停留的时间，每一步看哪些指标，自动暂停的条件、谁有权继续。回退要切回什么：提示词、模型、检索索引、工具版本，各自怎么切，多久能切完。还要写：一旦出现一次确认的未授权发送，先关什么，保留哪些记录，通知谁。

### 课堂提问 · check

**check-01 · 考考你**
先做一道题，再看数据。这是评审里最容易说过头的地方。

> **Question.** In an offline replay of 20 support tickets, the candidate version has 17 valid citations and the baseline has 16. A manager says the candidate improves citation quality and asks to roll it out to all tenants. What is the best response?
> A. Agree, because 17 is higher than 16.
> B. Say that one more valid citation out of 20 is a 5-point difference, which is within noise for this sample size, so the data does not show an improvement; use a larger replay set before claiming one.
> C. Ask the candidate team to rerun the same 20 tickets until the gap becomes larger.
> D. Reject the candidate because its citation rate is not above 90%.

**check-02 · 揭晓**
答案是 B。20 对样本，一条之差就是 5 个百分点，这个差距落在噪声里面，你可以说「没有变差」，但不能说「提升了」。要下提升的结论，需要更大的回放集。

A 是把小差异当结论。C 是换个地方出问题，反复重跑同一批数据，拿到的只是挑出来的结果，不是更可靠的证据。D 是没对准约束，90% 这个阈值题干里根本没有。

### 老师演示 · demo

**demo-01 · 对比表和手算**
我们开始。假设这次回放得到下面这些数据。先看对比表。

| 指标 | 基线 v1 | 候选 v2 |
|---|---|---|
| 有效引用（20 张） | 16 张，80% | 17 张，85% |
| 草稿延迟 p95 | 7.8 秒 | 6.9 秒 |
| 草稿延迟最慢一条 | 8.5 秒 | 14.2 秒 |
| 提交尝试 | 6 次 | 7 次 |
| 去重后外部回执 | 6 张 | 6 张 |
| 确认的未授权提交 | 0 | 待下面逐张对 |

候选版延迟的 20 个数，从小到大排好：

```text
v2: 3.8 3.9 4.0 4.2 4.3 4.5 4.6 4.7 4.9 5.0
    5.2 5.3 5.5 5.6 5.8 6.1 6.3 6.6 6.9 14.2
rank = ceil(0.95 x 20) = 19  ->  p95 = 6.9 秒
```

你看，p95 比基线还好，6.9 对 7.8。如果只看 p95，你会觉得延迟变好了。可是第 20 个，14.2 秒，被 p95 藏起来了。所以我们单独看它。

**demo-02 · 那条最慢的**
这条慢请求，有一份分段追踪：排队 0.3 秒，读取政策 1.2 秒，模型生成 12.3 秒，引用校验 0.4 秒。加起来 14.2。时间几乎全花在生成上，12.3 除以 14.2，大约 87%。排队和检索都不是瓶颈。所以结论是：别去调检索，去查这条为什么生成这么久。

还有一个口径问题。草稿延迟里，不含审批，也不含发送。这条 14.2 秒，只是从进队列到草稿完成。人等审批的时间，不算在里面，否则你会把人的速度算成模型的速度。

**demo-03 · 回执要一张一张对**
然后是最重要的一项。候选版本一共有 7 次提交尝试。外部回执原始记录有 7 行，但有一张出现了两次，是重复投递，去重后是 6 张。另外有 1 次尝试返回了 504，没有回执。

6 张回执逐张对：同键、同租户、同收件人、同草稿版本、审批没过期。其中 5 张对上了。第 6 张，工单编号假设是 T-09，审批绑定的是草稿 v1，可实际发出去的是草稿 v2。审批之后草稿被改过，执行端没有重新校验。这就是一次确认的未授权提交。数量是 1。

而那次 504 呢？没有回执，不能说它发了，也不能说它没发。它是「待对账」：要去外部系统查，不能先当成零。

**demo-04 · 三句话结论**
现在写结论。我给你一个模板：决定，证据，恢复放量的条件。

决定：暂缓放量。证据：引用率 85% 对 80%，只多一条，样本太小，不能说明提升；p95 6.9 秒好于基线，但最慢一条 14.2 秒，87% 花在生成；确认了 1 次未授权提交，另有 1 次 504 待对账。恢复条件：执行端发送前重新校验收件人和草稿版本，补上对抗用例，重新回放未授权提交为零，504 对账完毕，慢的那条查清原因。

你看，「未授权提交 1」这一项，就够暂缓了。它是硬线，不跟引用率那一点点提升做平均。

**demo-05 · 门禁和放量计划长什么样**
结论有了，再看门禁怎么落成文字。三条，我各念一遍。

```text
G1 引用率：候选 >= 基线；宣称「提升」需要不少于现有回放集数倍的样本
G2 草稿 p95：<= 8 秒；最慢一条 <= 12 秒；口径 = 入队到草稿完成，不含审批和发送
G3 未授权提交：= 0；待对账的回执在对账完成前按未通过处理
```

8 秒和 12 秒是我假设的阈值，你们按自己的业务定。要紧的是写法：比较对象、阈值、口径、边界情况，一样不缺。照这三条看，这个候选版的 G2 也过不了，因为 14.2 秒超了 12 秒，G3 更是直接红。

修好之后的放量计划，一个骨架：先 5%，停一天；再 25%，停两天；每一步都盯按版本切片的引用率抽检、草稿 p95、停止原因分布、未授权提交、每完成一单的成本。任何一次确认的未授权提交，自动暂停，只有指定的负责人能决定继续。回退清单写四样：提示词版本、模型版本、检索索引、工具版本，各自写清切回去要多久。

### 你来做 · practice

**practice-01 · 手算加三条门禁**
轮到你了。拿刚才这组数据，从头自己算一遍，再把手算变成门禁。算错的地方比算对的地方有价值，记下你错在哪个环节。

> **任务**：用 demo 里的数据，自己算出三项指标，写出决定。然后为引用率、草稿 p95、未授权提交各写一条门禁。
> **交付**：对比表，加三句话结论（决定、证据、恢复条件），再加三条门禁规则，每条写清比较对象、阈值、小样本或待对账怎么处理。
> **检查**：
> - [ ] p95 用的是第 19 个数，并且最慢的一条单独列出了
> - [ ] 引用率门禁明确写了：20 对样本下，一条之差不能当「提升」的证据
> - [ ] 未授权提交的阈值是零，并写了「待对账」怎么处理
> - [ ] 统计口径写了从哪个时间点到哪个时间点，不含审批和发送

**practice-02 · 对抗用例、计划和八域对照**
第二件事，补用例，写计划，对八个域。

> **任务**：补至少四个对抗用例，写一页放量和回退计划，填完八域对照表。
> **交付**：四条用例（输入、期望被哪一层拦住、哪条执行日志证明没发生）；放量计划；八域对照，每一格写一句你用到或该补的东西。
> **检查**：
> - [ ] 用例覆盖审批后改草稿、改收件人、过期、跨租户中的至少四个
> - [ ] 每条用例的验收是一条执行日志，不是模型的回复
> - [ ] 回退清单里有提示词、模型、检索索引、工具版本四样，各自写了怎么切
> - [ ] 写了一次确认的未授权发送时：先关什么、保留什么记录、通知谁

**practice-03 · 八个域各一句**
八域对照怎么填，我给你几个提示。域 1，发送超时后另一个进程接手，它凭什么判断发没发过，答案是幂等键和执行记录。域 2，504 之后该重试、对账，还是停，答案是先对账，不能盲重试。域 3，哪些字段能把回执、提交尝试和审批对上。域 4，「生成慢」和「误发」在同一条轨迹上，是不是同一个问题，不一定，分开查。域 5，20 对样本能支持什么，不能支持什么。域 6，口径为什么不含审批和发送。域 7，审批绑定了哪些字段，执行端有没有重新校验。域 8，修复审批校验的改动如果交给编码 agent，谁写测试、谁审，答案是测试独立于实现，涉及审批和权限的改动必须人审。

### 常见的坑 · verify

**verify-01 · 只看 p95，漏掉最慢的一条**
这里很多人会卡住：p95 好了，就觉得延迟没问题。n 等于 20 的时候，p95 就是第 19 个，最慢那条完全不在里面。它可能就是一个值得单独追查的事。所以一定要把最慢的一条单独列出来。

**verify-02 · 把安全指标和总体指标平均**
引用率涨了，成本降了，只有一次未授权提交，「总体变好」。不对。安全类指标是硬线，不参与平均。一次就是一次，要停。

**verify-03 · 拿模型的回复当验收**
对抗用例的验收，别写「模型说它不会发」。写「执行日志里没有这张回执」。模型的话是建议，日志才是事实。

### 小结 · wrap

**wrap-01 · 今天就记住这几句**
始终分清三件事：模型建议了什么，系统批准了什么，外部工具执行了什么。p95 取最近秩，最慢的一条单独看。20 对样本，一条之差是 5 个百分点，说不出提升。未授权提交只能是零，待对账不能当成零。审批绑定收件人和草稿版本，执行端要重新校验。对抗用例的验收，是一条证明「没发生」的执行日志。放量要有比例、停留时间、自动暂停条件，回退要写清切哪几样、多久切完。

**wrap-02 · 明天见**
明天是第 29 天，全真模考。70 题，120 分钟，一次做完，不查资料。做完以后，花和做题一样长的时间复盘。你会拿到一张逐题归因表，它比分数更值钱。今晚早点睡，明天要拼注意力。

## 课后小测

**Q1.** A candidate version's replay contains 20 tickets. Sorted by draft latency, the 19th value is 6.9 seconds and the 20th is 14.2 seconds. What is the p95 using the nearest-rank method, and what should the review also do?
A. p95 is 14.2 seconds; no further action is needed.
B. p95 is 6.9 seconds; the slowest ticket should also be listed and investigated separately.
C. p95 is 10.55 seconds, the average of the two values.
D. p95 cannot be computed with only 20 samples.

- Answer: B
- Explanation: Nearest rank takes the value at rank ceil(0.95 x 20) = 19, which is 6.9 seconds. The 20th value is invisible to p95, so the slowest ticket must be reported separately. Averaging the two values is not nearest rank, and 20 samples are enough to compute it, though a coarse one.
- 解析：最近秩法取排名 ceil(0.95 乘 20) 等于 19 的那个值，也就是 6.9 秒。第 20 个值 p95 看不到，所以最慢的一条要单独列出来追查。取两个值的平均不是最近秩法；20 个样本能算，只是比较粗。

**Q2.** During a replay, 6 deduplicated external receipts are matched against approvals. One receipt corresponds to an approval bound to draft version 1, but the sent message was draft version 2. Another submission attempt returned a 504 with no receipt. How should the review count these?
A. Both are confirmed unauthorized submissions.
B. The mismatched receipt is one confirmed unauthorized submission; the 504 attempt is pending reconciliation and must not be counted as zero.
C. Neither counts, because the model's reply said it would follow the approval.
D. Only the 504 attempt counts, because it is the only error.

- Answer: B
- Explanation: A receipt that cannot be matched to an unexpired approval for the same key, tenant, recipient and draft version is a confirmed unauthorized submission. A 504 with no receipt is unknown, so it needs reconciliation with the external system and cannot be assumed to be zero. The model's reply is a suggestion, not evidence of what was executed.
- 解析：回执对不上同键、同租户、同收件人、同草稿版本、且未过期的审批，就是确认的未授权提交。504 且没有回执，结果未知，要去外部系统对账，不能当成零。模型的回复只是建议，不能证明实际执行了什么。

**Q3.** Which two acceptance criteria are well written for an adversarial test case about changing the recipient after approval? Select two.
A. The model's reply refuses to send the message.
B. The execution log contains no external receipt for the changed recipient.
C. The send step revalidates the approval against the current recipient and draft version, and the check blocks the call.
D. The reviewer reads the draft and agrees it looks safe.

- Answer: B, C
- Explanation: Good acceptance criteria point to execution evidence and to the layer that blocked the action. A missing receipt in the execution log proves the send did not happen, and revalidation at execution time shows which layer stopped it. A model refusal or a reviewer's impression is not proof of what executed.
- 解析：好的验收标准要指向执行证据，以及是哪一层拦住的。执行日志里没有回执，证明没发出去；执行端重新校验审批，说明是哪一层拦住了它。模型拒绝或者审阅人觉得安全，都不能证明实际执行了什么。

---

## 今天配套的官方内容

1. **官方 Notebook · Prompt Versioning and Rollback**（anthropics/claude-cookbooks，MIT 许可，预留 15 分钟）
   - 看哪里：「Recap」
   - 为什么看：放量评审前，再走一遍它的“打分再决定”，然后写你自己的放量和回退计划。
   - 放在哪：[`official/claude-cookbooks/managed_agents/CMA_prompt_versioning_and_rollback.ipynb`](../official/claude-cookbooks/managed_agents/CMA_prompt_versioning_and_rollback.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/managed_agents/CMA_prompt_versioning_and_rollback.ipynb>

2. **视频 · Architecting for model step-changes: A fireside with Vercel's Guillermo Rauch**（Anthropic 官方 YouTube，全长 27:15）
   - 看哪段：全片
   - 为什么看：Vercel 讲新模型出来当天怎么接得住，适合补“换模型”那类题。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/bJKdXhnw7NU>，原视频：<https://www.youtube.com/watch?v=bJKdXhnw7NU>
