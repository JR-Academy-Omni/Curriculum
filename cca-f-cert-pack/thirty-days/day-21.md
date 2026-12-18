# Day 21 · 上下文是预算：长对话和大代码库

| 项 | 内容 |
|---|---|
| 所属阶段 | 第 21–25 天 · 上下文、可靠性，然后上场景题 |
| 考纲对应 | 考点 5.1（Manage conversation context to preserve critical information across long interactions）、5.4（Manage context effectively in large codebase exploration） |
| 学完能做到 | 知道上下文里装了什么（含工具定义）、滑动窗口会丢什么、关键事实怎么保住；会用 subagent 和 scratchpad 探索大代码库 |
| 今天的小练习 | 给一个长会话客服设计“必须一直保留的事实块”；为探索陌生代码库写一份 subagent 分工 |
| 旁白 | 约 3,300 字，一个人讲 15 分钟左右 |
| 素材 | 本包 L10 ①②③、L08 subagents 一节 |

---

## 开场 · 开场

### welcome-01 · 欢迎

你好，我是小飞老师。欢迎来到第二十一天。

昨天我们把第四个域收了尾：自己审自己不可靠，要起独立实例；大 PR 拆开审，再汇总一轮。今天我们进第五个域，Context Management & Reliability，上下文管理与可靠性。

### welcome-02 · 第五个域什么样

先给你交个底。第五个域权重最低，百分之十五，但它是最容易凭“工程直觉”答错的一域。因为它几乎不考 API 语法，考的是一种判断力：什么该留在上下文里，什么该踢出去，长对话怎么不丢关键事实。很多错误选项读起来都挺合理，比如“换个更大的窗口”“撞上限了再说”。

这个域一共六条考点，三天讲完。今天是 5.1 和 5.4：长对话怎么管，大代码库怎么探索。后天讲升级给人和人工复审，大后天讲出错怎么传、信息从哪来。

### welcome-03 · 今天下课你手里有什么

今天下课，你手里有两样东西：一块给客服长会话用的“事实块”，还有一份探索陌生代码库的 subagent 分工。

## 讲解 · 上下文里到底装了什么

### idea-01 · 它是工作记忆，不是硬盘

先把一个概念摆正。context window，是模型生成回复时能引用的全部文本，包括它正在生成的这条回复。官方的说法，它是“工作记忆”。

一个请求里，什么东西算进这个窗口？system prompt，messages 里的每一条消息，包括工具返回的结果、图片、文档；你的工具定义；还有 Claude 这一轮生成的输出，连它的思考也算。每次响应的 usage 字段会告诉你这次用了多少。

### idea-02 · API 是无状态的

第二个要记住的，Messages API 是无状态的。服务端不替你存会话。你看到的多轮对话，本质上是每一轮请求，都把之前所有的历史原样带上，再发一遍。

这件事有两个后果。会话越长，每次请求越贵、越慢，历史像滚雪球。还有，你不能随手把中间几轮截掉“省点 token”，那会破坏连贯，模型会突然失忆。要减负，先裁剪工具结果，把关键事实抽成固定的块，再考虑滑动窗口或摘要。

### idea-03 · 窗口大，不等于看得准

这里很多人会卡住：那我用个更大的窗口不就行了？官方点名了一个现象，叫 context rot。窗口里的 token 越多，模型准确召回信息的能力会往下掉。注意力要在越来越多的内容之间摊薄。官方的原话大意是，往上下文里放什么，和有多大空间，同等重要。

所以考试里只要出现“直接换更大的窗口来解决”的选项，基本是错的。再补一条撞上限的行为：光输入就超了窗口，API 直接返回 400；在 Claude 4.5 及更新的模型上，输入加 max_tokens 超了窗口，请求会被接受，但生成到上限时会以 `stop_reason: "model_context_window_exceeded"` 停下。它是停，不是自动帮你压缩。

### idea-04 · 工具定义，没开口就先占了一截

