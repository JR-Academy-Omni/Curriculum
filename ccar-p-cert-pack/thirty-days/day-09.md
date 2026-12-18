---
day: 9
title: 上下文怎么排，cache 断点放哪
segment: 第 6–10 天 · 架构审阅收尾，模型与上下文工程
domain: 2 · Claude Models, Prompting, and Context Engineering（13%）
durationMin: 15
teacher: 小飞老师
---

# Day 9 · 上下文怎么排，cache 断点放哪

- **学完能做到**：按 token 预算和调用量拆解上下文的组成；稳定内容放前、动态内容放后，把 cache 断点放对；知道什么时候该用模块化或 Skill 打包。
- **当天小练习**：把一份顺序乱掉的请求重排，标出 cache 断点，估算哪部分能命中缓存。

## 开场

欢迎回来。今天这一课，我保证是 30 天里最能帮你公司省钱的一课。

我讲个很常见的情况。一个团队上线了客服 agent，每次请求都带着一份很长的 system prompt、二十多个工具定义、一大段产品知识。第一个月账单出来，大头全是输入 token。他们去查，发现 prompt caching 早就开了，可命中率低得可怜。为什么？顺序排错了。

今天就讲这件事：上下文怎么排，缓存才能真的命中。

## 讲解 · 先把一次请求拆开看

一次请求里的上下文，大体由这几块组成：工具定义、system prompt、参考资料（比如产品手册、政策文档）、对话历史、这一轮用户的新问题，还有工具返回的结果。

你要做的第一件事，是给每一块标两个属性：它有多大，它多久变一次。

工具定义，几千 token，几个礼拜才改一次。system prompt，可能几千 token，偶尔改。产品手册，可能几万 token，一个月更新一次。对话历史，每一轮都在变长。用户的新问题，每次都不同。工具结果，每次都不同。

拆完你就会发现：大的、不常变的东西，就是缓存要瞄准的目标。

## 讲解 · prompt caching 是按前缀匹配的

prompt caching 的原理，你要记住一个关键词：前缀。

缓存是从请求的开头往后匹配的。你在某个位置放一个 cache 断点，断点之前的内容会被缓存。下一次请求，只要从开头到断点这一段一模一样，就能命中缓存，这一段按更便宜的价格计费，速度也更快。

关键是「从开头起一模一样」。只要前面有一个字变了，后面全部失效。

所以排序原则就一句话：稳定的放前面，动态的放后面。

这里很多人会卡住。他们把当前时间、用户名、会话 ID 写进 system prompt 的第一行，觉得这样模型一眼就能看到。结果每次请求第一行都不一样，后面几万 token 的手册一次都命中不了。这一行挪到后面去，或者放进用户消息里，命中率马上就上来了。

## 讲解 · 断点放在哪

断点放在「稳定内容的末尾」。

常见的排法是：工具定义在最前面，然后 system prompt，然后参考资料，在这里放一个断点。再往后是对话历史和新问题。

如果你的内容有几层稳定度，比如工具和 system prompt 几个月不变，产品手册每周更新，可以分层放断点：工具和 system prompt 后面一个，手册后面再一个。手册更新的那周，前面那一层照样能命中。

对话历史也可以缓存。多轮对话里，前几轮的内容在下一轮是不变的，在历史的末尾放断点，下一轮就能命中之前的部分。

## 讲解 · 模块化和 Skill 打包

还有一种情况：资料太多了，全放进去太贵，而且大部分请求根本用不上。

比如一个内部助手，要懂财务报销、IT 申请、法务合同三套规则，每套几万 token。每次请求全带上，就算缓存命中，也是在为大量用不上的内容付费，还会挤占上下文、干扰模型的注意力。

这时候用模块化：按任务只加载需要的那一套。或者做成 Skill，平时只放一个简短的描述，模型判断需要的时候再加载全部内容。

缓存和模块化不冲突。经常用的那部分放前缀缓存，偶尔用的做成按需加载。

## 课堂提问

