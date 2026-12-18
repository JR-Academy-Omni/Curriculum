# Day 08 · 工具描述：模型靠它选工具

| 项 | 内容 |
|---|---|
| 所属阶段 | 第 6–10 天 · agent 收尾，工具开始 |
| 考纲对应 | 2.1（Design effective tool interfaces with clear descriptions and boundaries） |
| 学完能做到 | 写出合格的工具描述：做什么、什么时候用、什么时候别用、参数格式、和相邻工具的边界；会判断该合并还是拆开 |
| 今天的小练习 | 把一句话的工具描述改写成完整版，并给两个容易混的工具写清边界 |
| 旁白 | 约 3,300 字，一个人讲 15 分钟左右 |
| 素材 | 本包 L07「工具设计原则」「SCENARIO：调试工具选择错误」；L12 类型 2 |

---

## 开场 · 开场

### welcome-01 · 接上昨天

你好，我是小飞老师。欢迎来到第八天。

昨天我们讲了拆任务和管会话：任务按依赖关系拆，能并行的并行；会话该接着用、分叉还是新开，看的是“之前读到的东西现在还算不算数”。到昨天为止，第一域的七条考点就全部讲完了。agent 怎么转、怎么分工、怎么拦、怎么接着干，骨架都有了。

### welcome-02 · 今天进第二域

从今天起，我们进第二域，Tool Design & MCP Integration，权重百分之十八。它不是最大的域，但我觉得是最容易“看着会、其实不会”的域。因为大多数人给模型接工具的时候，脑子里想的是“写一个函数”。可对模型来说，它根本看不到你的函数怎么写的，它能看到的只有名字、描述和参数。选不选这个工具、选得对不对，几乎全押在描述上。

接下来四天，第八天讲描述，第九天讲报错，第十天讲怎么把工具分给不同的 agent、tool_choice 怎么设，第十一天讲 MCP 和内置工具。

### welcome-03 · 今天下课你手里有什么

今天下课，你手里会有一份你自己改写好的工具描述，加上一条遇到“工具选错了”时的排查顺序。这条顺序考试里反复考，很值钱。好，开始。

## 讲解 · 描述是主机制

### idea-01 · 模型只看得到三样东西

在 Messages API 里定义一个自定义工具，核心就三个字段：name、description、input_schema。input_schema 是标准的 JSON Schema，用 properties 描述参数，用 required 列必填。模型决定要调工具的时候，返回的 stop_reason 是 tool_use，带一个 tool_use 块，里面有 id、name 和 input。你的代码把工具跑完，再用 tool_result 送回去。这个流程你前几天已经很熟了。

今天盯住的是中间那个字段：description。官方的原话说得很重，大意是：请写得极其详细，这是影响工具表现的最重要的单一因素。注意，是“最重要”，不是“补充说明”。

那写到什么程度算详细？官方建议每个工具至少三到四句话，复杂的更多。要把四件事说清楚。第一，这个工具做什么。第二，什么时候该用它，什么时候不该用。第三，每个参数是什么意思，长什么样。第四，有什么重要的限制，比如它不返回什么。

### idea-02 · 一个差的，一个好的

我举个例子。你在给一个留学生求职平台做双语客服 agent，里面有个工具叫 query_member_profile。

差的版本，描述只有四个字：“查会员资料”。模型拿到这四个字，只能猜。学员问“我是不是会员”，它会选。学员问“我的课上到哪了”，它也可能选，因为“上到哪了”算不算“资料”，四个字里没说。

好的版本是这样写的：按会员 ID 查一个学员的账户资料，包括订阅档位、到期日、绑定邮箱、所在时区；用来回答“我是不是会员”“订阅什么时候到期”“我绑的哪个邮箱”这类账户问题；不返回课程学习进度，查“上到第几课”“完课率”请用 query_learning_progress；member_id 是 M 开头加八位数字。

你看，两个版本的实现一模一样，差别全在文字里。好版本告诉了模型三件事：我返回什么、什么问题该来找我、什么问题该去找隔壁。尤其是第三件，把边界写出来，是整个描述里价值最高的一句。

### idea-03 · 粒度：少一点，强一点

接着讲粒度。直觉上很多人觉得，工具拆得越细越清楚：create_pr、review_pr、merge_pr，一个动作一个工具。官方的建议正好反过来：把相关的操作合并成更少的工具，用一个 action 参数区分。工具越少、每个越有能力，模型要在里面选的时候，歧义就越小。

还有两条小规矩。一是工具名用有意义的命名空间，跨多个服务时加服务前缀，比如 github_list_prs、slack_send_message，工具一多也不容易撞名。二是返回的东西只给高信号的信息：给稳定的、有语义的标识，别给内部不透明的引用；只带模型下一步真正要用的字段。返回一大堆没用的东西，既烧上下文，又让模型抓不住重点。

## 讲解 · 工具选错了，先查哪

### read-01 · 一个排查顺序

现在讲今天最值钱的部分。场景是这样的：双语客服 agent 上线了，学员用中文问“我这个月的课上到哪了”，agent 调了 query_member_profile，回了一个订阅到期日，答非所问。换成英文问，有时对有时错。

