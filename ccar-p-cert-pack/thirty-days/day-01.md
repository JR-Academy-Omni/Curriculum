---
day: 1
title: 这门考试到底考什么
segment: 第 1–5 天 · 看清这门考试，开始做架构判断
domain: 考试概览
durationMin: 15
teacher: 小飞老师
---

# Day 1 · 这门考试到底考什么

- **学完能做到**：说清 70 题 / 120 分钟 / 720 量表分是什么意思，七个 domain 各占多少，报名要走哪几步、考试费要自己付。
- **当天小练习**：给七个 domain 各打 1–5 分，做出你的开课自评表。

## 开场

你好，我是小飞老师。欢迎来到「30 天突破 Claude 认证架构师 Professional」，考试代码 CCAR-P。

先跟你交个底。这门是 Claude 架构师认证里更高的那一级，来上这门课的，大多是已经在带项目、画架构、跟安全和法务开会的人。你白天很忙，晚上还要挤时间备考，这个我懂。所以这 30 天，我每天只讲 15 分钟左右，讲一件事，配一个小练习。一天啃一口，30 天啃完。

今天不讲技术，就干一件事：把这门考试看清楚。你知道它考什么、怎么算分、怎么报名，后面 29 天才知道劲往哪儿使。下课的时候，你手里会有一张自评表，七个格子，每格一个分数。30 天后我们再填一次，对比着看。

## 讲解 · 先把三个数字搞明白

第一个数字，70。一场考 70 道题。其中 60 道计分，10 道不计分。那 10 道是 Anthropic 在试新题，混在里面，不告诉你是哪 10 道。所以别想着去猜哪道不算分，每道都当真的做。

第二个数字，120。两个小时。70 道题，算下来一道题大约 1 分 42 秒。听着还行？我告诉你，这门的题，很多是先甩给你一段材料：一张架构图、一段日志、一份评估结果、一份 ADR。材料读完，一分钟已经没了。所以时间是真的紧，这里很多人会卡住。后面 Day 27 我会专门教读材料题的打法。

第三个数字，720。这里是很多人第一个误会。720 不是百分比，不是答对 72%。它是 100 到 1000 的量表分。量表分是 Anthropic 做过正式的标准设定研究以后定下来的线，跟固定标准比，不跟其他考生比。你不用跟谁抢名额，你只要过那条线。

成绩单上会有两样东西：通过还是不通过，加上你的量表分。另外还会列出每个 domain 你答对了百分之多少。注意，这个分 domain 的百分比只是给你看哪里弱，不参与判你过不过。不存在每个 domain 都要过线这回事。有人 Domain 6 答得一塌糊涂，总分照样过。

题型呢，都是情景式选择题。有单选，也有多选。多选题会明确告诉你选几个，比如「选两项」。不会让你猜要选几个。

## 讲解 · 七个 domain，权重决定你的时间

这门考七个 domain。我按权重从高到低念一遍，你边听边在纸上记。

Integration，集成，21%，最重。Solution Design and Architecture，方案设计与架构，18%。Evaluation, Testing, and Optimization，评估测试与优化，17%。Governance, Safety, and Risk Management，治理安全与风险，16%。Claude Models, Prompting, and Context Engineering，模型、提示与上下文工程，13%。Developer Productivity and Operational Enablement，开发效率与运维落地，8%。Stakeholder Communication and Lifecycle Management，干系人沟通与生命周期管理，7%。

前四个加起来七成多。所以我们这 30 天，Integration 讲 6 天，方案设计、评估、治理、模型与上下文各讲 4 天，最后两个 domain 各一天。时间跟着权重走。

还有一件事你一定要知道。这门考试没有强制前置，不需要你先考 Foundations，也就是 CCAR-F。但是官方写得很明白：Foundations 的范围，是这门考试的已知前提。翻成人话，F 里讲的 agent 循环、工具、上下文，P 默认你都会，不会再从头考你，而是在上面考你做决策。所以明天 Day 2，我会花一天帮你把 F 的前提快速过一遍。

## 课堂提问

我问你一个问题，你先别往下听，自己想五秒。

你的同事考完出来说：「我七个 domain 里，Domain 6 只答对了 40%，肯定挂了。」他说得对吗？

想好了吗？不一定。通过只看总的量表分。domain 的百分比是诊断用的，不单独判定。如果他其他 domain 答得好，总分过了 720，照样通过。今天第一道小测就是考这个，你记住了。

## 老师演示 · 这门考试的题长什么样

我用一道我们自己出的题，给你看看这门考试的味道。注意，这不是官方真题，是我照着这门考试的风格出的。

