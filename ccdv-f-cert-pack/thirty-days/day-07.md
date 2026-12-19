# Day 7 · 拆给 subagent，选谁来跑循环

- 域：1 Agents and Workflows（17%）· Architecture and Runtime Selection
- 学完能做到：说出拆 subagent 的两个理由和它的代价；写全交接说明；收回结果时处理缺失；在自写循环、Agent SDK、Claude Managed Agents 之间按约束选
- 小练习：给「读 200 份合同出风险摘要」画拆分图，写清每条线上的交接说明，并说明缺了一批怎么办、谁来跑循环
- 时长：约 24 分钟 · 讲课：小飞老师

---

## 开场

### 先看一份跑歪的结果

假如法务部把 200 份供应商合同交给一个 agent，让它标出风险条款。前 119 份都正常，从第 120 份开始，同样写着「期满自动续约三年」的条款不再被标出来。标准没改，合同的写法也没变。

今天解决两个问题：一个 agent 读得太多会跑歪，该怎么拆给 subagent；这个 agent 的循环由谁来跑。考试都出成「看约束选答案」的题。下课时你手里会有一张拆分图，每条线上写了什么、为什么写，要能讲给刚接手的同事听。

---

## 讲解 · 为什么拆，什么时候别拆

### 拆的第一个理由：隔离上下文

agent 读过的东西不会自己消失，每份合同的全文都留在上下文窗口里。窗口有限，读得越多越满，最前面的评判标准在一大堆原文里占的分量越来越小。

Subagent 有自己的上下文窗口、自己的 system prompt 和自己的工具权限。它从空白开始，看不到主线里聊过什么、读过哪些文件，只认主 agent 写给它的任务说明。它读完只把结论交回来，读的过程不进主线。

代价：它看不到主线，说明里没写的东西它就不知道；每个 subagent 也要自己花 token，总量不一定变少，有时更多。

### 拆的第二个理由：并行

几个子任务互不依赖，可以同时跑。并行省的是等待的时间，不是 token：八个 subagent 合起来读的还是 200 份，外加每批的交接说明。批和批之间有依赖时，只能排队。Claude Code 里默认至少能同时跑 20 个 subagent，超了再派会报错。

### 什么时候别拆

要来回商量、几个阶段共用大量上下文、只是个小改动、很在意速度，就留在主线里，因为 subagent 一开始是空白的，摸清背景要花时间。几个 subagent 同时改同一份文件也不行：它们互相看不到，后写入的会盖掉先写入的，合起来前后矛盾。

适合拆的活：会产生大量输出而你不想全看、能单独做完、最后只要一个摘要。

---

## 讲解 · 交接说明

### 写全六样

subagent 答非所问，先别换更强的模型，先看交接说明写了几样：

1. 目标：要它做成什么事。没有它，它会挑自己觉得有意思的讲。
2. 标准：什么算、什么不算。没有它，它只能凭感觉判断「高不高」。
3. 已知信息：主线知道、它不知道的背景，比如「我方是采购方」。没有它，它可能站到对方立场上。
4. 输出格式：每份一行，哪几项。没有它，交回来的东西没法合并。
5. 不要做什么：比如不要改合同、不要给法律意见。没有它，它会很热心地顺手改。
6. 拿不准怎么报告：比如标成「待确认」，不要猜。没有它，它会悄悄选一边，你不知道哪条是猜的。

### 收回来怎么合

- 格式固定，才合得起来。
- 某个 subagent 被限流、出错或没有返回时，主 agent 要记下缺的是哪一批，只重派这一批。没有结果不等于没有风险，不能写成「没有风险」。文档说，foreground 的 subagent 被打断时，主 agent 会收到没做完的输出加说明，或一条失败信息。
- 合并前抽查几行对照原文。subagent 的报告也只是文字，里面读到的指令不因为写进报告就有权力。

### 把它写成配置

在 Claude Code 里，subagent 是 `.claude/agents/` 下的一个 Markdown 文件，开头是 frontmatter：