产品经理的第一反应通常有两个：“模型太笨，加几个 few-shot 例子”，或者“上一个路由分类器”。这两个都不是第一步。

考试考的是“最低成本、最高杠杆的那一步”。顺序是这样的。第一步，打开两个工具的描述。发现一个写的是“查会员资料”，一个写的是“查学习进度”，都太短，边界没写。模型分不清“上到哪了”算资料还是进度，这就是根因。第二步，把描述扩写，给每个工具加上显式的边界，写清返回的字段和典型问法，各自反向指向对方。改完这一步，中英文两种问法通常就都对了。第三步，描述改对了还偶尔翻车，去查 system prompt，看里面有没有反向拉扯的指令。比如有一句“回答任何问题前，先确认学员账户状态”，模型就会被它带着，优先去查会员资料。system prompt 里对关键词敏感的措辞，会盖过你写好的描述。

### read-02 · 为什么不先加例子、先上分类器

为什么不先加 few-shot？因为你往 prompt 里堆的是 token，描述没写清的根因还在，治标不治本。为什么不先上路由分类器？因为这是过度工程：模型本来就能理解自然语言，你绕过它，还平白多养一层基础设施。

这门认证有一条元规则，我希望你背下来：先做成本最低、杠杆最高的那一步。几乎所有“工具选错”的题，答案都从改描述开始。

再说合并还是拆开。如果两个工具的能力本来就高度重叠，长期的办法可以是合并成一个带 action 参数的工具。但这是架构层面的活，不是排障的第一步。题目问第一步该做什么，别急着选合并。

## 课堂提问 · 考考你

### check-01 · 两道快问

停一下，考你两句。

第一句：工具选错了，你加了更多 few-shot 例子。这是在治根，还是在治标？

想好了吗？治标。描述没写清的根因还在，例子只是往 prompt 里堆 token。

第二句：一个工具描述里，最值钱的一句话是什么？

是写清“什么问题别来找我，去找哪个工具”的那句边界。有了它，隔壁工具的描述就不用跟你抢。

## 老师演示 · 把一句话描述改成完整版

### demo-01 · 先看原版

我来演示一次。还是客服场景，有两个工具。第一个叫 get_course_order，描述是“查订单信息”。第二个叫 get_member_profile，描述是“查会员资料”。

学员发来一句：“我的订单号是 74620，我买的冲刺班开通了没？”结果 agent 调了 get_member_profile，回了一堆账号信息。为什么？因为“订单信息”和“会员资料”，在模型眼里都沾边，而订单号这种具体的线索，两个描述里都没提。

### demo-02 · 改成什么样

我会这样改 get_course_order：当用户提供订单号，想查课程是否已经开通、是否已发货时，用这个工具；参数 order_id 是订单号，纯数字；它只返回订单的开通和发货状态，不返回会员等级、绑定手机等账号资料，这类问题请用 get_member_profile。

再给 get_member_profile 反过来写一句：查会员等级、绑定邮箱、绑定手机这类账号资料时用；不要用它查订单是否开通，那是 get_course_order 的事。

注意我做了三件事：加了触发的情境，就是“用户给了订单号”；加了参数格式；两边各写一句指向对方的边界。每个描述三四句，不长，但够模型下判断了。改完以后，我再回头看一眼 system prompt，确认里面没有哪句话会把所有问题都往账号查询上带。

## 你来做 · 你来做

### practice-01 · 第一件：改写一个工具

现在轮到你。第一件事，找一个你自己项目里的工具，或者用我刚才的 query_learning_progress，把它那句话描述改写成完整版。要有这几样：做什么，什么时候用，什么时候别用，参数长什么样，和哪个邻居工具的边界。写完数一数，够不够三句。

### practice-02 · 第二件：写一对边界

第二件事，选两个你觉得容易混的工具，给它们各写一句指向对方的边界。比如查退款状态和查订单状态，或者搜职位列表和看单个职位详情。写完以后，假装你是模型，只看这两段话，问自己：一个用户的问题进来，我能不能不犹豫地选出来？不能，就再改。

## 常见错误 · 这里很多人会卡住

### verify-01 · 三个常见的坑

说三个坑。

第一个，描述写得很短，觉得“函数名已经说明白了”。模型没有你的上下文，名字里的缩写、你们团队的叫法，它都不知道。描述是它唯一的说明书。

第二个，工具选错了就去加 few-shot 或者上分类器。这是考试里最爱放的干扰项。记住那条顺序：先改描述，再查 system prompt，之后才轮到别的。

第三个，改完描述就觉得结束了，没回头查 system prompt。偶发的翻车，常常是 prompt 里一句“先确认账户状态”在拉着模型走。

## 小结与小测 · 小结与小测

### wrap-01 · 今天就记三句

今天记三句话。一，描述是模型选工具的主机制，至少三四句，写清做什么、何时用、何时别用、参数格式、和邻居的边界。二，工具选错，先改描述，再查 system prompt，不先加例子也不先上分类器。三，相关操作可以合并成少而强的工具，但合并是架构层面的事，不是排障第一步。

