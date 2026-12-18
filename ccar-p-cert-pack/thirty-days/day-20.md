---
day: 20
title: 成本账和模型下线
segment: 第 16–20 天 · Integration 收尾，评估、测试与优化
domain: 4 · Evaluation, Testing, and Optimization（17%）
durationMin: 15
teacher: 小飞老师
---

# Day 20 · 成本账和模型下线

- **学完能做到**：读成本和延迟数据（含缓存命中率）找出大头；按模型下线时间表和回归结果，决定钉版本、重调 prompt、重建评估基线，还是推迟迁移。
- **当天小练习**：读一份月度成本表找出最大头；做 Domain 4 阶段测。

## 开场

第 20 天。三分之二了。说句实话，很多人在这个时候会累，觉得内容越来越多，记不住。我跟你说，记不住很正常。我们还有最后十天，其中四天专门是模考和查漏补缺。现在只要把每天的思路听懂，做完当天的练习，就够了。

今天两件事，都是每个上线了 Claude 系统的团队迟早要面对的：月底的账单，和模型的下线通知。

## 讲解 · 成本账怎么拆

成本数据拿到手，先拆。按什么拆？按产生成本的来源拆。

按功能拆：哪个功能、哪个 agent 花得最多。

按 token 类型拆：输入 token、输出 token、缓存写入、缓存读取，各花了多少。

按模型档位拆：每个档位的调用量和花费。

按请求拆：单次请求的平均 token 数，还有那些特别贵的长尾请求。

拆完找大头。这里有一个规律你记住：大头往往不在你以为的地方。大家以为是输出贵，结果一拆，是输入 token 占了绝大部分，因为每次都带着很长的上下文，而缓存命中率很低。

## 讲解 · 缓存命中率是一个关键指标

Day 9 我们讲了缓存怎么排。今天看数据：缓存命中率。

如果你的请求有很长的稳定前缀，按理说缓存命中率应该很高。如果数据显示命中率很低，大概率是这几个原因：前缀里有每次变化的内容，比如时间戳；请求间隔太长，缓存过期了；断点放的位置不对。

命中率低的时候，修排序往往是最便宜的降本办法，不用换模型，不用砍功能。

另一个常见的大头是 agent 的循环。一个 agent 某些情况下会陷进循环，反复调用工具，一个请求跑了上百轮。平均值看不出来，但长尾请求的成本会特别高。看单次请求成本的分布，找到那些极端的请求，往往能发现循环、重复调用这类问题，解决办法是设最大轮数，修工具结果，修 prompt。

## 讲解 · 模型下线：四个选项

第二件事，模型下线。模型会有版本更新，旧版本会按官方公布的时间表下线。收到下线通知，你有四个选项。

钉版本：在下线之前，继续用当前的具体版本，不要用会自动指向新版本的别名。这是保持稳定的前提，生产系统本来就应该钉版本，否则模型在你不知情的时候换了，评估基线全失效。

重调 prompt：新版本上跑回归测试，发现某些地方表现变了，针对性地改 prompt。

重建评估基线：新模型的输出风格可能变了，原来的评估标准，尤其是 LLM-as-judge 的校准，可能需要重新做。不重建基线，你没法判断新版本到底是好了还是差了。

推迟：如果离下线还有时间，回归测试显示新版本在关键用例上有明显的退步，又一时修不好，可以先推迟迁移，继续在旧版本上跑，同时排期修。但推迟有截止期限，就是下线时间。

## 讲解 · 怎么决定

决定看两样东西：时间表和回归结果。

时间充裕，回归结果好，没有退步：按计划迁移，同时重建评估基线。

时间充裕，回归有退步：先重调 prompt，再跑回归；修不好又不急，可以推迟一段时间，但要排在下线日之前完成。

时间紧，回归有退步：优先处理关键用例的退步，必要时接受非关键用例的轻微退步，因为下线日一到，旧版本就用不了了。

这里很多人会卡住：有人以为可以一直推迟。不行。下线是硬约束，和 Day 5 的数据驻留一样，硬约束定了截止期，你能选的只是在截止期前怎么安排。

## 讲解 · 财务找上门的那一天

我讲一个技术负责人很怕遇到的场面：财务拿着账单来问「这个月为什么花了这么多」。

