# Day 13 · 200 不代表答对了：埋点

| 项 | 内容 |
|---|---|
| 阶段 | 第 11–15 天 · 变更、检索和看得见 |
| 考纲 | 域 3 Observability and Production Monitoring（12%）· 考点 3.1 Telemetry and Instrumentation |
| 学完能做到 | 列全每次模型调用和工具调用要记的字段；一条 trace 串起整个任务；缓存诊断和溯源字段；全文日志和零数据保留怎么取舍 |
| 今天的小练习 | 工单助手的调用日志字段表，标出哪些要脱敏、哪些租户只记元数据 |
| 讲课时长 | 约 15 分钟 |
| 老师 | 小飞老师 |
| 底稿 | public/outline.json L10（3.1 部分） |

## 旁白剧本

### 开场 · welcome

**welcome-01 · 接上昨天**
昨天最后一句话，我让你记住：检索那一步，必须进 trace。今天就从这里开始。可观测性是域 3，占 12%，三个考点，我们用三天讲完。第一天讲埋点：记什么。第二天讲监控和告警：看什么。第三天讲 trace 分析：怎么读。顺序是反过来没法做的，你没记下来的东西，后面谁也分析不了。

**welcome-02 · 今天做完手里有什么**
今天结束的时候，你手里有一张工单助手的调用日志字段表。每个字段后面标好：要不要脱敏，哪些租户只能记元数据。这张表会连着后面两天用。你写下的每一个字段，明天的告警就多一个能看的指标，后天的 trace 分析就多一个能问的问题。

### 讲解 · idea — LLM 系统要多采哪些东西

**idea-01 · 200 为什么不算数**
传统服务的三件套，日志、指标、追踪，照样要。可是 LLM 应用有个特别的地方：请求成功返回 200，完全不代表结果是对的。模型可能把回答在半句话里截断了，状态码是 200。它可能拒绝了一个正常的请求，状态码是 200。它可能调了十几次工具才给出答案，成本是平时的十倍，状态码还是 200。

所以在三件套之上，我们要多记一批字段。这批字段，就是明天监控和告警的原料。

**idea-02 · 每次模型调用至少记这几样**
先看每次模型调用。至少记下面这些：模型标识、提示词版本、工具集版本；输入 token、输出 token，还有缓存写入和缓存读取的 token；stop_reason；首 token 时间和总耗时；重试次数和最终的状态码；请求 ID；最后是租户、功能、路由这类业务标签。

为什么要这么多？一个一个看。模型标识加提示词版本、工具集版本，是为了出问题的时候回答「是不是某次变更引起的」。你昨天写的发布单，就靠它们才能对上。stop_reason 是为了发现截断和拒绝。重试次数是为了看出一个请求实际花了几次的钱。请求 ID，是你找平台方排查的时候必须提供的。业务标签是为了成本归集：一个月账单多了一笔，你要能说出是哪个租户、哪个功能、哪条路由多出来的。

**idea-03 · 每次工具调用，和一条 trace 串起来**
每次工具调用要记：工具名、参数（按需脱敏）、耗时、成功还是失败、返回大小。注意「返回大小」这一条。一个工具突然返回一大坨东西，直接塞满上下文，从大小上一眼就能看出来。

然后是 trace。整个 agent 任务，用一条 trace 串起来：一个根 span 代表用户请求，下面挂每一轮模型调用和每一次工具调用，子 agent 是嵌套的子树。还有一个细节：trace ID 要跨服务传递。想象一下，模型调了一个内部订单 API，如果 trace ID 没传过去，线索到这里就断了。你只能看到「调用发出去了，十秒后回来了」，中间发生了什么，不知道。

**idea-04 · OpenTelemetry，缓存和溯源两类容易漏的字段**
通用的做法是 OpenTelemetry。它对生成式 AI 有一套语义约定，模型名、token 用量这些属性叫什么名字，都有规定。照着用，将来换后端的时候，不用重新埋点。Claude Code 和 Managed Agents 自身也能导出 OpenTelemetry 数据。

再提两类容易漏的字段。一类是缓存诊断：每次请求的缓存写入量和读取量。命中率突然掉下来的时候，你能定位到是哪一次变更改了前缀。另一类是溯源信息：这次回答用了哪几条检索结果，引用指向哪里。质量问题要靠它回溯，昨天那张定位表，用的就是这类字段。

### 讲解 · steps — 内容要不要记

