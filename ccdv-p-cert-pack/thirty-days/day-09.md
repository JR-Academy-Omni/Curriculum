# Day 09 · 降级、熔断和跨平台兜底

| 项 | 内容 |
|---|---|
| 阶段 | 第 6–10 天 · 架构、上下文和可靠性 |
| 考纲 | 域 2 Production Integration, Reliability, and Knowledge Grounding（20%）· 考点 2.1 Reliability Engineering for Claude Services（下） |
| 学完能做到 | 排出由轻到重的降级阶梯；熔断器怎么开关；备用模型、区域、平台功能不完全对等；截断和拒绝走自己的路，不混进故障备用 |
| 今天的小练习 | 给工单助手写一张降级阶梯和熔断参数，加一份演练计划 |
| 讲课时长 | 约 15 分钟 |
| 老师 | 小飞老师 |
| 底稿 | public/outline.json L08、L09 |

## 旁白剧本

### 开场 · welcome

**welcome-01 · 接上昨天**
昨天我们把失败分成了七个桶，知道了哪些重试有意义，哪些没有。可有一种情况，重试再讲纪律也帮不上：依赖真的挂了，一会儿半会儿起不来。这时候你的系统，是倒下，还是变差？

**welcome-02 · 今天做完手里有什么**
今天结束的时候，你手里会有工单助手的一张降级阶梯，由轻到重排好；熔断器的参数写在纸上，开、半开、关三个状态怎么转，你讲得清楚；再加一份演练计划，因为没演练过的备用路径，等于没有。

### 讲解 · idea — 变差，而不是倒下

**idea-01 · 降级阶梯**
先说一句最重要的话：依赖不可用时，系统应该变差，而不是倒下。

怎么变差？底稿里给了几个选项，由轻到重排。

第一档，换到备用模型、备用区域或者备用平台。主路径不通，走另一条路。这一档最轻，用户几乎感觉不到，但它的问题也最隐蔽，等一下专门讲。

第二档，关掉非关键功能。比如暂停摘要生成，保留主流程。工单助手里，自动给工单打标签可以先停一停，起草回复这条主线不能停。

第三档，返回缓存的或者简化的结果，并且让用户知道。注意最后半句：让用户知道。悄悄给一个旧结果，用户当成最新的在用，那是另一种事故。

第四档，排队，稍后处理。最重的一档：现在做不了，记下来，等依赖恢复再做。适合不着急的任务。

你看，这四档不是随便列的，每往下一档，用户感受到的损失就多一点。设计的时候，思路是让大部分故障停在前两档。

**idea-02 · 熔断器：别对着挂掉的依赖猛打**
再说熔断器。想象一下，上游已经明显挂了，你的系统每个请求仍然老老实实去调它、等它超时、再重试。几千个请求同时这么干，一边把上游压得更起不来，一边让你自己的线程和用户的耐心全耗光。

熔断器就是用来管这件事的。底稿的描述很简洁：连续失败超过阈值，就断开一段时间，期间直接走降级；之后放少量请求试探。

把它翻译成三个状态，你就一直记得了。

关，也叫闭合：正常放行，同时数失败。

开，也叫断开：连续失败超过了阈值，断开。这段时间里请求不去碰依赖，直接走降级路径。

半开：断开的时间到了，放少量请求过去试探。试探成功，回到关；试探失败，重新断开，再等一段时间。

你可能会想，为什么不干脆等它恢复？因为你不知道它什么时候恢复。半开状态，就是让系统自己去探，探到好了再回来。

**idea-03 · 备用路径不是备胎**
接着讲第一档里那个隐蔽的坑。备用模型、备用区域、备用平台，听起来像是一份保险。可保险要有用，前提是你真的知道它怎么起作用。

底稿里说得很直白：备用路径的行为、限流额度和缓存，都是另一套。你主路径上调好的提示词，换了模型，输出可能不一样。你主路径上攒了很久的缓存，换到备用路径，一点都没有，每个请求都要重新写。你主路径上的限流额度够用，备用路径的额度可能小得多。

更要紧的是，各平台的功能并不完全对等。主路径依赖的某项功能，备用平台上可能没有。课文后面讲 MCP 和网关的时候，也有一句对应的话：同一个应用跑在多个平台上，各平台的配置，包括模型标识、可用功能、区域，要有一份对照清单，改一处就检查其他几处。