题目大概是这样：一家公司要做一个客服 agent，能查订单、能退款。给你一段日志，日志里同一笔退款被执行了两次，原因是第一次调用超时，系统自动重试了。问你：最该加的控制是什么？

四个选项：把超时时间调长；把重试次数降到一次；在 prompt 里叮嘱模型不要重复退款；给退款工具加幂等键。

你看，前三个都像是在干活，但都没打在要害上。超时调长，网络照样会抖；重试少一次，还是可能重复；prompt 里叮嘱，模型根本看不到底层重试。真正挡住重复执行的，是幂等键：同一个键，系统只执行一次。

这道题的套路你记住：这门考试很爱考「找出起决定作用的那个约束，然后接受它的代价」。Day 15 我们会把可靠性这块讲透。

## 讲解 · 报名这条路，提前走

最后说报名。这一段很实在，别跳过。

Anthropic 的考试在 Partner Academy 报名。Partner Academy 不对个人开放自助注册。注册要用挂在 Claude Partner Network 组织上的公司域名邮箱，gmail、qq、163 这种个人邮箱，一律注册不了。很多人第一步就卡在这里。

走我们匠人通道的同学，我们会给你开一个 jiangren.com.au 的邮箱。你用这个邮箱，自己去 Partner Academy 注册，自己在认证页点 Register，确认考试，再点 Continue to Pearson。到了 Pearson，你自己选线上监考还是去考场，自己选时间，自己结账付官方考试费。考试费不在课程包价里，具体金额以 Pearson 结账页为准。

我们帮你打通的是准入，陪你走完注册、约考、进考场。名额不是我们发的，钱也不是我们代付的，过不过更是靠你自己。这个话我说在前头。

所以今天就去办。账号开通、邮箱、约考，这些事都需要时间，别拖到考前一周再折腾。

## 你来做

现在打开你的笔记，或者课程里的自评表，写下七个 domain 的名字。每个 domain 给自己打 1 到 5 分。

1 分是：这个词我都不太懂。3 分是：工作里碰过，但让我讲清楚有点虚。5 分是：我能给同事讲半小时，还能举出自己项目里的例子。

打分的时候别客气，也别谦虚。比如 Integration，你可以问自己：我能不能看着一份 agent 的工具配置，说出哪几个工具权限给多了？能，就往高打。犹豫，就打 3。

打完把这张表存好，标上今天的日期。30 天后你会再见到它。

## 常见坑

说三个最常见的坑。

第一个，把 720 当成 72%。然后拿模考的正确率去硬算能不能过，算得自己心惊胆战。量表分不是这么换算的，你看总体趋势就行。

第二个，以为每个 domain 都要过线，于是在 7% 的 Domain 6 上花了一个礼拜。权重低的 domain 要会，但别在上面花大头时间。

第三个，以为考过 Foundations 才能报 Professional。不需要。但 F 的内容你得会，这是两回事。

## 小结与小测

今天就三件事。70 题、120 分钟、720 量表分，量表分不是百分比，domain 分只诊断不判定。七个 domain 里 Integration 最重，前四个占七成多，时间跟着权重走。报名用公司域名邮箱，你本人注册、本人约考、本人付考试费，今天就去把账号的事办起来。

明天我们补 Foundations 的前提。别有压力，就当把老朋友重新认识一遍。下面三道小测，做完今天就收工。

### 小测（匠人练习题，非官方真题）

**Q1.** A colleague receives a CCAR-P score report showing 40% correct in Domain 6 and says the exam is certainly failed. Which statement is accurate?

- A. Every domain must reach 72% for a pass.
- B. The pass/fail decision is based on the overall scaled score; domain percentages are diagnostic only.
- C. Any domain below 50% causes an automatic fail.
- D. Domain 6 is unscored, so it does not appear on the report.

答案：B。解析：通过只看 100–1000 的总量表分，720 及格。各 domain 的答对百分比只用于诊断，不单独判定通过。

**Q2.** Which statement about the passing score of 720 is correct?

- A. It means answering 72% of items correctly.
- B. It is a scaled score on a 100–1,000 scale, set through a standard-setting study.
- C. It is adjusted each month based on how other candidates perform.
- D. It applies only to the 10 unscored items.

答案：B。解析：720 是量表分，按固定标准设定，不跟其他考生比，也不等于答对 72%。

**Q3.** A candidate tries to create a Partner Academy account with a personal Gmail address. What will happen?

- A. Registration succeeds, but the exam fee is higher.
- B. Registration succeeds after a 24-hour review.
- C. Registration will not work; a partner email on a recognized company domain is required.
- D. Registration succeeds only for the Foundations exam.

答案：C。解析：Partner Academy 要求挂在 Claude Partner Network 组织上的公司域名邮箱，个人邮箱注册不了。