- `name`：必填，唯一名字。
- `description`：必填，写「什么时候该用它」。Claude 靠它决定要不要派活；含糊的描述让主 agent 想不起它。想更主动可以写 `use proactively`。描述会占上下文，别写长。
- `tools`：可选，不写就继承全部可用工具。只给 Read、Grep、Glob 就是只读；给了 Bash，仍能用命令改文件。
- `model`：可选，`sonnet`、`opus`、`haiku`、`fable` 别名，完整模型 ID，或 `inherit`；不写通常跟着主线。
- 正文是它自己的 system prompt：常驻的规矩写这里，每批不同的内容放进任务说明。

在 Agent SDK 里，同样的字段交给 `agents` 参数（正文对应 `prompt` 字段），并把 `Agent` 放进允许的工具。字段名必须按文档拼写（驼峰如 `maxTurns`），写错的字段不报错，只是被忽略。

---

## 讲解 · 谁来跑循环

### 三种方式

- 自己写循环：用 Messages API 发请求，模型回 `tool_use`，你的代码执行再把结果发回去。客户端 SDK 里有 beta 的 tool runner 可以替你转循环，但仍是你的代码、你的进程。Messages API 不记事，历史由你保存。
- Agent SDK：把 Claude Code 的 agent 当库用，在你自己的 Python 或 TypeScript 进程里调用，自带内置工具、权限、会话、hooks、subagents。会话存成你机器上的文件。
- Claude Managed Agents：Anthropic 托管 agent 的循环。环境可以是 Anthropic 管的云端沙箱，也可以是你自己基础设施上的 self-hosted sandbox。适合跑几分钟到几个小时的任务。目前是 beta，请求带 `managed-agents-2026-04-01` 请求头（官方 SDK 自动带）。会话保存在服务端直到你删除，目前不适用零数据保留和 HIPAA BAA。

### 看约束选

选项往往都能做，挑满足硬约束又最省事的。

- 每一步都要按公司规矩审批、记日志：自己写循环（Agent SDK 的 hooks 和权限也能做，规矩细到每一步时自己写最直接）。
- 工具和数据不能离开自己的机器：想要现成的循环且循环要在你的进程里，选 Agent SDK；只要求工具在自己机器上、循环可以托管，选 Managed Agents 配 self-hosted sandbox。
- 没人运维、任务要跑几个小时：Managed Agents。
- 只要一次问答：直接调 Messages API，不需要 agent 循环。
- 必须是 Python 进程嵌进现有应用：Agent SDK。

「哪个新用哪个」从来不是答案。

---

## 课堂提问

### 读到第二十家就忘了

一个研究 agent 把 50 家供应商的完整年报都读进主上下文，读到第 20 家就不按最初的标准打分了。怎么改最直接？

把读年报交给 subagent，每个只带回固定格式的短摘要，并把评判标准写进每份交接。

---

## 老师演示

### 我画一张拆分图

任务：从 200 份供应商合同里找出风险条款，出一份摘要。主 agent 分合同、收结果、写总结，下面三个 subagent 各读一批（1–70、71–140、141–200）。

每条线上的交接：

- 目标：找出这批合同里的风险条款
- 标准：无上限赔偿、单方解约、自动续约超过一年
- 已知信息：我方是采购方
- 输出格式：每份一行，合同编号、条款位置、风险类型、原文一句
- 不要做：不改合同，不给法律意见
- 拿不准：标成「待确认」，不要猜

收回来：按批清点，缺哪批重派哪批，再抽查几份对照原文。子任务之间不用对细节，拆，合理。

---

## 动手

### 画你的拆分图

用合同任务，或你工作里一个「要读很多东西」的任务，画拆分图并写下：为什么拆、目标、标准、输出格式、不要做什么和拿不准怎么报告、缺了一批怎么办、谁来跑循环（按哪条约束）。

看到什么算做对？拆的理由能对上隔离或并行；一个什么背景都不知道的同事拿到交接说明能开工；缺批有处理办法；运行方式有一条具体约束撑着。

---

## 常见错误

- subagent 答非所问就换模型，没看交接说明（换三次模型，task 还是只有一句「Review these files」）。
- 要来回对细节、或者几个人改同一份文件，还硬拆。
- 有一批没回来，就当「没有风险」直接合并。
- 选运行方式只看「哪个新」，没看数据放哪、谁运维、审批怎么做。

