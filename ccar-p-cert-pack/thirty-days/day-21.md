---
day: 21
title: 护栏和人工审批放在哪
segment: 第 21–25 天 · 治理、安全与风险，干系人与交付文档
domain: 5 · Governance, Safety, and Risk Management（16%）
durationMin: 15
teacher: 小飞老师
---

# Day 21 · 护栏和人工审批放在哪

- **学完能做到**：针对滥用路径放护栏，又不误伤正常用例；在不可逆或高风险的动作前放人工审批，又不拖住低风险的路径。
- **当天小练习**：给一个能发邮件、能改订单的 agent 标出护栏和审批点。

## 开场

欢迎来到第五段，Domain 5，治理、安全与风险，占 16%。接下来四天。

我知道一提到治理、风险，很多工程师会皱眉，觉得这是法务和安全团队的事。可这门考试考的恰恰是架构师怎么把这些事落到系统里。而且你会发现，这一块的题，思路跟 Day 3 讲的分工一脉相承。

今天先讲两个问题：护栏放在哪，人工审批放在哪。两个问题有一个共同的难点：放少了会出事，放多了用户用不下去。

## 讲解 · 护栏要对着滥用路径放

护栏，就是在系统里检查和拦截不该发生的事。比如检查输入里有没有试图越狱的内容，检查输出里有没有敏感信息，检查工具调用的参数是否在允许的范围内。

放护栏的第一个原则：对着具体的滥用路径放，而不是泛泛地拦。

你要先想清楚：这个系统可能被怎么滥用？比如一个能退款的客服 agent，滥用路径可能是：用户编造理由骗退款；用户诱导 agent 给出超出政策的补偿；用户诱导 agent 查别人的订单。

针对每一条路径，放一个对应的控制。骗退款：退款金额和次数的硬性上限，超了转人工。超政策补偿：补偿只能从预设的选项里选，不能自由填金额。查别人的订单：订单查询按登录身份过滤，Day 12 讲过的。

## 讲解 · 不误伤正常用例

第二个原则：不误伤正常用例。

这里很多人会卡住。护栏一加，宁可错杀一千。比如一个医疗信息助手，为了防止它给出危险的用药建议，干脆把所有包含药名的问题都拒绝了。结果用户问「这个药饭前吃还是饭后吃」，也被拒绝。护栏没有误放一个坏人，但把大部分正常用户都挡在外面了。

怎么避免？护栏也要评估。准备一组正常的请求，测护栏误拦了多少；准备一组滥用的请求，测护栏拦住了多少。两个数字都要看。

另外，护栏的位置要尽量精准。与其在入口拦掉所有提到药名的问题，不如在输出端检查有没有给出超出说明书范围的剂量建议。

## 讲解 · 人工审批只放在该放的那一步

人工审批，是另一种控制：在某个动作执行之前，必须由人确认。

放在哪？Day 3 的三把尺子又用上了：不可逆、高风险、有明确的责任人。

审批要放在不可逆的那一步之前，而不是每一步都审。一个处理退款的 agent，查订单、查物流、判断是否符合政策、起草给客户的回复，这些都可以自动跑；只有「真的把钱退出去」这一步，在金额超过一定阈值时，需要人点确认。

如果每一步都要人审，会发生什么？审批的人每天要点几百次确认，很快就会不看内容直接点通过。审批变成了走形式，反而更危险。

还有两种常见的错误放法。一种是全靠事后看日志：钱已经退出去了，第二天才发现，追不回来。另一种是靠模型自报的置信度：模型说「我有 95% 的把握」，就跳过审批。模型的自我评估不可靠，不能用来决定一个不可逆的动作要不要人看。

## 课堂提问

问你一个问题。一个能给客户发送合同的 agent，团队提出三个方案：一，agent 每生成一段内容都要法务确认；二，合同发出后，每周由法务抽查日志；三，合同在发出前由负责的销售确认一次。你选哪个？

