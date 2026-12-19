# Day 08 · 先把「失败」分清楚

| 项 | 内容 |
|---|---|
| 阶段 | 第 6–10 天 · 架构、上下文和可靠性 |
| 考纲 | 域 2 Production Integration, Reliability, and Knowledge Grounding（20%）· 考点 2.1 Reliability Engineering for Claude Services（上） |
| 学完能做到 | 按 HTTP 状态码和 stop_reason 两层分类；判断「这次请求等一等能不能变好」；重试纪律 |
| 今天的小练习 | 写 classify_outcome 的七个桶和每桶的下一步动作 |
| 讲课时长 | 约 15 分钟 |
| 老师 | 小飞老师 |
| 底稿 | public/outline.json L08 |

## 旁白剧本

### 开场 · welcome

**welcome-01 · 接上昨天**
昨天我们把上下文当预算来管。今天换一个战场：依赖出错了怎么办。从今天起我们进入域 2，Production Integration, Reliability, and Knowledge Grounding，整张考纲里权重最大，占 20%。

**welcome-02 · 今天做完手里有什么**
今天结束的时候，你会有一个自己写的 classify_outcome 函数的设计：七个桶，每个桶写清楚下一步动作。说白了，就是把「不顺利」拆成几种完全不同的事，每种事有各自的处理办法。线上最常见的错误，恰恰就是不拆。

### 讲解 · idea — 失败有两层要看

**idea-01 · 别把所有不顺利都丢进同一条重试路径**
想象一下半夜告警：工单助手的失败率涨了。你一看代码，所有非成功的结果，统统进了同一个重试循环。这个循环到底在重试什么？有的重试有用，有的重试一点用都没有，还白白花钱。

Claude 的响应，有两层要看。第一层，HTTP 状态码。第二层，在 200 响应里的 stop_reason。很多人只看第一层，以为 200 就是成功，结果漏掉了第二层里的坑。

**idea-02 · 状态码这一层**
我们把常见的几个过一遍，每个都问同一个问题：这次请求，等一等或者再发一次，能变好吗？

429 rate_limit_error，说明超过了你的限流额度。响应里有 retry-after，读它，退避之后重试。如果长期出现，说明要削峰，或者申请更高的额度。能变好，等一等就行。

529 overloaded_error，平台侧暂时过载。用指数退避加抖动重试；如果持续，就走降级路径，这个明天细讲。能变好。

500 和 504，服务端错误或者超时。有限次数地重试；请求很长的话，改用流式。多半能变好。

400 invalid_request_error，请求本身有问题。别重试，修请求。你把同一个有问题的请求发一百遍，一百遍都是 400。

401 和 403，认证或权限问题。也别重试，告警。密钥过期了，等一会儿它不会自己续上。

**idea-03 · stop_reason 这一层**
这一层才是考试最爱挖的坑。HTTP 状态是 200，请求成功了，可结果未必是你要的。

stop_reason 是 max_tokens，输出到上限被截断了。注意，这不是错误。你把同一个请求原样再发一次，只会再被截断一次。要做的是提高上限、续写，或者让任务输出更短。

stop_reason 是 refusal，模型拒绝了这个请求。原样重试没有用。要先读 stop_details 里的类别再处理：官方文档说，很多时候换一个 Claude 模型重试能拿到回答（有专门的拒绝后备机制）；不适合换的，改走人工，或者告诉用户。

stop_reason 是 pause_turn，服务端工具的循环暂停了。把响应原样带回去继续。

stop_reason 是 tool_use，等你执行工具。执行，然后把结果回传。这是正常流程的一部分。

**idea-04 · 一条判断规则**
这么多种，怎么记？底稿给了一条很简单的规则：先看是不是这次请求能改变结果。

限流和过载，等一等会好。截断和拒绝，原样重发，等多久结果都一样。请求错误和权限错误，重试只是在浪费额度。

你看，分类的目的不是背表格，是为了回答一个问题：重试有没有意义。

**idea-05 · 重试要有纪律**
即使该重试的，也要有纪律。底稿里讲了五条。

第一，指数退避加抖动。所有客户端都在第 1、2、4 秒整点重试，会把刚恢复的服务再打垮一次。加上随机抖动，把大家错开。

第二，尊重 retry-after。限流响应会告诉你多久之后再来，别自作聪明。

第三，重试有上限，而且全链路只在一层重试。这条特别容易出事。SDK 默认自己会重试两次。如果你的代码外面又包了三次，网关再包三次，一个请求最坏会变成多少次？我们算：SDK 一共尝试三次，应用层再来三次重试，一共四轮，网关再来三次，又是四轮。三乘四乘四，等于四十八次。一个请求，最坏打出去四十八次。所以选一层负责重试，其他层关掉。

