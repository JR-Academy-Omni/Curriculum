# Day 20 · 上线以后怎么持续知道好不好

| 项 | 内容 |
|---|---|
| 阶段 | 第 16–20 天 · 出事怎么查，质量怎么量 |
| 考纲 | 域 5 Evaluation Engineering and Quality Assurance（12%）· 考点 5.3 Online Quality Measurement |
| 学完能做到 | 抽样在线评分；用户信号的用法和偏差；A/B 与灰度看够样本、盯护栏指标；影子运行不执行副作用；线上坏例回流评估集 |
| 今天的小练习 | 给一次提示词改版写线上验证方案：比什么、看多久、什么情况停 |
| 讲课时长 | 约 15 分钟 |
| 老师 | 小飞老师 |
| 底稿 | public/outline.json L12（5.3 Online Quality Measurement） |

## 旁白剧本

### 开场 · welcome

**welcome-01 · 接上昨天**
昨天讲了模型评审，怎么写问题，怎么校准，怎么躲开偏差。到这里，发布之前的这一整套已经齐了：评估集，指标，评审，门禁。今天是域 5 的最后一天，考点 5.3，Online Quality Measurement。问题很简单：发完版以后，你怎么知道它真的好？

**welcome-02 · 今天做完手里有什么**
今天做完，你手里会有五样线上测量的办法，还有一张「什么时候用哪一样」的判断表。小练习是给一次提示词改版，写一份线上验证方案：比什么，看多久，什么情况下停。做完这一天，域 5 就全部过完了。

### 讲解 · idea — 离线评估是过去的快照

**idea-01 · 为什么离线评估不够**
离线评估集是过去的快照。它里面的题，都是你已经想到了、见到过的。可是真实用户，会问你没想到的问题。分布也会漂。上个月的客户和这个月的客户，问的不是同一批事。

所以上线之后，要持续地测。底稿给了五种办法，每一种解决的问题不一样。

打个比方。离线评估像出发前在驾校场地里考试，线上测量像上了真实的马路。场地考试通过了，不代表遇到下雨天、遇到外地牌照的车、遇到突然窜出来的电动车，你都能应付。这几天我们花了很多力气保证场地考试靠谱，今天要给马路上的你，装一套仪表。

**idea-02 · 第一种：抽样在线评分**
第一种，抽样在线评分。每天从真实流量里抽一部分，用校准过的评审打分，画成趋势线，并且按版本、按路由、按租户切开。

注意「校准过的」这三个字。昨天说了，没校准的评审不能当门禁，同样，也不该拿来做线上的趋势线。

还有一点：抽样要包含那些看起来正常的请求，不能只抽报错的。我们这几天一直在讲的，就是「一切 200，结果悄悄变差」。如果你只盯着报错的请求，这种悄悄变差的东西，一条都抽不到。再想一步：每天抽多少？这没有一个通用数字，由你们的流量和评审成本决定。关键是抽法要稳定、要记下来，今天抽的和上周抽的方式一致，趋势线才有意义。假设每天抽 200 条，按版本和租户切开，每个小格子里剩下的样本就很少，这时候看趋势的方向，不要对单个格子的数字下结论。

**idea-03 · 第二种：用户信号**
第二种，用户信号。点赞点踩，是否追问同一个问题，是否转人工，是否采纳了建议。

这些信号有两个毛病：有噪声，而且有偏。不满意的人更爱反馈，满意的人通常默默走了。可它们的优点也很明显：便宜，量大。所以别拿它来当某一条回复的判决，拿它来看趋势：这周点踩的比例，比上周涨了没有。

**idea-04 · 第三种：A/B 和灰度**
第三种，A/B 和灰度。新版本只给一部分流量，和旧版本比同样的指标。

这里有两个要点。第一，看够样本量，再下结论。Day 18 我们说过，波动先测清楚，小样本里的几个点，可能只是运气。第二，盯住护栏指标。你想提升的是回复质量，可是成本、延迟、投诉，一个都不能放过。一个版本质量涨了两个点，成本翻了一倍，客户投诉也在涨，这个版本算赢吗？不算。护栏指标的意思，就是不管你想提升什么，有几条线不许碰。事先把这几条线写下来，到了争论的时候，大家看线就行，不用看谁嗓门大。