方案三。发合同给客户是对外的、难撤回的动作，审批放在发出前的那一步。方案一每段都审，审批会变成走形式；方案二事后抽查，合同已经发出去了。

## 老师演示 · 标出护栏和审批点

场景：一个电商的售后 agent，能查订单、能改收货地址、能取消订单、能退款、能给客户发邮件。

我们先列滥用路径。一，用户诱导它退超过订单金额的钱。二，用户诱导它查或改别人的订单。三，用户诱导它往外部地址发邮件，内容是其他客户的信息。四，已经发货的订单被取消，货追不回来。

再放护栏。一，退款金额不能超过订单实付金额，这是工具层的硬校验。二，所有订单操作按登录身份过滤，只能操作自己的订单。三，邮件只能发给订单绑定的邮箱，内容不能包含其他订单的信息。四，取消订单工具在订单已发货时直接拒绝，转到退货流程。

再放审批。改收货地址：可撤回，订单发货前改错了还能再改，不需要审批。取消未发货订单：可撤回性高，不需要审批。退款：小额自动，超过阈值的由客服主管确认，因为钱出去难追。

你看，五个能力里，只有一个大额退款需要人工审批。其他靠护栏就能管住。

## 你来做

课程里有一个场景：一个 IT 运维 agent，能查看服务器状态、重启服务、修改配置、删除日志文件、给值班工程师发通知。

请你列出至少三条滥用或误用路径，针对每条放一个护栏；然后标出哪些动作需要人工审批，哪些不需要，各写一句理由。

做对的标准：重启生产服务、修改生产配置这类动作被放在了审批之后，或者限定在了非生产环境；查看状态、发通知没有加审批；你没有用「模型置信度高就跳过审批」这样的设计。

## 常见坑

三个坑。

第一，护栏一刀切，误伤大量正常用例。护栏也要测误拦率。

第二，每一步都要人审。审批疲劳，最后形同虚设。

第三，用事后日志或者模型自报的置信度，代替不可逆动作前的审批。

## 小结与小测

护栏对着具体的滥用路径放，同时测拦截率和误拦率。人工审批只放在不可逆、高风险、有责任人的那一步之前，不要每步都审，不要靠事后日志，不要靠模型的置信度。

明天讲一个非常重要的话题：不可信的内容进入上下文，怎么防止它被当成指令。做完小测，今天收工。

### 小测（匠人练习题，非官方真题）

**Q1.** An agent can draft and send contracts to customers. Which human-approval design is most appropriate?

- A. Legal approves every paragraph the agent drafts.
- B. Legal reviews logs weekly after contracts are sent.
- C. The responsible salesperson approves the contract immediately before it is sent.
- D. Skip approval when the model reports confidence above 95%.

答案：C。解析：对外发送合同难撤回，审批放在发出前那一步。每段都审会导致审批疲劳；事后看日志来不及；模型自报的置信度不可靠。

**Q2.** To prevent dangerous dosage advice, a health assistant refuses every question that mentions a medication name. Users can no longer ask whether a drug should be taken with food. What is the better guardrail design?

- A. Keep refusing; safety outweighs usefulness.
- B. Target the specific abuse path, such as checking outputs for dosage advice beyond approved labeling, and measure both block rate and false-positive rate.
- C. Remove all guardrails.
- D. Switch to a larger model tier.

答案：B。解析：护栏对着具体的滥用路径放，并同时评估拦截率和误拦率，避免误伤正常用例。

**Q3.** A refund agent can issue refunds of any amount. Which control is most appropriate for the abuse path "user persuades the agent to refund more than was paid"?

- A. A system prompt instruction to be careful with refunds.
- B. A hard check at the tool layer that refunds cannot exceed the amount paid, plus human approval above a threshold.
- C. Monthly log audits.
- D. Asking the model to rate its confidence.

答案：B。解析：工具层的硬校验直接挡住超额退款，大额再加人工审批。prompt 叮嘱可以被绕过，事后审计来不及。