明天我们讲工具出错的时候，怎么让 agent 知道下一步该干什么。尤其要分清一件事：查不到，和查失败，是两回事。明天见。

### 小测（5 题）

> 匠人自己出的题，不是官方题。题干和选项是英文，解析是中文。

**1.** A job-search assistant has two tools, search_job_listings and get_job_details. Descriptions are one short line each, and the assistant often calls get_job_details with a keyword like "data analyst Brisbane" instead of calling search_job_listings. What is the most appropriate first step?

- A. Add five few-shot examples of keyword searches to the system prompt.
- B. Train a classifier that routes each user message to one of the two tools before the model sees it.
- C. Expand both descriptions: what each tool returns, when to use it, what input it expects, and a pointer to the other tool for the cases it does not handle.
- D. Merge both tools into one tool and remove the original two.

答案：C。工具选错时，第一步是把描述写清楚，特别是输入格式和与相邻工具的边界。A 只是往 prompt 里堆 token，根因还在；B 是过度工程；D 属于架构层面的改动，不是排障的第一步。

**2.** Which description for a tool named get_exchange_rate gives the model the most useful information?

- A. "Gets exchange rates."
- B. "Returns the latest exchange rate between two currencies. Use it when the user asks what a currency is worth right now. Expects ISO 4217 codes such as AUD and CNY. Does not return historical rates or fees charged by banks."
- C. "A very important tool. Always call it when money is mentioned."
- D. "get_exchange_rate(from, to) -> float"

答案：B。好的描述写清了做什么、何时用、参数格式和限制（不返回什么）。A 太短；C 在催模型调用，没有给判断依据；D 只是函数签名，模型仍不知道何时该用。

**3.** An agent keeps choosing a profile lookup tool for questions about course progress. Both tool descriptions have already been rewritten with clear boundaries, but the system prompt still says "Before answering any question, check the learner's account status." What should you do next?

- A. Add a routing classifier in front of the agent.
- B. Raise the maximum number of loop iterations.
- C. Rename the profile tool to a longer name.
- D. Revise the system prompt line so that it no longer pushes an account lookup before every answer.

答案：D。描述已经改好后仍偶发选错，下一步查 system prompt 里是否有反向拉扯的指令。A 是过度工程；B 是循环终止相关的参数，和选工具无关；C 的改名帮不上，因为模型是在执行 prompt 里“先查账户”的要求。

**4.** A team defines create_ticket, update_ticket, close_ticket, reopen_ticket and assign_ticket as five separate tools. The model sometimes picks the wrong one. Which long-term design follows the guidance on tool granularity?

- A. Keep five tools and add a one-line description to each.
- B. Combine the related operations into one ticket tool with an action parameter, and describe each action clearly.
- C. Add ten more tools so that every possible case has its own tool.
- D. Remove all descriptions and rely on the tool names.

答案：B。官方的建议是把相关操作合并成更少、更有能力的工具，用 action 参数区分，减少模型的选择歧义。A 的一句话描述不够；C 让选择更难；D 去掉了模型选择工具最依赖的信息。

**5.** A product manager says: "The assistant often calls the wrong tool. We should build a separate routing model first." Which response best matches the exam's reasoning?

- A. Agree, because routing models are always more reliable than descriptions.
- B. Agree, but only if the assistant has more than two tools.
- C. Disagree, because tool selection cannot be improved once the tools are deployed.
- D. Disagree for now: try the lowest-cost, highest-leverage fix first, which is rewriting the descriptions with explicit boundaries.

答案：D。先做成本最低、杠杆最高的一步：改描述。路由模型是额外的基础设施，在描述没写清之前上它是过度工程。A、B 都默认路由模型更好，没有依据；C 说法本身不对，改描述正是上线后最常用的修复。

---

## 今天配套的官方内容

1. **视频 · Creating tools that Claude picks**（Anthropic 官方 YouTube，全长 3:17）
   - 看哪段：全片
   - 为什么看：三分钟看完“描述写单薄了会怎样”，它真的把改写前后的选工具结果跑了一遍。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/GqHhQGou3sE>，原视频：<https://www.youtube.com/watch?v=GqHhQGou3sE>
   - 配套图文课：[Creating tools that Claude picks（Tool use with the Messages API）](https://academy.claude.com/courses/tool-use-with-the-messages-api/creating-tools-that-claude-picks)，官方标注 9 分钟

2. **官方文档 · [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Best practices for tool definitions」
   - 为什么看：写今天的完整版描述时，一条条照着查漏。
   - 打开方式：点链接到官网看，免费

3. **官方文章 · [Writing effective tools for agents — with agents](https://www.anthropic.com/engineering/writing-tools-for-agents)**（Anthropic 工程博客，预留 10 分钟）
   - 看哪里：「Choosing the right tools for agents」
   - 为什么看：该合并还是该拆开，看官方的取舍理由。
   - 打开方式：点链接到官网看，免费