所以备用路径要提前评估过，要定期演练，而不是出事当天第一次用。你肯定不想半夜告警之后，才发现备用平台上缺了你依赖的那个功能。

**idea-04 · 一个典型的坑：把截断和拒绝混进故障备用路径**
最后讲底稿里那个典型的坑。降级路径本身，也要经得起推敲。

团队做了一个备用模型，规则写得很顺手：主路径只要没成功，就送去备用路径。结果呢？被截断的请求送过去，备用模型一样截断。被拒绝的请求不看类别就原样送过去，有的能回答，有的照样被拒，谁也说不清。钱多花了，仪表盘上的「备用成功率」也混成了一锅粥，看不出备用到底行不行。

回想昨天那条规则：先看这次请求能不能改变结果。截断要提高上限或续写；拒绝要先读 stop_details 的类别，官方文档说很多时候可以换一个 Claude 模型重试，那是单独的一条拒绝后备，不是故障备用。所以故障备用路径只接那些换条路真的可能好的失败：限流、过载、服务端错误。

**idea-05 · 每一档，都要先想好怎么对用户说**
还有一件事，很多人设计降级的时候忘了：每一档降级，都要配一句话，告诉用户现在是什么状况。

第二档关了自动打标签，客服同事看到工单没有标签，会以为系统坏了，去反馈。如果页面上有一行提示，说标签功能暂时暂停，主流程不受影响，他们就知道不用慌。

第三档返回缓存结果，要写明这是之前的答复。第四档排队，要告诉客户工单已收到，稍后处理。这几句话不用多，也不要写成技术说明，用人话讲清楚就行。降级的目的是让用户的损失可控，而可控的前提，是他们知道发生了什么。

还有一点，降级和恢复是一对。每一档降级，都要想好什么条件下退回上一档，由谁确认，不然系统会在降级状态里待很久，没人发现。

### 课堂提问 · check

**check-01 · 考考你**
来看一个很贴近真实团队的场景。选一个你觉得对的。

> **Question.** A team sends every failed request, including responses with stop_reason: "max_tokens" and stop_reason: "refusal", to a backup model. The dashboard now shows a "fallback success rate" of 61%, and the monthly bill has risen. What should the team change?
> A. Send only failures that a different path could plausibly fix, such as rate limiting, overload and server errors, and handle truncation and refusal with their own paths.
> B. Add a second backup model so that the failed requests have another chance.
> C. Raise the number of retries on the backup model from two to five.
> D. Remove the dashboard metric, since a low rate means the backup model is poor.

**check-02 · 揭晓**
答案是 A。截断换个模型一样截断，拒绝要先看类别再决定。不分青红皂白全送去备用，钱多花了，成功率也看不懂了。只有限流、过载、服务端错误这类换条路可能好的失败，才值得走备用路径。截断自己去提高上限或续写，拒绝读 stop_details，按类别换模型重试、走人工或告诉用户。

B 是加大力度：再加一个备用模型，截断还是截断，拒绝还是没人看类别，只是再多花一份钱。C 同理，重试次数再多，答案也不会变。D 是换个地方出问题：把指标删了，问题没有解决，你只是不再看到它。61% 这个数字也不是说明备用模型不好，是混进了不该走这条路的请求。

### 老师演示 · demo

**demo-01 · 给工单助手排降级阶梯**
我们来做今天的练习，一步步推。参数里的数字都是我假设的，你写自己的方案时按真实业务调整。

先列工单助手的功能，分清哪些是主线，哪些非关键。主线：读取政策、起草回复、人工审批、发送。非关键：自动打标签、生成工单摘要、夜间批量任务。

然后按由轻到重排阶梯：

| 档 | 动作 | 触发 | 用户感受 |
|---|---|---|---|
| 1 | 切到备用模型或备用区域 | 主路径持续 529 或 429 | 几乎无感，回复风格可能略有不同 |
| 2 | 暂停自动打标签、摘要 | 备用路径也吃紧 | 看不到自动标签，主流程照常 |
| 3 | 返回缓存的政策答复，页面标明是缓存内容 | 两条路径都不稳 | 看到的是稍旧的答案，且被告知 |
| 4 | 新工单排队，稍后处理，并通知客户已收到 | 全线不可用 | 回复变慢，但不丢单 |

第二步，写熔断参数。假设这样设：连续 5 次失败，断开；断开 30 秒；之后进入半开，放 3 个请求试探；3 个都成功，回到关；有一个失败，再断开 30 秒。

