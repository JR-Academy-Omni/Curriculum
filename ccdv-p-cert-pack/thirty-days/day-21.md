# Day 21 · 账单翻倍，先查哪条路由

| 项 | 内容 |
|---|---|
| 阶段 | 第 21–25 天 · 成本、延迟和护栏 |
| 考纲 | 域 6 Cost and Latency Optimization at Scale（8%）· 考点 6.1 Cost Architecture at Scale |
| 学完能做到 | 用「每完成一个合格任务的成本」算账；七个杠杆先做不伤质量的；缓存的前缀、保质期、最小长度；级联路由怎么算；多租户预算和缓存边界 |
| 今天的小练习 | 一次路由对账：用一组假设数据算 token 总量、缓存后的计价结构、降低重试率的收益，选出先做哪项，并写下怎么验证质量没变 |
| 讲课时长 | 约 15 分钟 |
| 老师 | 小飞老师 |
| 底稿 | public/outline.json L13（6.1 成本架构） |

## 旁白剧本

### 开场 · welcome

**welcome-01 · 接上昨天**
昨天我们聊了怎么在线上持续知道一个版本好不好：抽样评分、灰度、影子运行。今天换一个让人睡不着的问题。月底，财务把账单发给你，数字比上个月翻了一倍。老板问：钱花哪儿去了？你总不能说「大概是用的人变多了吧」。

**welcome-02 · 今天做完手里有什么**
今天是域 6 的第一天，也就是 Cost and Latency Optimization at Scale。这个域只占 8%，是八个域里权重最小的。但别因此跳过它。它考的不是计算，是顺序：账单出问题时，你先动哪个杠杆。做完今天的课，你手里会有一次完整的路由对账，还有一句能向老板说清楚的话：我先做哪一项，为什么，怎么证明质量没掉。

### 讲解 · idea — 先量，再省

**idea-01 · 钱花在四个数上**
优化成本的第一步，是知道钱花在哪。每次调用返回的 usage 里有四个数：普通输入、缓存写入、缓存读取、输出。你要做的，是把这四个数按路由、按功能、按租户、按模型汇总。

汇总完你通常会发现一件事：少数几条路由，占了大部分花费。就像家里的电费，你以为是灯泡，结果是那台一直开着的热水器。先找到热水器，再谈灯泡。

**idea-02 · 别用每请求成本**
算账的单位要选对。很多人习惯算每请求成本，这个数会骗你。

想象你们组有两条路径。A 路径每次便宜，但输出格式老不合格，三次里要重试一次，有时还得升级到大模型重做。B 路径每次贵一点，但一次就对。你只看单次，A 看着省。可你把整单算下来，A 反而更贵。

所以考试和工作里都用同一个单位：每完成一个合格任务的成本。总花费，除以最终交付合格的任务数。重试的钱、升级的钱，全都算进分子里。分母只数合格的。这样一来，「便宜但老失败」的路径就藏不住了。

**idea-03 · 七个杠杆，有先后**
钱要降，手段很多。但顺序不能乱。底稿把它排成七步。

第一步，提示缓存：重复的前缀按折扣价读取。第二步，精简输入：裁掉用不上的工具定义、过长的历史、超大的工具结果。第三步，控制输出：输出 token 单价最高，所以要求简洁的格式、用结构化输出、别让模型复述输入。第四步，批处理：异步任务可以半价，但只适合不要求实时的工作。第五步，减少轮数：agent 每多一轮，整段历史就要再付一次钱，所以更好的工具说明、一次返回够用的信息、并行工具调用，都能省。

前五步基本不影响质量，应该先做完。第六步，调低 effort，少花思考 token。第七步，换小模型或分层路由，单价低。这后两步是在拿质量换钱，必须在评估集上确认质量没掉才能上。

这里很多人会卡住。考试里有一类很常见的错误选项：看到账单高，直接「换成更小的模型」。它不一定错得离谱，但它跳过了前面五步，也没有先验证质量。题目要是问「最先该做什么」，这种选项八成是陷阱。

**idea-04 · 级联路由要把账算全**
分层路由有一种常见做法叫级联：先让小模型处理，按质量信号，比如置信度不够、校验没过，再升级到大模型。听起来很美。

但算它划不划算，你得把升级那部分的重复输入和额外延迟都算进去。同一份输入，先给小模型付一遍，升级后又给大模型付一遍。升级比例一高，它可能比一上来就用大模型还贵。所以别凭感觉，拿升级比例去乘一乘。

**idea-05 · 缓存的三个脾气**
提示缓存是最先该做的手段，但它有三个脾气，你得摸清。

第一，它按前缀匹配。请求的渲染顺序是工具定义、系统提示、消息。断点之前只要有任何一个字节变了，后面整段全部失效。所以稳定的内容放前面，变化的内容放后面。