第三个，v1.2 新增的：工具定义。每个工具的名字、描述、参数 schema，每次请求都要带上。你接了五六个 MCP server，挂了几十个工具，用户一句话没说，窗口已经少了一块，模型选错工具的机会也跟着变多。

碰到“才聊几轮上下文就快满了”，先看挂了多少工具，把这个 agent 用不到的摘掉。别反过来，把每个描述砍成几个字。省了一点 token，换来选错工具，不划算。

## 讲解 · 关键事实怎么保住

### read-01 · 滑动窗口：省事，但只看新旧

滑动窗口，就是只留最近 N 轮，更早的整段丢掉。好处是简单，用量封顶。毛病是，它只看新旧，不看重不重要。客户第 2 轮报的订单号，到第 30 轮早滑出去了，agent 就会回头再问一遍，甚至把当初谈好的退款金额说错。

最诱人的错项，是“把 N 调大”。那只是让它晚一点忘。

### read-02 · 事实块，加上摘要的风险

常见的正解是组合。订单号、金额、日期、承诺，这些交易性的事实，先抽进一块固定的 case facts，每次请求都带着，其余的对话再去滑动。检索结果也一样，滑走之前，先把结论和出处记下来。

和滑动窗口相对的是逐步摘要，风险在另一头。摘要会把数字、百分比、日期和客户的原话压成一句含糊的话。“4 月 3 日前退 418.50 澳元”，被压成“稍后会有部分退款”。所以这些事实，同样要放在摘要的外面。

### read-03 · 重要的放两头，工具结果先裁剪

还有两个小判据。长输入里，模型对开头和结尾记得牢，中间的容易漏。汇总多份材料的时候，把关键结论放最前面，细节用清楚的小标题分开。另一个，工具结果先裁再放。一个订单查询返回四十多个字段，你只用得上五个，就先裁到五个再放进上下文。

顺带说一句 prompt caching。重复发送的一大段固定内容，缓存之后只按缓存价计费。考纲写明，它的实现细节不考，你只要记住一条：它省的是钱，缓存的内容照样占着窗口。

## 讲解 · 大代码库怎么探索

### read-04 · 探索会把主对话灌满

5.4 讲的是另一头的问题。你要让 Claude Code 摸清一个陌生的大代码库。它读文件、跑 grep、翻日志，每一步的输出都落进主对话。没多久，窗口就被查找的输出占满了，真正要做事的时候已经没地方。

### read-05 · 三个办法

第一个办法，subagent。subagent 跑在自己独立的上下文里，干完了只把总结交回来。官方有现成的 Explore subagent，就是干这个的，探索阶段输出特别多，交给它，主对话不会被撑满。

第二个办法，scratchpad 文件。agent 把关键发现随手记在一个文件里，后面的问题先翻文件再回答，就算上下文被重置了也不丢。

第三个办法，`/compact`。上下文被大量查找输出占满的时候，用它压缩。进入下一阶段之前，先把上一阶段的结论总结好，放进新 subagent 的初始上下文。多个 agent 配合的流程里，还可以让每个 agent 把自己的状态导出到约定的位置，恢复的时候，coordinator 先读这份清单，再把内容放进各个 agent 的 prompt。

## 课堂提问 · 考考你

### check-01 · 两道快问

停一下，考你两句。

第一句：客服 agent 在第 30 轮又问了客户订单号，团队想把滑动窗口从 12 轮改到 40 轮。这样能解决吗？

不能。只是让它晚一点忘。要把订单号这类事实抽进每次请求都带的事实块。

第二句：用了 prompt caching，一大段固定内容缓存了，它还占上下文窗口吗？

占。它省的是钱，不是空间。

## 老师演示 · 我怎么设计这两样东西

### demo-01 · 客服长会话的事实块

我先演示第一样。场景是官方六个场景里的客服工单 agent，我们假设它处理一家培训机构的退课咨询。一通对话经常几十轮，还可能跨天。

