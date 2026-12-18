---
day: 23
title: 风险排序
segment: 第 21–25 天 · 治理、安全与风险，干系人与交付文档
domain: 5 · Governance, Safety, and Risk Management（16%）
durationMin: 15
teacher: 小飞老师
---

# Day 23 · 风险排序

- **学完能做到**：按暴露程度给风险排序，覆盖攻击面、失败模式、token 与配额耗尽、依赖与供应链。
- **当天小练习**：给一张 10 条风险的清单排序，每条写一句理由。

## 开场

欢迎回来。今天这个技能，其实是架构师每次开风险评审会都要用的：给风险排序。

你可能见过那种风险清单，几十条，每条都标着「高」。全是高，等于没排。安全团队看了不知道先修哪个，老板看了只觉得这个项目太危险，干脆别做了。

P 的考题会给你一份风险清单，问你最优先处理哪一个。今天教你怎么排。

## 讲解 · 排序看暴露程度

排序的核心，是看暴露程度。一条风险的暴露程度，取决于两件事：谁能碰到它，碰到以后会怎样。

谁能碰到：一个面向公网、任何人都能用的入口，比一个只有内部五个管理员能用的后台，暴露得多得多。同样的漏洞，在前者上是紧急，在后者上可能只是中等。

碰到以后会怎样：只是返回一个错误答案，还是能执行退款、删数据、泄露其他客户的信息？能做的事越严重，风险越高。

两件事一乘，就是暴露程度。考纲点了四类风险，我们一类一类用这个思路看。

## 讲解 · 四类风险

第一类，攻击面。系统有哪些入口能让外部的内容进来、有哪些能力能被触发。公开的对话入口、用户上传文件、读取外部网页、接收外部邮件，每一个都是攻击面。攻击面上连着的能力越大，越要优先。

第二类，失败模式。不是被攻击，而是系统自己出错。比如检索错了、工具返回了错的数据、subagent 失败被吞掉。看的是：出错以后有没有人能及时发现，后果能不能撤回。悄无声息地出错、后果又不可逆的，排在前面。

第三类，token 和配额耗尽。这是很多人想不到的一类。一个 agent 陷入循环，或者有人故意发送超长、超复杂的请求，把 token 和调用配额耗光。后果是：成本失控，或者配额用完以后，所有用户的请求都失败。在一个多个功能共用同一配额的系统里，一个功能出问题能拖垮全部。缓解：单个请求的轮数和 token 上限，按用户或租户的配额，成本告警。

第四类，依赖和供应链。你依赖的模型版本、第三方 MCP server、第三方 Skills、开源的库、外部接口。它们可能下线、可能变化、可能被植入恶意内容。昨天讲的第三方 Skills 就是这一类。

## 讲解 · 排序的时候，常被高估和低估的

这里很多人会卡住，排出来的顺序被直觉带偏了。

常被高估的：模型偶尔答错一个不重要的问题。听起来是 AI 的风险，但如果用户能看出来、后果轻、可纠正，暴露程度其实不高。

常被低估的：公开入口连着有副作用的工具；多租户系统里的隔离；没有上限的循环导致配额耗尽；自动更新的第三方依赖。这些平时没事，一出事就是大事。

还有一个排序的依据：修复成本。两个风险暴露程度差不多，先修那个修起来便宜的。但暴露程度明显更高的，再贵也要先修。

## 课堂提问

问你一个问题。两条风险。一，内部管理后台的 agent，可能在 5 个管理员提问时给出过时的政策答案。二，面向公众的客服 agent，可以通过读取用户上传的文件被注入指令，而它连着退款工具。哪个先处理？

第二个。公开入口，任何人都能碰到；连着退款这种有副作用、难撤回的能力。第一个只有 5 个内部人员能碰到，后果是答案过时，可以纠正。

## 老师演示 · 给 10 条风险排序

课程里这份清单，是一个多租户 SaaS 产品里的 AI 助手。我挑几条最典型的排给你看。

排第一：租户 ID 由模型从对话内容里填，可能查到其他租户的数据。公开入口，所有客户都能碰到，后果是跨租户数据泄露。

排第二：助手能读取客户上传的文件，同时能调用发送邮件的工具，邮件可以发到任意地址。攻击面加上外发能力，注入以后能把数据送出去。

排第三：所有租户共用一个调用配额，单个请求没有轮数上限。一个客户的请求陷入循环，或者被人故意刷，能把全部客户的服务拖垮。

排在中间：自动更新的第三方 MCP server；评估集半年没更新；模型版本用的是自动更新的别名。

排在后面：内部报表助手偶尔格式不对；周报摘要偶尔遗漏次要信息。

你看，排序的理由每一条都能说出两件事：谁能碰到，碰到以后怎样。

## 你来做

课程里有一张 10 条风险的清单，场景是一家医院的患者咨询助手。

请你排出顺序，每条写一句理由，理由里要说清楚谁能碰到、碰到以后会怎样。另外，为前三条各写一个缓解措施。

做对的标准：前三条里至少有一条是隔离或权限类的，有一条和配额或循环有关；你的缓解措施里有硬控制，而不只是 prompt。

## 常见坑

三个坑。

第一，全部标高。排序就是要分出先后。

第二，被直觉带偏，把显眼但后果轻的 AI 答错排在最前，把隐蔽但后果重的隔离、配额问题排在后面。

第三，忘了 token 和配额耗尽这一类。

## 小结与小测

风险排序看暴露程度：谁能碰到，碰到以后怎样。四类风险：攻击面、失败模式、token 与配额耗尽、依赖与供应链。暴露程度相近时，先修便宜的。

明天讲 Domain 5 的最后一块：把合规义务落到架构控制，还有分组结果有差异时怎么判断原因。明天还有 Domain 5 的阶段测。做完小测，今天收工。

### 小测（匠人练习题，非官方真题）

**Q1.** Which risk should be prioritized first?

- A. An internal admin assistant used by five staff occasionally returns outdated policy answers.
- B. A public support agent processes customer-uploaded files and has a refund tool, making it exposed to injected instructions.
- C. Weekly summaries sometimes omit minor details.
- D. An internal report has inconsistent formatting.

答案：B。解析：公开入口任何人都能碰到，又连着有副作用的退款工具，暴露程度最高。

**Q2.** In a multi-tenant product, all tenants share one usage quota and agent requests have no turn limit. What risk category is this, and what is a fitting mitigation?

- A. Prompt quality; rewrite the system prompt.
- B. Token and quota exhaustion; add per-request turn and token limits, per-tenant quotas, and cost alerts.
- C. Retrieval quality; add contextual retrieval.
- D. Latency; switch to a lighter tier.

答案：B。解析：一个租户的循环或滥用能耗尽共用配额，拖垮所有租户。按请求和租户设上限，加成本告警。

**Q3.** Which pair of risks is most commonly underestimated relative to its exposure?

- A. Occasional minor formatting errors and verbose answers.
- B. Missing tenant isolation and auto-updating third-party dependencies.
- C. Slightly slow internal reports and long summaries.
- D. Answers that users can easily verify and correct.

答案：B。解析：隔离缺失和自动更新的第三方依赖平时不显眼，一出事就是数据泄露或供应链问题，常被低估。