**steps-01 · 先想清楚日志是给谁用的**
动手记之前，先问一句：这条日志将来是谁在什么时候看？大致有三种人。值班的人，半夜被叫醒，要在几分钟内判断出问题在哪，他要的是能快速过滤和聚合的元数据。做质量分析的人，要翻失败的样本，他需要看到模型当时的输入输出，所以全文要有，但只需要一部分样本。还有一类是财务和管理者，他们只关心按租户、按功能的成本。把这三类人的需要列出来，你就知道为什么字段要分层：给每一类人只留他需要的、又不多留一点。

**steps-02 · 全文最有用，也最敏感**
接下来是一个让很多团队吵架的问题：提示词和回复的全文，要不要记进日志？全文对排查非常有用，你一眼就能看到模型当时看到了什么。同时它也是最敏感的数据，里面有客户的邮箱、订单、投诉内容。

常见的折中是分层处理。元数据，也就是 token、耗时、停止原因、版本，全量记录，长期保留。全文，按采样记录，或者只在出错时记录，访问受控，保留期短。落盘前脱敏：邮箱、电话、证件号、密钥，用规则替换掉。

**steps-03 · 密钥永远不进日志，零数据保留的租户**
有两条是硬的。第一条，密钥永远不进日志。工具参数里可能带着令牌，记录之前要过滤。第二条，有零数据保留要求的客户，内容不能落进你的日志系统。你想，平台那一侧不留，你这一侧却留了，客户的要求等于没满足。对这类租户，只记元数据，加一个不含内容的关联 ID，需要排查的时候靠这个 ID 把相关记录串起来。

**steps-04 · 考试里的信号**
考试里一旦出现合规或隐私约束，「把所有对话全文记进日志方便排查」基本是错误选项。碰到这种题，你的第一反应应该是：先看有没有约束，再看日志方案能不能满足约束，同时又不让排查变得不可能。元数据全量、全文受控、敏感内容脱敏，这是标准的折中答案。

### 课堂提问 · check

**check-01 · 考考你**
来一道场景题。你们的工单助手有一位客户，合同里写了零数据保留。研发同事提议：为了方便排查，把所有租户的提示词和回复全文，都记进日志系统，保留 90 天。你是平台负责人，要给出方案。自己先选。

> **Question.** A multi-tenant support agent serves one customer under a zero data retention agreement. Engineers want to log full prompts and responses for every tenant so that incidents are easier to debug. Which design best fits the constraint?
> A. For that tenant, log only metadata and a content-free correlation ID, and keep sampled, access-controlled, short-retention full text for other tenants where allowed
> B. Log full text for all tenants but restrict access to the on-call engineers
> C. Log full text for all tenants and delete the zero-retention tenant's records after 90 days
> D. Skip logging for all tenants so that the problem never arises

**check-02 · 揭晓**
答案是 A。零数据保留的意思，是内容不能落进你的日志系统。A 对这个租户只记元数据和不含内容的关联 ID，排查还有线索可用；别的租户在允许的前提下，按采样、受控、短保留去记全文，兼顾了排查和隐私。

B 是加大力度，限制访问权限，并没有改变内容已经落盘这个事实，约束被违反了。C 是事后补救：先记下来，90 天后再删，这 90 天里违约已经发生。D 是矫枉过正，没对准约束：约束只是说这个租户的内容不能留，不是所有人都不能记，全不记会让别的租户的排查变得没法做，元数据也丢了。

### 老师演示 · demo

**demo-01 · 一次模型调用的记录，读出三件事**
我拿一条记录给你看，怎么从字段里读出东西。这条记录是工单助手的一次模型调用，数字是我设定的假设。

```text
span: model_call（挂在根 span 下，第 3 轮）
model: 模型标识 B    prompt_version: v14    toolset_version: v6
input_tokens: 600    output_tokens: 420
cache_write_tokens: 0    cache_read_tokens: 8,600
stop_reason: end_turn
ttft_ms: 900    total_ms: 4,100
retries: 0    final_status: 200
request_id: （平台返回的请求 ID）
tenant: A    feature: refund    route: ticket-reply
```

第一件事：缓存。这次请求的缓存读取是 8,600，没走缓存的输入只有 600（input_tokens 不含缓存读写，总输入是三项相加），也就是说大部分前缀是命中的，成本和延迟都友好。假设下一天的记录里，缓存读取突然变成 0，缓存写入变成了 8,800，而且 prompt_version 从 v14 变成了 v15。你立刻能猜到：新版本动了前缀，缓存全部失效，有人在系统提示的开头加了一段东西。这就是缓存诊断字段的用处：把「命中率掉了」这件事，对应到「是哪次变更」。