第四，有副作用的请求带幂等键。这和第 5 天讲的恢复是同一件事：重试可能让同一个动作做两遍，幂等键保证只生效一遍。

第五，设超时预算。用户等不了 60 秒的场景，就别让重试把总时长拖到 60 秒。

**idea-06 · 429 常态化，不是重试能解决的**
再补一句，很重要。偶尔一个 429，退避重试就好了。可如果你的监控上，429 一直在，天天都有，那就不是重试的问题了。重试只是把撞墙的动作变得温柔一点，墙还在那儿。这时候要回头看：是不是该削峰、是不是该把不着急的任务挪走、是不是该申请更高的额度。后天我们会专门讲限流怎么算，到时候你会看到，有些时候不用加额度就能把吞吐提上去。

还有一个小习惯，我建议你养成：每次遇到一个新的失败现象，先问自己两个问题。它出在哪一层？是状态码，还是 200 里的 stop_reason。再问，同样的请求再来一次，结果会不会不一样。这两个问题，能把大部分题目的选项排掉一半。

**idea-07 · 放进工单助手里看**
把这些放回我们的主线案例里，你会更有感觉。工单助手的一次调用，可能撞上这些情况。

夜里批量打标签的任务把额度吃紧了，白天的在线回复收到 429：读 retry-after，退避再来，同时考虑把批量任务挪到别的时段。

客户在工单里贴了一大段日志，模型的回复写到一半被截断：这不是出故障，是你给的输出上限不够，或者这个任务本身就该拆小。

某个工单的内容触发了拒绝：不要一遍遍重发，要转给人，或者换一条合规的处理路径，必要时告诉客户这个请求我们处理不了。

开发同学改了一个工具的参数名，请求开始返回 400：不重试，修代码，而且这类错误不应该出现在线上，它更像是一次发布问题。

你看，同样是「没成功」，四种情况，四种完全不同的反应。分桶的价值，就在于让每一种反应都有名字、有负责的人、有明确的动作。

### 课堂提问 · check

**check-01 · 考考你**
先给你一个场景，选一个你觉得最对的处理。

> **Question.** A report-generation service receives a 200 response with stop_reason: "max_tokens". The existing code treats every non-"end_turn" result as a transient failure and resends the identical request up to three times. What is the best correction?
> A. Increase the retry count so one of the retries succeeds.
> B. Add a longer backoff between retries, since the service may be overloaded.
> C. Stop retrying this result, and instead raise the output limit, continue the generation, or make the task produce shorter output.
> D. Switch the retries to a backup model, which will not hit the limit.

**check-02 · 揭晓**
答案是 C。max_tokens 说明输出到了上限，被截断，这不是临时故障。原样再发一次，只会再截断一次。要么提高上限，要么续写，要么让任务输出更短。

A 是加大力度：重试次数再多，每次都截断。B 把原因看错了地方：退避是对付限流和过载的，这里没有任何过载的迹象，等多久结果都一样。D 是事后补救式的绕路：备用模型同样有输出上限，同样的请求照样截断，还多花一份钱。

这道题你要抓住的一个信号，是 200。状态码是 200，stop_reason 才是真相。

### 老师演示 · demo

**demo-01 · 用一周日志算一笔账**
来做一个练习里要做的事：把一周的调用日志分进七个桶，看占比。数字是我假设的，用来演示，你要拿自己团队的真日志来做。

先看七个桶，和每个桶的下一步动作：

| 桶 | 判断依据 | 下一步动作 |
|---|---|---|
| 成功 | 200 且 stop_reason 是 end_turn | 往下走 |
| 需要执行工具 | stop_reason 是 tool_use | 执行工具，回传结果 |
| 限流 | 429 | 读 retry-after，退避重试 |
| 过载或服务端错误 | 529、500、504 | 退避加抖动，有限次数重试，持续则降级 |
| 截断 | 200 且 max_tokens | 提高上限、续写或缩短输出，不原样重试 |
| 拒绝 | 200 且 refusal | 改走人工、合规路径或告诉用户 |
| 请求或权限错误 | 400、401、403 | 不重试，修代码或告警 |

接着假设一周一共 10,000 次调用，分出来是这样：

| 桶 | 次数 |
|---|---|
| 成功 | 8,400 |
| 需要执行工具 | 1,000 |
| 限流 | 190 |
| 过载或服务端错误 | 110 |
| 截断 | 130 |
| 拒绝 | 25 |
| 请求或权限错误 | 145 |

加起来 10,000，没漏。

