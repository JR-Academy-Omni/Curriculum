---
day: 7
title: 选模型档位
segment: 第 6–10 天 · 架构审阅收尾，模型与上下文工程
domain: 2 · Claude Models, Prompting, and Context Engineering（13%）
durationMin: 15
teacher: 小飞老师
---

# Day 7 · 选模型档位

- **学完能做到**：同时按延迟、成本、质量三条约束选模型档位，并说出其他档位为什么不行。
- **当天小练习**：给 5 个调用场景各选一个档位，每个写一句「为什么不是另外两个」。

## 开场

欢迎来到 Domain 2，模型、提示与上下文工程，占 13%。接下来四天都在这里。

今天的话题，很多团队每天都在面对，却很少认真想过：这一次调用，用哪个档位的模型？

我见过两种极端。一种是所有请求都上最强的模型，觉得这样最稳，月底一看账单，脸都绿了。另一种是为了省钱全用最轻的，结果关键任务答得一塌糊涂，用户投诉，又回头全换。今天我们学的是中间那条路：按约束选。

你可能会想，选模型这件事，不就是看哪个效果好吗？如果只有一个请求，确实是这样。可生产系统每天跑几万、几百万次，用户在屏幕前等着，财务在月底看着账单。这时候，选模型就变成了一个在约束下做取舍的问题。这正是这门考试想考的。

## 讲解 · 档位就是在三件事之间换

Claude 的模型有不同档位。大体上，更大的档位能力更强、能处理更复杂的推理，但更慢、更贵；更轻的档位更快、更便宜，处理简单任务完全够用。具体到每个型号的价格和能力，以官方文档为准，考试考的是取舍的思路。

你要在三件事之间做交换：延迟、成本、质量。

延迟，是用户等多久。实时对话、自动补全这种，用户盯着屏幕，慢一秒都难受。

成本，是每次调用花多少钱，乘上调用量。一天几百次和一天几百万次，同样的单价差别，结果完全不同。

质量，是这个任务需要多强的能力。给工单分个类，和分析一份复杂的合同条款冲突，需要的能力不在一个级别。

## 讲解 · 怎么选：先找哪条约束最紧

选档位，先找最紧的那条约束。

如果题干说「每天 300 万次调用，预算有上限」，成本最紧。如果题干说「用户在输入框里等补全建议」，延迟最紧。如果题干说「审查跨境并购合同里的责任条款」，质量最紧。

找到最紧的约束，先满足它，再看另外两条能不能过线。

这里很多人会卡住：考题要的不是「哪个模型最好」，而是「哪个刚好满足全部约束」。还有一个常见的问法：「说出其他选项为什么不行」。你选了轻量档，就要能说出：大档位延迟超了，或者成本超了；中间档也许质量够，但成本在这个量级上还是超。

## 讲解 · 一个系统里可以有多个档位

还有一个重要的思路：不是一个系统只能用一个档位。

很常见的做法是路由。先用一个轻量模型判断请求的难度，或者按业务规则分流：简单的查询走轻量档，复杂的走大档。

还有分工：orchestrator 用强一点的模型做规划，subagent 做大量机械性的搜索和抽取，用轻一点的模型。

但路由本身也有成本和出错的可能。分错了，难题被送到轻量模型，答案就差了。所以用路由的时候，要想清楚分错的代价，必要时给分类一个兜底，拿不准的就往上送。

## 讲解 · 账单出来那天

我讲一个真实感很强的场面。

一个团队上线了一个内部知识助手，为了「稳」，全部请求都用最强的档位。第一个月，用的人少，账单还好。第三个月，全公司都在用了，财务拿着账单来找技术负责人：「这个数是怎么回事？」

技术负责人回去一看，八成的请求都是「报销流程是什么」「年假怎么请」这种简单问题，用最强的档位答，有点像派资深专家去前台回答「洗手间在哪」。

