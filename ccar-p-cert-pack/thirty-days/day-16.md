---
day: 16
title: 卡在准确率或延迟时先改哪；从漏掉的事故倒推监控
segment: 第 16–20 天 · Integration 收尾，评估、测试与优化
domain: 3 · Integration（21%）
durationMin: 15
teacher: 小飞老师
---

# Day 16 · 卡在准确率或延迟时先改哪；从漏掉的事故倒推监控

- **学完能做到**：系统受准确率或延迟卡住时，在检索深度、模型档位、缓存、调用方式里选最划算的一刀；从一次没被发现的事故，倒推缺了哪类监控。
- **当天小练习**：给一个又慢又不准的系统排改法优先级；做 Domain 3 阶段测。

## 开场

欢迎来到第四段。今天是 Integration 的最后一天，讲完这一课，权重最高的 Domain 3 就被你拿下了。

今天的两件事，听起来不太相关，其实是一个思路：先找到问题真正卡在哪，再下手。

我见过很多团队，系统慢了就换更快的模型，不准了就换更大的模型。换完以后又慢又贵，问题还在。因为卡点根本不在模型上。

## 讲解 · 四个旋钮

系统卡在准确率或延迟上，你手里有四个旋钮。

检索深度。检索几条、检索几轮、要不要重排。检索太浅，相关信息没找到，答不准；检索太深，塞了一堆不相关的东西进来，既慢又干扰模型。

模型档位。Day 7 讲过，换档位在质量、延迟、成本之间换。

缓存。Day 9 讲过，稳定前缀缓存起来，能降低延迟和成本，对质量没有直接影响。

调用方式。串行改并行、能批量的走批量、该流式返回的流式返回、多步 agent 能不能改成一步 workflow。调用方式往往是延迟里最大的那一块，却最容易被忽视。

## 讲解 · 怎么找到最划算的那一刀

找最划算的一刀，要先有数据：时间花在哪，错误出在哪。

延迟问题，看一次请求的时间拆分。假设一次请求总共 8 秒：检索 1 秒，然后串行调用了三次模型，每次 2 秒，再加 1 秒的工具调用。大头在三次串行的模型调用上。如果这三次调用互相不依赖，改成并行，延迟马上降下来，而且不花一分钱。换更快的模型当然也能降，但会牺牲质量。

准确率问题，看错误出在哪一环。答错的那些请求，检索回来的东西里有没有正确答案？如果没有，问题在检索，换更大的模型没用，模型拿不到资料，再聪明也答不对。如果检索回来的资料里有答案，模型却答错了，问题才可能在模型或者 prompt 上。

这里很多人会卡住：他们看到准确率不够，第一反应是换大模型。考题特别爱设这个陷阱。题干里会藏一句「检查发现 40% 的错误回答，检索结果中不包含相关文档」，答案就是去改检索，而不是换模型。

## 讲解 · 从漏掉的事故倒推监控

第二件事：一个事故发生了，过了好几天才被发现。问你：缺了哪类监控？

思路是倒着推：这个事故如果被及时发现，应该是被什么信号发现的？那个信号你有没有在看？

我给你几类常见的监控，你对照着推。

错误率和延迟：最基本的，接口报错、超时。

业务结果：比如退款金额、发出的邮件数量、转人工的比例。系统没报错，但业务数字异常，这种事故只能靠业务监控发现。

质量信号：回答被用户点踩的比例、检索相关度、有没有出现不该出现的内容。系统一切正常，但回答越来越差，靠的是质量监控。

成本和用量：token 用量、调用次数突然暴涨，可能是 agent 陷进了循环。

工具调用模式：某个工具被调用的频率突然变化，比如一个 agent 开始大量调用删除工具。

比如一个事故：某次 prompt 改动以后，agent 开始给很多客户错误地承诺免运费，持续了三天才被客服发现。系统没有报错，延迟正常。缺的是哪类？业务结果和质量信号这两类。可以监控「承诺免运费」的回答比例，或者定期抽样评估回答质量。

## 课堂提问

问你一个问题。一个 RAG 问答系统准确率不达标。抽查发现，答错的问题里，有六成检索回来的文档中根本没有正确答案。团队提议换更大的模型。你怎么看？