我会先问：这通对话里，有哪些东西是丢了就出事的？我会列成一张小表，写进一个固定的块里。学员 ID，报的哪门课，已经付了多少钱，退款政策适用的是哪一条，客户争议的点是什么，还有，我们已经答应过客户什么。最后一项最容易被忘，也最麻烦，因为客户会记得，agent 不记得了。

这个块我放在每次请求都带上的位置，对话历史再去滑动。每当有新事实出现，比如客户又补充了一个日期，就更新这一块。这样不管对话滑到哪，关键信息都在。

### demo-02 · 探索一个陌生的代码库

第二样，场景是开发者生产力：你刚接手一个陌生的 monorepo，要搞清楚支付模块是怎么走的。

我不会让主对话直接去 grep。我会派一个 Explore 类型的 subagent，只给它一个明确的问题：支付模块的入口在哪，调用了哪几个服务。它在自己的上下文里翻文件，回来只交一份总结。总结里的关键结论，我让主对话记进一个 scratchpad 文件。

下一阶段，我要看另一个模块，就再派一个 subagent，派之前，把上一阶段的结论总结好，放进它的初始上下文，这样它不用从零再看一遍。主对话始终保持干净，只放结论。

## 你来做 · 你来做

### practice-01 · 第一件：事实块

现在轮到你。第一件事，为一个长会话的客服 agent，设计一块“必须一直保留的事实块”。场景你自己选，退款、改签、售后，都行。写清楚三样：这个块里放哪几类事实；每次请求怎么带上它；哪些事实会随对话变化、什么时候更新。再想一下，如果你用了摘要，哪些数字不能放进摘要里。

### practice-02 · 第二件：subagent 分工

第二件事，为探索一个陌生代码库，写一份 subagent 分工。至少写三个 subagent 各自的问题，它们各自该回传什么，主对话里留什么，scratchpad 文件里记什么。写好以后检查一下：有没有哪个 subagent 的任务是“把整个仓库读一遍”？这种任务太大，要再拆。

## 常见错误 · 这里很多人会卡住

### verify-01 · 三个常见的坑

最后说三个坑。

第一个，用更大的窗口，或者调大滑动窗口的 N，来解决丢信息。这两样都只是推迟问题，没有改变“只看新旧、不看重要”的本质。

第二个，工具多了，就把描述砍短。省 token 的同时，让选错工具的概率上去了。该做的是只给这个 agent 它用得到的工具。

第三个，在主对话里直接做大范围探索。每一步输出都灌进主对话，等到要动手的时候，窗口已经满了。探索交给 subagent，只收结论。

## 小结与小测 · 小结与小测

### wrap-01 · 今天就记三句

今天就记三句话。一，窗口里装着 system prompt、历史、工具结果、工具定义和输出，窗口大不等于看得准。二，滑动窗口只看新旧，关键事实要抽进每次都带的事实块，摘要外面也要留着数字。三，探索大代码库，交给 subagent，结论记进 scratchpad，需要时 `/compact`。

明天我们接着讲第五个域：什么时候该把事情交给人，人又该怎么复审。这一块有一个很常见的错觉，叫“按情绪升级”。明天见。

### 小测（5 题）

> 匠人自己出的题，不是官方题。题干和选项是英文，解析是中文。

**1.** A tutoring-platform support agent keeps only the last 15 turns of each chat. In turn 40 it asks the student for the enrolment ID again, and it misstates the refund deadline that was agreed in turn 6. Which change addresses the cause?

- A. Increase the window to 60 turns.
- B. Move the agreed deadline and the enrolment ID into a facts block that is sent with every request, and keep sliding the rest of the history.
- C. Remove the first 10 turns instead of the oldest, because early turns are usually small talk.
- D. Ask the student to repeat their details at the start of each session.

答案：B。滑动窗口只看新旧，不看重要。把 ID、金额、日期、承诺抽进每次请求都带的事实块，其余历史继续滑动。A 只是让它晚一点忘；C 的假设不成立，第 6 轮就谈定了期限；D 把负担转给用户，也没修系统。

