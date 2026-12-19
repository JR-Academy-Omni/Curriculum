# Day 15 · 看 usage 找成本大头，放对缓存断点

- 域：5 Model Selection and Optimization（12%）· Cost Diagnosis and Optimization
- 学完能做到：读懂 usage 的四个字段并算出总输入；动手前估算缓存省不省；选单个、分层、滚动断点；查缓存为什么不命中
- 小练习：拿一组 usage 数据算各项占比；在 system 前面加时间戳看缓存命中归零，再挪走
- 时长：约 25 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

第 15 天，过半了。你已经走完一半的路，给自己鼓个掌。

今天这节课很实在，讲钱。月底财务找你：「这个月 Claude 的账单怎么涨了一截？」会上有人喊：「上缓存！」可喊之前，先看一张 usage。

贯穿全课的案例：一个客服应用，每次提问都带同一本两万 token 的产品手册（这个数是为了好算而设的）。一次回答的 usage 是：没走缓存的输入 20,200，写缓存 0，读缓存 0，输出 400。下面所有的账，都用这一套数字，按输入价每百万 token 三美元的模型算：普通输入 $3，5 分钟缓存写入 $3.75，读缓存 $0.30，输出 $15。

### 今天做完你手里会有什么

一张成本占比表，一笔自己算的账，和一次你亲手弄坏、又亲手修好的缓存。

---

## 讲解 · usage 的四个数

每次响应里有一个 usage，四个字段：

`input_tokens`，没有从缓存读、也没有写进缓存的输入，也就是最后一个断点后面的那一截。它不是你发出去的全部输入，这是最容易读错的地方。

`cache_creation_input_tokens`，这次写进缓存的部分。5 分钟缓存按基础输入价的 1.25 倍收，1 小时缓存是 2 倍。

`cache_read_input_tokens`，从缓存读到的部分，多数模型按基础输入价的 0.1 倍收；有几个模型更低（Claude Sonnet 5.5 和 Opus 5.5 是 0.05 倍，Fable 5.2 是 0.025 倍），以文档里的价格表为准。

`output_tokens`，输出，包括 thinking。缓存对它没有作用。

总输入 = 三个输入字段相加：`cache_read_input_tokens + cache_creation_input_tokens + input_tokens`。缓存生效后的一次请求：输入 200，写 0，读 20,000，总输入是 20,200，不是 200。

---

## 讲解 · 先找大头

优化之前，先回答一个问题：钱主要花在哪？

每次都重复的长前缀，比如 system、工具定义、固定文档：用 prompt caching。

没人等结果的批量任务：用批处理，所有用量按标准价的一半算。

输出太长：限定格式和长度，设合理的 max_tokens，必要时降低 effort。

简单任务用了大模型：换小一档，用评估确认质量。

历史越滚越长：压缩或者裁剪上下文，第 16 天讲。

很多人一看账单贵，就先上缓存。可如果大头是输出，缓存做得再好也省不了多少。先看数据。

---

## 讲解 · 动手前先估

省下的钱 = 缓存的 token 数 × 读的次数 × 读比普通输入便宜的差价 − 写缓存多收的加价。

代进手册（20,000 token，价格是每百万 token，所以先乘以 1/50）：读一次省 $2.7 的 1/50，也就是 5.4 美分；写一次多付 $0.75 的 1/50，也就是 1.5 美分。写一次的加价，读一次就赚回来了。

客服应用每一千次请求，设有 20 次因为过期要重写，其余 980 次读：省 980 × 5.4 美分 − 20 × 1.5 美分，约 52.6 美元。连 400 token 的回答在内，不用缓存是 66.6 美元，加了缓存约 14 美元。

反过来，前缀只用一次、没有人来读，写进去的 1.25 倍白付了，比不用缓存还贵。所以先估，再动手。

---

## 讲解 · 缓存怎么工作

### 前缀匹配

缓存把已经算过的前缀存下来，下次开头一字不差就直接接着用。前缀的顺序是：tools、system、messages。从开头到断点的内容一字不差，才算命中。前面任何一个地方变了，后面全部失效。

### 缓存只在断点处写，读的时候往回找

在哪个块上放了 cache_control，就只在这一个位置写一条记录。读的时候，系统先查断点处，查不到就一块一块往回看，最多看 20 块，找的是以前请求写过的记录，不会替你发现哪些内容是稳定的。

