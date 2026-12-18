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

## 课堂提问

问你一个问题。一个电商平台，每天要给 200 万条商品评论打情感标签，正面、负面、中性三类。没有人在等结果，预算紧。你选哪个档位？

轻量档。任务简单，量大，成本是最紧的约束，延迟也不紧。大档位质量当然够，但在 200 万的量级上，成本说不过去，而且这个任务用不到那么强的能力。

## 老师演示 · 五个场景挨个选

我演示五个。

一，IDE 里的代码补全，开发者打字时实时弹出。最紧的是延迟。选轻量档。为什么不是大档：慢，开发者等不了。

二，每晚批量给 50 万封客服邮件分类。最紧的是成本。轻量档。为什么不是大档：任务简单，量大，钱不值。

三，帮法务审查一份 80 页的合同，找出和公司标准条款冲突的地方，一周几十份。最紧的是质量。大档。为什么不是轻量档：漏掉一个冲突条款，后果比省下的钱贵得多；量也不大，成本可控。

四，客服聊天机器人，大部分是查订单状态，少数是复杂投诉。用路由：常规问题走轻量或中间档，复杂投诉走更强的档位，或者转人工。为什么不是统一一个档：统一大档太贵，统一轻量档复杂投诉处理不好。

五，一个研究 agent，orchestrator 规划要查哪些资料，subagent 去读几十篇文档做摘要。orchestrator 用强一些的模型，subagent 用中间档或轻量档。为什么不全用大档：subagent 的活量大而机械。

你注意，每一个我都说了为什么不是别的。考试里，这句话就是你排除干扰项的依据。

## 你来做

课程里有 5 个场景卡片。一，银行 App 里的实时理财问答，监管要求回答准确，用户在等。二，每天把 10 万条内部日志做摘要，第二天早上看。三，给医生生成病历摘要的初稿，医生会复核。四，一个代码迁移 agent，要改几百个文件，跑几个小时。五，客服对话的实时翻译。

每个场景写：最紧的约束是什么，选哪个档位，为什么不是另外两个。

做对的标准：第一个场景你没有只看延迟，因为准确是监管要求；第四个场景你考虑到了 orchestrator 和 subagent 可以分开选。

## 常见坑

三个坑。

第一，默认用最强的。题干里只要有量和预算的信息，就要算成本账。

第二，只说选了什么，说不出为什么不是别的。考题的干扰项往往都「能用」，差别在某一条约束上。

第三，用了路由，没想分错的代价。路由不是免费的，分错的成本要算进去。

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
