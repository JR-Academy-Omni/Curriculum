# Day 03 · 单 agent 还是多 agent：coordinator 和 subagent 的边界

| 项 | 内容 |
|---|---|
| 所属阶段 | 第 1–5 天 · 认清考试，搭好 agent 的骨架 |
| 考纲对应 | 1.2 Orchestrate multi-agent systems with coordinator-subagent patterns（D1 Agentic Architecture & Orchestration，权重 27%） |
| 学完能做到 | 用“能不能预先切干净、值不值成本”判断要不要上多 agent；说清通信只走 coordinator |
| 今天的小练习 | 三个需求各判一次单 / 多 agent，写一句理由；画出研究系统里 coordinator 和四个 subagent 的分工 |
| 旁白 | 约 3,300 字，一个人讲 15 分钟左右 |
| 素材 | 本包 L06（判据二、coordinator 与 subagent 的职责边界、自测第 2、5 题）；L12 类型 1 |

---

## 开场 · 开场

### welcome-01 · 欢迎回来

你好，我是小飞老师。昨天我们讲了 agentic loop：循环的出口只看 `stop_reason`，`tool_use` 继续，`end_turn` 结束，迭代上限只是安全网。

今天往上走一层。一个循环是一个 agent。那如果任务很大，要不要拆成好几个 agent，各干各的？这是考纲 1.2 的内容，也是第一域里最容易被“显得很高级”的选项带偏的地方。

### welcome-02 · 今天的两个问题

今天要回答两个问题。第一个，什么时候该上多 agent，什么时候一个就够了。第二个，上了多 agent 以后，coordinator 和 subagent 之间的边界怎么划。

这两个问题在考场上经常连着出。题干先给你一个系统，里面有 coordinator、有几个 subagent，然后告诉你出了个毛病，让你判断毛病出在哪、该改哪一处。我们今天把判断的路子练出来。

### welcome-03 · 下课以后

下课以后，你拿到一个需求，能用两句话判断它该不该上多 agent，还能说出 coordinator 和 subagent 各管什么、谁不能直接跟谁说话。小练习有两个：三个需求各判一次，再画一张研究系统的分工图。

## 讲解 · 先问值不值得

### idea-01 · 从最简单的方案起步

先说一个官方的基本态度，出自 Anthropic 的《Building Effective Agents》：先找最简单的方案，只有简单方案不够用，才加复杂度。

这篇文章还区分了两个东西。workflow 是模型和工具沿着你预先写好的代码路径走。agent 是模型自己动态决定流程和工具。很多需求，其实“把单次调用优化好，加上检索，再配几个例子”就够了，连 agent 都不用上，更别说多 agent。

所以第一条判据：默认从简单起步。多 agent 是简单方案顶不住以后才考虑的东西。

### idea-02 · 什么时候值得上

那什么时候值得上？看一个具体情景。学员想调研墨尔本某家公司的面试情报。要同时看 Glassdoor 上的评价，看公司技术博客，看 LinkedIn 上在职员工的背景，再看近期新闻。这四路，彼此独立，互相不等对方的结果，可以同时跑。

这种情况适合 orchestrator-worker，也就是协调者加工人的结构：一个 lead agent，也就是 coordinator，负责拆任务；同时派出几个 subagent，每个查一路；全部回来后由 coordinator 汇总。

第二条判据就出来了：任务能不能预先切干净。四路互相独立、能并行，切得干净，才适合。如果每一步都得等上一步的结果，或者你说不清该切成几块，多 agent 就没有用武之地。

### idea-03 · 还得算成本

第三条判据是成本。Anthropic 讲多 agent 研究系统的那篇博客给过一个数：这种系统比单纯对话大约多用十五倍的 token。

十五倍是什么概念？它意味着，只有任务价值高到值回这笔成本，才该用。给学员查一个“下一期什么时候开班”，一次工具调用就能答，你上一个 coordinator 加几个 subagent，纯属杀鸡用牛刀。多花了十几倍的钱，还多了好几个可能出错的环节，学员得到的答案没有一点变化。

所以你在考场上遇到“显得更稳更专业”这类理由的多 agent 选项，要警惕。考试考的是取舍，不是谁看着更复杂谁就对。

## 讲解 · 上了多 agent，边界要守住

### read-01 · coordinator 怎么派人

上了多 agent，边界就得背清楚，官方的 Agent SDK 文档写得很死。

先说 coordinator 怎么派 subagent。它是通过 Agent 这个工具来生成 subagent 的。所以 coordinator 的 allowedTools 里必须包含 `Agent`，不然 subagent 的调用不会被自动放行。顺便说一句，这个工具以前叫 Task，Claude Code 的 v2.1.63 把名字改成了 Agent。现在 SDK 发出来的是 Agent，可是在工具清单和权限拒绝的记录里，还可能看到旧名字 Task。你检测 subagent 调用的时候，两个名字都要认。考试里碰到 Task，别以为是另一个东西。

### read-02 · subagent 是一个全新的对话

