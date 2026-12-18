# Day 22 · 首 token 快，不等于做完快

| 项 | 内容 |
|---|---|
| 阶段 | 第 21–25 天 · 成本、延迟和护栏 |
| 考纲 | 域 6 Cost and Latency Optimization at Scale（8%）· 考点 6.2 Latency Engineering |
| 学完能做到 | 拆开排队、首 token、生成三段；手段对号入座；看 p95；对话类看首 token，任务类看完成时间；成本和延迟的取舍按题目约束选 |
| 今天的小练习 | 给一条慢请求的分段耗时，写出三项改动和各自压的是哪一段 |
| 讲课时长 | 约 15 分钟 |
| 老师 | 小飞老师 |
| 底稿 | public/outline.json L13（6.2 延迟工程） |

## 旁白剧本

### 开场 · welcome

**welcome-01 · 接上昨天**
昨天我们把账单拆开，找到钱花在哪，学会了用每完成一个合格任务的成本算账。今天是域 6 的下半场，Latency Engineering，也就是延迟工程。

**welcome-02 · 今天做完手里有什么**
想象一下，产品经理拿着一张截图冲到你工位：用户说工单助手「卡」。你去看监控，平均响应 3 秒，挺好的呀。这就是今天要拆的第一个坑。做完今天的课，你手里会有一张分段耗时表：一条慢请求的时间花在哪三段，你打算动哪几处，每一处压的是哪一段。

### 讲解 · idea — 延迟是三段，不是一个数

**idea-01 · 一条公式记住三段**
先记一条公式。总延迟，约等于排队和网络，加首 token 时间，加输出 token 数除以生成速度。

排队和网络，是请求发出去、到真正开始处理之间等的时间。首 token 时间，是从发出请求到你看见第一个字的时间。它主要取决于三件事：输入有多长、有没有命中缓存、模型开始输出之前思考了多久。生成时间，几乎只取决于要输出多少 token。输出 2,000 token，就是比输出 200 token 慢得多。

如果是 agent 任务，还要再乘一个轮数，再加上每次工具执行的时间。这就是为什么一个 agent 会比一次问答慢得多：不是模型变慢了，是它做了很多轮。

**idea-02 · 手段要对号入座**
公式的好处是，每一段都有对应的手段。你不能看到「慢」就乱动，得先问：慢在哪一段？

想让用户更早看到东西，用流式输出。注意，总时长没变，但体感差别很大，就像饭店先上一碟小菜，你就不那么着急了。想缩短首 token 时间，缓存长前缀、精简输入、对简单请求调低 effort。想缩短生成时间，让输出更短，或者用更快的模型、更快的输出模式。想减少轮数，用并行工具调用、把几步合并成一个工具、预先取好一定会用到的数据。想缩短工具时间，给工具本身加超时、并发、缓存。想消除排队，在自己这一侧做限流和容量规划，避免撞上 429 再退避。

你看，每一条手段都只管一段。题目问「用户抱怨等了很久才看到第一个字」，答案在首 token 那一行；问「回复很长、一直在吐字」，答案在生成那一行。对不上号的选项，就是干扰项。

**idea-03 · 别只看平均，盯 p95**
第二个要点，是看 p95。平均延迟会掩盖长尾。

底稿里有一个例子：一个服务平均 3 秒，p95 是 20 秒。听起来平均不错，可是每二十个用户，就有一个等了 20 秒甚至更久，那个人就在骂。所以目标和告警都要对着 p95 或 p99 来定，别对着平均数。

你可以换个角度想：用户不会按平均数过日子，每个人只经历自己那一次请求。你的告警如果只对着平均数，等它响的时候，长尾那批人早就骂了好几轮。把 p95 画在大盘最显眼的位置，值班的人一眼就能看到有没有人在受罪。这比任何漂亮的平均线都诚实。

**idea-04 · 你在优化哪个数**
第三个要点，要分清你在优化哪个数。

假设你们的 agent 一上来先吐一句「好的，我来看看」，然后连着调八轮工具。它的首 token 时间非常漂亮，几百毫秒就出来了。可用户还是等了整整一分钟才拿到结果。首 token 快，不代表任务完成得快。

所以规矩是这样的：对话类产品，用户盯着屏幕看字出来，看首 token 时间；任务类产品，用户交代完就去干别的了，只关心什么时候做完，看完成时间。考试里一旦出现「聊天界面」，往首 token 想；一旦出现「后台任务」「夜间处理」，往完成时间想。

