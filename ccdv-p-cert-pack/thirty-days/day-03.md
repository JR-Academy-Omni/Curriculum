# Day 03 · 八域权重地图和 F 的前提速补

| 项 | 内容 |
|---|---|
| 阶段 | 第 1–5 天 · 看清这张证，开始拆 agent |
| 考纲 | 全景：八域权重；Foundations 的九条已知前提；四类错误选项 |
| 学完能做到 | 按权重估出各域大约几题；用自己的话讲清 F 的九条前提；认得四类错误选项 |
| 今天的小练习 | 九条前提各写三句话；讲不出的标出来，排进接下来的复习 |
| 讲课时长 | 约 15 分钟 |
| 老师 | 小飞老师 |
| 底稿 | public/outline.json L05；L02 中讲错误选项的段落 |

## 旁白剧本

### 开场 · welcome

**welcome-01 · 接上昨天**

欢迎回来，我是小飞老师。前两天你看清了这张证考什么，也把报名和考试日历理清楚了。今天是前三天的最后一节，我们给后面 27 天打好地基。

**welcome-02 · 今天做完手里有什么**

这节课讲完，你手里有两样东西。一样是八个域的权重地图，你能算出每个域大概占几道题，知道后面的时间怎么分。另一样是 Foundations 九条前提的自检单：每一条用自己的话讲三句，讲不出来的，就是你要补的地方。最后，我还会教你认出命题人最爱用的四类错误选项。这个技能很小，但每一道题你都用得上。

### 讲解 · idea — 先看权重，再排时间

**idea-01 · 八个域，各占多少**

官方把考纲分成八个域，权重分别是：域 1 是 17%，域 2 是 20%，域 3 是 12%，域 4 是 10%，域 5 是 12%，域 6 是 8%，域 7 是 11%，域 8 是 10%。加起来正好 100%。

这个百分比，是计分题的大致比例，不是精确的题数。官方只公布百分比。所以我们说的「每个域大约几题」，是把 60 道计分题按权重折算出来的，是估计，不是保证。

**idea-02 · 两个最大的域**

先看最大的两个。域 2 占 20%，是整张考纲里分量最重的，主题是 Production Integration, Reliability, and Knowledge Grounding，也就是生产集成、可靠性和知识落地。域 1 占 17%，主题是 Advanced Agent Architecture and Orchestration，高级 agent 架构与编排。

这两个域加起来 37%。意思是，将近四成的计分题，来自这两个域。它们要是不稳，其他域再熟，也很难把总分撑起来。所以我们的排期，是这两个域给的天数最多：域 1 四天，域 2 五天。

**idea-03 · 小的域不要钻牛角尖**

反过来看域 6，Cost and Latency Optimization at Scale，只占 8%，大约 5 道题。它只有两个考点。没必要在缓存定价的小数点上花一整天，给它两天，学清楚判断思路就够了。

中间的几个域，域 3、域 5 各 12%，域 7 是 11%，域 4、域 8 各 10%，每个大约 6 到 7 题。它们单个都不算大，可是六个域加起来有 63%，差不多 38 题。很多人会盯着最大的两个域猛攻，把中间这一大片放着，到考场才发现题目一道接一道。所以我们的排期是，每个域都有自己的位置，都能做出一样东西。

学习的时间，要跟着分数走。权重大的多花，权重小的把核心判断学清楚，这就是性价比。

**idea-04 · 后面 27 天怎么排**

我把天数告诉你，你心里有数。第 4 到 7 天，学域 1。第 8 到 12 天，学域 2。第 13 到 15 天是域 3，监控和观测。第 16、17 天是域 4，调试和事故响应。第 18 到 20 天是域 5，评估。第 21、22 天是域 6，成本和延迟。第 23 到 25 天是域 7，护栏和安全。第 26、27 天是域 8，编码 agent 集群。第 28 到 30 天，就是发布评审、全真模考和冲刺。

**idea-05 · 权重怎么帮你做决定**

权重地图还有一个用处：它帮你在时间紧的时候做取舍。比如第 3 周你只剩两天，一个是域 6，一个是域 7，你该把时间给谁？域 7 占 11%，约 7 题，域 6 占 8%，约 5 题。没有别的信息时，多给域 7 一点。但要是你的自评表里，域 6 是「没接触过」，域 7 是「线上做过」，那就反过来。权重是起点，你的自评表才是终点。两张表一起看，才是一份能用的计划。

### 讲解 · steps — F 的九条前提，和四类错误选项

**steps-01 · 官方怎么说 F 的位置**

官方没有要求你持有 CCDV-F。但备考建议里有一句话，大意是：F 的范围，是这门考试的已知知识。意思是题目不会再从头教你，而是直接站在它上面。