如果你的回答是「用的人多了」，财务会追问：多了多少？花的钱涨了多少？是不是成比例？你答不上来，下个月预算可能就被砍了。

一个准备好的技术负责人，会这样回答：「这个月总成本里，七成来自客服 agent，其中大部分是输入 token。我们查了，是因为缓存命中率很低，原因是请求前面有每次都变的内容，下周修掉，预计能省下相当一部分。另外，代码审查助手有少量请求成本异常高，是 agent 陷入了循环，我们已经加了轮数上限。」

这样的回答，财务听得懂，也放心。而能这样回答的前提，是你平时就把成本按功能、按 token 类型、按请求分布拆好了。

所以成本数据不只是给财务看的，它也是你作为架构师保护项目的工具。拆得清楚，你才能在资源紧张的时候，说清楚钱花得值不值。

## 课堂提问

问你一个问题。一个团队在生产环境里用的是会自动指向最新版本的模型别名。某天，他们的评估分数突然变了，而他们没有改任何东西。最可能的原因是什么？以后怎么避免？

别名指向了新的模型版本，模型在他们不知情的时候换了。以后在生产环境钉住具体的模型版本，迁移的时候主动做，跑完回归再切。

再问你一个。一个团队收到模型下线通知，离下线还有三个月。他们决定先不管，等最后两周再迁。这样做有什么风险？

最后两周才开始，回归测试发现退步就没有时间修了，只能带着问题迁移，或者面临下线后服务中断。应该尽早跑回归，留出时间重调 prompt、重建评估基线，按计划在下线日前从容完成迁移。

## 老师演示 · 读一份月度成本表

课程里这份成本表，是一家公司三个 Claude 功能的月度数据。

功能一，客服 agent，占总成本的 70%。拆开看：输入 token 占它成本的绝大部分；缓存命中率很低；平均每次请求带着几万 token 的上下文。

功能二，周报生成，占 10%。

功能三，代码审查助手，占 20%。单次请求成本的分布有一条很长的尾巴：大部分请求很便宜，但有 2% 的请求成本是平均值的几十倍。

大头是功能一。先查缓存为什么命中率这么低：打开请求结构一看，system prompt 第一段写着用户的会员等级和当前时间。这一段挪到后面，命中率就能上来。这是最便宜的一刀。

功能三的长尾值得单独查：抽几条最贵的请求看 trace，发现是 agent 在某些大的代码变更上反复读同样的文件，陷入了循环。设最大轮数，修工具让它能一次拿到需要的文件范围。

你看，两个问题都不是靠换便宜的模型解决的。

## 老师演示 · 长尾那 2% 我是怎么查的

演示里代码审查助手那 2% 的高成本请求，我想展开说说我是怎么查到循环的。

我先把单次请求的成本排序，取最贵的二十条。然后一条一条打开它们的 trace，只看一件事：这个请求一共调了多少轮工具，每一轮调的是什么。

看到第三条，就发现规律了：同一个文件被读了十几次。agent 读一个大文件，只拿到一部分，因为工具每次只返回前面一段；它想看后面的内容，又读一次，还是前面那段；于是反复读。

问题其实在工具：它不支持指定读取范围。修法是让工具支持按行号范围读取，再给 agent 设一个最大轮数，作为保险。

这里很多人会卡住，因为他们只看平均成本。平均值被大量便宜的请求拉低了，那 2% 的异常完全看不出来。看成本，一定要看分布，尤其是最贵的那一截。

## 你来做

两件事。

第一件，课程里有一份成本表和一份模型下线通知。成本表里请你找出最大头和原因，写出改法。下线通知里说，当前使用的模型版本将在某个日期下线，回归测试显示新版本在 90% 的用例上持平或更好，但在一类涉及表格计算的用例上明显变差。请你写出迁移决定和步骤。

第二件，做 Domain 4 的阶段测，限时完成，按错因分类记录。

做对的标准：成本问题你先查了缓存命中率和长尾；迁移决定没有选「无限期推迟」，而是先针对表格计算类用例重调 prompt，并在下线日前完成迁移，同时重建评估基线。

读成本表时，先按功能排，找最大的那一块；再看这一块里输入和输出各占多少；输入占大头，就去查缓存命中率；最后看请求成本的分布，有没有长尾。

迁移那道题，你的答案里要有明确的时间安排：什么时候跑回归，什么时候修，什么时候切换，切换一定在下线日之前。