他们后来做了两件事。一，简单问题按规则分流到轻量档，复杂的、要综合多份政策的问题才用强档位。二，给分流加了兜底：轻量档回答里如果出现「不确定」「资料里没找到」，自动转给更强的档位再试一次。账单降了一大截，用户几乎没感觉到差别。

这就是今天这一课在工作里的样子：不是找一个最好的模型，而是给每类请求找一个刚好够用的模型。

## 课堂提问

问你一个问题。一个电商平台，每天要给 200 万条商品评论打情感标签，正面、负面、中性三类。没有人在等结果，预算紧。你选哪个档位？

轻量档。任务简单，量大，成本是最紧的约束，延迟也不紧。大档位质量当然够，但在 200 万的量级上，成本说不过去，而且这个任务用不到那么强的能力。

再问你一个。一个系统用轻量档做分流，判断问题难不难。上线后发现，有一类涉及多份政策交叉的问题，经常被判成「简单」，结果答得很差。你怎么改？

给分流加兜底：轻量档回答里出现不确定、找不到依据的信号时，自动升级到更强的档位；同时把这类问题的特征加进分流规则。不要因为一类问题分错，就把整个系统改回全用最强档位。

## 老师演示 · 五个场景挨个选

我演示五个。

一，IDE 里的代码补全，开发者打字时实时弹出。最紧的是延迟。选轻量档。为什么不是大档：慢，开发者等不了。

二，每晚批量给 50 万封客服邮件分类。最紧的是成本。轻量档。为什么不是大档：任务简单，量大，钱不值。

三，帮法务审查一份 80 页的合同，找出和公司标准条款冲突的地方，一周几十份。最紧的是质量。大档。为什么不是轻量档：漏掉一个冲突条款，后果比省下的钱贵得多；量也不大，成本可控。

四，客服聊天机器人，大部分是查订单状态，少数是复杂投诉。用路由：常规问题走轻量或中间档，复杂投诉走更强的档位，或者转人工。为什么不是统一一个档：统一大档太贵，统一轻量档复杂投诉处理不好。

五，一个研究 agent，orchestrator 规划要查哪些资料，subagent 去读几十篇文档做摘要。orchestrator 用强一些的模型，subagent 用中间档或轻量档。为什么不全用大档：subagent 的活量大而机械。

你注意，每一个我都说了为什么不是别的。考试里，这句话就是你排除干扰项的依据。

## 老师演示 · 第一个场景我先想错了

刚才五个场景里，我想补充一下第一个，IDE 代码补全，我自己第一次想的时候也犹豫过。

我先想：代码补全要准，写错了开发者会烦，那质量是不是也很重要？是重要，但你想一下用户的行为：补全建议不对，开发者直接忽略，继续打字，几乎没有代价。可补全要是慢了半秒，建议出来的时候开发者已经打完了，这个功能就等于没用。

所以最紧的是延迟，而不是质量。这里很多人会卡住，因为他们会把「重要」和「最紧」混为一谈。三条约束都重要，但你要找的是：哪一条一旦不满足，整个功能就失去意义。考试的题，就是让你找这一条。

## 你来做

课程里有 5 个场景卡片。一，银行 App 里的实时理财问答，监管要求回答准确，用户在等。二，每天把 10 万条内部日志做摘要，第二天早上看。三，给医生生成病历摘要的初稿，医生会复核。四，一个代码迁移 agent，要改几百个文件，跑几个小时。五，客服对话的实时翻译。

每个场景写：最紧的约束是什么，选哪个档位，为什么不是另外两个。

做对的标准：第一个场景你没有只看延迟，因为准确是监管要求；第四个场景你考虑到了 orchestrator 和 subagent 可以分开选。

做练习的时候，每个场景先写一句「如果这条约束不满足，会发生什么」，分别对延迟、成本、质量写一遍。哪一句后果最严重，哪条就是最紧的。

银行理财问答那个场景，你会发现延迟和质量都很紧。这时候不要硬选一条，写清楚你怎么同时满足：比如用够强的档位保准确，用缓存和精简上下文压延迟。