第二件事：成本归集。tenant、feature、route 这三个标签，让你月底能回答「这笔钱花在哪」。假设租户 A 的 refund 功能，本周输入 token 比上周翻了一倍，你不用翻代码，直接按这三个标签分组就能看到。

第三件事：质量。stop_reason 是 end_turn，说明模型自己说完了。如果它变成了 max_tokens，说明被截断了，这是回答错误的一种，状态码却依然是 200。这一点，明天讲监控的时候我们会再用到。

再看一条工具调用的记录，同样是假设的数字。

```text
span: tool_call（挂在第 3 轮模型调用下面）
tool: lookup_order    params: order_id=（已脱敏）
duration_ms: 1,800    status: success    result_bytes: 61,000
```

注意最后一行。查一张订单，返回了 61,000 字节，这个数一看就不正常，正常订单应该几千字节。多半是工具把整个订单历史都塞回来了。这一大块东西会进模型的上下文，下一轮的输入 token 就跟着涨，成本和延迟一起涨。如果你没记返回大小，这件事只能从账单上倒着猜。有了这个字段，你一眼就能把它指出来，修的办法也清楚：让工具只返回模型需要的几个字段。

这两条记录合起来，你就有了一条最小的排查链路：哪一轮、调了什么、花了多久、返回了多大、下一轮的输入涨了多少。别小看这几行。半夜被叫醒的时候，你要的就是这种一眼能读完、不用再去翻别处的记录。字段不多，但每一个都能回答一个具体的问题，这是挑字段的标准：记它，是为了将来回答哪个问题？答不上来的字段，先别记。

### 你来做 · practice

**practice-01 · 写调用日志字段表**
轮到你了。为工单助手做一张调用日志字段表。模型调用一类，工具调用一类，按我们今天讲的列。写完之后逐行问自己两个问题：这个字段里会不会出现个人信息或密钥？这个字段，零数据保留的租户能不能记？

> **任务**：为工单助手的模型调用和工具调用列出日志字段，并标注脱敏和零数据保留要求。
> **交付**：一张字段表，列：字段名、属于模型调用还是工具调用、用来回答什么问题、是否需要脱敏、零数据保留租户能不能记。
> **检查**：
> - [ ] 模型调用字段覆盖了版本三件套、token（含缓存读写）、stop_reason、时间、重试、请求 ID、业务标签
> - [ ] 工具调用字段覆盖了工具名、参数（标注脱敏）、耗时、成败、返回大小
> - [ ] 标出了哪些字段在零数据保留租户上只记元数据或关联 ID
> - [ ] 写明了密钥不进日志，工具参数里的令牌在记录前被过滤

**practice-02 · 画 trace 的骨架**
再花几分钟，在字段表旁边画一个 trace 的骨架：一个根 span，下面挂几轮模型调用和工具调用，再挂一个子 agent 的子树。然后检查一件事：trace ID 在每一个跨服务的调用上有没有被传下去？

> **任务**：画出一条「处理退款工单」的 trace 结构（根 span、模型调用、工具调用、子 agent）。
> **交付**：一张文字或手绘的层级图，标出每个 span 带哪些属性、trace ID 在哪里传递。
> **检查**：
> - [ ] 根 span 对应一个用户请求
> - [ ] 子 agent 是嵌套的子树，而不是另一条独立 trace
> - [ ] 标出了调用内部 API 时 trace ID 的传递点

### 常见的坑 · verify

**verify-01 · 只记状态码和耗时**
这里很多人会卡住。沿用传统服务的习惯，只记状态码和耗时，觉得够了。可 LLM 系统里，最常见的坏结果，截断、拒绝、循环调用，状态码全是 200。没有 stop_reason，没有 token，没有版本，你连「出过问题」都看不出来。

**verify-02 · 一刀切记全文，或者一刀切不记**
记全文方便排查，可对零数据保留的租户就是违约；一刀切不记，则排查寸步难行。正确做法是分层：元数据全量，全文采样受控短保留，敏感内容落盘前脱敏。考试里这类题，答案几乎都在这个折中里。

**verify-03 · trace 在服务边界断掉**
模型调了内部 API，trace ID 没跟着传过去，下游的耗时和报错就接不上这条 trace。出了慢请求，你只知道「工具耗时 8 秒」，不知道这 8 秒花在哪。上线前，在每一个跨服务的调用点上确认一遍传递。

