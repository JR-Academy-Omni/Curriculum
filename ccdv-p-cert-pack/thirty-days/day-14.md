# Day 14 · 监控看四类指标，告警对着症状

| 项 | 内容 |
|---|---|
| 阶段 | 第 11–15 天 · 变更、检索和看得见 |
| 考纲 | 域 3 Observability and Production Monitoring（12%）· 考点 3.2 Production Monitoring and Alerting |
| 学完能做到 | 定 SLI 和 SLO；按错误预算消耗速率告警；看比例和基线；质量指标也告警；按版本切片；模型更新后盯漂移；异常用量 |
| 今天的小练习 | 三条告警：可靠性、成本、质量各一条，写明指标、条件、叫谁、处理手册第一步 |
| 讲课时长 | 约 15 分钟 |
| 老师 | 小飞老师 |
| 底稿 | public/outline.json L10（3.2 部分） |

## 旁白剧本

### 开场 · welcome

**welcome-01 · 接上昨天**
昨天我们把字段列全了：模型调用记什么，工具调用记什么，一条 trace 怎么串起来。字段记下来，只是第一步。如果没人看，它们就只是磁盘上的数字。今天讲怎么把这些数字变成指标，再把指标变成告警，该叫醒的人才会被叫醒，不该叫的，让他睡觉。

**welcome-02 · 今天做完手里有什么**
今天结束时，你手里有三条写完整的告警规则：一条可靠性、一条成本、一条质量。每一条都写清楚四件事：看哪个指标，什么条件触发，叫谁，处理手册的第一步是什么。这三条是你们工单助手的值班骨架，也是考试里「告警设计」类题目的标准答案结构。

### 讲解 · idea — 四类指标

**idea-01 · 可靠性和性能**
先说看什么。监控看四类指标：可靠性、性能、成本、质量。

可靠性：各状态码的比例，各 stop_reason 的比例，重试率，工具调用失败率。底稿里有一句话我很喜欢：截断率和拒绝率突然变化，往往比错误率更早暴露问题。为什么？因为截断和拒绝，状态码是 200，错误率根本不会动。你要是只盯着 5xx，等你发现的时候，客户的投诉已经进来了。

性能：首 token 时间和总耗时的 p50、p95、p99，再加每个任务的轮数。注意，要看分位数，别只看平均值。平均值会掩盖长尾，用户感受到的是 p95。想象一下，100 个请求里 95 个都是 2 秒，5 个是 30 秒，平均值是 3.4 秒，看着还行。可那 5 个用户已经在骂街了。

**idea-02 · 成本和质量**
成本：每请求和每任务的 token 与金额，缓存命中率，按租户和功能归集。成本失控通常不是整体涨了，而是某一条路由，或者某一个租户出了问题。所以必须能按标签切开。

质量：在线评分、用户反馈、任务完成率、人工接管率。四类里，只有它能回答「答得对不对」。前三类全绿，质量照样可能在悄悄变差。

这四类指标，是给不同的人看的，别做成一张大杂烩。值班的人要看可靠性和性能，一屏之内能判断「现在有没有事」。负责成本的人，看按租户和功能切开的金额和缓存命中率。产品和质量的负责人，看评分、反馈和人工接管率的走势。同样的数据，换个人看，要摆成不同的样子。仪表盘最忌讳的是，什么都放，结果半夜三点谁也找不到该看哪一块。

**idea-03 · SLI 和 SLO**
定告警之前，先把服务等级指标定出来，简称 SLI。意思是：用哪个可以测量的数，代表「服务是好的」。比如，8 秒内给出首 token 的请求占比，任务完成率，在线评分的通过率。而目标，也就是 SLO，是这些指标要达到的水平。比如：99% 的请求，在 8 秒内给出首 token。

这里有个小提醒。选 SLI 的时候，选用户感受得到的，不选机器自己觉得重要的。服务器 CPU 是多少，用户并不关心；他的工单回复等了多久，才关心。

再补一个常见的选法。对话类的功能，比如客户在窗口里等回复，用首 token 时间做 SLI，因为人在盯着屏幕看第一个字什么时候出现。批量类的任务，比如夜里给几万张工单打标签，用任务完成时间做 SLI，没有人在盯着，关键是天亮之前跑完。同一个系统里，两类功能可以有两套 SLI，别硬凑成一个数。

### 讲解 · steps — 告警怎么定

