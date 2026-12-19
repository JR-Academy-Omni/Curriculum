# Day 7 · 拆给 subagent，选谁来跑循环

- 域：1 Agents and Workflows（17%）· Architecture and Runtime Selection
- 学完能做到：说出拆 subagent 的两个理由；在自写循环、自托管 Agent SDK、Claude Managed Agents 之间按约束选
- 小练习：给「读 200 份合同出风险摘要」画拆分图，写清交接说明里要带什么
- 时长：约 15 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

昨天我们决定了什么时候用 agent。今天往下走一步：一个 agent 不够用的时候，怎么拆？还有，这个循环到底谁来跑，你自己，还是交给平台？

这两个问题考试都考，而且都是那种「看约束选答案」的题。约束读对了，答案就出来了。

### 今天做完你手里会有什么

一张拆分图：一个 orchestrator，几个 subagent，每条线上写着交接时要带的东西。

---

## 讲解 · 什么时候拆

### 拆的理由只有两个

把任务拆给 subagent，理由只有两个。

第一个，隔离上下文。某个子任务要读大量资料，但主线只需要它的结论。让 subagent 去读，只把摘要带回来，主线的上下文保持干净。

第二个，并行。几个子任务互不依赖，可以同时跑。

除此之外的理由，比如「拆开显得更专业」，都不算。

### 什么时候别拆

子任务之间要频繁共享细节的时候，别拆。

subagent 看不到彼此的上下文，也看不到 orchestrator 的上下文。orchestrator 没在任务说明里写的东西，它就不知道。很多多 agent 系统出的故障，查到最后，根因都是交接的时候信息丢了。

这里很多人会卡住。他们看到 subagent 答非所问，第一反应是换个更强的模型。其实应该先去看 orchestrator 给它的任务说明：目标写了吗？已知信息给了吗？要什么格式写了吗？

---

## 讲解 · 谁来跑循环

### 三种方式

第一种，自己用 Messages API 写循环。循环、工具执行、状态、部署都是你的。适合要完全控制流程，或者有特殊审批、日志要求的场景。

第二种，自托管 Agent SDK。工具和部署是你的，循环和上下文管理由 SDK 提供。适合想要现成的 agent 能力，又必须跑在自己环境里的场景。

第三种，Claude Managed Agents。你负责 agent 的配置和你自己的工具，循环和沙箱由 Anthropic 托管。适合团队不想自己运维 agent 基础设施、需要长时间运行会话的场景。官方现在也支持把沙箱放到你自己的机器上（self-hosted sandbox），题目给了什么约束，就按什么选。

### 看约束选

题目考运行时，看的就是约束。

「数据和工具必须留在自己的网络里」，偏向自托管。

「团队没人运维，要快速上线」，偏向托管。

「审批流程很特殊，每一步都要按公司规定记日志」，偏向自己写循环或自托管。

---

## 课堂提问

### 你先想一想

一个研究 agent，主线要回答「这 50 家供应商里哪些有合规风险」。现在它把每家供应商的完整年报都读进了主上下文，跑到第 20 家就开始忘了最初的评判标准。

怎么改最直接？

### 讲一讲

把读年报这件事交给 subagent。每个 subagent 读一家，只带回一段按固定格式写的风险摘要。主线只看摘要，上下文干净了，最初的标准也不会被冲淡。

注意，交接说明里要把评判标准写清楚。subagent 看不到主线的上下文，标准不写给它，它就按自己的理解来。

---

## 老师演示

### 我画一张拆分图

任务：法务部要从 200 份供应商合同里找出风险条款，出一份摘要。

中间一个框，orchestrator。它负责分配合同、汇总结果、写最终摘要。

下面几个框，subagent。每个负责一批合同。

每条连线上我写交接说明，四样东西：目标，「找出这批合同里的风险条款」；标准，「风险指无上限赔偿、单方解约、自动续约超过一年」；已知信息，「我方公司名、我方是采购方」；输出格式，「每份合同一行：合同编号、条款位置、风险类型、原文一句」。

最后我问自己：这些子任务之间要不要共享细节？不要，每份合同独立判断。并行能省时间。拆，合理。

---

## 动手

### 画你的拆分图

用今天的合同任务，或者你自己工作里一个「要读很多东西」的任务，画一张拆分图。每条线上写清交接说明的四样东西：目标、标准、已知信息、输出格式。

再写一句：这个 agent 你打算用哪种方式跑，自己写循环、自托管 SDK 还是 Managed Agents，按的是哪条约束。

看到什么算做对？拆的理由能对上隔离或并行；交接说明里没有「你懂的」这种省略；运行时的选择有一条具体约束撑着。

---

## 常见错误

### 这里很多人会卡住

第一个，subagent 答非所问就换模型。先查交接说明。

第二个，子任务之间要来回对细节，还硬拆。拆完以后信息来回丢，比不拆更糟。

第三个，选运行时只看「哪个新」。要看数据放哪、谁来运维、审批怎么做。

---

## 小结

### 今天带走三句话

拆 subagent 只有两个理由：隔离上下文，和并行。

subagent 只知道你写给它的东西，交接说明写全：目标、标准、已知信息、输出格式。

运行时看约束：数据必须留在自己网络里偏自托管，没人运维要快上线偏托管。

明天讲 agent 里最重要的一个可靠性手段：hook。还有怎么从一段 trace 看出它缺了什么。

---

## 小测

**Q1.** A research agent reads full annual reports for 50 suppliers into its main context and starts ignoring the original scoring criteria after about 20 suppliers. Which change addresses this most directly?

- A. Repeat the criteria after every report.
- B. Delegate each report to a subagent that returns a short, structured risk summary, and include the criteria in each subagent's instructions.
- C. Switch to a model with a larger context window.
- D. Ask the user to split the request into smaller questions.

答案：B。解析：主上下文被大量原文塞满，最初的标准被冲淡。交给 subagent 读、只带回摘要，可以隔离上下文；标准要写进交接说明，因为 subagent 看不到主线上下文。

**Q2.** A subagent's output is off-topic. The orchestrator's handoff says only "Review these files." What should be fixed first?

- A. Use a more capable model for the subagent.
- B. Rewrite the handoff to state the goal, known facts, criteria, and output format.
- C. Give the subagent all of the orchestrator's conversation history.
- D. Run the subagent several times and pick the best result.

答案：B。解析：subagent 只知道交接说明里写的内容。说明只有一句，目标、标准和格式都没给，答非所问是意料之中。先补全说明。

**Q3.** A bank's compliance team requires that customer data and internal tools never leave the bank's own network. Which runtime fits this constraint?

- A. A self-hosted Agent SDK deployment inside the bank's environment.
- B. Claude Managed Agents with the default hosted sandbox.
- C. A browser extension that calls the API from each employee's machine.
- D. Any runtime, because the constraint does not affect the choice.

答案：A。解析：数据和工具必须留在自己的网络里，偏向自托管 Agent SDK（或自己写循环）。托管沙箱由 Anthropic 运行，不满足这条约束。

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
