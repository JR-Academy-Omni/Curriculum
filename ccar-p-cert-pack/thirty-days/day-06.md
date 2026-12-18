---
day: 6
title: 审一张架构图：谁先倒下，钱花在哪
segment: 第 6–10 天 · 架构审阅收尾，模型与上下文工程
domain: 1 · Solution Design and Architecture（18%）
durationMin: 15
teacher: 小飞老师
---

# Day 6 · 审一张架构图：谁先倒下，钱花在哪

- **学完能做到**：在给定的负载或信任条件下，找出最先失效的组件；在成本或 SLA 上限下，挑出业务价值最大的方案。
- **当天小练习**：审一张电商客服架构图，写出最先失效的组件，以及三条改法各自的取舍。

## 开场

第二周开始了。上周我们学了分工、选模式、选部署面，都是「从零设计」。今天换个角度：别人已经画好了一张架构图，你来审。

官方备考建议里专门写了一条：练习审阅别人做的产物，因为考题会直接把材料甩给你。架构图就是最常见的一种。

我知道很多人审图的习惯是从左往右看一遍，觉得「嗯，挺完整」。今天教你换个看法：不看它完不完整，看它在压力下谁先倒。

## 讲解 · 先读题目给的条件

审图之前，先看题干给了什么条件。P 的题一般会给两类条件。

一类是负载条件。比如「大促期间流量是平时的 20 倍」「每天凌晨跑一批 10 万条的任务」。

另一类是信任条件。比如「用户可以上传任意文件」「agent 会读取外部网页」「这个系统给多个客户共用」。

条件不同，先倒下的组件不同。同一张图，在大促条件下先倒的可能是模型调用的速率限制；在「用户可以上传任意文件」的条件下，先出事的可能是文件解析那一层被塞进了恶意指令。

所以第一步永远是：把条件圈出来。很多人会卡在这里，图看了三遍，题干里那句「流量是平时的 20 倍」没看见。

## 讲解 · 找最先失效的组件：顺着请求走一遍

圈完条件，顺着一个请求在图上走一遍。

每经过一个组件，问自己：在这个条件下，它的上限是多少？它挂了会怎样？

比如客服系统：用户请求进来，过网关，进应用服务，应用去向量库检索，再调 Claude，Claude 可能调订单工具，订单工具查订单数据库，最后返回。

大促 20 倍流量下，你一个个问。网关能扩。应用服务能自动扩容。向量库是单实例，没写扩容。Claude 调用有账号级的速率和配额，图里没写任何排队或降级。订单数据库是主库，没有只读副本，agent 每次都直接查主库。

你看，候选的薄弱点有好几个。题目问的是「最先」，那就比一比谁的余量最小。没有排队也没有降级的模型调用，和被 agent 反复直接查的主库，通常是最先撑不住的。到底是哪个，看题干给的数字。

## 讲解 · 在成本或 SLA 上限下挑方案

另一类题是：给你几个改法，再给一个上限，比如「每月预算不能超过多少」或者「95% 的请求要在 3 秒内响应」，问你选哪个。

这类题的诀窍：先用上限把方案筛一遍，超了的直接划掉，再在剩下的里面挑业务价值最大的。

很多人会反过来，先挑效果最好的，然后发现超预算，再找理由说「其实也还好」。考试里不会给你这个余地。上限就是上限。

还有，业务价值不等于技术上最漂亮。一个能让 80% 常见问题在 1 秒内答完的方案，可能比一个能答对 99% 问题但要 8 秒的方案更值钱，如果 SLA 要求的是 3 秒。

## 课堂提问

问你一个问题。一张图里，agent 每次回答都要查订单主库。题干说：下个月要上线，日活会从 1 万涨到 10 万。图里其他组件都写了自动扩容，只有主库没写。最先出问题的是哪个？

大概率是主库。它是唯一没有扩容方案的组件，又被每个请求直接命中。改法有几种：加只读副本给 agent 用；给常见查询加缓存；或者让 agent 只在确实需要的时候查订单。