**2.** A coding assistant is connected to five MCP servers with 70 tools in total. The context is already heavily used before the first user message, and wrong tool choices are increasing. The current task needs only 6 of the tools. What is the best change?

- A. Shorten every tool description to a few words.
- B. Apply a sliding window to the conversation so there is more room for tool definitions.
- C. Cache the tool definitions so they no longer count against the window.
- D. Provide only the tools this agent's role needs.

答案：D。工具定义每次请求都完整发送，工具多还会让选择更不稳。按角色给最少的工具，两个问题一起解决。A 省了 token 却让选错更多；B 管的是历史，不是工具定义；C 缓存只省钱，内容仍占窗口。

**3.** A developer joins a team and uses Claude Code to understand a large unfamiliar repository. After an hour of grep results and file reads, the main conversation is nearly full and the actual change has not started. Which approach should the developer have used?

- A. Run /compact after every single file read.
- B. Read all files in one go, so everything is available at once.
- C. Delegate the exploration to a subagent that works in its own context and returns a summary, and record key findings in a scratchpad file.
- D. Switch to plan mode, since plan mode prevents the files from entering the context.

答案：C。subagent 在独立上下文里探索，只回传总结；scratchpad 文件把发现留住，上下文重置也不丢。A 每读一个文件就压缩会丢细节，而且输出仍先灌进主对话；B 会立刻撑满窗口；D 的 plan mode 只是不改文件，读到的内容照样进主对话。

**4.** A team caches a 40,000-token reference document with prompt caching to cut costs. A teammate says the document therefore no longer takes up context window space. What is the accurate response?

- A. Correct: cached content is stored outside the window.
- B. Correct, but only for the first five minutes.
- C. Incorrect: caching changes what the tokens cost, but the cached content still occupies the window.
- D. Incorrect: caching increases the cost of the tokens but improves recall.

答案：C。prompt caching 省的是钱，缓存的内容照样占着上下文窗口。A、B 都把“省钱”误当成“省空间”；D 说它更贵，也不对，缓存读取比普通输入便宜。

**5.** A research assistant summarises each completed stage of a long task into a running summary. After several stages, a figure of "12.4% year-on-year growth" and its source have turned into "growth was solid". Which design keeps these details?

- A. Make the running summary shorter so that it is easier to read.
- B. Ask the model to be more careful when summarising.
- C. Drop the summary entirely and rely on the last two turns.
- D. Keep figures, dates, quotes and their sources in a separate block outside the summarised history.

答案：D。摘要会把数字、日期和原话压成含糊的一句，这些事实要放在摘要外面。A 更短只会丢更多；B 是靠措辞，不是靠结构；C 会丢掉更早的所有信息。

---

## 今天配套的官方内容

1. **视频 · Context Management in Claude Code**（Anthropic 官方 YouTube，全长 3:30）
   - 看哪段：全片
   - 为什么看：什么时候 `/compact`、什么时候 `/clear`，三分半讲清。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/eW3oTyfeWZ0>，原视频：<https://www.youtube.com/watch?v=eW3oTyfeWZ0>
   - 配套图文课：[Context management（Claude Code 101）](https://academy.claude.com/courses/claude-code-101/context-management)，官方标注 7 分钟

2. **官方 Notebook · Automatic Context Compaction**（anthropics/claude-cookbooks，MIT 许可，预留 20 分钟）
   - 看哪里：「When NOT to Use Compaction」「When TO Use Compaction」
   - 为什么看：同一批客服工单，开压缩和不开各跑一次。先读结尾这两节，考试问的就是取舍。
   - 放在哪：[`official/claude-cookbooks/tool_use/automatic-context-compaction.ipynb`](../official/claude-cookbooks/tool_use/automatic-context-compaction.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/tool_use/automatic-context-compaction.ipynb>

3. **官方文章 · [Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)**（Anthropic 工程博客，预留 10 分钟）
   - 看哪里：「Context engineering for long-horizon tasks」
   - 为什么看：长任务的几种办法放在一起比较，适合拿来补判据卡。
   - 打开方式：点链接到官网看，免费
