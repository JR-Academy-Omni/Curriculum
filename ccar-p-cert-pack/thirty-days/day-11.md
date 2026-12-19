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

今天的内容，和 Day 3 的分工有点像。Day 3 问的是哪些步骤交给 Claude，今天问的是交给 Claude 的那些步骤，它手里该拿哪些工具。分工定了范围，工具定了能力。两者对不上，比如任务只是写建议，手里却拿着直接改数据的工具，就是今天要找的问题。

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

别忘了 subagent。常见的情况是，主 agent 认真配了权限，subagent 却直接继承了全部工具。

subagent 通常是干某一件具体的活，比如专门搜索文档、专门写测试。它需要的工具应该比主 agent 更少。一个专门读文档做摘要的 subagent，不需要写文件的权限，更不需要执行命令的权限。

审配置的时候，主 agent 和每个 subagent 分开审，各自按任务给最小的工具集。

## 讲解 · 「先都接上」是怎么一步步发生的

我讲讲工具是怎么一步步变多的，你回去看自己的项目，大概率能对上。

项目刚开始，团队要做一个运营助手。产品经理说：「它可能要查销售数据。」接一个。「可能要看库存。」接一个。「万一要发通知呢？」接一个。工程师想：反正模型会自己判断用不用，多接几个没坏处。

三个月后，这个 agent 手里有二十多个工具。其中有一半，在过去一个月的日志里一次都没被调用过。还有两个功能几乎一样，一个是老版本接口，一个是新版本，模型时而用这个时而用那个，返回的数据格式还不一样，下游经常解析出错。

这时候有人提议清理，大家都犹豫：「万一删了哪个，某个角落的功能就坏了呢？」

我的建议是：拿日志说话。过去一段时间里从没被调用的工具，先从配置里拿掉，观察一周。功能重复的，只留一个。真正被用到的，再逐个看权限能不能收窄。用数据来清理，比凭感觉争论有效得多。

## 课堂提问

问你一个问题。一个负责回答员工 HR 政策问题的 agent，配置了这些工具：搜索 HR 政策文档、查询员工个人信息、修改员工信息、发送邮件。哪些该删，哪些该收窄？

修改员工信息，删，回答政策问题不需要改数据。发送邮件，大概率删，除非任务明确需要。查询员工个人信息，收窄，如果确实要查提问人自己的假期余额，就只允许查当前员工自己的、只读、只返回需要的字段。搜索政策文档，保留。

再问你一个。一个代码审查 agent，只需要读 PR 的改动并写评论。它的配置里有：读取仓库文件、在 PR 上写评论、推送代码、合并 PR。你怎么处理？

推送代码和合并 PR 直接删掉，审查不需要改代码，更不需要合并。读取文件可以收窄到只读当前 PR 涉及的仓库。写评论保留。如果有人说「万一它发现了问题能顺手修呢」，那应该是另一个任务、另一套权限，并且有人来批准。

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

## 老师演示 · 「批量导出全部订单」那一下我是怎么判断的

演示里那个「批量导出全部订单」的工具，我判断成「换」而不是「删」，我讲讲为什么。

先问：这个 agent 要写调价建议，需不需要订单数据？需要，它得知道每个商品卖得怎么样。所以不能删。

再问：它需要每一条订单明细吗？不需要，它要的是每个商品在某段时间的销量、退货率这些汇总数字。

那现在这个工具一次返回几十万行，有什么问题？上下文直接爆掉，就算放得下，模型也要在海量明细里自己算汇总，又慢又容易算错。

所以换成按商品和时间段聚合的查询，信息一点没少，上下文省了绝大部分，数据暴露面也小了。这里很多人会卡住，因为他们只想到权限，没想到「数据要不要以这个粒度进上下文」。考纲写的「换成更省上下文的访问方式」，说的就是这个。

## 你来做

课程里有一份 IT 支持 agent 的配置，14 个工具，任务是：帮员工排查电脑和账号问题，必要时创建工单。

请你逐个标「删」「收窄」「换」或「保留」，收窄的写清收窄成什么样，换的写清换成什么。还有一个 subagent 负责搜索知识库，也一起审。

做对的标准：重置任意用户密码这类工具被删掉或收窄到「只能给当前请求的员工发起重置流程」；搜索知识库的 subagent 只留了只读搜索工具。

做练习时，每个工具先回答两个问题：这个任务用不用它？用的话，需要它的全部能力吗？第一个答「不用」就删，第二个答「不需要」就收窄或者换。

收窄的写法要具体，比如「只读」「只能查当前用户」「金额上限多少」，不要只写「限制权限」。

## 常见坑

三个坑。

第一，在 prompt 里写「不要使用删除工具」来代替删掉工具。prompt 能被绕过，工具不在就是不在。

第二，只审主 agent，忘了 subagent。

第三，只想到安全，忘了上下文。返回几万 token 的工具，权限再小也要换。

第四个坑，只在开发环境里收窄，生产环境还是老配置。常见的坑是，测试环境把权限配得很好，上线时却沿用了早期的宽配置。审配置的时候，确认你看的是生产环境真正在用的那一份。

## 讲解 · 考场上这类题怎么读

这类题通常给你一份工具清单和 agent 的任务描述，问你哪个改动最合适，或者哪个工具最不该有。

先把任务描述读两遍，圈出动词：「回答」「推荐」「查询」，还是「修改」「执行」「发送」。任务只有读的动词，清单里所有写的、执行的工具都是可疑的。选项里如果有「在 system prompt 里禁止使用某工具」，和「直接移除该工具」并列，通常选后者。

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

---

## 今天配套的官方内容

1. **官方文档 · [Configure permissions](https://code.claude.com/docs/en/agent-sdk/permissions)**（Claude Code文档，预留 10 分钟）
   - 看哪里：「Allow and deny rules」
   - 为什么看：今天审工具清单，每个“收窄”最后都要写成这样的规则。
   - 打开方式：点链接到官网看，免费

2. **官方 代码 · tool_permission_callback.py**（anthropics/claude-agent-sdk-python，MIT 许可，预留 10 分钟）
   - 看哪里：整份
   - 为什么看：同一个工具，有的参数放行、有的拦下，代码里看得很清楚。
   - 放在哪：[`official/claude-agent-sdk-python/examples/tool_permission_callback.py`](../official/claude-agent-sdk-python/examples/tool_permission_callback.py)，原文件：<https://github.com/anthropics/claude-agent-sdk-python/blob/1988d83c66b805b6cb46e9745731fe487549d2a5/examples/tool_permission_callback.py>

3. **官方文档 · [Tool search tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「When to use tool search」
   - 为什么看：工具太多又不想删，可以换成要用时再找。
   - 打开方式：点链接到官网看，免费
