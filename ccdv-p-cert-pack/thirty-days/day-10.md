# Day 10 · 限流、排队和吞吐

| 项 | 内容 |
|---|---|
| 阶段 | 第 6–10 天 · 架构、上下文和可靠性 |
| 考纲 | 域 2 Production Integration, Reliability, and Knowledge Grounding（20%）· 考点 2.2 Scale and Throughput Management |
| 学完能做到 | 看懂 RPM、ITPM、OTPM 三个维度和响应头；知道缓存读取对多数当前模型不计入 ITPM；令牌桶、背压、按租户配额、在线离线分开 |
| 今天的小练习 | 用给定额度和请求画像算吞吐上限，找出瓶颈维度和不加额度的解法 |
| 讲课时长 | 约 15 分钟 |
| 老师 | 小飞老师 |
| 底稿 | public/outline.json L08 |

## 旁白剧本

### 开场 · welcome

**welcome-01 · 接上昨天**
这几天我们讲了失败怎么分、依赖挂了怎么降。今天讲一个更日常的问题：没挂，但是不够用。流量涨起来，429 开始多了，怎么办？先别急着找人申请更高的额度。

**welcome-02 · 今天做完手里有什么**
今天结束的时候，你会自己算出一个吞吐上限：给你一份额度和一种请求画像，你能说出哪个维度先到顶，每分钟最多跑多少次，并且想出不加额度也能把它抬上去的办法。考试里这个考点叫 Scale and Throughput Management，经常考的恰恰是这种算一算的题。

### 讲解 · idea — 限流是怎么算的

**idea-01 · 三个维度，一个到顶就 429**
限流按组织和模型来算，常见的有三个维度。

RPM，每分钟请求数。ITPM，每分钟输入 token。OTPM，每分钟输出 token。

注意这个「任何一个」。三个维度里只要有一个到顶，就会返回 429。你的 RPM 还有大把余量，ITPM 满了，一样 429。很多人遇到限流，第一反应是请求太多了，其实往往是别的维度先满的。

那你怎么知道是哪个满了？响应头里有 anthropic-ratelimit 开头的一系列字段，告诉你每个维度的上限、剩余量和重置时间。底稿的建议是：把它们采集进监控，而不是等 429 出现才知道。就像开车看油表，别等车熄火了才发现没油。

**idea-02 · 缓存读取不计入 ITPM**
这里有一条对做题特别有用的事实：对多数当前模型，从缓存读取的 token 不计入 ITPM。

这句话的意思是：把缓存命中率做上去，不只是省钱，还实实在在地提高了你能跑的吞吐。同一份额度，每个请求计入限流的输入变少了，每分钟能塞的请求就多了。

**idea-03 · 把吞吐管起来：五个办法**
接着是怎么管，底稿给了五个办法。

第一，在你这一侧限流。用令牌桶，按 RPM 和 token 两个维度控制发出去的流量。比撞上 429 再退避平滑得多。具体做法是按估算的 token 数预扣，响应回来以后，再按实际用量校正。

第二，排队加背压。高峰时让请求排队，但队列有长度上限。满了就明确拒绝或降级，而不是无限堆积，堆到所有请求一起超时。背压的意思就是：我撑不住了，上游你慢一点。

第三，按租户分配额。每个租户有自己的桶，再加一个全局的桶。大客户跑批量，不会饿死小客户。

第四，在线和离线分开。不着急的任务，比如夜间打标签、批量摘要、评估跑分，走批处理接口。它是异步的，成本低一半，而且不占在线流量的限流额度。结果的顺序不保证，所以用 custom_id 对回原始请求。

第五，需要承诺容量的时候，再考虑付费保障。流量大且稳定、对可用性有硬指标的在线业务，才值得去谈专门的容量安排。别一遇到 429 就想着买容量。先把能自己解决的解决掉，剩下的缺口，才是你向别人谈容量的底气。

**idea-04 · 先看哪个维度，再想办法**
把这些合起来，形成一个做题的节奏。第一步，看是哪个维度到顶。第二步，看有没有不加额度就能解决的办法：缓存命中、挪到批处理、缩短输出、削峰。第三步，才轮到加额度或者买容量。

考试里的「限流不够用」题，几乎都是这个节奏。选项里往往有一个「申请更高额度」，它不是错的，但通常不是最好的那个。