## 老师演示 · 审一张电商客服架构图

我们审课程里这张图。条件是：双十一当天，流量是平时的 15 倍；每月模型调用预算有上限；SLA 是 90% 的请求 5 秒内回复。

顺着请求走。网关，有自动扩容，过。应用服务，容器自动扩容，过。检索，用的是托管向量服务，能扩，过。模型调用，所有请求都用最高档位的模型，没有缓存，没有排队。订单工具，直接查主库。

最先倒的，我判断是模型调用这一层。15 倍流量全打最高档位，速率限制会先顶到，同时预算也会爆。

三条改法。第一，把简单的问题，比如查物流状态，路由到更轻的模型档位。取舍：便宜、快，但要先有一个分类步骤，分错了会答不好。第二，把 system prompt 和常用知识做 prompt caching。取舍：能省钱、降延迟，但只对稳定的前缀有效，对动态内容没用。第三，加请求排队和降级：高峰时先给出订单状态的模板化回复，复杂问题转人工。取舍：体验打折扣，但能保住 SLA。

在预算和 SLA 双重上限下，我会先做第一和第二条，第三条作为高峰保护。注意，我没有选「全部升级到更大的配额」，因为它解决了速率，却让预算爆得更快。

## 你来做

课程里有一张在线教育平台的架构图，条件是：开学第一周，作业批改请求是平时的 10 倍；学生可以上传任意格式的作业文件；SLA 是批改结果 1 小时内返回。

请你写三样东西。一，在这两个条件下，最先失效的组件是哪个，为什么。二，给出三条改法。三，每条改法写一句取舍。

做对的标准：你同时考虑了负载条件和信任条件，「上传任意文件」这一条你有没有想到解析层的风险。还有，你注意到 SLA 是 1 小时，不是 3 秒，所以排队批处理是可以接受的。

## 常见坑

三个坑。

第一，没读条件就审图。同一张图，条件不同，答案完全不同。

第二，找出一堆问题，没排序。题目问「最先」，你要比余量，不是列清单。

第三，选了超上限的方案。效果再好，超预算、超 SLA，就是错的。

## 小结与小测

审架构图三步：圈条件，顺着请求走，比余量找最先倒的。挑方案两步：先用上限筛，再挑业务价值最大的。

Domain 1 到这里讲完了。明天进 Domain 2，从选模型档位开始。做完小测，今天就到这。

### 小测（匠人练习题，非官方真题）

**Q1.** An architecture diagram shows autoscaling for the gateway, app service, and vector store. Every agent response queries the primary order database directly, which has no replicas or caching. Daily active users will grow tenfold next month. Which component is most likely to fail first?

- A. The gateway.
- B. The vector store.
- C. The primary order database.
- D. The app service containers.

答案：C。解析：只有主库没有扩容方案，又被每个请求直接命中，余量最小。其他组件都写了自动扩容。

**Q2.** A support system must keep monthly model spend under a fixed cap and answer 90% of requests within 5 seconds. Traffic will spike 15x on one day. Which change is LEAST appropriate under both constraints?

- A. Route simple status questions to a lighter model tier.
- B. Cache the stable system prompt and knowledge prefix.
- C. Add queuing with a degraded templated response during peaks.
- D. Route all requests to the largest model tier and request a higher rate limit.

答案：D。解析：全部走最大档位只解决了速率上限，成本会更快超出预算，违反成本上限。

**Q3.** When reviewing an architecture under a stated cost ceiling, what should you do first?

- A. Pick the option with the best accuracy, then justify the cost.
- B. Eliminate options that exceed the ceiling, then choose the one with the highest business value among the rest.
- C. Choose the cheapest option regardless of value.
- D. Ignore the ceiling if accuracy improves.

答案：B。解析：上限是硬约束，先筛掉超上限的方案，再比业务价值。