## 常见坑

三个坑。

第一，降本第一反应是换便宜的模型。先拆账，先看缓存和长尾。

第二，生产环境用会自动更新的别名，不钉版本。

第三，以为可以一直推迟迁移。下线日是硬约束。

第四个坑，迁移完不重建评估基线。新模型的输出风格可能和旧的不一样，评委的校准、成功标准的阈值，可能都需要重新确认。用旧的基线去评新模型，你会得到一堆让人困惑的数字。

## 讲解 · 考场上这类题怎么读

成本的题，题干通常给一份成本拆分，问最有效的降本办法。你先找最大的那一块，再看它是因为什么而大。输入 token 占大头且缓存命中率低，答案是调整前缀顺序；长尾请求成本极高，答案是查循环、设上限。换便宜的模型，往往是题目故意放的干扰项。

模型下线的题，关键信息是离下线还有多久、回归结果怎样。答案一般是在下线日前完成迁移，有退步就重调和重建基线。「无限期推迟」「不跑回归直接切换」这两种都是错的。

## 小结与小测

成本账按功能、token 类型、档位、请求分布拆。缓存命中率低先查前缀排序，长尾成本查循环。模型下线四个选项：钉版本、重调 prompt、重建基线、推迟，按时间表和回归结果决定，推迟不能越过下线日。

Domain 4 讲完了，第四段也结束了。明天进 Domain 5，治理、安全与风险。做完小测和阶段测，给自己放个小假。

### 小测（匠人练习题，非官方真题）

**Q1.** A support agent accounts for 70% of monthly spend, mostly input tokens. Requests carry a long stable prefix, but cache hit rate is very low. The first section of the system prompt contains the user's membership tier and the current time. What is the most cost-effective first fix?

- A. Switch to the lightest model tier.
- B. Move per-user and time-varying content after the cache breakpoint so the stable prefix is identical across requests.
- C. Remove the knowledge base from the prompt.
- D. Reduce output length.

答案：B。解析：前缀里有每次变化的内容，缓存命中不了。挪到断点之后，是不用换模型、不砍功能的最便宜降本办法。

**Q2.** Evaluation scores shifted suddenly, although the team changed nothing. Production uses a model alias that resolves to the latest version. What practice would have prevented this?

- A. Running evaluations less often.
- B. Pinning a specific model version in production and migrating deliberately after regression testing.
- C. Using a larger model tier.
- D. Increasing retrieval depth.

答案：B。解析：别名指向了新版本，模型在不知情时变了。生产环境钉住具体版本，迁移时主动做、先跑回归。

**Q3.** A model version will be retired in two months. Regression shows the new version is equal or better on most cases but clearly worse on table-calculation cases. What is the best plan?

- A. Postpone migration indefinitely.
- B. Migrate immediately and ignore the regression.
- C. Retune prompts for the affected cases, rerun regression, rebuild the evaluation baseline, and complete migration before the retirement date.
- D. Switch to a different vendor.

答案：C。解析：针对退步的用例重调 prompt，重跑回归，重建基线，在下线日前完成迁移。下线日是硬约束，不能无限期推迟。

---

## 今天配套的官方内容

1. **官方 Notebook · Usage & Cost Admin API Cookbook**（anthropics/claude-cookbooks，MIT 许可，预留 15 分钟）
   - 看哪里：「Grouping and Filtering」
   - 为什么看：找成本大头，先学会分组查账。
   - 放在哪：[`official/claude-cookbooks/observability/usage_cost_api.ipynb`](../official/claude-cookbooks/observability/usage_cost_api.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/observability/usage_cost_api.ipynb>

2. **官方文档 · [Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations)**（Claude 平台文档，预留 15 分钟）
   - 看哪里：「Auditing model usage」「Best practices」
   - 为什么看：模型要下线，先查谁还在用，再排迁移。
   - 打开方式：点链接到官网看，免费

3. **视频 · Architecting for model step-changes: A fireside with Vercel's Guillermo Rauch**（Anthropic 官方 YouTube，全长 27:15）
   - 看哪段：全片
   - 为什么看：Vercel 讲架构怎么设计，换模型时才不用推倒重来。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/bJKdXhnw7NU>，原视频：<https://www.youtube.com/watch?v=bJKdXhnw7NU>