第二，它有保质期。默认几分钟没人读，缓存就过期了。可以选更长的保质期，但写入的价格更高。流量稀疏的路由，比如十分钟才来一个请求，用默认保质期，可能每次都在付写入的钱，却从来读不到。这就是白交了入场费，一次菜都没吃。

第三，它有最小长度。前缀太短，不会被缓存，而且不报错。你以为开了缓存，其实什么都没发生。

**idea-06 · 怎么知道缓存在干活**
看 usage 里的缓存读取量。如果连续多次请求，缓存读取都是零，说明有东西在悄悄改你的前缀。

常见的元凶有这几个：系统提示里塞了时间戳或请求 ID；工具列表的顺序每次不一样；JSON 序列化时键的顺序不稳定；按用户拼进系统提示的个性化内容，放在了共用内容前面。你查的时候，就拿两次请求的前缀做一次逐字节比对，多半一眼就能看到那个罪魁祸首。

**idea-07 · 多租户下的三条线**
最后说多租户。我们的工单助手服务很多家客户，成本要能算到每一家头上。

第一条线：每个租户的用量要能单独算出来，按 workspace、按 key，或者按请求上的业务标签。第二条线：预算是硬约束。到了上限要降级或停止，而不是月底才发现。对 agent 任务，每个任务都要设 token 和轮数上限，免得一个跑飞的任务烧掉一整天的预算。第三条线：缓存不能跨信任边界共用私有内容。共用的系统提示可以共享缓存，但某个租户的私有文档，绝不能出现在别人能命中的前缀里。

另外，预测也是架构的一部分。拿历史用量按路由建一个简单的模型：请求量乘以每请求的各类 token。新功能上线、流量增长之前先估一遍，事后再和实际账单对账。实际数据可以用 Usage and Cost API，按 workspace、模型等维度取。

**idea-08 · 轮数为什么是隐形的大头**
再多说一句轮数，因为它最容易被忽略。agent 每多一轮，前面整段历史都要再付一次钱。假设退款流程里，agent 的历史已经有 6,000 token，它再多调一轮工具，这 6,000 token 就又算一遍。八轮下来，光是重复付的历史就是好几万 token。所以工具说明写得清楚、一次返回够用的信息、能并行的工具调用一起发出去，每省掉一轮，省的不是一句话，是整段历史。

### 课堂提问 · check

**check-01 · 考考你**
好，来一道场景题。假设你们组的工单助手，白天对话类的路由每个请求都带同一份很长的政策说明，请求量很大。账单涨了，老板要你一周内降本，而且明确说：回复质量一点都不能下降。你手里有这几个选项，先别急着翻笔记，凭刚才的顺序选一个。

> **Question.** A support-assistant route sends the same 6,000-token policy block at the start of every request, and request volume has doubled this month. Spend rose sharply, and leadership requires that reply quality must not drop. Which action should the team take first?
> A. Move the whole route to the smallest available model.
> B. Keep the policy block byte-for-byte stable at the front of the prompt and confirm cache reads are showing up in usage.
> C. Lower the effort setting for every request on the route.
> D. Cap monthly spend and stop the route when the cap is reached, without changing the prompt.

**check-02 · 揭晓**
答案是 B。这条路由的账单主体，是那份每次都重复的 6,000 token 前缀。让前缀逐字节稳定，再看 usage 里的缓存读取量，是不伤质量的第一步，也最对症。

A 是换小模型，属于拿质量换钱，题目已经说了质量不能掉，而且没有先做前面的步骤，是「加大力度」型的错误。C 调低 effort 也一样，是拿思考换钱，会影响质量。D 看着像在管预算，但它是事后补救：到了上限就停，等于让客户用不了，并没有把单位成本降下来，也没有对准「质量不能掉」这条约束。

### 老师演示 · demo

**demo-01 · 手把手做一次路由对账**
我们一起算一遍。先说清楚，下面所有数字都是我设定的假设，用来练手，不是谁家的真实账单。

假设某条路由一天 20,000 次请求。每次输入 9,000 token，其中 7,000 是固定的系统提示加工具定义，剩下 2,000 是这次工单自己的内容。每次输出 800 token。现在没有缓存。另外，有 15% 的请求因为输出格式不合格，要重试一次。

第一步，先算重试带来的真实调用数。20,000 次里，15% 是 3,000 次重试，所以一天实际调用 23,000 次。

第二步，算 token 总量。输入：23,000 乘 9,000，等于 2.07 亿。输出：23,000 乘 800，等于 1,840 万。这就是你对账的起点。

```text
实际调用  = 20,000 × (1 + 0.15) = 23,000
输入总量  = 23,000 × 9,000 = 207,000,000
输出总量  = 23,000 × 800   =  18,400,000
```