**idea-05 · 成本和延迟，有时同向，有时相反**
最后一块，成本和延迟的关系。它们有时一致，有时相反。

一致的例子是缓存：前缀命中缓存，两个都省。相反的例子有三个。批处理省钱，但慢，它是异步的，适合不着急的活。更快的输出模式，快了，但贵。并行工具调用，轮数少了，快了，但可能多花一些 token。

怎么选？看题目给的约束。比如「必须在 5 秒内响应」，那就是延迟优先，可以接受贵一点。比如「夜间处理，不着急」，那就是成本优先，批处理正合适。答案要满足题目那条约束，不是满足你自己的偏好。

**idea-06 · 动手前先问三个问题**
所以遇到「太慢」，我建议你养成三问的习惯。第一问：慢的是 p95 还是平均？第二问：用户感受到的是首 token 还是完成时间？第三问：时间花在排队、首 token、生成，还是工具和轮数？三个问题答完，手段基本就定了，剩下的就是验证。

**idea-07 · 排队那一段，别忘了是你自己的事**
排队和网络这一段，很多人觉得是别人家的事，其实有一大块在你手里。流量高峰时，你的请求一窝蜂发出去，撞上 429，再靠退避重试，用户看到的就是莫名其妙多等了几秒。解决办法在自己这一侧：做限流，让请求匀速出去；做容量规划，高峰前就知道自己需要多少额度。把排队消掉，比等它自己好起来靠谱。

**idea-08 · 工具时间也是延迟**
agent 的延迟里，还有一块容易被忽略：工具自己的耗时。假设查订单的接口平均 1.5 秒，一个任务要调六次，光工具就是 9 秒，跟模型快不快没关系。这时候该动的是工具本身：加超时，免得一个卡住的接口拖死整个任务；能并发的并发；查得很频繁的数据加缓存。模型再快，也救不了一个慢工具。

**idea-09 · 先有数据，再谈优化**
还有一件事，你得知道慢在哪段，前提是你记了。还记得第 13 天的埋点吗？每次模型调用和工具调用的耗时、一条 trace 串起整个任务，都是为了今天这种时刻。没有分段耗时，你只能凭感觉说「好像是模型慢」，这在线上就是猜。有了分段数据，你就能指着那一行说：时间花在这儿。

### 课堂提问 · check

**check-01 · 考考你**
来一道场景题。工单助手的聊天窗口，用户抱怨「点了发送以后，屏幕一片空白，要等好几秒才有字」。可一旦字开始出来，速度是正常的，最后整段回复的总时间也在可接受范围内。你来选，最该先动哪里？

> **Question.** Users of a chat-based support assistant complain that after sending a message the screen stays blank for several seconds. Once text appears it flows at a normal speed, and the total time to the full reply is acceptable. Which change best targets the complaint?
> A. Enable streaming so the reply appears as it is generated.
> B. Switch the route to the Batch API to cut cost.
> C. Increase the maximum output tokens so replies are more complete.
> D. Add a retry with exponential backoff to every request.

**check-02 · 揭晓**
答案是 A。用户抱怨的是看到第一个字之前的空白，而总时间本身可以接受。流式输出不改变总时长，但让用户更早看到内容，体感差别很大，正好对上。这里其实还可以加上缓存长前缀、精简输入，去缩短首 token 时间，不过这些没出现在选项里。

B 是「换个地方出问题」：批处理是异步的，聊天窗口用它，用户等得更久。C 是加大力度：输出上限调大，只会让生成更长，不会让第一个字更早出现。D 是事后补救：重试和退避处理的是失败，而这里请求没有失败，只是第一个字出得慢。

### 老师演示 · demo

**demo-01 · 把一条慢请求拆成三段**
我们拆一条。同样先声明：下面的数字，是我为了练手设定的假设。

假设工单助手有一条生成回复草稿的请求，总共 32.7 秒。拆开看：排队和网络 0.3 秒；首 token 时间 2.4 秒，输入大概 14,000 token，没有命中缓存；输出 1,500 token，假设生成速度是每秒 50 个 token，所以生成时间是 30 秒。0.3 加 2.4 加 30，正好 32.7。

```text
总延迟 = 排队和网络 + 首 token + 输出 token ÷ 速度
       = 0.3 + 2.4 + 1,500 ÷ 50
       = 0.3 + 2.4 + 30.0 = 32.7 秒
```