下面九条，每一条你都要能用自己的话讲三句。讲不出来，先去读对应的官方文档。我们分三组过。

**steps-02 · 第一组：API 的基本功**

第一条，Messages API 是无状态的。每次请求都要带完整的历史，对话状态归你自己管。第二条，工具调用循环。stop_reason 是 tool_use 的时候，你要去执行工具，把结果用 tool_result 送回去，一直循环，直到 stop_reason 变成 end_turn。第三条，停止原因。end_turn、max_tokens、tool_use、stop_sequence、pause_turn、refusal、model_context_window_exceeded，这七个你要认得，每个代表什么、拿到以后怎么处理，都要讲得出来。域 2 的整个可靠性考点，会建立在这一条上。

第四条，结构化输出。用 schema 约束输出，工具参数用 strict。

放到工单助手上，是什么感觉？假设客户的第二条消息只有一句「那退款多久到账」。如果你的代码只发了这一句，模型根本不知道「那」指的是什么，因为它不记得上一轮。这就是无状态。再假设模型回了一次 tool_use，你却没有执行工具、没有回传 tool_result，就直接结束了会话，客户收到的是一半的答案。这些都是 F 里的基本功，P 的题不会再讲，直接拿来当线索。

**steps-03 · 第二组：成本和批量**

第五条，提示缓存。它按前缀匹配，顺序是工具，然后系统提示，然后消息。缓存断点之前，只要有一个字节变了，后面的缓存全部失效。这句话请你记住，因为域 6 的成本题、域 3 的缓存诊断，都会用到。

第六条，批处理。它是异步的，便宜一半，结果的顺序不保证，所以要靠 custom_id 把结果对回去。

想象一下，工单助手每天夜里要给几万张旧工单打标签。这种活不着急，用批处理最合适：价格便宜一半，不用守着等结果。但你得记住，回来的顺序是乱的。没有 custom_id，你分不清哪个标签属于哪张工单。

**steps-04 · 第三组：生态和三种搭法**

第七条，MCP。服务器暴露工具、资源、提示词；传输有本地和远程两种；工具说明是写给模型看的。第八条，Claude Code。CLAUDE.md、权限、hooks、子 agent，还有无界面运行。

这两条到了域 8，会被放大成「一队编码 agent 怎么管」。如果你平时只是在终端里自己用 Claude Code，那就先把这几个词弄熟：CLAUDE.md 里放什么，权限怎么限，hooks 在什么时候触发，子 agent 和主 agent 的上下文是不是分开的。你能讲出来，后面学域 8 就轻松很多。

第九条，三种搭 agent 的方式。自己用 Messages API 写循环；用 Agent SDK 自己托管；或者用 Managed Agents，让 Anthropic 托管循环和沙箱。后面几天你会反复碰到这三种方式的取舍。

为什么先讲这三种？因为 Professional 的好多题，选项的差别就藏在「循环在谁手里」。循环在你的服务里，状态、恢复、沙箱都归你管。循环托管给平台，你省了心，却要看数据放哪、合规允不允许。这个判断，第 5 天我们就会用上。

**steps-05 · 四类错误选项**

最后教你一个读题的好习惯。在 Professional 的题目里，四个选项往往个个「能做」。你要找的，是那个对准了根因的。错误选项常见的有四类。

第一类，加大力度：多重试几次，换一个更大的模型。第二类，换个地方出问题：全部切到备用模型，或者干脆关掉兜底。第三类，事后补救：加日志，用事后的东西去代替事前的拦截。第四类，没对准题目问的约束：做的事情本身没错，但不是这道题问的。

另外一条，多选题会写明选几个。读题时先圈出这个数字。

这四类不是让你背的，是让你在读选项的时候多问自己一句：这个选项，是在对准问题，还是在用力、在搬家、在事后收拾？问着问着，你就会发现，很多错误选项的味道很像，一旦认出那个味道，剩下的选择就清楚多了。后面每一天的课堂提问，我们都用这个办法来复盘。

### 课堂提问 · check

**check-01 · 考考你**

来，用刚学的两样东西做一道题。假设工单助手上线后，成本报表显示缓存命中率一下子掉了。排查发现，上周有人为了让助手知道今天的日期，在系统提示的最开头加了一行当前时间。你来选，最该怎么改？

> **Question.** After a deployment, the cache hit rate of a ticket assistant dropped sharply. The team had added the current timestamp as the first line of the system prompt. What is the most direct fix?
> A. Switch to a larger model so each request needs fewer retries.
> B. Move the changing timestamp to a position after the stable cached prefix.
> C. Add more logging to record the cache hit rate every hour.
> D. Turn off prompt caching for the ticket assistant.