**steps-01 · 对着症状，要有人能处理**
先是原则一：告警对着症状，而且要有人能处理。「任务完成率低于目标」，值得半夜叫人。「某台机器 CPU 高」，多半不值得。每条告警，配一份处理手册：先看什么，可能的原因，怎么缓解。你自己想想，半夜被叫醒，对着一条没有任何说明的告警，是什么感受？

**steps-02 · 用错误预算消耗速率，而不是固定阈值**
原则二：用 SLO 和消耗速率。先定目标，比如 99% 的请求在 8 秒内给出首 token，那么允许 1% 的请求不达标，这 1% 就是错误预算。告警看的，是预算被烧得有多快：一小时内烧掉了几天的预算，马上叫人；慢慢烧，就开个工单。这比固定阈值误报少得多。后面演示的时候我带你算一遍。

这里有个直觉要建立起来。固定阈值只回答「现在坏不坏」，消耗速率回答的是「照这个势头，我们撑多久」。前者在短暂抖动时容易误报，在缓慢恶化时又容易漏报。后者把两种情况都兜住了：猛烈的恶化，几分钟就叫人；缓慢的恶化，攒够了才开工单，既不吵醒人，也不会被放过。考试里碰到「怎么减少误报又不漏掉真故障」，答案基本就是这个方向。

**steps-03 · 比例和基线，质量也要告警**
原则三：用比例和基线，不用绝对数。流量有昼夜起伏，「429 超过 100 次」在高峰和凌晨，意义完全不同。高峰期 100 次可能只是 0.1%，凌晨 100 次可能就是 30%。

原则四：质量指标也要告警。模型或提示词变更后，在线评分下降，是唯一的信号，错误率不会动。要是你的告警里没有一条是质量，等于你的系统「坏了」也不会通知你。

**steps-04 · 按版本切片，模型更新后盯漂移，异常用量**
原则五：按版本切片。灰度期间，新旧版本的指标要能分开看，否则 5% 流量上的问题，会被 95% 的正常流量稀释掉。这一条，演示的时候我也给你算一下。

原则六：模型更新后盯漂移。模型版本变了以后，输出长度、拒绝率、工具调用次数、在线评分的分布，都可能移动。把更新前后的分布放在一起比，不是只看均值。

举个例子。假设换了模型以后，回复的平均长度没怎么变，可是长度的分布里，最长的那一小撮变得特别长，工具调用次数也多了一截。均值看着一切正常，分布一画，两个尾巴都翘起来了，对应的成本和延迟也就跟着往上走。这就是为什么说「放在一起比」：比整个分布，不是比一个数。

原则七：异常用量。某个租户或某个 key 的用量突然翻几倍，可能是对方的程序出了错，也可能是凭据泄露。这类告警，值得和成本告警配在一起看。

### 课堂提问 · check

**check-01 · 考考你**
来一道题。你们的工单助手，有人提议这样设告警：「任何一小时内 429 超过 100 次就叫值班」。你觉得有什么问题，怎么改更合适？自己先选。

> **Question.** An on-call engineer is paged every night at 3 a.m. by the rule "more than 100 HTTP 429 responses in an hour", although traffic is very low at that time and customers are not affected. Which change best fixes the alerting?
> A. Alert on the ratio of 429 responses to total requests against a baseline, and tie the page to a user-facing SLI such as the share of requests that meet the latency or completion target
> B. Raise the threshold to 10,000 429 responses per hour for all hours
> C. Send the alert to a channel nobody watches, so that nobody is woken up
> D. Replace the alert with a weekly report of the total number of 429 responses

**check-02 · 揭晓**
答案是 A。问题的根子是「绝对数」加「机器指标」：流量有昼夜起伏，固定的 100 次在凌晨和高峰意义完全不同。改成比例和基线，并且把叫人的条件绑在用户能感受到的指标上，才是对着症状。

B 是加大力度，把阈值提到一万，凌晨确实不会再响，可高峰期真出问题的时候也许永远不响，换了个地方出问题。C 是装作没问题：告警形同虚设，真正的故障也没人看。D 是事后补救，周报当然能看总量，但等到周末才发现，早就晚了。考试里碰到告警设计，认准三件事：比例、基线、对着症状。

### 老师演示 · demo

**demo-01 · 算一遍消耗速率和稀释**
我拿两个小算术，带你看这两条原则怎么用。数字都是假设的。

先算消耗速率。目标是：99% 的请求在 8 秒内给出首 token，周期按 30 天算，错误预算就是 1%。假设某个小时里，有 20% 的请求没做到。正常的消耗，是每小时 1%；现在是 20%，消耗速度是正常的 20 倍。按这个速度，整个月的预算，30 天乘 24 小时是 720 小时，除以 20，只能撑 36 个小时，一天半。所以这条是「马上叫人」。