**idea-05 · 第四种：影子运行**
第四种，影子运行。新版本对真实请求也生成结果，可是不展示给用户，只用来打分、和旧版本对比。

它特别适合风险高、不想让用户当小白鼠的改动。比如工单助手要换一个新模型，你很担心它在退款类工单上表现变差。那就让新模型在后台悄悄把这些工单也做一遍，你看分数，用户什么都看不到。

但有一条铁律：影子运行里，不能真的执行有副作用的工具。别忘了，影子版本是对真实请求在运行。如果它也真的发了一封邮件、真的退了一笔款，那就不是影子了，是第二个真实的 agent。

**idea-06 · 第五种：回流**
第五种，回流。线上评分低的，用户点踩的案例，定期挑出来，人工确认，然后加进离线评估集。

这一步是整套系统最有意思的地方：评估集就是这样跟上真实分布的。还记得 Day 18 评估集老化的三件事吗？覆盖缺口，靠的就是回流补上。Day 17 的复盘也说到，把事故变成评估用例。回流，就是把「事故」的范围，扩大到「所有看起来有点不对劲的案例」。

这里有一个很实际的好处。回流以后，你的评估集每个月都在长，而且长出来的，正是真实用户最常踩到的那些坑。过半年再看，你的门禁已经不是当年那份凭想象写的题，是一份用线上经验喂出来的清单。

**idea-07 · 五种办法，各管什么**
我把它们放在一起看。抽样评分，管趋势和持续监控。用户信号，管便宜的大盘走向。A/B 和灰度，管新旧版本的对比。影子运行，管高风险改动的预演。回流，管让评估集不老化。五种不是互相替代，是互相配合。一次比较完整的改版验证，往往是这样串起来的：风险高的先影子运行，过了再灰度，灰度期间每天抽样评分、同时看用户信号和护栏，期间发现的坏例子回流评估集。考试里碰到「该用哪种」的题，先看约束：能不能让用户看到？有没有副作用？要不要和旧版本直接比？

### 课堂提问 · check

**check-01 · 考考你**
做一道题。假设你们组想把工单助手的底层模型换成另一个，改动风险比较高，尤其担心退款类工单。团队不想让真实客户先去试这个新模型，但又想用真实的请求去比一比质量。同时，助手有工具会真的发邮件、真的发起退款。你选一个方案。

> **Question.** A team wants to evaluate a new model for the ticket assistant on real traffic, without showing its output to customers. The assistant's tools can send emails and issue refunds. Which approach fits best?
> A. Route 100% of traffic to the new model and watch the complaint rate.
> B. Run the new model in shadow mode on real requests, score its outputs against the current version, and do not let it execute tools that have side effects.
> C. Run the new model in shadow mode with all tools enabled so its behavior is fully realistic.
> D. Rely on the existing offline evaluation set only, because online testing is unnecessary.

**check-02 · 揭晓**
选 B。影子运行就是为「不让用户当小白鼠，又想用真实请求比较」设计的。要点在后半句：不执行有副作用的工具。邮件和退款，在影子里不能真的发生。

A 是加大力度，也是把用户当成了实验对象，风险最大。C 看着最逼真，却是最危险的：影子版本真的发邮件、真的退款，那它就变成了第二个真实的 agent。D 没对准约束：离线评估集是过去的快照，管不到真实用户会问什么、分布有没有漂。

### 老师演示 · demo

**demo-01 · 一次提示词改版，怎么上线验证**
我们走一遍。场景：团队改了工单助手的系统提示，希望回复更简洁，回复里直接引用政策条文。下面的数字，都是我设的假设。

第一步，上线前先划好比什么。我要比的主指标是：校准过的评审判定「回复忠实于政策」的比例。同时设护栏指标：每条回复的成本，延迟，转人工的比例，客户投诉。

第二步，灰度。新版本先给 5% 的流量，其余还在旧版本上。同一个时间段，同样的客户群，这样比才公平。如果前一个星期给新版本，后一个星期给旧版本，就分不清是版本的功劳，还是上周恰好来了批好客户。

第三步，看多久。Day 18 说过要先测波动。假设离线评估里，同一个版本重复跑，平均分的波动大约是 0.25。那么线上观察，要看到变化明显超过这个量级，才下结论。样本量不够的时候，哪怕新版本数字好看，也别急着扩大。

