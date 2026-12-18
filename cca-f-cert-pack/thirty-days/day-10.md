# Day 10 · 关卡 · 工具怎么分给 agent，`tool_choice` 怎么设

| 项 | 内容 |
|---|---|
| 所属阶段 | 第 6–10 天 · agent 收尾，工具开始（本段关卡） |
| 考纲对应 | 2.3（Distribute tools appropriately across agents and configure tool choice） |
| 学完能做到 | 按职责给每个 agent 分最少的工具；说清 `tool_choice` 几个取值各在什么时候用 |
| 今天的小练习 | 给研究系统四个 subagent 分工具；判三种情况的 `tool_choice`；再做本段 5 题自测 |
| 旁白 | 约 3,300 字，一个人讲 15 分钟左右 |
| 素材 | 本包 L07「tool_choice 四个取值」「粒度」；L06 coordinator 与 subagent 边界、hook 一节、会话一节 |

---

## 开场 · 开场

### welcome-01 · 接上昨天

你好，我是小飞老师。欢迎来到第十天，这是这一段的关卡日。

昨天我们讲了工具报错：要有结构，带上类别、能不能重试和一句人看得懂的说明；四类错误处理不同，暂时性可以重试，校验改参数，业务不可重试，权限交给有权限的人；还有那条最爱考的判据，查不到不等于查失败，空结果不要设 is_error。

### welcome-02 · 今天讲两件事

今天讲第二域最后一条和 agent 直接相关的考点：工具怎么分给不同的 agent，还有 tool_choice 到底怎么设。这两件事的共同点是，都在回答“模型在这一刻能做什么、必须做什么”。分得对，agent 少走弯路；分错了，要么能力不够，要么选择太多，要么被强迫做不该做的事。

### welcome-03 · 今天下课你手里有什么

今天下课，你会有一份研究系统四个 subagent 的工具分配，一张 tool_choice 的判断表，还有一张你自己的“第六到第十天判据卡”。这五天讲的东西，我们会收成几句话，写下来。

## 讲解 · 工具怎么分给 agent

### idea-01 · 分得少，选得准

先讲分工具。这里的判据可以用一句话说：按职责给，给最少够用的。

为什么要少？第八天说过，官方的建议是工具越少、每个越有能力，模型选择时的歧义就越小。反过来，一个 agent 手里挂二十个工具，里面一半跟它的活无关，它选错的概率就上去了。更麻烦的是，工具你给了，它就可能用。一个负责搜索的 subagent，手里要是有写文件、发消息的工具，哪天它“好心”顺手做了，你的系统就多了一个意外。

还要记一条第三、四天讲过的边界：subagent 跑在全新的对话里，它能用什么工具，由你给它的定义决定。subagent 可以被单独配上自己的工具。而 coordinator 要派活，它自己的 allowedTools 里必须包含 Agent 这个工具，否则派 subagent 的调用不会被自动放行。

### idea-02 · 研究系统的分法

用我们熟悉的研究系统来看。比如一个帮学员调研目标公司的系统：coordinator 拆任务，派四个 subagent，一个看员工评价，一个看公司的技术博客，一个看在职员工的背景，一个看近期新闻。

最自然的分法是：每个 subagent 只拿和自己那一路相关的检索工具，加上必要的读取工具，不给写权限，不给发消息的权限。coordinator 不去搜，它只做拆分、派活和汇总，所以它需要的是 Agent 工具，加上可能需要的读取结果的工具。

这样分，有一个很实在的好处：出了问题好查。某一路的结果不对，只看它那几个工具就够了。

### idea-03 · 少给不等于不够

不过“少”不是越少越好。判据的另一半是“够用”。如果某个 subagent 的任务是核对数字，却没有能读文件的工具，它只能瞎猜，这就是分少了。题目里常见的做法是：给你一个失败的现象，让你判断是工具给多了还是给少了。选工具集的时候，问自己两句：它完成这个职责，最少需要哪几个？这几个之外，有没有哪个会让它做出职责之外的动作？

## 讲解 · tool_choice 四个取值

### read-01 · 四个取值

现在讲 tool_choice。它控制模型“要不要调工具、调不调死某一个”。官方定义四种取值。

auto：模型自己决定要不要调，调哪个。你提供了工具的时候，它是默认值。一般的 agentic loop 用它。

any：必须调某一个工具，但调哪个由模型选。用在“一定要产出结构化的东西，但事先不知道该用哪个 schema”的时候。

tool 加一个名字：强制调你指定的那个工具。用在你要强制某个必经的第一步的时候。

none：禁止调任何工具。不提供工具时它是默认值。

### read-02 · 落到场景

落到场景。双语客服 bot 每收到一条留言，必须建一张结构化工单，有退款、技术故障、课程咨询、签证四类，各有各的 schema，绝不能回一段闲聊。可是留言来之前，不知道是哪一类。这里用 any：强制它一定建一张工单，但由它自己判断建哪张。