再换个情景。另一个小时里，只有 2% 的请求没做到，消耗速度是正常的 2 倍。按这个速度，预算能撑 15 天。这条值得开个工单，白天处理，没必要半夜叫人。你看，同一个指标，看的是消耗得有多快，而不是「超没超过一个数」。具体几倍叫人、几倍开工单，是团队自己定的，我这里的 20 倍和 2 倍只是为了让算术清楚。

接着算稀释。假设旧版本的截断占比一直是 1%。新版本放了 5% 的流量，里面有 20% 的响应被截断。整个服务合在一起看：95% 的流量乘 1%，加上 5% 的流量乘 20%，合计是 0.95% 加 1%，等于 1.95%。从 1% 到 1.95%，在一个有日常波动的仪表盘上，几乎看不出来，可是新版本那一行的 20%，是旧版本的 20 倍。按版本切片，一眼就看见了。这就是为什么灰度期间的告警和仪表盘，必须带 version 这一列。

最后看一眼，一条完整的告警长什么样。我拿质量那条当例子，内容是假设的。

```text
告警：回复草稿在线评分通过率（按提示词版本切片）
条件：任一版本的通过率比近 7 天基线低 5 个百分点，且持续 30 分钟
叫谁：工单助手值班工程师
处理手册第一步：对比该版本和上一版本的 stop_reason 分布、输出长度分布；
              有灰度就先把该版本流量切回旧版本，再去读失败样本
```

你注意这条里的几个选择：看的是比例，不是次数；有基线，不是写死的分数；按版本切片；持续 30 分钟再报，是为了过滤一两个样本造成的抖动；处理手册的第一步，是个能马上做的动作，不是「调查一下」。你们自己写的时候，就照这个骨架。

### 你来做 · practice

**practice-01 · 写三条告警**
轮到你了。为工单助手写三条告警：可靠性、成本、质量各一条。每一条都按同一个模板写，不许只写「超过某个值就报」。

> **任务**：写三条告警规则：一条可靠性、一条成本、一条质量。
> **交付**：每条包含：指标、条件、叫谁、处理手册的第一步。
> **检查**：
> - [ ] 可靠性那条看的是比例或消耗速率，不是绝对次数；用到了 stop_reason 或状态码分布
> - [ ] 成本那条能按租户、功能或路由切开，写了基线，不是写死的金额
> - [ ] 质量那条看的是在线评分、完成率或人工接管率之一，并且按版本切片
> - [ ] 每条都写明谁被叫、处理手册第一步做什么，而不是「检查系统」

**practice-02 · 定一个 SLI 和 SLO**
再做一个小任务。为工单助手定一个 SLI 和对应的 SLO，写成一句话。再算一下：如果 SLO 是这个水平，30 天的错误预算是多少，什么样的消耗速度会让你半夜被叫醒。

> **任务**：为工单助手的「生成回复草稿」定一个 SLI 和 SLO，并算出对应的错误预算与叫人条件。
> **交付**：一句话的 SLI、一句话的 SLO、一行算式。
> **检查**：
> - [ ] SLI 是用户能感受到的数，不是机器指标
> - [ ] SLO 写了具体百分比和时间窗口
> - [ ] 写了预算耗尽时间的算式，并标出叫人和开工单的分界

### 常见的坑 · verify

**verify-01 · 只盯平均值和错误率**
这里很多人会卡住。看平均耗时，看 5xx 比例，一切正常，客户却在投诉。因为长尾被平均值掩盖了，截断和拒绝又根本不算错误。仪表盘上要有 p95，要有 stop_reason 的分布。

**verify-02 · 质量没有告警**
成本和延迟的告警大家都会配，质量的没人配，因为不好量。可模型或提示词变更以后，质量下降是唯一的信号。哪怕只有一个粗糙的在线评分，也比没有强。

**verify-03 · 灰度被稀释**
灰度发布时，仪表盘是整个服务合在一起的。5% 流量上的问题，被 95% 的好流量冲得几乎看不到。我们刚才算过，从 1% 到 1.95%，不细看就过去了。灰度期间，新旧版本一定要分开看。

顺手补一句：回滚条件也要按版本算。如果回滚条件写的是整个服务的指标，那它在灰度阶段几乎永远不会触发，自动回滚就成了摆设。