第四步，什么情况下停。我们事先写好停止条件，不等到事情发生了再商量。比如：硬线类的问题，一条跨租户泄露，立刻停；护栏指标，比如成本涨过事先约定的幅度，或者投诉出现上升趋势，暂停并排查。

第五步，抽样评分。每天从两个版本里各抽一部分，包含看起来正常的请求，用校准过的评审打分，按版本切开画趋势。

第六步，用户信号看趋势。点踩比例、追问同一个问题的比例、转人工的比例，两个版本放在一起看。注意，这些信号有偏，只看方向，不看单条。

第七步，回流。灰度期间，评审给低分的，用户点踩的，每周挑出来人工确认，把确认过的坏例子加进评估集。下一次改版，它们就是门禁的一部分了。

最后算一下停止条件的好处。假设你们事先约定：成本超过旧版本的 20% 就暂停。灰度的第二天，成本比旧版本高了 30%，大家不用开会争论要不要停，直接按约定暂停并排查。事先写好的规则，在压力下比临场的判断可靠得多。

如果这次改动风险更高，比如是换模型，就在第二步之前加一段影子运行：新版本悄悄做一遍，只打分不展示，工具不执行副作用。

### 你来做 · practice

**practice-01 · 写线上验证方案**
轮到你。给下面这次改动写一份线上验证方案。

> **任务**：团队把工单助手的系统提示改版：回复更简洁，直接引用政策条文。请写出这次改版的线上验证方案。
> **交付**：一页纸，包含：比什么（一个主指标，至少三个护栏指标）；灰度的做法（给多少流量，和谁比，怎么保证公平）；看多久、怎么判断样本够了；什么情况下停（至少一条硬线条件，一条护栏条件）；抽样评分怎么抽、怎么切；坏例子怎么回流评估集。
> **检查**：
> - [ ] 主指标由校准过的评审或代码给出，并写明按版本切开
> - [ ] 护栏里有成本、延迟、投诉或转人工中的至少三个
> - [ ] 停止条件事先写好，有具体的触发条件，而不是「感觉不对就停」
> - [ ] 写了回流：谁来确认、多久一次、加进哪里

**practice-02 · 如果是换模型呢**
再多想一问：如果这次改动换成换底层模型，方案里哪一段要加，加什么？提示：高风险，不想让用户先试。你要写清楚，影子运行里哪些工具不能真的执行。

写完方案，用一个问题自查：假设灰度第二天，凌晨三点，值班的同事被告警叫醒，他能不能只看你这页纸，就知道该继续、该暂停，还是该回滚？如果他还得打电话问你，说明停止条件写得不够具体。把方案写给一个半夜迷迷糊糊的人看，是最好的检验标准。

### 常见的坑 · verify

**verify-01 · 只看想提升的那个指标**
这里很多人会卡住。新版本质量分涨了，大家就想扩大流量。可是成本涨了多少？延迟呢？投诉呢？只盯着目标指标，别的指标在悄悄变坏，等发现时已经全量了。把护栏写进方案，和主指标一起看。

**verify-02 · 样本不够就下结论**
灰度跑了一天，新版本好了 1 个点，群里一片欢呼。可是这一个点，在波动范围里。看够样本，再下结论，这和 Day 18 评估集的道理是同一个。

**verify-03 · 影子运行里工具真的执行了**
影子运行的目的是「看，不碰」。如果影子版本的工具有副作用，比如发邮件、退款、写数据库，必须关掉，或者换成只读、记录意图但不执行的版本。否则你不是在做预演，是在多跑一份真实业务。

**verify-04 · 把用户信号当成判决**
点踩多了一点，就断定新版本变差，也是常见的误会。别忘了，不满意的人更爱反馈，这类信号天生偏。它适合回答「趋势往哪走」，不适合回答「这个版本好不好」。后一个问题，交给校准过的抽样评分和灰度对比。

### 小结 · wrap