**idea-05 · 令牌桶，说白了是什么**
令牌桶这个词听起来像算法课，其实很好懂。想象一个水桶，每秒往里滴几滴水，桶有容量上限。每发一个请求，从桶里取走一份水，水不够就等着，或者进队列。这样你发出去的流量，永远不会超过桶补水的速度，突发也只能用到桶里存的那一点。

放到我们的场景里，你要放两个桶：一个管请求数，一个管 token。因为三个维度里，请求数和输入输出 token 是分开计的，只管一个，另一个照样会撞墙。而 token 在发出去之前并不知道真实用量，所以先按估算预扣，响应回来之后，用实际的用量补回或者多扣，把桶校正过来。

**idea-06 · 租户配额，怎么想**
按租户分配额，怎么分？没有标准答案，但思路是固定的：每个租户一个桶，再加一个全局的桶，全局的桶对应你真实拿到的额度。

举个假设：全局每分钟 125 次，一百多个租户。每个租户的桶如果都设成 125，等于没有隔离。大客户的桶可以大一些，小客户的桶小一些，所有桶加起来可以超过全局，因为不可能所有租户同时满载，但每个租户自己的上限，要保证单个租户跑满，也不会吃光全局。具体怎么分，是业务决策，考试考的是你知道要这么分，并且知道为什么。

**idea-07 · 在线和离线，到底怎么分**
再多说一句在线和离线。判断标准很朴素：这个任务有没有人在屏幕前面等？

有人等，比如客户在聊天窗口里等回复，走在线路径，要快，要稳，要占在线额度。没人等，比如夜里给十万条历史工单打标签，明天早上看到结果就行，走批处理。它异步，成本低一半，也不占你在线流量的额度。

批处理还有一个小要求：结果的顺序不保证。所以提交的时候，每一条都带上 custom_id，回来之后用它对回原来的记录。如果你习惯了「第几条进，第几条出」，这里要改一改习惯。

还有，别把批处理当成万能药。要求几秒内给答复的在线业务，放进批处理，是把问题挪到了另一个地方，用户一样等不起。选哪条路，永远是看任务有没有时间要求。

最后说付费保障。流量大而且稳定，对可用性有硬指标，才值得去谈专门的容量安排。如果你的流量只是偶尔有峰，先用缓存、批处理、令牌桶、排队这些手段解决，别急着先花钱。

### 课堂提问 · check

**check-01 · 考考你**
来一道关于租户的题。选一个你觉得最稳妥的。

> **Question.** A multi-tenant ticket-assistant platform shares one organization-level rate limit. Each night, one large tenant submits a very large backlog of tickets for labeling, and during that time small tenants receive 429 errors on their live replies. The labeling is not time-critical. Which design change addresses both problems best?
> A. Send the labeling backlog through the batch interface and give each tenant its own bucket plus a global bucket for live traffic.
> B. Add exponential backoff and jitter to the small tenants' clients.
> C. Ask the large tenant to submit more slowly using a longer retry-after.
> D. Move every tenant to the largest available model to increase capacity.

**check-02 · 揭晓**
答案是 A。夜里的标签任务不着急，所以走批处理：异步、成本低一半、不占在线流量的额度。同时每个租户有自己的桶，再加全局的桶，大客户再怎么灌，也挤不掉别人的份。

B 是事后补救：小客户退避得再漂亮，额度被占着，他们还是要等。C 没对准约束：retry-after 是服务端告诉客户端什么时候再来的，不是你拿来管理别的租户的工具。D 是换个地方出问题：模型换大，不等于额度变多，限流照旧，说不定还更贵。

### 老师演示 · demo

**demo-01 · 算一次吞吐上限**
今天的重头戏，来算。注意，下面的额度和请求画像，都是我为了练习假设的，不是任何真实账户的额度，你要换成自己的数字。

假设某个模型，你的额度是：RPM 1,000，ITPM 600,000，OTPM 100,000。

工单助手一次起草回复的请求画像是：平均输入 12,000 token，其中 9,000 是可以缓存的部分，也就是系统提示、工具定义和政策资料；输出平均 800 token。

先算不用缓存。

RPM 维度：1,000 次每分钟。

ITPM 维度：600,000 除以 12,000，等于 50 次每分钟。

OTPM 维度：100,000 除以 800，等于 125 次每分钟。

三个数里取最小的，是 50。瓶颈在输入维度。你每分钟最多跑 50 次。

再算缓存命中之后。那 9,000 从缓存读取，不计入 ITPM，计入的只有 3,000。

ITPM 维度：600,000 除以 3,000，等于 200 次每分钟。