**verify-04 · 字段记了，名字各写各的**
还有一个不起眼、可是后面会很痛的坑：同一个意思，三个服务三种写法，有的叫 input_tokens，有的叫 prompt_tokens，有的叫 tokens_in。聚合的时候你得先写一堆转换。这正是 OpenTelemetry 语义约定的价值：属性名大家照着统一的来，换后端的时候也不用重新埋点。开工前先定一张属性名表，全组照着填，比事后清洗省事得多。

### 小结 · wrap

**wrap-01 · 今天就记住这几句**
200 不代表答对了，所以要在传统三件套之上，多记模型和工具调用的字段。模型调用记版本三件套、token 含缓存读写、stop_reason、首 token 和总耗时、重试和状态码、请求 ID、业务标签。工具调用记名字、参数、耗时、成败、返回大小。整个任务用一条 trace 串起来，trace ID 跨服务传。缓存诊断和溯源信息别漏。内容的记录要分层：元数据全量，全文采样受控，落盘前脱敏，密钥永远不进，零数据保留的租户只记元数据。

**wrap-02 · 明天见**
明天讲监控。有了今天的字段，才有指标可看。明天你会拿到四类指标：可靠性、性能、成本、质量，还有告警怎么定：为什么叫人要看错误预算的消耗速率，为什么灰度期间一定要按版本切片。作业是写三条告警，一条可靠性、一条成本、一条质量。今天字段表写得越完整，明天越好写。

## 课后小测

**Q1.** A support agent returns HTTP 200 for every request, yet customers complain that some answers end mid-sentence. Which field would most directly reveal this in telemetry?
A. The total response time
B. stop_reason recorded on each model call
C. The tenant label
D. The number of retries

- Answer: B
- Explanation: A response cut off mid-sentence is a truncated output, shown by a stop_reason such as max_tokens, while the HTTP status stays 200. Response time, tenant and retry count do not show truncation.
- 解析：回答在半句话里被截断，是输出被截断，会体现在 stop_reason（例如 max_tokens）上，而 HTTP 状态码仍是 200。响应时间、租户标签和重试次数都看不出截断。

**Q2.** An agent calls an internal order API during a task, but engineers cannot see what happened inside that API on the task's trace. What is the most likely instrumentation gap?
A. The trace ID is not propagated across the service boundary
B. The model identifier is not logged
C. Full response text is not stored
D. The sampling rate is set too low

- Answer: A
- Explanation: When the trace ID is not passed to the downstream service, spans created there cannot be attached to the task's trace, and the trail ends at the call. Logging the model identifier or storing full text does not connect downstream spans, and a low sampling rate would drop whole traces rather than break one.
- 解析：trace ID 没有跨服务传递，下游服务产生的 span 就接不到这条 trace 上，线索在调用处断掉。记录模型标识或存全文都接不上下游 span；采样率低会丢整条 trace，而不是只断一处。

**Q3.** A team needs to find out why the cache read share dropped sharply after a release. Which TWO pieces of telemetry help most? (Select two.)
A. Cache write and cache read tokens on each request
B. The prompt version and tool set version on each request
C. The customer's email address
D. The length of the user's question in characters
E. The browser used by the customer

- Answer: A and B
- Explanation: Cache read and write tokens show when the hit rate changed, and the prompt and tool set versions show which change altered the prefix. An email address, question length or browser say nothing about which release changed the cached prefix.
- 解析：缓存读写 token 能看出命中率在何时变化，提示词和工具集版本能指出是哪次变更改了前缀。邮箱、问题长度、浏览器都说明不了是哪次发布动了被缓存的前缀。

---

## 今天配套的官方内容

1. **官方 Notebook · Trace Claude API requests and Managed Agents sessions with OpenTelemetry**（anthropics/claude-cookbooks，MIT 许可，预留 20 分钟）
   - 看哪里：「2. Trace a Messages API request」「Taking this to production」
   - 为什么看：一次请求该记哪些字段，跟着代码看一遍就有底了。
   - 放在哪：[`official/claude-cookbooks/observability/opentelemetry_tracing.ipynb`](../official/claude-cookbooks/observability/opentelemetry_tracing.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/observability/opentelemetry_tracing.ipynb>

2. **官方文档 · [Observability with OpenTelemetry](https://code.claude.com/docs/en/agent-sdk/observability)**（Claude Code文档，预留 10 分钟）
   - 看哪里：「Control sensitive data in exports」
   - 为什么看：日志留多少、哪些不能留，这一节专门讲。
   - 打开方式：点链接到官网看，免费