所以，断点放在每次都变的块上（比如带时间戳的用户消息），第二次请求往回找，找到的位置从来没有人写过，读缓存永远是 0，还要每次付写入价。断点要放在最后一块每次都相同的内容后面。

### 三种放法

单个断点：在稳定内容的末尾放一个。适合 system 加固定文档，后面每次是不同的问题。文档一改，整段重写。

分层断点：按变化速度从慢到快分段，每段末尾一个，一次请求最多 4 个。比如工具和规则几乎不动，手册一周一改，当天的促销页每天换。手册更新了，最前面那一段的缓存还在。

滚动断点：断点跟着对话末尾往后移。最省事的是 automatic caching：在请求最外层放一个 cache_control，系统自动把断点放在最后一个可缓存的块上。它占用一个断点名额，已经有 4 个手动断点再加会报 400。如果最后一块每次都变，自动版同样读不到，要改用手动断点放在稳定的那一块。一轮里新增超过 20 块时，要在中间多放一个断点。

原则只有一条：稳定的放前面，会变的放后面。

### 缓存能活多久

默认 5 分钟，每次命中会免费续期。时间从请求开始算，不是从回答结束算。1 小时版本在 cache_control 里加 `"ttl": "1h"`，写入价是基础输入价的 2 倍。用 20,000 token 的手册算：5 分钟版写一次 7.5 美分，1 小时版 12 美分，读一次 0.6 美分。每 2 分钟来一次，5 分钟版最划算；每 10 分钟来一次，5 分钟版每次过期重写，比不用缓存还贵，1 小时版才划算。同一请求混用两种寿命时，1 小时的断点必须在 5 分钟的断点之前。

### 太短不缓存

每个模型有最低可缓存长度（例如 Sonnet 5.5 是 512，Sonnet 4.6 是 1,024，Haiku 4.5 是 4,096，以文档的表为准）。不够长，照常处理，不缓存，也不报错，cache_creation 和 cache_read 都是 0。

### 不命中怎么查

cache_read_input_tokens 一直是 0，按这个顺序查：

1. 前缀里有没有每次都变的东西：时间戳、请求编号、随机数。
2. 工具有没有增减、改描述或换顺序（工具一动，三层缓存全失效）。
3. JSON 字段顺序是否稳定（Swift、Go 序列化可能随机）。
4. 是否换了模型（每个模型有自己的缓存）。
5. tool_choice、图片、thinking、effort 等是否变了，对照文档的 What invalidates the cache 表（例如 tool_choice 只让 messages 层失效）。
6. 前缀够不够最低长度。
7. 两次请求间隔是否超过缓存寿命。
8. 并发：缓存记录要等第一个响应开始后才可用，同时发出的请求要先等第一个开始返回。

文档里的 cache diagnostics 可以让 API 对比前后两次请求，报告前缀从哪里开始对不上。

### 会变的往后挪

把时间戳、请求编号、当前用户的名字、检索回来的片段这类每次都变的内容，放在断点后面，比如写进用户消息。放在断点前面，不管放在 system 的最前面还是手册前面，都会让前缀失效。

---

## 课堂提问

### 你先想一想

一个客服应用加了 prompt caching，账单一分没降。看 usage，cache_read_input_tokens 每次都是 0。看代码，system 的第一行是「当前时间：」加一个精确到秒的时间戳。

问题在哪？怎么改？

### 讲一讲

时间戳在前缀的最前面，每次请求都不一样，所以前缀永远对不上，缓存永远不命中。

把时间挪到 user 消息里，让它排在断点后面。稳定的放前面，会变的放后面。多发几次「把缓存焐热」是没用的，前缀每次都不一样，焐不热。

---

## 老师演示

### 连发四次，看数字

手册末尾放一个断点，连发四次，看 usage（回答按 400 token 算）：

1. 第一次：写缓存 20,000，读 0，没走缓存的输入 200，约 8.2 美分。
2. 换个问题：写 0，读 20,000，输入 180，约 1.3 美分。
3. 在 system 最前面加一行时间：读归零，写 20,030，整本手册重写，约 8.2 美分。
4. 把时间挪到问题里：读 20,000，输入 220，约 1.3 美分。

差了六倍多，只因为一行时间。

---

## 动手

### 两件事

第一件，拿你的应用最近几十次调用的 usage，按四个字段求和，算出各自的占比。找出最大的一项，从今天的表里选一个办法，用估算公式算一下能省多少。