问你一个问题。一个团队在 system prompt 的第一行写了「当前时间：某年某月某日 几点几分几秒」，后面跟着三万 token 的产品手册，并在手册末尾放了 cache 断点。缓存命中率接近零。为什么？

因为时间精确到秒，每次请求第一行都不同，前缀从第一个字就不一样了，断点之前的内容永远匹配不上。修法：把时间挪到断点之后，比如放进用户消息里；或者只保留到日期，如果业务允许。

## 老师演示 · 重排一份请求

课程里这份请求是一个电商客服 agent，当前顺序是：

一，用户姓名和会员等级。二，system prompt。三，这一轮的用户问题。四，二十个工具定义。五，五万 token 的商品知识库摘要。六，对话历史。

我们重排。工具定义，最稳定，放最前。system prompt，第二。商品知识库摘要，每周更新，第三，后面放一个断点。用户姓名和会员等级，每个用户不同，往后挪。然后对话历史，末尾可以放一个断点，给下一轮用。最后是这一轮的问题。

如果 system prompt 里也有经常变的部分，比如今天的促销活动，把它拆出来，放到断点后面。

估算一下：工具、system prompt、知识库，加起来是这份请求里最大的一块，重排后同一个窗口期里的后续请求都能命中。原来的排法里，用户姓名在第一行，每个用户都不同，这一大块几乎全部失效。

## 你来做

课程里有一份内部 IT 助手的请求，顺序是：今天的日期和值班人员、system prompt、本轮问题、IT 政策文档三万 token、工具定义、对话历史。另外，这个助手还要懂一套采购审批规则，大约两万 token，但只有不到一成的请求会问到采购。

请你做三件事：重排顺序；标出 cache 断点放在哪；说出采购规则该怎么处理。

做对的标准：日期和值班人员移到了断点之后；采购规则没有塞进每次的前缀，而是做成按需加载。

## 常见坑

三个坑。

第一，把变化的东西放在最前面。时间戳、用户 ID、随机数，放在第一行就把整个缓存废了。

第二，开了缓存就以为省钱了。不看命中率，等于没开。上线后一定要看缓存命中的数据，Day 20 会讲怎么读。

第三，什么资料都塞进去。缓存再便宜，用不上的内容也是浪费，还会干扰模型。

## 小结与小测

上下文先拆块，标大小和变化频率。缓存按前缀匹配，稳定在前，动态在后，断点放在稳定内容末尾，可以分层。用不上的大资料做模块化或 Skill，按需加载。

明天是 Domain 2 最后一天：长时间运行的 agent，怎么管它的上下文。明天还有 Domain 1、2 的阶段测，今晚早点睡。

### 小测（匠人练习题，非官方真题）

**Q1.** A request starts with a line containing the current timestamp to the second, followed by a 30,000-token product manual with a cache breakpoint at its end. The cache hit rate is near zero. What is the most effective fix?

- A. Add more cache breakpoints inside the manual.
- B. Move the timestamp after the cache breakpoint, so the cached prefix is identical across requests.
- C. Shorten the manual to 10,000 tokens.
- D. Switch to a lighter model tier.

答案：B。解析：缓存按前缀匹配，第一行每次都不同，后面全部失效。把动态内容挪到断点之后，稳定的前缀才能命中。

**Q2.** Which ordering best supports prompt caching for a support agent?

- A. User name, current question, system prompt, tool definitions, knowledge base.
- B. Tool definitions, system prompt, knowledge base, then conversation history and the current question.
- C. Current question, conversation history, knowledge base, system prompt.
- D. Order does not affect caching.

答案：B。解析：稳定内容放前面，动态内容放后面，断点放在稳定内容末尾。

**Q3.** An internal assistant includes a 20,000-token procurement policy in every request, but fewer than 10% of requests concern procurement. What is the best change?

- A. Keep it in every request, because caching makes it free.
- B. Load the procurement policy on demand, for example as a Skill or a module included only for procurement tasks.
- C. Delete the policy and rely on the model's general knowledge.
- D. Move the policy to the end of every request.

答案：B。解析：用不上的大资料按需加载，省成本也减少对模型的干扰。缓存命中也要付费，并不免费。