**wrap-01 · 今天就记住这几句**
第一句，离线评估是过去的快照，上线后要持续测。第二句，五种办法：抽样在线评分、用户信号、A/B 与灰度、影子运行、回流。第三句，抽样要包含看起来正常的请求；用户信号有噪声也有偏，只看趋势。第四句，A/B 看够样本，同时盯住护栏指标。第五句，影子运行不执行有副作用的工具。第六句，坏例子回流评估集，评估集才跟得上真实分布。

**wrap-02 · 明天见**
域 5 到这里就讲完了。明天开始是域 6，Cost and Latency Optimization at Scale，官方权重 8%，两天。Day 21 的主题是：账单翻倍，先查哪条路由。我们会学怎么用「每完成一个合格任务的成本」来算账。明天见。

## 课后小测

**Q1.** A team samples production traffic every day and scores it with a calibrated judge, but samples only requests that returned an error. Which problem does this create?

A. It misses silent quality degradation in requests that look normal
B. It makes the judge more biased toward long answers
C. It increases the cost of the judge calls
D. It prevents the team from slicing by version

- Answer: A
- Explanation: Many LLM failures return a normal response while quality quietly drops. Sampling only error cases never sees them, so the sample should include requests that look normal. The other options describe problems that sampling only errors does not cause.
- 解析：很多 LLM 故障是返回正常结果、质量却悄悄变差。只抽报错的请求，永远看不到它们，所以抽样应当包含看起来正常的请求。其余选项描述的不是「只抽报错」造成的问题。

**Q2.** A team runs a canary of a new prompt on 5% of traffic. After one day the main quality metric is up by 1 point, within the run-to-run noise measured earlier, while cost per reply is up by 30%. What is the best decision?

A. Expand to 100% because quality improved
B. Keep collecting data, treat the quality gain as not yet established, and examine the cost increase as a guardrail breach
C. Stop watching quality and look only at cost
D. Use thumbs-up and thumbs-down counts as the final verdict

- Answer: B
- Explanation: A 1-point gain inside the noise is not yet evidence, and a 30% cost rise is a guardrail signal that should be examined. Expanding ignores both, watching only cost drops the main metric, and user thumbs signals are noisy and biased, suited to trends rather than a verdict.
- 解析：落在波动范围内的 1 个点还不能算证据，成本涨 30% 是护栏信号，要查。直接扩大两样都忽略了；只看成本丢了主指标；点赞点踩有噪声也有偏，适合看趋势，不适合当最终判决。

**Q3.** Which TWO statements about online quality measurement are correct? Select two.

A. Shadow runs must not execute tools that have side effects
B. User feedback is unbiased because it comes from real users
C. Low-scoring or thumbs-down production cases should be reviewed by people and added to the offline evaluation set
D. Once offline evaluation passes, online measurement is no longer needed
E. A/B comparisons only need to track the metric the team wants to improve

- Answer: A, C
- Explanation: Shadow mode is meant to observe without side effects, and feeding confirmed bad cases back is how the evaluation set keeps up with real traffic. User feedback is biased because unhappy users respond more, offline evaluation is a snapshot of the past, and guardrail metrics must be tracked alongside the target metric.
- 解析：影子运行是观察而不产生副作用；把人工确认过的坏例子回流，是评估集跟上真实分布的办法。用户反馈有偏，因为不满意的人更爱反馈；离线评估是过去的快照；A/B 除了目标指标，还要盯护栏指标。

---

## 今天配套的官方内容

1. **视频 · Evaluating and improving Replit Agent at scale**（Anthropic 官方 YouTube，全长 27:42）
   - 看哪段：全片
   - 为什么看：Replit 讲他们的评估怎么跟上真实用户。今天的抽样、用户信号都能在里面找到影子。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/snroDwX1-JU>，原视频：<https://www.youtube.com/watch?v=snroDwX1-JU>

2. **视频 · Evals in production: CI, batch, and drift**（Anthropic 官方 YouTube，全长 3:00）
   - 看哪段：从 1:57「Catching drift in production」
   - 为什么看：时间不够就只看这一段，抽样查漂移的做法很具体。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/qpSyAg0_lHY?start=117>，原视频：<https://www.youtube.com/watch?v=qpSyAg0_lHY&t=117s>
   - 配套图文课：[Evals in production: CI, batch, and drift（Introduction to evals）](https://academy.claude.com/courses/introduction-to-evals/evals-in-production)，官方标注 10 分钟