三个维度现在是 RPM 1,000，ITPM 200，OTPM 125。最小的是 125，瓶颈换成了输出维度。

同一份额度，吞吐从 50 提到了 125，是原来的两倍半。

不过现实里缓存不会百分百命中。假设命中率九成：9,000 里只有 8,100 命中，计入的是 3,000 加 900，等于 3,900。600,000 除以 3,900，约 153 次，还是比 125 大，所以瓶颈仍然是输出。

下一步呢？瓶颈在输出了，再提升就要靠缩短输出，或者加额度。这就是「先看哪个维度，再想办法」的完整过程。

**demo-02 · 高峰和批量怎么放**
接着把它放进业务里。假设工单助手在线高峰，每分钟要处理 110 个起草请求。算出来的上限是 125，余量只有 15，一点突发就会撞墙。这时候要做三件事。

第一，令牌桶挡在前面。按估算的 token 预扣，响应回来校正，让发出去的流量不超过上限的一个安全比例，而不是等着撞 429。

第二，排队有上限。突发来了，放进队列；队列满了，明确告诉用户稍后，或者降级，别让所有请求一起超时。

第三，夜间的批量标签任务挪去批处理接口。这样白天的在线额度只给在线请求用，晚上也不用跟它抢。

最后别忘了，把 anthropic-ratelimit 响应头采集进监控。这样你在 429 出现之前，就看到哪个维度的剩余量在往下掉。

**demo-03 · 响应头监控，看什么**
最后讲讲监控。anthropic-ratelimit 那一系列响应头，每个维度都给上限、剩余量和重置时间。你不用一次采全部，从最关键的开始：输入 token 的剩余量、输出 token 的剩余量、请求数的剩余量。

把剩余量除以上限，得到一个比例，画成曲线。然后你回头看那次 429：是哪条曲线先掉到零？这就把「感觉请求太多了」变成了「是输入 token 在晚上八点到九点之间先耗尽」。

阈值设多少，是你自己根据业务定的，没有标准答案。但有一个原则：告警要在剩余量见底之前响，不是 429 出现之后才响。这样你有时间去挪批量任务、切降级，而不是在半夜被动地处理一次事故。

你还可以把前面那张算式表和这条曲线对照起来：算式告诉你理论上限，曲线告诉你实际用了多少，两边对得上，你对系统容量的判断才算真正有底。

### 你来做 · practice

**practice-01 · 自己算一遍**
今天的练习，要自己动手算。

> **任务**：自己设定一份额度（RPM、ITPM、OTPM）和一种请求画像（平均输入、可缓存部分、平均输出），写明这是假设的数字，算出三个维度各自的上限。
> **交付**：一张算式表，加一句话：瓶颈在哪个维度。再算一遍缓存命中之后的结果。
> **检查**：
> - [ ] 三个维度都算了，取的是最小值
> - [ ] 缓存命中之后，只把不能从缓存读取的那部分算进 ITPM
> - [ ] 明确指出了瓶颈有没有换维度
> - [ ] 写明了这份额度是你假设的

**practice-02 · 写出不加额度的解法**
第二个任务，是把算式变成办法。

> **任务**：针对你算出的瓶颈维度，列出至少三个不加额度的解法，并说明各自压的是哪个维度。
> **交付**：三行，每行一个办法加一句理由。
> **检查**：
> - [ ] 至少有一个办法是提高缓存命中，或者把会变的内容挪出缓存前缀
> - [ ] 至少有一个办法是把不着急的任务挪去批处理
> - [ ] 有一条是令牌桶、排队上限或按租户配额里的一种
> - [ ] 每个办法都对应了具体的维度

### 常见的坑 · verify

**verify-01 · 只盯着 RPM**
这里很多人会卡住：429 来了，就看请求数。可请求数还有大把余量，是输入 token 先满的。看响应头，别猜。

**verify-02 · 把批处理当在线的加速器**
批处理是异步的，结果顺序不保证，要靠 custom_id 对回去。它省钱、不占在线额度，但绝不是让在线请求更快的办法。题目里是有响应时间要求的在线服务，选批处理就是选错了。

**verify-03 · 无限排队**
队列没有上限，高峰的时候一路堆下去，最后每个请求都超时，等于所有用户同时失败。要有上限，满了就拒绝或降级，这才叫背压。

**verify-04 · 把输出维度忘了**
算吞吐的时候，很多人只算输入，把输出忘了。一旦缓存做好，输入维度不再是瓶颈，输出维度就冒出来了，像刚才那道算例里一样。三个维度都要算，取最小，别只盯一个。