第二件，复现一次缓存失效：在前缀最前面加时间戳，看 cache_read 归零；挪走，看它恢复。

看到什么算做对？你说得出大头是哪一项；你的办法对得上那一项；缓存实验两个状态你都亲眼看到了。

---

## 常见错误

### 这里很多人会卡住

第一个，不看数据就上缓存。先找大头，再估一估划不划算。

第二个，只盯着 input_tokens。它只是断点后面那一截，总输入要把三个输入字段加起来。

第三个，把会变的东西放在断点前面：时间戳、请求编号、随机顺序的字段、排在手册前面的客户资料。

第四个，缓存不命中就靠多发几次去「焐热」。先查前缀是不是每次都一样。

---

## 小结

### 今天带走

usage 里 input_tokens 只是断点后面那一截，总输入要把三个输入字段加起来。

写缓存贵一点（1.25 倍或 2 倍），读缓存便宜很多；读得够多才赚，只用一次的前缀，缓存反而更贵。

断点放在最后一块不变的内容后面，会变的挪到断点之后；读缓存是 0，就去前缀里找。

域 5 讲完了。明天进入域 6，Prompt 和上下文，先讲长会话。

---

## 小测

**Q1.** A response reports input_tokens 120, cache_creation_input_tokens 0, cache_read_input_tokens 18,000 and output_tokens 300. How many input tokens did the model process for this request?

- A. 120
- B. 18,000
- C. 18,120
- D. 18,420, counting the output tokens too

答案：C。解析：总输入是三个输入字段相加：120 加 0 加 18,000，等于 18,120。输出不算输入。input_tokens 只是断点后面那一截。

**Q2.** A team marks a 10,000-token prefix for a 5-minute cache, but every prefix is used by one request and never again. Compared with no caching, the input cost is:

- A. Higher: the write costs 1.25 times and nothing is read.
- B. The same, since breakpoints cost nothing.
- C. Lower, because writes are cheaper than normal input.
- D. Lower by about 90 percent, as cache reads cost 0.1 times.

答案：A。解析：断点本身不收费，可写入要付 1.25 倍。没有人来读，就一次便宜都没占到，账单比不用缓存还高。

**Q3.** Ten identical requests are sent at the same moment, and the first one has not started responding yet. Almost all of them show cache_read_input_tokens 0. What is the likely cause?

- A. Cache entries are never shared between requests.
- B. Parallel requests are blocked from reading caches.
- C. The prefix was shorter than the minimum length.
- D. An entry exists only after the first response starts, so wait for it.

答案：D。解析：缓存记录要等第一个响应开始以后才可用。想让并行请求命中，先等第一个开始返回，再发其余的。

**Q4.** A back-office tool sends one request every 12 minutes during working hours. Each request starts with the same 25,000-token policy document. Which change stops it from rewriting the cache every time?

- A. Add a fourth breakpoint after the user question.
- B. Use the 1-hour duration on the policy block.
- C. Move the policy text into the user message each time.
- D. Raise max_tokens so that each response takes longer.

答案：B。解析：默认寿命五分钟，间隔十二分钟，每次都已经过期。一小时版写入贵一些，可一次写入能撑过好几次请求。

**Q5.** Between two requests with the same tools, system prompt and messages, a developer changes tool_choice from auto to a specific tool. What happens to the cached prefix?

- A. Tools and system stay cached; the messages part is rewritten.
- B. Everything is invalidated, tools included.
- C. Nothing changes, because tool_choice is not part of the prompt.
- D. Only the system prompt is invalidated.

答案：A。解析：按文档的失效表，tool_choice 只影响 messages 那一层，tools 和 system 的缓存还在。

---

## 今天配套的官方内容

1. **官方 Notebook · Prompt caching with the Claude API**（anthropics/claude-cookbooks，MIT 许可，预留 20 分钟）
   - 看哪里：「Example 3: Explicit cache breakpoints」「Choosing an approach」
   - 为什么看：三种用法都能跑，盯着 `usage` 里的缓存读写数字看，比背规则快。
   - 放在哪：[`official/claude-cookbooks/misc/prompt_caching.ipynb`](../official/claude-cookbooks/misc/prompt_caching.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/misc/prompt_caching.ipynb>

2. **官方文档 · [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「What invalidates the cache」
   - 为什么看：缓存不命中，十有八九能在这张表里找到原因。
   - 打开方式：点链接到官网看，免费