第三步，看缓存。启用以后，每次调用里那 7,000 token 的固定前缀，变成按缓存读取计价；剩下 2,000 token 照普通输入计价。也就是说，9,000 里有七千，约 78%，从原价换成了读取价。再加一个提醒：每个保质期周期里，第一次要付缓存写入，比普通输入略贵。这条路由一天 20,000 次，平均每 4 秒来一个请求，流量够稠，保质期内能反复读到，写入的钱很快摊平。

第四步，看重试。把重试率从 15% 降到 3%，重试从 3,000 次变成 600 次。一天的调用从 23,000 次降到 20,600 次，少了 2,400 次，约 10.4%。注意，这 10.4% 是输入、输出一起少，因为重试一次是整个调用重来。

最后，哪个收益大？这里我要诚实：底稿没有给价格，我也不编折扣数字。你在真实对账时，把官方定价页的当前价格代进去就行。判断方法是：缓存把约 78% 的输入换成读取价，但输出一分没动；降重试是把输入输出的账一起砍掉约 10%，而且每完成一个合格任务的分母也更干净。哪个先做，要看你的价格表。但无论算出谁大，两项都属于不伤质量的前五步，都该排在换模型前面。

### 你来做 · practice

**practice-01 · 做一次对账**
现在轮到你了。拿刚才的假设数据，自己再算一遍，别看我的答案。如果你手头有真实路由，也可以换成真实的数。关键是每一步都写下来，这样对账单交给同事，他能照着复核。

> **任务**：按下面的假设做一次路由对账。某路由一天 20,000 次请求，每次输入 9,000 token（其中 7,000 是固定的系统提示加工具定义）、输出 800 token，目前没有缓存；其中 15% 的请求因为输出格式不合格被重试一次。
> **交付**：一张对账表，写明：每天的输入和输出 token 总量；启用缓存后，输入按哪几类计价、各多少；重试率降到 3% 能少多少次调用；按「每完成一个合格任务」算，你认为哪一项收益最大，并写出理由。
> **检查**：
> - [ ] 总量里包含了重试那部分调用，不是只算 20,000 次
> - [ ] 缓存后的输入拆成了缓存读取和普通输入两类，并提到首次写入
> - [ ] 比较收益时用的是「每完成一个合格任务」，不是每请求
> - [ ] 没有凭空写价格；用价格的地方标明「代入官方定价页当前价」

**practice-02 · 写下先做哪项，怎么验证**
对账表下面再写两句话。第一句：你会先做哪一项。第二句：怎么验证质量没变。比如，缓存和降重试都不改提示的语义，但你仍然要在评估集上跑一遍，对比前后质量。这一步是考试里的关键词：影响质量的手段，必须有评估验证。

> **任务**：在对账表末尾写两句话：先做哪一项，以及用什么方式确认质量没变。
> **交付**：两句话，每句不超过 40 个字。
> **检查**：
> - [ ] 先做的是不伤质量的手段，而不是换小模型
> - [ ] 验证方式提到了评估集或前后对比

### 常见的坑 · verify

**verify-01 · 缓存开了却一直读不到**
这里很多人会卡住：明明加了缓存，账单没变。别慌，先看 usage 里的缓存读取量。连续几次都是零，就去找那个悄悄改前缀的东西：时间戳、请求 ID、乱序的工具列表、不稳定的键顺序。还有一种可能是前缀太短，没到最小长度，缓存根本没启动，而且没有任何报错。

**verify-02 · 只看每请求成本**
第二个坑是单位。你看到某条路径每请求最便宜，就把它当成赢家。可它如果经常失败重试，或者经常升级到大模型重做，整单算下来更贵。永远回到：总花费除以交付合格的任务数。

**verify-03 · 把私有内容放进共用前缀**
第三个坑和安全有关。为了让缓存命中率高，有人把某个租户的私有文档拼进共用前缀。这是在跨信任边界共用缓存。共用的系统提示可以共享，租户私有的内容不能被别人命中。成本再漂亮，这一条也不能碰。

### 小结 · wrap

**wrap-01 · 今天就记住这几句**
记住四句话。账要先量，按路由、功能、租户、模型汇总 usage 的四个数。单位用每完成一个合格任务的成本。前五步，缓存、精简输入、控制输出、批处理、减少轮数，基本不伤质量，先做；effort 和换小模型，必须有评估验证。缓存按前缀、有保质期、有最小长度，读取量为零就去查前缀。

**wrap-02 · 明天见**
成本聊完，明天聊另一半：延迟。你会看到一个有意思的现象，首 token 很快，用户还是等了一分钟。明天我们把延迟拆成三段，看每一段该用什么手段压。