现在假设你们原来的代码是「只要不是成功，统统重试，最多三次」。需要重试的，是后面五个桶，一共 190 加 110 加 130 加 25 加 145，等于 600 次，占 6%。

其中真正值得重试的，是限流和过载那两个桶，190 加 110，等于 300。另外 300 次，截断、拒绝、请求错误，重试没有任何意义。每次重试三遍的话，就是 900 次白打的调用。

这就是底稿里那句话：多数团队第一次做这件事，都会发现「重试」里混着一批本来就不该重试的请求。

**demo-02 · 函数骨架**
最后看一眼函数骨架。我用伪代码写，重点是顺序：先看有没有错误，错误按状态码分；没有错误，再看 stop_reason。

```python
def classify_outcome(resp_or_err):
    if is_error(resp_or_err):
        s = status_of(resp_or_err)
        if s == 429:           return "rate_limited"   # 读 retry-after，退避重试
        if s in (500, 504, 529): return "overloaded"   # 退避加抖动，有限次数
        if s == 400:           return "bad_request"    # 修请求，不重试
        if s in (401, 403):    return "auth_error"     # 告警，不重试
    r = resp_or_err.stop_reason
    if r == "tool_use":    return "need_tool"          # 执行工具
    if r == "max_tokens":  return "truncated"          # 续写或缩短，不原样重试
    if r == "refusal":     return "refused"            # 转人工或合规路径
    return "success"
```

注意，截断、拒绝、需要执行工具这三种，状态码都是 200，要靠 stop_reason 才看得出来，不能漏掉。这里的 400、401、403 对应第七个桶，你可以把它们合成一个桶「请求或权限错误」，也可以内部再分，下一步动作写清楚就行。

**demo-03 · 超时预算怎么用**
最后再算一个，关于超时预算。这也是假设的数字：假设工单助手有一个功能，要求在 10 秒内给用户一个答复，一次调用平均要 4 秒。

如果重试是这样排的：第一次失败，等 1 秒，第二次，再失败，等 2 秒，第三次。时间线是 4 加 1 加 4 加 2 加 4，等于 15 秒，已经超出 10 秒的预算了。

所以这个功能，最多只能重试一次：4 加 1 加 4，等于 9 秒，勉强在预算内。超过这个预算，与其让用户干等，不如直接走降级路径，给个简化的答复，或者告诉用户稍后再来。这就是为什么重试次数不是越多越好，它要服从用户能等多久。

顺便说一个细节：如果请求本身很长，容易碰上 504，底稿的建议是改用流式。别靠重试去赌。

**demo-04 · 分完桶以后，监控怎么看**
分桶不是只做一次的分析，它应该变成线上持续在看的东西。我们顺着刚才那份假设的日志，说两个具体的看法。

第一，看「无效重试占比」。刚才算出来，600 次需要关注的结果里，300 次是不该重试的，占一半。分桶之后，把重试逻辑改成只对限流和过载重试，这个数字应该掉到零。如果掉不下去，说明有别的代码路径绕过了你的分类函数。

第二，看每个桶的占比走势。截断占 1.3%，本周如果突然涨到 5%，你不用猜，直接去看是不是哪个提示词改版让输出变长了。拒绝占比的变化，要当成一类故障去查，而不是当成噪音。请求错误占比一涨，多半是哪次发布改坏了请求。

你发现没有，一旦桶分清了，告警、复盘、调参数，都有了落脚点。这也是为什么考试把它放在可靠性的第一步。

### 你来做 · practice

**practice-01 · 写七个桶**
这是今天的练习，也是你运行手册里一份会反复用到的东西。

> **任务**：写出 classify_outcome 的七个桶，每个桶写下判断依据和下一步动作。
> **交付**：一张表加一段骨架代码或伪代码，放进你的运行手册草稿。
> **检查**：
> - [ ] 先判断状态码，再判断 200 里的 stop_reason
> - [ ] 截断和拒绝两个桶明确写了「不原样重试」
> - [ ] 请求或权限错误桶写了「不重试」
> - [ ] 每个桶都有一个具体动作，不是「处理一下」

**practice-02 · 查一遍重试层数**
再做一个检查，很快。

> **任务**：数一数你们系统里从 SDK 到网关一共有几层会自动重试。
> **交付**：每层的最大重试次数，算出一个请求最坏会变成多少次，并选定唯一负责重试的那一层。
> **检查**：
> - [ ] 列出了每一层，不漏 SDK 默认的重试
> - [ ] 用乘法算出了最坏次数
> - [ ] 其他层的重试写明了怎么关掉或限制

### 常见的坑 · verify

**verify-01 · 只看状态码**
这里很多人会卡住：以为 200 就是成功。stop_reason 是 max_tokens 或 refusal 的时候，状态码照样是 200。你的监控里如果只数非 2xx，截断和拒绝就是隐形的。