### 小结 · wrap

**wrap-01 · 今天就记住这几句**
限流看三个维度：RPM、ITPM、OTPM，任何一个到顶都 429。响应头里有各个维度的剩余量，要采集进监控。多数当前模型从缓存读取的 token 不计入 ITPM，所以缓存命中既省钱又提吞吐。管吞吐五个办法：自己这侧令牌桶、排队加背压、按租户配额、在线离线分开、真有需要再付费保障。做题的节奏：先看哪个维度，再想不加额度的办法，最后才考虑加额度。

**wrap-02 · 明天见**
明天是第 11 天，还在域 2。我们讲 MCP 服务器怎么当成生产依赖来管，还有提示词、模型、工具、检索这四样东西的变更，怎么走同一套灰度和回滚。今天辛苦了。这一周的可靠性第一半就到这里，你一路算了不少数，别慌，数字会越算越顺手。把你的吞吐算式存进运行手册吧。

## 课后小测

**Q1.** A model's rate limits for your organization are 2,000 RPM, 300,000 ITPM and 60,000 OTPM. Each request has about 6,000 input tokens, none cached, and about 400 output tokens. What is the maximum number of requests per minute, and which dimension limits it?
A. 150 requests per minute, limited by output tokens
B. 50 requests per minute, limited by input tokens
C. 2,000 requests per minute, limited by request count
D. 750 requests per minute, limited by input tokens

- Answer: B
- Explanation: Divide each limit by the per-request usage: 2,000 requests, 300,000 / 6,000 = 50 for input, and 60,000 / 400 = 150 for output. The smallest value, 50, is the ceiling and input tokens are the bottleneck. The other options pick a dimension that is not the lowest or miscalculate.
- 解析：把每个额度除以每次请求的用量：请求数 2,000，输入 300,000 除以 6,000 等于 50，输出 60,000 除以 400 等于 150。最小的 50 就是上限，瓶颈在输入 token。其他选项选了不是最小的维度，或者算错了。

**Q2.** A nightly job labels 40,000 records. It is not time-critical, but it currently runs through the same real-time path as customer-facing requests and triggers 429 errors for those customers. Which change is most appropriate?
A. Run the job through the batch interface, and use custom_id to match results back to the records.
B. Run the job through the batch interface and rely on the result order to match records.
C. Keep the job on the real-time path but retry every 429 immediately.
D. Reduce the number of customers using the service during the night.

- Answer: A
- Explanation: Batch processing is asynchronous, cheaper and does not consume the online rate limit, which suits a job that is not time-critical. The order of batch results is not guaranteed, so custom_id is how you match them back. Option B relies on an order that is not guaranteed, and C makes the contention worse.
- 解析：批处理异步、成本更低，而且不占在线流量的限流额度，适合不着急的任务。批处理结果的顺序不保证，所以要用 custom_id 对回原始记录。B 依赖了不保证的顺序，C 会让争抢更严重。

**Q3.** The team wants to raise throughput without asking for a higher limit. Which two changes help? Select two.
A. Move content that changes on every request out of the cached prefix so the cache is hit more often.
B. Remove the rate-limit headers from monitoring to reduce overhead.
C. Meter outgoing traffic with a token bucket on the client side, using estimated tokens and correcting with actual usage.
D. Retry every 429 immediately, without waiting.

- Answer: A, C
- Explanation: Better cache hits mean fewer input tokens count toward the input limit for most current models, and a client-side token bucket smooths traffic so fewer requests hit the limit at all. Removing headers hides the problem, and immediate retries add load while the limit is exhausted.
- 解析：缓存命中更高，对多数当前模型来说计入输入限额的 token 就更少；客户端令牌桶让流量更平滑，撞到限额的请求也更少。去掉响应头只会让问题看不见，立刻重试则会在额度耗尽时增加负载。

---

## 今天配套的官方内容

1. **官方文档 · [Rate limits](https://platform.claude.com/docs/en/api/rate-limits)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Cache-aware ITPM」
   - 为什么看：缓存读取算不算进限额，今天最容易考的一点就在这。
   - 打开方式：点链接到官网看，免费

2. **官方文档 · [Rate limits](https://platform.claude.com/docs/en/api/rate-limits)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Response headers」
   - 为什么看：做背压要读的数字，都在响应头里。
   - 打开方式：点链接到官网看，免费