## 常见坑

三个坑。

第一，默认用最强的。题干里只要有量和预算的信息，就要算成本账。

第二，只说选了什么，说不出为什么不是别的。考题的干扰项往往都「能用」，差别在某一条约束上。

第三，用了路由，没想分错的代价。路由不是免费的，分错的成本要算进去。

第四个坑，选档位时忘了看调用次数。单次调用的价格差别看着不大，乘上每天几百万次，就是完全不同的量级。题干里只要给了调用量，就先在脑子里乘一下。

## 讲解 · 考场上这类题怎么读

选档位的题，题干里一定有数字或者形容词告诉你哪条约束最紧：「每天数百万次」说的是成本，「用户在输入时」说的是延迟，「错误可能导致监管处罚」说的是质量。

先把这句话找出来，再看选项。选项里通常会有一个「用最强的模型」，一个「用最便宜的模型」，一个「按难度路由」，一个看起来很技术但跑题的。如果题干同时提到了量大和少数难题，路由加兜底的那个选项通常是对的。

## 小结与小测

选档位，在延迟、成本、质量之间换。先找最紧的约束，满足它，再看另外两条。一个系统可以用多个档位，路由要想清楚分错的代价。

明天我们看 system prompt：怎么诊断它哪里没写清，怎么针对失败选提示技巧。做完小测，今天就到这。

### 小测（匠人练习题，非官方真题）

**Q1.** A platform must classify 2 million product reviews per day into three sentiment labels. Nobody waits on results, and the budget is tight. Which choice is most appropriate?

- A. The largest model tier, because it is the most accurate.
- B. A lightweight model tier, because the task is simple, high-volume, and cost-constrained.
- C. A different model for each review chosen at random.
- D. Extended thinking on the largest tier for every review.

答案：B。解析：任务简单、量大、成本最紧，延迟不紧。大档位能力用不上，成本却说不过去。

**Q2.** A support chatbot handles mostly order-status queries and occasionally complex complaints. Which design best balances latency, cost, and quality?

- A. Use the largest tier for all requests.
- B. Use the lightest tier for all requests.
- C. Route routine queries to a lighter tier and escalate complex complaints to a more capable tier or a human, with a fallback for uncertain classifications.
- D. Ask users to choose the model tier.

答案：C。解析：按难度路由兼顾成本和质量；分类拿不准时往上送，控制分错的代价。

**Q3.** A legal team reviews about 40 long contracts per week for clauses that conflict with company standards. Missing a conflict is costly. Which constraint should drive the model choice?

- A. Latency, because lawyers are busy.
- B. Cost, because the volume is high.
- C. Quality, because errors are costly and the volume is low enough that cost stays controlled.
- D. None; any tier is equivalent.

答案：C。解析：漏掉冲突条款的代价远高于调用费，而且量小，成本可控，所以质量是最紧的约束。

---

## 今天配套的官方内容

1. **视频 · Picking the right model**（Anthropic 官方 YouTube，全长 31:39）
   - 看哪段：全片
   - 为什么看：拿自己的用例测模型，一场讲透。时间紧先看下面那个短的。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/P0uMXS6emHA>，原视频：<https://www.youtube.com/watch?v=P0uMXS6emHA>

2. **视频 · When to use what model**（Anthropic 官方 YouTube，全长 4:46）
   - 看哪段：全片
   - 为什么看：不到五分钟：先定底线，再比“每答对一题多少钱”。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/FWtxyIlkIGc>，原视频：<https://www.youtube.com/watch?v=FWtxyIlkIGc>
   - 配套图文课：[When to use what model（Introduction to evals）](https://academy.claude.com/courses/introduction-to-evals/when-to-use-what-model)，官方标注 10 分钟

3. **官方文档 · [Choosing the right model](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Model selection matrix」
   - 为什么看：排除其他档位时，可以引用这张表的理由。
   - 打开方式：点链接到官网看，免费