第二，subagent 跑在一段全新的对话里。它拿不到 coordinator 的对话历史，拿不到 coordinator 的 system prompt，也拿不到其他 subagent 的结果。coordinator 能传给它的，只有派活时那段 prompt 字符串。路径、前面的发现、错误信息，你不写进去，它就不知道。这一点明天会专门拿一整天来讲。

第三，只有最终那条消息回流。subagent 中间调了多少工具、读了多少文件，都留在它自己那边，只有它的终稿消息，作为 Agent 工具的结果，回到 coordinator。这正是多 agent 能省 context 的原因：脏活留在里面，只带结论出来。

### read-03 · 通信只经 coordinator

第四，通信只走 coordinator。subagent 之间不直接对话。每个 subagent 的结果先回到 lead，由 lead 决定要不要再补一轮。

这里很多人会卡住：有人觉得，既然技术博客那路的 subagent 要用 LinkedIn 那路查到的人名，让它们直接对话岂不是更快？不行。官方的做法是让所有流量经过 coordinator，一来信息怎么流动看得见，二来由它统一决定下一步。考试里出现“让 subagent 之间直连去要上下文”的选项，就是干扰项。

## 课堂提问 · 考考你

### check-01 · 两道快问

停一下，考你两句。

第一句：汇总出来的面试情报，只有 Glassdoor 评价和新闻，漏了技术栈和在职员工，你觉得先去改哪里？

想好了吗？改 coordinator 的任务分解。四个 subagent 里有两路压根没被派出去。更换搜索关键词，或者加一个更强的汇总 agent，都没用，它们拿到的还是同一份残缺的任务。

第二句：subagent A 需要 subagent B 查到的结果，该怎么办？

让 B 的结果先回 coordinator，由 coordinator 再把需要的内容写进给 A 的 prompt。不直连。

## 老师演示 · 研究系统怎么搭

### demo-01 · 先拆，再派

我来演示一下，同样是面试情报研究系统，我会怎么搭。

coordinator 先读学员的需求，把它拆成四路：Glassdoor 评价、公司技术博客、LinkedIn 在职员工背景、近期新闻。拆的时候我会反过来问自己一句：一份合格的面试情报，需要覆盖哪几个维度？把这个清单先列全，再一路一路分给 subagent。拆分这一步决定了整个报告的广度，所以它是最值得花心思的一步。

然后派活。coordinator 的 allowedTools 里有 `Agent`，一次派出四个 subagent，每个拿到自己那一路的任务描述，各自在全新的对话里干活。

### demo-02 · 汇总，以及出问题时看哪里

四个 subagent 各自交回最终消息。coordinator 把四份结果收齐，汇总成一份报告。如果某一路发现了需要再补查的东西，由 coordinator 决定再派一轮，而不是 subagent 自己去找别的 subagent。

现在假设报告交出来，技术栈那一块是空的。诊断思路：每个 subagent 交回来的东西都很完整，很扎实，那说明做事的人没问题，问题在分工。是 coordinator 分解任务的时候，没有给技术栈单独切一路。修法是改分解逻辑，补上这一路。官方博客也提到，任务描述含糊的时候，agent 会重复劳动，留下缺口，找不到该找的信息。你看，缺口多半是切分留下的，不是执行出的。

## 你来做 · 你来做

### practice-01 · 第一件：三个需求，各判一次

现在轮到你。第一件事，给三个需求各判一次，该用单 agent 还是多 agent，写一句理由。

需求一，学员问“下一期开班是几号”。需求二，调研一家公司的面试情报，要同时查评价、技术博客、在职员工、近期新闻。需求三，把一份学员的求职邮件按语气要求改写一遍。

写理由的时候，用我今天讲的两个问题：能不能预先切干净，值不值那份成本。答案不一定唯一，但你的理由要能站住。

### practice-02 · 第二件：画分工图

第二件事，画一张图。纸上画也行，文档里用框和箭头也行。中间一个 coordinator，周围四个 subagent，分别是评价、技术博客、在职员工、近期新闻。在每个箭头旁边写：coordinator 把什么交给它，它把什么交回来。再画一条虚线，写上：subagent 之间不直连。

这张图你不用画得漂亮，但箭头的方向要对，所有的箭头都应该从 coordinator 出发、回到 coordinator。

## 常见错误 · 这里很多人会卡住

### verify-01 · 三个常见的坑

再说三个坑。

第一个，一提复杂任务就想上多 agent。官方的态度是由简入繁。在题目里，看到“单步任务”加“多 agent”，几乎都是干扰项。

第二个，发现报告缺了一块，就去怪某个 subagent。缺的是整一路，说明那一路没人派，根因在 coordinator 的分解。

第三个，觉得 subagent 能看到前面发生的事。它看不到。它是一段全新的对话，coordinator 没写进 prompt 的东西，它统统不知道。明天我们就拿这件事来讲。

## 小结与小测 · 小结与小测

### wrap-01 · 今天就记三句

