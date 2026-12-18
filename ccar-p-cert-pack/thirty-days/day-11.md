---
day: 11
title: 工具最小权限
segment: 第 11–15 天 · Integration 上半场（21%，权重最高）
domain: 3 · Integration（21%）
durationMin: 15
teacher: 小飞老师
---

# Day 11 · 工具最小权限

- **学完能做到**：按最小权限审 agent 和 subagent 的工具配置，决定每个工具是删掉、收窄，还是换成更省上下文的访问方式。
- **当天小练习**：审一份有 14 个工具的配置，逐个标「删 / 收窄 / 换」。

## 开场

欢迎来到 Domain 3，Integration，集成。占 21%，全场最重。七十道题里，差不多每五道就有一道在这里。

接下来六天，我们一块一块啃。今天从最基础、也最容易被忽视的一块开始：工具给多了。

我跟你讲，几乎每个团队的第一版 agent，工具都是给多了的。为什么？因为开发的时候图方便：「先把能接的都接上，用不用让模型自己决定。」上线以后谁也不敢删，怕删了哪个功能就坏了。结果 agent 手里拿着一大串钥匙，有一半的门它根本不需要开。

## 讲解 · 工具给多了，有三种代价

工具给多了，代价有三种。

第一种，安全代价。agent 有删除权限，就可能删；有发邮件的权限，就可能被人诱导着往外发。Day 22 讲注入的时候你会看到，攻击者最想利用的，就是 agent 手里那些本不需要的权限。

第二种，准确性代价。工具越多，模型选错工具的概率越高。两个功能相近的工具摆在一起，模型经常拿错。

第三种，上下文代价。每个工具的定义都要占 token。几十个工具，每个都有详细的描述和参数，光工具定义就能占掉一大块，而且每次请求都要带。

## 讲解 · 三个动作：删、收窄、换

审工具配置，对每个工具只问一句：这个 agent 完成它的任务，真的需要这个工具的全部能力吗？然后在三个动作里选一个。

删。这个 agent 的任务根本用不到。比如一个只回答产品问题的客服 agent，挂着一个「执行数据库 SQL」的工具。删。

收窄。需要，但不需要这么大的权限。比如一个查订单的 agent，拿着的是「对订单表任意读写」，它只需要「按订单号查询单条订单」。把工具改成只读、只能查指定字段、只能查当前用户自己的订单。再比如一个能发退款的工具，加一个金额上限，超过就必须转人工。

换。需要这个信息，但现在的访问方式太费上下文。比如 agent 为了回答一个问题，调用一个「返回整张产品表」的工具，一次塞进来几万 token。换成一个按条件搜索、只返回相关几条的工具。或者把一大份参考资料从每次都加载，换成按需检索。

这里很多人会卡住，觉得收窄是削弱 agent 的能力。其实恰恰相反。工具越精确，模型越不容易选错，结果越稳定。

## 讲解 · subagent 也要单独审

别忘了 subagent。很多团队给主 agent 认真配了权限，subagent 却直接继承了全部工具。

subagent 通常是干某一件具体的活，比如专门搜索文档、专门写测试。它需要的工具应该比主 agent 更少。一个专门读文档做摘要的 subagent，不需要写文件的权限，更不需要执行命令的权限。

审配置的时候，主 agent 和每个 subagent 分开审，各自按任务给最小的工具集。

## 课堂提问

问你一个问题。一个负责回答员工 HR 政策问题的 agent，配置了这些工具：搜索 HR 政策文档、查询员工个人信息、修改员工信息、发送邮件。哪些该删，哪些该收窄？

修改员工信息，删，回答政策问题不需要改数据。发送邮件，大概率删，除非任务明确需要。查询员工个人信息，收窄，如果确实要查提问人自己的假期余额，就只允许查当前员工自己的、只读、只返回需要的字段。搜索政策文档，保留。

## 老师演示 · 审一份 14 个工具的配置

课程里这份配置，是一个电商运营 agent，任务是：根据销售数据，给运营同学写每周的商品调价建议。注意，是写建议，不是直接调价。

我们挨个过一部分。

查询销售数据：保留，但收窄为只读、只能查汇总数据，不需要明细到每个用户。

查询商品信息：保留。

修改商品价格：删。任务是写建议，调价由人来做。

批量导出全部订单：换。它会一次返回几十万行，换成按商品和时间段聚合的查询。

发送邮件给任意地址：收窄。如果建议要发给运营组，只允许发到运营组的固定地址。

执行任意 SQL：删。有了专门的查询工具，就不需要这个万能钥匙。

读取竞品网页：保留但要注意，它把外部内容带进上下文，Day 22 会讲怎么防注入。

还有一个 subagent 专门做数据汇总，它继承了全部 14 个工具。收窄成只有两个只读查询工具。

你看，删完收窄完，这个 agent 的能力一点没少，它照样能写出调价建议，但它已经没有能力自己去改价格、去导出全部订单、去执行任意 SQL 了。

## 你来做

课程里有一份 IT 支持 agent 的配置，14 个工具，任务是：帮员工排查电脑和账号问题，必要时创建工单。

请你逐个标「删」「收窄」「换」或「保留」，收窄的写清收窄成什么样，换的写清换成什么。还有一个 subagent 负责搜索知识库，也一起审。

做对的标准：重置任意用户密码这类工具被删掉或收窄到「只能给当前请求的员工发起重置流程」；搜索知识库的 subagent 只留了只读搜索工具。

## 常见坑

三个坑。

第一，在 prompt 里写「不要使用删除工具」来代替删掉工具。prompt 能被绕过，工具不在就是不在。

第二，只审主 agent，忘了 subagent。

第三，只想到安全，忘了上下文。返回几万 token 的工具，权限再小也要换。

## 小结与小测

工具给多了有三种代价：安全、准确性、上下文。每个工具三个动作：删、收窄、换。主 agent 和 subagent 分开审。工具不在，比 prompt 里禁止更可靠。

明天接着讲：凭证暴露和越权。今天做完小测就休息。

### 小测（匠人练习题，非官方真题）

**Q1.** An agent writes weekly price-change recommendations for human review. It has a tool that can directly update product prices. What is the best change?

- A. Keep the tool and add "Never change prices" to the system prompt.
- B. Remove the tool, because the task is to recommend, not to change prices.
- C. Keep the tool but log every use.
- D. Move the tool to a subagent.

答案：B。解析：任务只是写建议，用不到改价权限，直接删。prompt 里禁止可以被绕过。

**Q2.** A support agent calls a tool that returns an entire 200,000-row orders table to answer a single customer question. What is the most appropriate change?

- A. Increase the context window.
- B. Replace it with a query tool that returns only the matching order(s) for the current customer.
- C. Summarize the table with compaction afterward.
- D. Keep it; more data improves accuracy.

答案：B。解析：信息需要，但访问方式太费上下文，换成只返回相关记录的精确查询，同时也收窄了数据暴露面。

**Q3.** A documentation-summary subagent inherits all of the orchestrator's tools, including file write and shell execution. What does least privilege suggest?

- A. Leave it; subagents should match the orchestrator.
- B. Restrict the subagent to read-only search and read tools needed for summarizing.
- C. Remove the subagent entirely.
- D. Give the subagent more tools so it can recover from errors.

答案：B。解析：subagent 按自己的任务给最小工具集，做摘要只需要只读工具。