为什么不用 tool？tool 会把它锁死在某一类，来的是别的类就建错单。为什么不用 auto？auto 下它可能直接回一段自然语言，不建单。写一句“请务必调用工单工具”也不够，那是请求，不是保证。

再看另一个场景：每条请求都必须先走同一个分诊步骤，再往下走。这时用 tool，指定分诊那个工具，强制第一步。分诊做完，后面的轮次切回 auto，让模型自由地继续。

有两个细节要记住。第一，any 和 tool 会预填 assistant 的消息，所以模型在调工具之前，不会输出自然语言解释。第二，别把 tool_choice 长期钉成 any。agent 该收尾的那一轮也被迫再调一次工具，就停不下来了。

### read-03 · 一条新模型的现行行为

再补一条现行行为，你知道就行。Claude Fable 5.2、Opus 5.5、Sonnet 5.5 这几个新模型，不支持强制调用，请求里带 any 或 tool 会直接返回 400；Haiku 5.5、Opus 5 和更早的模型照常接受。在这几个新模型上，要保证结构，用 auto 加工具定义里的 strict: true，或者用 structured outputs，再在代码里检查这一轮有没有真的调了工具。

但是，考纲 v1.2 考的仍然是四个取值各自的用途。做题的时候，按四个取值的定义去选。这个现行行为，是为了你以后真写代码的时候别踩坑。

## 课堂提问 · 考考你

### check-01 · 两道快问

停一下，考你两句。

第一句：每一条留言都必须建一张工单，但类别事先不知道，tool_choice 用什么？

想好了吗？any。必须调工具，由模型选哪一个。

第二句：一个只负责检索公司新闻的 subagent，该不该配一个“发送邮件”的工具？

不该。和它的职责无关的工具，给了就可能被用，还会增加它选错的机会。

## 老师演示 · 三个场景判 tool_choice

### demo-01 · 三种情况

我来演示，判三个场景。

场景一：对话式客服 agent，大多数时候是在聊天，有时需要查订单，有时不需要。tool_choice 用什么？auto。它自己判断该不该查。要是用 any，每句“你好”都得硬调一个工具，很荒唐。

场景二：发票抽取。每张发票进来，必须产出一份结构化的抽取结果，工具里有三种 schema：普通发票、收据、信用票据，事先不知道是哪种。用 any，必须调一个，选哪个由模型判断。

场景三：一个 CI 流水线，每次都必须先跑“拉取变更清单”这个工具，才能做后面的审查。用 tool，指定那个工具，强制第一步。之后切回 auto。

### demo-02 · 一个判断的小办法

我自己的判断办法是问三个问题。必须调工具吗？不必，auto。必须，那调哪个已经定了吗？定了，tool 加名字。没定，要模型选，any。要彻底禁止，none。四个取值，就这么走一遍。

## 你来做 · 你来做

### practice-01 · 第一件：给四个 subagent 分工具

现在轮到你。第一件事，拿出刚才的研究系统，给四个 subagent 各写一份工具清单：评价那路，技术博客那路，在职员工背景那路，新闻那路。每个只写它真正需要的，再写一句“我不给它什么，因为什么”。然后写 coordinator 的工具，别忘了 Agent。

### practice-02 · 第二件：判三个 tool_choice

第二件事，判三个情况的 tool_choice，每个写一句理由。一，闲聊式助手，偶尔查天气。二，每条客户消息必须归类成四种工单之一。三，每次都必须先调用权限检查，再做别的。

### practice-03 · 第三件：写自己的判据卡

这是关卡日，第三件事是回顾。把第六到第十天的判据，收成几句话，写进你自己的判据卡。我给你一个骨架，你用自己的话写。

第六天，hook：PreToolUse 能在工具执行前拦住，PostToolUse 拦不住，因为动作已经发生；必须百分之百遵守、单次失败有后果的事，用 hook，只是偏好的事，写进 prompt。

第七天，任务和会话：按依赖关系拆任务，能并行的并行；旧信息还有效，就恢复，想分头试两种方案，就分叉；代码大改过，旧的结果过期了，就带着结构化摘要新开一个。

第八天，描述：工具描述是主机制，写清做什么、何时用、何时别用、参数格式、和邻居的边界；工具选错，先改描述，再查 system prompt。

第九天，错误：要有类别、能不能重试、一句人看得懂的说明；查不到不等于查失败。

第十天，今天的：工具按职责给最少够用的；tool_choice 四个取值，auto 自己定，any 必须调但自己选，tool 强制某一个，none 不许调。

这几句，一张卡片写得下。

## 常见错误 · 这里很多人会卡住

### verify-01 · 三个常见的坑

说三个坑。

第一个，用 auto 加一句“请务必调用工具”，当成强制。这是请求，不是保证。题目要求“必须”“保证”的时候，要选 any 或 tool 这样的取值，别选 prompt 里的一句话。

第二个，把 tool_choice 钉成 any，一钉到底。agent 在该结束的那一轮也被逼着再调一个工具，循环停不下来。要强制的只是某一步，不是每一步。