一眼就能看出来，约 92% 的时间花在生成上。你要是去优化排队，哪怕把它降到零，也只省 0.3 秒。方向对不对，比用力重要得多。

这里再补一个小细节，免得你算错。我刚才说约 92%，是 30 除以 32.7。优化之前先算比例，这是个好习惯：占比不到 10% 的那一段，你就算把它降为零，收益也有限，不值得先动。占比最大的那一段，哪怕只压一小半，也比把小头压到零有用。

那我们动哪几处？第一项，让输出更短。草稿其实不需要 1,500 token，要求简洁格式、别复述输入，假设压到 600 token，生成时间就是 600 除以 50，等于 12 秒，总共约 14.7 秒，一下子省了 18 秒。第二项，缓存那 14,000 token 里固定的部分，首 token 时间会缩短，具体缩多少，要实测，我不替你编。第三项，开流式输出，总时长不变，但用户在 2 秒多的时候就能开始读，不用盯着空白屏幕等 30 秒。

再换一个 agent 的例子。假设一次退款任务要 6 轮，每轮模型约 2 秒，每轮工具执行约 1.5 秒，一共约 21 秒。如果其中查订单和查政策这两个工具相互不依赖，改成同一轮并行调用，轮数从 6 降到 5，就能少掉一整轮的模型时间加工具时间。把「一定会用到」的数据提前取好，还能再省一轮。这就是减少轮数这一行的威力。

**demo-02 · 用 p95 看这条请求**
最后用 p95 再看一眼。假设你把这条草稿请求过去一周的耗时排了序，一百个里取第 95 个，是 41 秒，而平均只有 15 秒。这说明大多数请求都挺快，但有一小撮特别慢。你去翻那几十条慢请求，发现它们有个共同点：输出特别长，客户在工单里贴了一大段日志，模型把日志又复述了一遍。这就是为什么我一直说，别让模型复述输入。长尾背后常常藏着一个很具体的原因，找到它，比泛泛地「加速」管用得多。你的小练习也是同一个思路：先拆段，再找占时最多的那一段，再动手。

### 你来做 · practice

**practice-01 · 看分段，选三项改动**
下面是你自己的任务。我给你一条慢请求的分段耗时，你来判断。

> **任务**：某条后台请求，总延迟 44 秒（以下全是假设）：排队和网络 5 秒（高峰期常撞 429 后退避）；首 token 时间 3 秒；输出 1,800 token，生成速度每秒 50 token，所以生成时间 36 秒。先自己验算 5 + 3 + 1,800 ÷ 50 是不是 44，再往下做。
> **交付**：一张表，三行，每行写：改动、压的是哪一段、预计效果（可写区间或「需实测」）。
> **检查**：
> - [ ] 每项改动都能对应到排队、首 token、生成、轮数或工具时间中的一段
> - [ ] 至少一项针对占时最多的那一段
> - [ ] 没有把「开流式」说成缩短了总时长
> - [ ] 对 429 排队，给出的是自己这一侧的限流和容量规划，而不是只加重试

**practice-02 · 写出你盯的是哪个数**
再加一句话：这条请求属于对话类还是任务类，你盯的是 p95 的首 token 时间，还是 p95 的完成时间。写一句理由。

> **任务**：判断请求类型，选定你要盯的指标。
> **交付**：一句话，包含请求类型、指标、分位数。
> **检查**：
> - [ ] 用的是 p95 或 p99，不是平均
> - [ ] 对话类选首 token，任务类选完成时间

### 常见的坑 · verify

**verify-01 · 拿平均数交差**
这里很多人会卡住：监控大盘上平均 3 秒，就觉得没问题。可 p95 是 20 秒的话，每二十个用户就有一个在骂你。告警一定要对着 p95 或 p99 设，别让平均数帮你睡着。

**verify-02 · 首 token 很快，就宣布优化成功**
第二个坑，是把首 token 当成万能指标。一个先说「好的，我来看看」、再跑八轮工具的 agent，首 token 漂亮得很，用户却等了一分钟。任务类产品，看的是完成时间。你汇报之前，先确认老板问的是哪一种快。

**verify-03 · 为了快，悄悄把钱烧了**
第三个坑，是忽略取舍。更快的输出模式快，但贵；并行工具调用快，可能多花 token。批处理省钱，但不能用来做要立刻回的事。题目里有约束，比如「必须在 5 秒内响应」，你的选项要满足它，不能自作主张换成别的目标。