**check-02 · 揭晓**

答案是 B。缓存按前缀匹配，断点之前只要变一个字节，后面全部失效。时间戳放在最前面，每次请求都不一样，前缀就永远对不上。把它挪到稳定前缀的后面，前缀就回来了。

再按四类错误选项看。A 是加大力度，换大模型，既没碰缓存，成本还更高。C 是事后补救，日志能帮你发现问题，但问题不会因为你多记几条日志而消失。D 是换个地方出问题，关掉缓存，命中率是「解决」了，可每次都是全价，成本反而涨。B 是唯一对准根因的。你看，这四类，每一类都有一个活生生的选项。

### 老师演示 · demo

**demo-01 · 把权重算成题数**

我们动手算一遍。60 道计分题，乘以每个域的权重。域 1，60 乘 17%，是 10.2，约 10 题。域 2，60 乘 20%，正好 12 题。域 3，60 乘 12%，7.2，约 7 题。域 4，60 乘 10%，6 题。域 5 同样 12%，约 7 题。域 6，60 乘 8%，4.8，约 5 题。域 7，60 乘 11%，6.6，约 7 题。域 8，60 乘 10%，6 题。

把约数加起来：10 加 12 加 7 加 6 加 7 加 5 加 7 加 6，正好 60。域 1 加域 2，就是 22 题左右。你看，算出来以后，就不用凭感觉安排时间了。

| 域 | 权重 | 约几题 | 在哪几天 |
|---|---|---|---|
| 1 | 17% | 10 | 第 4–7 天 |
| 2 | 20% | 12 | 第 8–12 天 |
| 3 | 12% | 7 | 第 13–15 天 |
| 4 | 10% | 6 | 第 16–17 天 |
| 5 | 12% | 7 | 第 18–20 天 |
| 6 | 8% | 5 | 第 21–22 天 |
| 7 | 11% | 7 | 第 23–25 天 |
| 8 | 10% | 6 | 第 26–27 天 |

**demo-02 · 给错误选项贴标签**

再演示一次贴标签。假设一道题的场景是：工单助手在高峰期频繁收到 429，选项有四个。一，把重试次数从 3 次加到 10 次，这是加大力度。二，一遇到 429 就全部切到另一个平台的备用模型，这是换个地方出问题。三，在日志里加一个 429 计数器，这是事后补救。四，按错误类型决定要不要重试、重试多久。它对准了问题的核心。

你看，贴完标签，哪个选项最可能是对的，一眼就出来了。不是每次都这么顺，但这个习惯，能帮你排除掉一半。

**demo-03 · 一条前提怎么写三句话**

最后演示一下三句话怎么写。拿「提示缓存」做例子。第一句，说它是什么：缓存按前缀匹配，顺序是工具、系统提示、消息。第二句，说它怎么失效：断点之前，只要有一个字节变了，后面的缓存全部作废。第三句，说它对我的系统意味着什么：假设我们工单助手的系统提示开头有日期，我就要把日期挪到稳定部分的后面。

你看，三句话里，一句是定义，一句是规则，一句是落到自己系统上。写任何一条前提，都可以用这个套路。讲不出第三句，通常说明你只背了概念，还没想过它在你的系统里长什么样。

### 你来做 · practice

**practice-01 · 九条前提各写三句话**

今天的练习，是你自己给自己出一份体检报告。把上面九条前提，逐条用自己的话写三句。

> **任务**：把九条 F 的前提（无状态 API、工具调用循环、停止原因、结构化输出、提示缓存、批处理、MCP、Claude Code、三种搭 agent 的方式）各写三句话，用自己的话，不翻文档。
> **交付**：一页笔记；讲不出来的条目用星号标出，并在旁边写上你打算哪一天补。
> **检查**：
> - [ ] 九条都有三句话，没有只抄名词
> - [ ] 讲不出来的至少诚实地标了星号
> - [ ] 每个星号条目对应一份官方文档，并写了补课的日期
> - [ ] 对照第 1 天的自评表，圈出最弱的两个域排在哪几天

**practice-02 · 把两张表合起来看**

做完以后，把这张体检表和昨天的自评表放在一起。比如你的弱域是域 2，而停止原因这一条你又讲不清，那你就知道，第 8 天之前要先补这一条。这就是为什么我们前三天不赶进度：先把地图画对，后面每一步才不会走错方向。你要是发现星号特别多，也别慌，这说明你找对了地方。九条前提都是公开文档里写明白的东西，花几个晚上就能补上，比考场上才发现一个概念没吃透要划算得多。

### 常见的坑 · verify

**verify-01 · 把权重当成保证题数**