今天就记三句话。一，多 agent 不是默认，要看任务能不能预先切干净、值不值那十几倍的 token。二，上了以后，subagent 是全新对话，只有最终消息回流，通信只经 coordinator。三，报告缺了整块，先查 coordinator 的任务分解。

明天讲 1.3：既然 subagent 只能靠派活那段 prompt 拿到信息，那这段 prompt 到底该怎么写。明天见。

### 小测（5 题）

> 匠人自己出的题，不是官方题。题干和选项是英文，解析是中文。

**1.** A learning platform wants to answer the question "When does the next cohort of the Data Analytics course start?" Someone proposes a coordinator with three specialised subagents. Which response is best?

- A. Agree, because subagents work in a clean context and are always more accurate.
- B. Agree, because parallel subagents will lower the latency of a single lookup.
- C. Disagree: one tool call answers it, and multi-agent systems use many times more tokens than a simple design.
- D. Disagree, because subagents are not allowed to call tools.

答案：C。一次工具调用就能回答的单步查询，上多 agent 只增加成本和出错环节。A 把“干净的上下文”当成在任何任务上都更准的理由，B 的并行对单次查询没有意义，D 与事实不符，subagent 可以配置自己的工具。

**2.** A multi-agent system produces interview briefings. Every subagent returns a complete, well-sourced result, yet no briefing ever covers the company's engineering culture. Where should you look first?

- A. The coordinator's task decomposition, which may never assign that dimension to any subagent.
- B. The wording of the search queries used by the news subagent.
- C. The synthesis step, by replacing it with a stronger model.
- D. The subagents' token limits, since long outputs may be cut off.

答案：A。每个 subagent 的结果都完整，说明缺口出在分工：那一路根本没被派出去。B、C 针对的是某个执行环节，拿到的仍是同样残缺的任务。D 的截断会表现为已有内容被截掉，而不是整个维度缺失。

**3.** In a research system, the "technical blog" subagent needs a list of names found by the "LinkedIn" subagent. What is the correct way to get it?

- A. The technical blog subagent asks the LinkedIn subagent directly.
- B. Both subagents write to a shared conversation history that each can read.
- C. The technical blog subagent inherits the LinkedIn subagent's findings automatically.
- D. The LinkedIn result returns to the coordinator, which includes the needed names in the prompt it sends to the technical blog subagent.

答案：D。subagent 之间不直接通信，所有信息经 coordinator 流转，由它把需要的内容写进下一个 subagent 的 prompt。A 违反了边界，B、C 都假设 subagent 之间共享上下文，而每个 subagent 都是一段全新的对话。

**4.** A coordinator is configured to spawn subagents, but the calls are not being approved automatically. Which configuration problem is the most likely?

- A. The subagents lack a system prompt.
- B. The coordinator's `allowedTools` does not include the `Agent` tool.
- C. The subagents' final messages are too long.
- D. The coordinator was not given the same tools as its subagents.

答案：B。coordinator 通过 Agent 工具生成 subagent，allowedTools 里没有 `Agent`，调用就不会被自动放行。A 和 C 与放行无关，D 也不是必要条件。

**5.** Your logs show a subagent call named "Task" in an older tool list, while newer code emits "Agent". How should your code that detects subagent invocations behave?

- A. Treat only "Agent" as a subagent call, because "Task" is a different tool.
- B. Treat only "Task" as a subagent call, because it is the official name.
- C. Recognise both names, because "Task" was renamed "Agent" but can still appear in some records.
- D. Ignore both names and detect subagents by the length of the prompt.

答案：C。这个工具在 Claude Code v2.1.63 从 Task 改名为 Agent，但工具清单和权限拒绝记录里仍可能留着旧名，检测时两个名字都要认。A、B 各漏了一边，D 没有依据。

---

## 今天配套的官方内容

1. **视频 · Building more effective AI agents**（Anthropic 官方 YouTube，全长 18:58）
   - 看哪段：9:30–11:40「Building multi-agent systems: orchestrators, subagents, and tool calling」
   - 为什么看：听 Anthropic 的人讲 orchestrator 和 subagent 怎么分工。前面 8:30 那段讲简单架构的价值，也值得一起听。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/uhJJgc-0iTQ?start=570>，原视频：<https://www.youtube.com/watch?v=uhJJgc-0iTQ&t=570s>

2. **官方文章 · [How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system)**（Anthropic 工程博客，预留 10 分钟）
   - 看哪里：「Architecture overview for Research」
   - 为什么看：考试六个场景里的“多 agent 研究系统”，官方自己就做过一个，看它为什么这么拆。
   - 打开方式：点链接到官网看，免费

3. **官方 Notebook · Orchestrator-Workers Workflow**（anthropics/claude-cookbooks，MIT 许可，预留 15 分钟）
   - 看哪里：「When to use this workflow」
   - 为什么看：代码很短，先读“什么时候用”，再看主控怎么把活分出去。
   - 放在哪：[`official/claude-cookbooks/patterns/agents/orchestrator_workers.ipynb`](../official/claude-cookbooks/patterns/agents/orchestrator_workers.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/patterns/agents/orchestrator_workers.ipynb>