**verify-04 · 一次改好几处，不知道谁起了作用**
第四个坑，是一口气改很多处，然后只看总时间。这里很多人会卡住：缓存、缩输出、开流式一起上，延迟降了，却说不清是谁的功劳，下次也没法复用。尽量一次动一段，用分段耗时对比前后。

### 小结 · wrap

**wrap-01 · 今天就记住这几句**
延迟是三段：排队和网络、首 token、生成，agent 还要乘轮数、加工具时间。手段按段对号入座，别乱动。看 p95，不看平均。对话类看首 token，任务类看完成时间。成本和延迟有时同向，有时相反，答案要满足题目给的那条约束。做题时先把约束圈出来，再对号入座，错误选项会自己露出来。

**wrap-02 · 明天见**
域 6 到这里就讲完了。明天开始域 7，Runtime Guardrails and Production Security，它占 11%。第一课的主题叫「模型提议，系统批准」。想想看，你们的工单助手能自己退款，那是谁在把关？明天见。

## 课后小测

**Q1.** A nightly job summarizes 500,000 ticket threads, and results are needed by morning. The team's main concern is total cost, not response time. Which approach best fits the constraint?
A. Use streaming so each summary appears sooner.
B. Process the work asynchronously through batch processing, since no result is needed in real time.
C. Move the job to a faster output mode to reduce per-request latency.
D. Run the job during business hours so it competes with interactive traffic.

- Answer: B
- Explanation: The constraint is cost with no real-time requirement, so batch processing, which is cheaper but slower, is the matching trade-off. Streaming only changes perceived latency, a faster output mode raises cost, and competing with interactive traffic adds queueing risk without any benefit.
- 解析：约束是成本优先、不要求实时，批处理更便宜但更慢，正好匹配。流式只改善体感延迟，更快的输出模式更贵，白天和交互流量抢额度只会增加排队风险，没有好处。

**Q2.** A service has an average latency of 3 seconds and a p95 latency of 20 seconds. Users on the slowest requests are complaining. Which statement is correct?
A. The average is low, so the service is healthy and no action is needed.
B. Alerts and targets should be set against p95 or p99, because the average hides the long tail.
C. p95 matters only for batch workloads.
D. The complaints are caused by streaming and should be fixed by disabling it.

- Answer: B
- Explanation: A low average can coexist with a long tail, so roughly one in twenty users still waits a long time. Targets and alerts should therefore track p95 or p99. The other options misread what percentiles measure or blame an unrelated feature.
- 解析：平均数低可以和很长的长尾同时存在，大约每二十个用户就有一个等很久，所以目标和告警要对着 p95 或 p99。其他选项要么误解了分位数，要么把问题怪到无关的功能上。

**Q3.** A background agent that processes refund tickets shows excellent time to first token, yet users wait about a minute for the finished result. Select two changes that target the actual cause. (Select two.)
A. Run independent tool calls in parallel within the same turn.
B. Optimize the first-token time further by shrinking the system prompt.
C. Prefetch data that every task is known to need so the agent skips a turn.
D. Add a friendlier opening sentence to the response.
E. Report the p50 time to first token to leadership as the success metric.

- Answer: A and C
- Explanation: For a task-type workload, completion time is what matters, and it is dominated by the number of turns plus tool execution time. Parallel tool calls and prefetching known data both remove turns. Shrinking the prompt targets a segment that is already fast, and the other two options change presentation or the metric, not the delay.
- 解析：任务类产品看的是完成时间，它主要由轮数和工具执行时间决定。并行工具调用和预取一定会用到的数据，都能减少轮数。缩短系统提示压的是已经很快的首 token；加开场白和汇报 p50 首 token 只是改展示或换指标，没有减少等待。

---

## 今天配套的官方内容

1. **官方 Notebook · Latency Optimization on the Claude API**（anthropics/claude-cookbooks，MIT 许可，预留 20 分钟）
   - 看哪里：「Measuring latency」「User experience design」
   - 为什么看：先学怎么量，再学怎么快。用户感觉快和真的快，它分开讲。
   - 打开方式：文件较大，直接在 GitHub 上看：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/latency_optimization/latency_optimization.ipynb>

2. **官方文档 · [Reducing latency](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「How to measure latency」
   - 为什么看：几个延迟指标的定义，十分钟内看完。
   - 打开方式：点链接到官网看，免费