这里很多人会卡住。看到「域 2 约 12 题」就以为考试里一定是 12 题。官方只给百分比，我们算的是估计。所以别在某个域「刚好考几题」上赌，每个域都要有底。

**verify-02 · 只看域 1、域 2，别的都扔**

第二个坑，是听到域 1、域 2 最重，就把其余六个域扔掉。它们加起来有 63%，一样决定你的总分。我们的意思是先后顺序，不是取舍。

**verify-03 · F 的前提只扫一眼**

第三个坑，是觉得这些是基础，扫一眼就过。可题目会直接建立在它上面。写不出三句，就是没吃透。

**verify-04 · 一次把九条全补完**

最后一个坑，是在这一天里想把九条前提全补完。别这样。讲不出的条目，按你自己的弱域排优先级，排进接下来的复习里，像还账一样一笔一笔还。比如停止原因和缓存，在域 2、域 6 里会反复用到，值得早点补。其余的，遇到哪个域，补哪个域，效率更高。

### 小结 · wrap

**wrap-01 · 今天就记住这几句**

八个域权重是 17、20、12、10、12、8、11、10。域 1 加域 2 是 37%，约 22 题。题数是折算的估计，不是官方保证。F 的九条前提要能用自己的话讲三句。提示缓存按前缀匹配，断点前变一个字节，后面全失效。错误选项四类：加大力度、换个地方出问题、事后补救、没对准约束。

**wrap-02 · 明天见**

明天是第 4 天，我们正式进入域 1。第一个问题是：到底要不要把一个 agent 拆成多个？我们会学四种编排形态，还要给工单助手的「查政策」子 agent 写一份派工说明。今天的体检表做好，我们明天见。

## 课后小测

**Q1.** A team submits 500 requests through the batch API and gets results back in a different order from how they were submitted. How should they match each result to its request?

A. Sort the results by the time they finished.
B. Use the custom_id supplied with each request.
C. Assume the order is always the same as submitted.
D. Re-send the batch as a streaming request.

- Answer: B
- Explanation: Batch results are asynchronous and their order is not guaranteed, so each request carries a custom_id that is used to map results back to requests. Sorting by finish time or assuming an order produces mismatches, and re-sending as streaming defeats the purpose of batching.
- 解析：批处理是异步的，结果的顺序不保证，所以每个请求都带 custom_id，用它把结果对回请求。按完成时间排序或者假设顺序一致都会对错，改成流式发送则违背了用批处理的初衷。

**Q2.** Select TWO statements that are correct about the Messages API and prompt caching.

A. Each request must carry the full conversation history, because the API is stateless.
B. A cache prefix is matched in the order messages, system prompt, tools.
C. If any byte before a cache breakpoint changes, the cache after that point no longer applies.
D. Tool use ends when stop_reason is max_tokens.

- Answer: A, C
- Explanation: The Messages API holds no state between requests, so the caller sends the full history. For caching, the prefix order is tools, then system prompt, then messages, and a change anywhere before the breakpoint invalidates what follows. The tool loop continues while stop_reason is tool_use and ends at end_turn.
- 解析：Messages API 不保存状态，每次请求都要带完整历史。缓存前缀的顺序是工具、系统提示、消息，断点之前任何地方变了，后面都失效。工具循环在 stop_reason 是 tool_use 时继续，到 end_turn 结束。

**Q3.** About how many of the 60 scored questions come from Domains 1 and 2 together, given their weights of 17% and 20%?

A. About 12
B. About 22
C. About 30
D. About 37

- Answer: B
- Explanation: Together the two domains are 37% of scored content, and 37% of 60 is about 22. The exact number is an estimate because the guide publishes only percentages. Option A is the size of Domain 2 alone, and the other options confuse the percentage with a count.
- 解析：两个域合计 37%，60 乘 37% 约 22 题。官方只给百分比，所以这是估计值。A 只是域 2 单独的题数，其余选项把百分比当成了题数。

---

## 今天配套的官方内容

1. **官方测验 · [Final Assessment（Building with the Claude API）](https://academy.claude.com/courses/building-with-the-claude-api/final-assessment)**（Claude Academy，整节官方标注 15 分钟）
   - 看哪里：整份测验
   - 为什么做：拿官方课程测验快速查 F 的底子，错哪块补哪块。它不是认证考题。
   - 打开方式：点链接到官网看，免费；登录免费的 Claude 账号才会保存成绩

2. **官方课程 · [Context management（Claude Platform 101）](https://academy.claude.com/courses/claude-platform-101/context-management)**（Claude Academy，整节官方标注 6 分钟）
   - 看哪里：整节
   - 为什么看：六分钟复习上下文的四种管法，P 默认你都会。
   - 打开方式：点链接到官网看，免费，不登录也能看