走一遍时间线：第 0 秒，主路径连续失败第 5 次，熔断器断开。接下来 30 秒里，所有请求直接走降级，不再去碰主路径。第 30 秒，进入半开，放 3 个请求；假设第一个就失败了，立刻再断开 30 秒。第 60 秒再试，这次 3 个都成功，回到关，恢复正常。

你看，这中间主路径被保护了 60 秒，用户走的是降级，没有一个请求在傻等超时。

第三步，对备用路径做评估。这是最容易被跳过的一步。我们要查：备用模型上，起草回复的质量过得了评估吗？备用平台上，我们依赖的功能都有吗，哪怕少一项也要写下来，并想清楚缺了怎么办？备用路径的限流额度，够扛主路径转过来的流量吗？没有缓存，成本和延迟会涨多少？

**demo-02 · 算一笔「必败重试」的账**
再算一个，说明截断和拒绝送备用路径有多亏。数字同样是假设的。

假设某一天，主路径出了 1,100 次需要走备用的失败，其中 800 次是真正的限流和过载，300 次是截断和拒绝。800 次送到备用路径，假设全都成功。300 次不该走这条路的也原样送了过去，假设全部失败。

仪表盘上的「备用路径成功率」，就是 800 除以 1,100，约 73%。看上去像备用路径有点不稳。可真实情况是：该走备用的 800 次，成功率 100%。那 27%，全是你不该送的。

而且这 300 次，一共多花了 300 次调用的钱，换来的是零收获。这就是底稿说的「白白多花一倍的钱」。

**demo-03 · 一次切换演练，会查出什么**
最后讲一个演练的样子，同样是我设想的场景，帮你理解为什么要演练。

假设你们组做第一次备用平台演练，把一小部分工单助手流量切过去。你不会指望一次就顺顺利利，演练的价值就是查出问题。可能会出现几种情况：起草回复的格式，在备用模型上和主路径略有不同，下游解析卡住了；备用路径的额度小，切了一成流量就开始返回 429；主路径上那个攒了很久的缓存没了，每个请求的输入都要重新处理，延迟涨了一截；还有，主路径上依赖的某项功能，在备用平台上没有，这一步只能走简化流程。

每查出一项，就记进平台对照清单，并决定是修、是接受、还是把这一档的降级方案改掉。演练做得越勤，真出事的当天，你越少遇到第一次见的问题。这也是考试里「备用路径要提前评估、定期演练」这句话背后的意思。

### 你来做 · practice

**practice-01 · 降级阶梯和熔断参数**
今天的练习，请你认真做一份，它会直接变成你运行手册里的一页。

> **任务**：给工单助手写一张降级阶梯，由轻到重至少三档，并写出熔断器的参数。
> **交付**：一张阶梯表，加熔断器的阈值、断开时长、半开试探数量，以及走一遍时间线的文字。
> **检查**：
> - [ ] 阶梯从轻到重排列，每一档写了触发条件和用户会看到什么
> - [ ] 返回缓存或简化结果的那一档，写了怎么让用户知道
> - [ ] 熔断参数写了三种状态怎么转：关、开、半开
> - [ ] 备用路径只接限流、过载、服务端错误，截断和拒绝有自己的去向

**practice-02 · 备用路径的演练计划**
第二个任务，是让备用路径不要成为摆设。

> **任务**：写一份备用路径的演练计划。
> **交付**：五行以内：多久演练一次、演练时怎么切流量、查哪些功能是否对等、怎么确认质量、演练完更新哪份对照清单。
> **检查**：
> - [ ] 有固定的演练频率，不是「有空再说」
> - [ ] 写了要核对备用平台上的功能是否齐全
> - [ ] 写了要核对备用路径的限流额度和没有缓存时的成本
> - [ ] 写了演练结果记进平台对照清单

### 常见的坑 · verify

**verify-01 · 以为备用平台是主平台的镜像**
这里很多人会卡住：觉得备用平台肯定什么都有。功能并不完全对等，某项主路径依赖的功能，备用平台可能没有。答题时看到「备用平台」这几个字，先想功能对等，再往下选。

**verify-02 · 备用路径从来没演练过**
很常见：备用路径配好了，写进了文档，然后一年没人碰过。出事当天第一次切换，才发现提示词不适配、额度不够、功能缺了一项。没演练过的备用路径，等于没有。