**verify-04 · 告警多得没人看**
告警不是越多越好。每条告警都响，值班的人很快就学会了不看。每条都问一句：它响的时候，有人能做点什么吗？没有，就把它降成报表或者工单。留下来的每一条，配上处理手册，宁可少，也要条条有人理。

### 小结 · wrap

**wrap-01 · 今天就记住这几句**
监控看四类指标：可靠性、性能、成本、质量。别只看平均值，要看 p95。先定 SLI 和 SLO，告警看错误预算消耗得有多快，一小时烧几天的预算就叫人，慢烧就开工单。看比例和基线，不看绝对数。告警对着症状，要配处理手册。质量也要告警。灰度时按版本切片。模型更新后，把输出长度、拒绝率、工具调用次数、评分的分布前后对比。盯异常用量，它可能是对方程序出错，也可能是凭据泄露。

**wrap-02 · 明天见**
明天是域 3 的最后一天：几百万条 trace，人怎么看？你会学到，读一条 trace 先问哪五个问题，以及怎么先聚合再下钻，怎么有偏向地抽样，怎么给失败打标签做成「失败原因排行榜」。明天的练习是看一张聚合表，找出系统性问题，再写下要抽读哪些 trace。今天的三条告警，说不定就是明天排行榜里的第一批线索。

## 课后小测

**Q1.** Which alert is most appropriate to page an on-call engineer in the middle of the night?
A. One server's CPU usage exceeds 80%
B. The task completion rate is falling below its target at a rate that will exhaust the error budget within hours
C. The total number of log lines doubled
D. A single request took longer than average

- Answer: B
- Explanation: Pages should target symptoms that users feel and that someone can act on. A fast-burning error budget on the completion rate qualifies. A single high-CPU server, more log lines, or one slow request are not necessarily user-facing problems.
- 解析：叫人的告警应该对着用户能感受到的症状，并且有人能处理。任务完成率的错误预算快速消耗符合这一点。单台服务器 CPU 高、日志量翻倍、一次请求变慢，不一定是用户可见的问题。

**Q2.** A new model version was released to replace the old one. Error rate and latency look unchanged. Which monitoring practice is most likely to reveal a behavior change?
A. Comparing the distribution of output length, refusal rate, tool call count and online quality score before and after the update
B. Checking only the average response time
C. Counting the total number of requests
D. Reviewing the server's disk usage

- Answer: A
- Explanation: After a model update, output length, refusal rate, tool call count and quality score distributions can shift without any change in error rate or latency, so they should be compared before and after the update. Average response time, request count and disk usage do not capture behavior changes.
- 解析：模型更新后，输出长度、拒绝率、工具调用次数、质量评分的分布可能变化，而错误率和延迟不变，所以要把更新前后的分布并排比较。平均响应时间、请求总数、磁盘使用都反映不了行为变化。

**Q3.** One tenant's token usage suddenly rises to several times its normal level overnight. Which TWO explanations should the team consider? (Select two.)
A. A bug in the tenant's own integration is sending far more requests
B. The credentials used by the tenant have leaked and are being used by someone else
C. The model has become more intelligent overnight
D. The dashboard's colour scheme was changed
E. The team's alert thresholds have been lowered

- Answer: A and B
- Explanation: A sudden multiple of normal usage from one tenant or key is most likely a fault in the caller's program or a leaked credential, and both should be investigated. Model intelligence, dashboard colours and alert thresholds do not generate more token usage.
- 解析：某个租户或 key 的用量突然翻几倍，最可能是对方的程序出错，或者凭据泄露，两者都要排查。模型变聪明、仪表盘配色、告警阈值变化都不会产生更多的 token 用量。

---

## 今天配套的官方内容

1. **视频 · Evals in production: CI, batch, and drift**（Anthropic 官方 YouTube，全长 3:00）
   - 看哪段：从 1:57「Catching drift in production」
   - 为什么看：一切正常却慢慢变差，看官方怎么从线上抽样抓出来。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/qpSyAg0_lHY?start=117>，原视频：<https://www.youtube.com/watch?v=qpSyAg0_lHY&t=117s>
   - 配套图文课：[Evals in production: CI, batch, and drift（Introduction to evals）](https://academy.claude.com/courses/introduction-to-evals/evals-in-production)，官方标注 10 分钟

2. **官方文档 · [Monitoring](https://code.claude.com/docs/en/monitoring-usage)**（Claude Code文档，预留 10 分钟）
   - 看哪里：「Available metrics and events」
   - 为什么看：看看现成有哪些指标，再想哪些配告警、哪些只看趋势。
   - 打开方式：点链接到官网看，免费