**verify-02 · 把截断当成错误来重试**
很常见的做法，也是考试最爱出的陷阱。截断不是错误，也不会因为重试而变好。记住：重试同一个请求，只会再截断一次。

**verify-03 · 每一层都重试**
SDK 重试，应用重试，网关再重试，一个请求最坏变成四十八次，而且正好在服务刚刚过载的时候，把它彻底压垮。选一层，其他关掉。

**verify-04 · 把需要执行工具当成异常**
有的团队把 tool_use 也塞进了「不是 end_turn」的那一堆。这是正常流程：模型在等你执行工具，不是失败。归错了桶，你的失败率会虚高，真正的问题反而被淹没。

### 小结 · wrap

**wrap-01 · 今天就记住这几句**
失败有两层：状态码和 stop_reason。先问这次请求能不能改变结果。限流和过载等一等会好；截断和拒绝原样重发，等多久都一样；请求错误和权限错误重试只是浪费额度。重试要退避加抖动，尊重 retry-after，只在一层做，有副作用的带幂等键，还要有超时预算。

**wrap-02 · 明天见**
明天是第 9 天，接着讲 2.1 的下半场：依赖真的挂了怎么办。降级阶梯怎么排，熔断器怎么开关，备用模型、区域、平台为什么不能想当然地互相替代，以及为什么截断和拒绝不能混进故障备用路径。今天辛苦了，把那张七个桶的表写完吧。

## 课后小测

**Q1.** A client calls the API and receives a 400 invalid_request_error because a required field is missing. The team's wrapper retries it with exponential backoff and jitter up to five times. What is the right behavior?
A. Keep the retries, since backoff with jitter always eventually succeeds.
B. Do not retry; fix the request, because the same request will fail again.
C. Retry on a backup platform, because the primary platform is rejecting it.
D. Retry once after reading the retry-after header.

- Answer: B
- Explanation: A 400 means the request itself is wrong, so waiting does not change the result and every retry wastes quota. A backup platform will reject the same malformed request, and retry-after is meant for rate limits, not for a malformed request.
- 解析：400 说明请求本身有问题，等多久结果都一样，重试只是浪费额度。备用平台也会拒绝同样有问题的请求；retry-after 用来对付限流，对 400 没有意义。

**Q2.** A request passes through the SDK (default retries enabled), an application wrapper configured for three retries, and a gateway configured for three retries. During a brief overload, request volume to the API multiplies. What is the best fix?
A. Raise the retry count at the gateway so it absorbs more errors.
B. Choose one layer to own retries and disable or limit the others, and keep a timeout budget.
C. Add a fourth retry layer in a queue service.
D. Remove all idempotency keys, since they cause duplicate requests.

- Answer: B
- Explanation: Stacked retry layers multiply each other, so one failing request can become dozens of calls at the moment the service is struggling. Only one layer should retry, within a time budget. More layers or higher counts make it worse, and idempotency keys protect against duplicate side effects rather than causing them.
- 解析：多层重试会相互相乘，一个失败的请求会在服务最吃力的时候变成几十次调用，所以只留一层负责重试，并设超时预算。增加层数或次数只会更糟；幂等键是防止重复副作用的，不是造成重复请求的原因。

**Q3.** Which two responses should NOT be resent unchanged, because waiting will not alter the outcome? Select two.
A. HTTP 429 with a retry-after header
B. HTTP 200 with stop_reason: "refusal"
C. HTTP 529 overloaded_error
D. HTTP 200 with stop_reason: "max_tokens"

- Answer: B, D
- Explanation: A refusal and a truncation will repeat for an identical request, so they need a different handling: reading stop_details and then a fallback model, a human or a message to the user for refusals, and a higher limit, continuation or shorter output for truncation. A 429 and a 529 are temporary conditions that can clear with backoff.
- 解析：拒绝和截断对同一个请求会重复出现，要换处理方式：拒绝先读 stop_details，按类别换模型、走人工或告诉用户，截断要提高上限、续写或缩短输出。429 和 529 是临时状况，退避后有可能恢复。

---

## 今天配套的官方内容

1. **官方文档 · [Claude API errors](https://platform.claude.com/docs/en/api/errors)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「HTTP errors」
   - 为什么看：第一层：按状态码分。哪些重试有用，这里看得出来。
   - 打开方式：点链接到官网看，免费

2. **官方文档 · [Stop reasons and fallback](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Stop reasons versus errors」
   - 为什么看：第二层：请求成功了，结果却没完。两层别混。
   - 打开方式：点链接到官网看，免费