先别换。六成的错误是检索没找到资料，模型再大也编不出资料里没有的答案，强行回答还会增加幻觉。应该先改检索：加 contextual retrieval、混合检索、调检索深度。剩下的四成，再看是不是模型或 prompt 的问题。

## 老师演示 · 给一个又慢又不准的系统排优先级

课程里这个系统，是一个企业内部的政策问答 agent。数据如下：平均延迟 9 秒，目标是 4 秒；准确率 78%，目标是 90%。时间拆分：检索 1 秒，三次串行模型调用各 2.5 秒，第一次判断问题类型，第二次改写查询，第三次生成回答；工具调用 0.5 秒。错误分析：答错的请求里，一半检索结果中没有相关文档；另一半有文档，但回答漏了条件。system prompt 和政策摘要每次都一样，但没有用缓存。

我排一下优先级。

第一刀，调用方式。前两次调用，判断问题类型和改写查询，可以合成一次，或者用更轻的档位做，这两个任务都简单。延迟能省下好几秒。

第二刀，缓存。system prompt 和政策摘要每次一样，加 prompt caching，进一步降延迟和成本。

第三刀，检索。一半错误在检索，加 contextual retrieval 和混合检索。

第四刀，针对「有文档但漏条件」，改 prompt，让它在回答前先列出相关条件；如果还不够，再考虑对生成回答那一步用更强的档位。

你注意，换更大的模型排在最后，而且只针对生成那一步。

## 你来做

两件事。

第一件，课程里有一个客服 agent 的数据：延迟、时间拆分、错误分析。请你排出前三刀，每一刀写清改什么、预计改善延迟还是准确率、代价是什么。再看附带的一个事故描述：一次检索索引更新失败，之后五天新上架的产品都查不到，没人发现。写出缺了哪类监控、具体监控什么。

第二件，做 Domain 3 的阶段测，限时完成，按错因分三类记录。

## 常见坑

三个坑。

第一，不看数据就换模型。先看时间花在哪、错误出在哪。

第二，只盯模型调用，忽略调用方式。串行改并行，往往是最便宜的提速。

第三，只有系统监控，没有业务和质量监控。很多事故系统完全正常，是业务数字和回答质量在出问题。

## 小结与小测

四个旋钮：检索深度、模型档位、缓存、调用方式。先用数据找卡点，再选最划算的一刀。倒推监控：如果及时发现，会是什么信号，你有没有在看。

Domain 3 讲完了，恭喜你，最重的一块拿下了。明天进 Domain 4，评估。做完小测和阶段测，奖励自己一下。

### 小测（匠人练习题，非官方真题）

**Q1.** A RAG assistant misses its accuracy target. Analysis shows that in 60% of wrong answers, the retrieved documents contain no relevant information. What should be addressed first?

- A. Switch to the largest model tier.
- B. Improve retrieval, for example with contextual retrieval, hybrid search, or tuned retrieval depth.
- C. Add more examples to the system prompt.
- D. Enable extended thinking.

答案：B。解析：错误主要出在检索没找到资料，模型再大也拿不到答案。先改检索。

**Q2.** A request takes 9 seconds: 1 s retrieval, three sequential independent model calls of 2.5 s each, and 0.5 s of tools. The target is 4 seconds without lowering quality. What is the most cost-effective first change?

- A. Switch every call to the lightest tier.
- B. Restructure the calls: run independent calls in parallel or merge simple steps, then add caching for stable prefixes.
- C. Increase retrieval depth.
- D. Add retries.

答案：B。解析：大头在串行调用，调整调用方式不花钱也不牺牲质量；再配合缓存。全部降档会牺牲质量。

**Q3.** After a prompt change, an agent wrongly promised free shipping to many customers for three days before support noticed. Error rates and latency stayed normal. Which monitoring was missing?

- A. CPU utilization.
- B. Business-outcome and quality monitoring, such as the rate of shipping promises or sampled answer evaluations.
- C. Network latency.
- D. Rate-limit error counts.

答案：B。解析：系统指标都正常，异常发生在业务结果和回答质量上，只有业务和质量监控能及时发现。