**verify-03 · 降级悄悄进行，用户不知道**
返回缓存的结果，可以。不告诉用户这是缓存，就是另一回事了。降级要让用户知道，页面上一句话就够了。

**verify-04 · 把熔断当成重试的加强版**
重试是对单个请求说「再来一次」，熔断是对整个依赖说「先别碰它」。两个东西管的层面不一样。题目里问「连续失败之后怎么避免继续冲击依赖」，答案是熔断，不是更多次重试。

### 小结 · wrap

**wrap-01 · 今天就记住这几句**
依赖不可用，系统应该变差，不是倒下。降级由轻到重：换备用路径，关非关键功能，返回缓存或简化结果并告知用户，排队稍后处理。熔断器三个状态：关是正常放行，开是直接降级，半开是放少量请求试探。备用路径的行为、额度、缓存都是另一套，功能也不完全对等，要提前评估、定期演练。截断和拒绝走各自的路，不混进故障备用。

**wrap-02 · 明天见**
明天是第 10 天，2.1 讲完，我们进 2.2：限流、排队和吞吐。你会看到 RPM、ITPM、OTPM 三个维度到底怎么算，缓存读取为什么能让你在不加额度的情况下多跑吞吐，还有令牌桶、背压、按租户配额这些手段怎么搭。今天先到这儿，去把降级阶梯写出来。

## 课后小测

**Q1.** A circuit breaker for the primary model path has opened after repeated failures. Thirty seconds later it allows a few trial requests through. What is this state called, and what should happen next?
A. Closed; all traffic resumes and failures are no longer counted.
B. Half-open; if the trial requests succeed the breaker closes, and if they fail it opens again.
C. Open; the breaker stays open permanently until an engineer resets it.
D. Half-open; the trial requests are sent to the backup path instead of the primary.

- Answer: B
- Explanation: After the break period the breaker lets a small number of trial requests reach the dependency. Success returns it to normal operation, failure reopens it for another waiting period. A and C describe other states, and D misses the point that the trial requests probe the primary dependency.
- 解析：断开一段时间后，熔断器放少量请求去试探依赖：成功就回到正常，失败就再断开一段时间。A、C 说的是别的状态；D 错在试探请求要去碰的是主依赖。

**Q2.** A team plans a backup deployment of its Claude application on a second cloud platform. Which action best reduces the risk of a failed failover?
A. Assume the second platform has identical features and skip testing until an incident occurs.
B. Evaluate the backup path in advance, check which features the second platform supports, and rehearse switching traffic on a schedule.
C. Copy the primary configuration to the backup without changes, because model identifiers are the same everywhere.
D. Keep the backup unused so that its cache stays fresh.

- Answer: B
- Explanation: Features, model identifiers, regions, quotas and caching behave differently across platforms, so a backup must be evaluated beforehand and rehearsed regularly. A and C assume parity that may not exist, and D is wrong because an unused backup has no cache and is never verified.
- 解析：各平台的功能、模型标识、区域、额度和缓存行为都可能不同，备用路径必须提前评估并定期演练。A、C 假设了未必存在的对等；D 错在从不使用的备用路径既没有缓存，也从未被验证过。

**Q3.** Which two failures are suitable to send to a backup path, because a different path might plausibly succeed? Select two.
A. HTTP 529 overloaded_error from the primary path
B. HTTP 400 invalid_request_error caused by a malformed tool schema
C. A 200 response with stop_reason: "max_tokens"
D. HTTP 429 rate_limit_error on the primary path while the backup path has spare quota

- Answer: A, D
- Explanation: Overload and rate limiting are conditions of the primary path that a different path may avoid. A malformed request and a truncation come from the request itself, so sending it unchanged to a backup wastes the extra call.
- 解析：过载和限流是主路径自身的状况，换一条路有可能避开。请求写错和输出被截断都来自请求本身，原样送去备用路径只是白花钱。

---

## 今天配套的官方内容

1. **官方文档 · [Refusals and fallback](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Picking a fallback approach」
   - 为什么看：拒绝以后换谁接、在哪一层换，官方给了选法。
   - 打开方式：点链接到官网看，免费

2. **官方文档 · [API overview](https://platform.claude.com/docs/en/api/overview)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Claude API versus cloud platforms」
   - 为什么看：换平台兜底之前，先知道两边功能不完全一样。
   - 打开方式：点链接到官网看，免费