## 课后小测

**Q1.** A team's ticket-tagging route has a 5-token average output but a 12,000-token input made of a long fixed instruction block followed by a per-request timestamp line and then the ticket text. Cache read tokens in usage are zero across many consecutive requests. What is the most likely cause and fix?
A. The output is too short to be cached; lengthen the output.
B. The per-request timestamp sits inside the stable prefix; move it after the fixed content so the prefix stays identical.
C. Cache reads are always zero for tagging routes; no fix is possible.
D. The model is too small; switch to a larger model so caching activates.

- Answer: B
- Explanation: Prompt caching matches on the prefix, so any change before the cache breakpoint invalidates everything after it. A timestamp or request ID inside the stable portion changes on every call, producing repeated zero cache reads. Output length does not affect prefix caching, and model size is unrelated to cache matching.
- 解析：缓存按前缀匹配，断点之前只要有一个字节变，后面全部失效。时间戳或请求 ID 混在固定指令里，每次都不一样，所以缓存读取一直是零。输出长短和模型大小都和前缀匹配无关，所以 A、D 错；C 说无解是错的，把变化内容挪到固定内容后面就行。

**Q2.** Two routes handle the same task. Route X costs less per request but 20% of its responses fail validation and are retried once. Route Y costs more per request and almost never retries. Which metric best shows which route is actually cheaper?
A. Average cost per request for each route.
B. Total spend divided by the number of tasks that were finally delivered in acceptable form.
C. Average output tokens per call for each route.
D. The number of requests each route handled last month.

- Answer: B
- Explanation: Cost per delivered, acceptable task includes the money spent on retries and escalations in the numerator and counts only successful outcomes in the denominator. Cost per request hides that failed attempts still cost money. Output tokens and request counts say nothing about the price of a good result.
- 解析：「每完成一个合格任务的成本」把重试和升级的花费都算进分子，分母只数合格的结果。每请求成本会掩盖失败尝试同样花钱。输出 token 和请求量说不出一个合格结果值多少钱。

**Q3.** A multi-tenant ticket assistant wants to lower cache costs. Which TWO practices are consistent with safe cost architecture? (Select two.)
A. Put each tenant's private policy documents into the shared system prompt so every tenant can hit the same cache.
B. Set a token limit and a turn limit on each agent task so a runaway task cannot consume a whole day's budget.
C. Track usage per tenant through workspaces, keys, or business tags on requests.
D. Wait for the monthly invoice to see which tenant went over budget.
E. Switch every route to a smaller model before checking quality on an evaluation set.

- Answer: B and C
- Explanation: Per-task token and turn limits keep a runaway agent from burning the budget, and per-tenant usage tracking makes cost attributable and budgets enforceable. Sharing private documents in a common prefix crosses a trust boundary, waiting for the invoice finds problems too late, and switching models without evaluation trades quality for money without checking.
- 解析：给每个 agent 任务设 token 和轮数上限，能防止跑飞的任务烧光预算；按租户单独统计用量，成本才算得到每家、预算才管得住。把租户私有文档放进共用前缀是跨信任边界共享；等月账单是事后才发现；不做评估就换小模型是拿质量换钱。

---

## 今天配套的官方内容

1. **官方 Notebook · Usage & Cost Admin API Cookbook**（anthropics/claude-cookbooks，MIT 许可，预留 15 分钟）
   - 看哪里：「Grouping and Filtering」
   - 为什么看：账单翻倍先分组看：哪个模型、哪个工作区。查询代码直接能改。
   - 放在哪：[`official/claude-cookbooks/observability/usage_cost_api.ipynb`](../official/claude-cookbooks/observability/usage_cost_api.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/observability/usage_cost_api.ipynb>

2. **官方 Notebook · Cost Optimization on the Claude API**（anthropics/claude-cookbooks，MIT 许可，预留 20 分钟）
   - 看哪里：「Before you start optimizing」「Putting it all together」
   - 为什么看：官方一步步把一个理赔 agent 的成本降下来。先看“动手之前”那节，别乱砍。
   - 打开方式：文件较大，直接在 GitHub 上看：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/cost_optimization/cost_optimization.ipynb>

3. **视频 · Cut the cost of tool-heavy workflows**（Anthropic 官方 YouTube，全长 3:45）
   - 看哪段：全片
   - 为什么看：工具多的流程怎么省钱，不到四分钟。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/gccCX7-qkvk>，原视频：<https://www.youtube.com/watch?v=gccCX7-qkvk>
   - 配套图文课：[Cut the cost of tool-heavy workflows（Tool use with the Messages API）](https://academy.claude.com/courses/tool-use-with-the-messages-api/cut-the-cost-of-tool-heavy-workflows)，官方标注 15 分钟