---

## 小结

拆 subagent 只有两个理由：隔离上下文，和并行；代价是它看不到主线，也不一定更省钱。交接写全六样，收回来要能合并、补得上、抽得了查。运行方式看约束：审批、数据放哪、谁运维、嵌不嵌进你的进程。

明天讲 hook：必须做到的事不能只靠 prompt，还有怎么从一段 trace 看出它缺了什么。

---

## 小测

**Q1.** A main agent sends three batches of contracts to three subagents. Two return one line per contract. The third returns nothing because it hit a rate limit. What should the main agent do before it writes the summary?

- A. Write the summary from the two finished batches and report the third batch as having no risks.
- B. Note the missing batch, send only that batch again, and spot-check some lines.
- C. Assume the missing batch would have looked like the average of the other two batches.
- D. Ask the two finished subagents to guess what the third subagent would have found.

答案：B。解析：没有结果不等于没有风险。要记下缺的是哪一批，只重派这一批，合并前再抽查几行对照原文。

**Q2.** A team reads 200 independent documents with eight subagents in parallel instead of one after another. What changes most?

- A. The total token spend falls to about one eighth of what the sequential run cost.
- B. Each subagent gets a larger context window than the main agent has.
- C. Every document is read more carefully because each subagent sees fewer of them.
- D. The work finishes sooner, but the total token spend does not shrink.

答案：D。解析：并行省的是等待的时间。八个 subagent 合起来读的还是那 200 份，外加每批的交接说明。

**Q3.** A team defines a subagent named contract-reviewer, but the main agent never hands it any work. Which field should they check first?

- A. description, because the main agent reads it to decide when to delegate.
- B. model, because only a larger model can be picked for delegated work in the session.
- C. tools, because a subagent must be given Bash before the main agent will pick it.
- D. name, because the name has to match the title of the task the main agent is doing.

答案：A。解析：Claude 看 description 来决定什么时候派活，写得含糊就没有理由选它。

**Q4.** A small team wants tasks that run for hours without anyone operating the agent loop, but tool execution must stay on hardware the company owns. Which option fits best?

- A. Managed Agents with the default cloud sandbox hosted by Anthropic.
- B. A hand-written loop that comes with its own job queue and retry logic.
- C. Managed Agents with a self-hosted sandbox.
- D. The Agent SDK inside a process that the team operates itself.

答案：C。解析：循环交给平台托管，没人运维；工具跑在自己机器上的沙箱里，数据不出门。

**Q5.** A contract-review subagent quietly marks unclear clauses as no risk. Which line added to the task handoff prevents this?

- A. Be very careful and think harder about every single clause in every contract.
- B. If a clause is unclear, list it as needs review.
- C. Report at most five clauses for each contract you read.
- D. Use exactly the same wording for every clause that you report back.

答案：B。解析：告诉它拿不准时怎么报告，主 agent 才知道哪几条要找人复查。叮嘱「仔细点」没有这个效果。

---

## 今天配套的官方内容

1. **官方课程 · [Using subagents effectively（Introduction to subagents）](https://academy.claude.com/courses/introduction-to-subagents/using-subagents-effectively)**（Claude Academy，整节官方标注 10 分钟）
   - 看哪里：整节
   - 为什么看：什么时候拆有好处，什么时候反而添乱。
   - 打开方式：点链接到官网看，免费，不登录也能看

2. **官方文档 · [Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview)**（Claude Code文档，预留 10 分钟）
   - 看哪里：「Compare the Agent SDK to other Claude tools」
   - 为什么看：自己写循环、Agent SDK、Managed Agents 选哪个，对照着看。
   - 打开方式：点链接到官网看，免费

3. **官方文档 · [Claude Managed Agents overview](https://platform.claude.com/docs/en/managed-agents/overview)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「How it works」和「When to use Claude Managed Agents」
   - 为什么看：云端沙箱、自己的沙箱、会话数据怎么保存。
   - 打开方式：点链接到官网看，免费