第三个，给每个 subagent 全套工具，觉得“多给总比少给好”。工具多了，选错的机会更多，权限也更大。按职责给，够用就行。

## 小结与小测 · 小结与小测

### wrap-01 · 今天就记三句

今天记三句话。一，工具按职责分，给最少够用的，coordinator 要有 Agent 才能派 subagent。二，tool_choice 四取值：auto 自己决定，any 必须调但自己选，tool 强制指定的那个，none 不许调。三，要保证必须调，别靠 prompt 里的一句话，也别把 any 长期钉死。

第二域还剩最后一块。明天我们讲 MCP，host、client、server 各是什么，在 Claude Code 里配 MCP 有哪三个作用域，再看内置的几个工具怎么选。明天见。

### 小测（5 题）

> 匠人自己出的题，不是官方题。题干和选项是英文，解析是中文。

**1.** A research system has a coordinator and a subagent that only checks recent news about a target company. Which tool set is the best fit for the subagent?

- A. A news search tool and a file-reading tool; nothing that sends messages or writes files.
- B. Every tool available in the system, so it can handle unexpected needs.
- C. Only the Agent tool, so that it can spawn other subagents.
- D. No tools at all, so that it cannot make mistakes.

答案：A。按职责给最少够用的工具：搜新闻和读取结果就够了。B 会增加选错和越权的机会；C 的 Agent 工具是 coordinator 派活用的；D 让它没法完成检索。

**2.** A support bot must create one ticket for every message. There are four ticket tools with different schemas, and the category is not known in advance. A conversational reply is never acceptable. Which tool_choice value matches the requirement?

- A. auto
- B. any
- C. tool, naming the refund ticket tool
- D. none

答案：B。any 要求必须调某个工具，选哪个由模型决定。A 下模型可能直接回文字；C 会把所有消息都建成退款单；D 禁止调用任何工具。

**3.** A pipeline must always run a "list_changed_files" tool as its first step, and then let the model decide what else to do. Which setup follows the guidance?

- A. Use auto for every turn and add "always start with list_changed_files" to the prompt.
- B. Use any for every turn.
- C. Force the named tool on the first turn, then switch back to auto.
- D. Use none on the first turn and auto afterwards.

答案：C。强制第一步用 tool 加名字，之后切回 auto。A 只是请求，不能保证；B 让后面每一轮都被迫调工具；D 的 none 在第一轮禁止调用，正好相反。

**4.** A team set tool_choice to any for the whole life of a customer-service agent. Users now report that the agent never gives a final answer and keeps calling tools. What is the most likely cause?

- A. The agent's tool descriptions are too long.
- B. The coordinator did not include the Agent tool.
- C. The tools have no input_schema.
- D. any forces a tool call on every turn, including the turn where the agent should finish with a text answer.

答案：D。any 每一轮都强制调工具，agent 该收尾的那一轮也被迫再调，所以停不下来。A 和 C 不会造成这种现象；B 影响的是 subagent 的派发，和这里无关。

**5.** An agent processes refunds. The team needs "a refund over the limit must never be sent without human approval" to hold every time. Which approach is the right fit?

- A. Add the sentence to the system prompt and tell the model it is very important.
- B. Add a PostToolUse hook that records the refund after it is sent.
- C. Use a PreToolUse hook on the refund tool that blocks calls over the limit until approval exists.
- D. Give the refund tool a longer description.

答案：C。必须每次都成立、单次失败有后果的事，用 PreToolUse hook 在工具执行前拦住。A 是概率性的引导；B 的 PostToolUse 触发时动作已经发生，拦不住；D 的描述帮不上强制。

---

## 今天配套的官方内容

1. **官方 Notebook · Tool choice**（anthropics/claude-cookbooks，MIT 许可，预留 25 分钟）
   - 看哪里：「Auto」「Forcing a specific tool」「Any」
   - 为什么看：三种取值各跑了一遍，看输出差别比背定义管用。
   - 放在哪：[`official/claude-cookbooks/tool_use/tool_choice.ipynb`](../official/claude-cookbooks/tool_use/tool_choice.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/tool_use/tool_choice.ipynb>

2. **视频 · Strict tool use: Stop rejecting your own calls**（Anthropic 官方 YouTube，全长 4:33）
   - 看哪段：从 1:07「Pairing strict with tool_choice」
   - 为什么看：看 `strict` 和 `tool_choice` 搭在一起能保证什么。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/iX5OdlZnmec?start=67>，原视频：<https://www.youtube.com/watch?v=iX5OdlZnmec&t=67s>
   - 配套图文课：[Strict tool use: Stop rejecting your own calls（Tool use with the Messages API）](https://academy.claude.com/courses/tool-use-with-the-messages-api/strict-tool-use)，官方标注 10 分钟

3. **官方文档 · [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Forcing tool use」
   - 为什么看：做段测前看一眼各取值的限制。
   - 打开方式：点链接到官网看，免费
