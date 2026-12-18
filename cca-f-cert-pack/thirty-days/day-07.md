# Day 07 · 拆任务，管会话：接着用、分叉还是另起一个

| 项 | 内容 |
|---|---|
| 所属阶段 | 第 6–10 天 · agent 收尾，工具开始 |
| 考纲对应 | 1.6 Design task decomposition strategies for complex workflows；1.7 Manage session state, resumption, and forking（D1 Agentic Architecture & Orchestration，权重 27%） |
| 学完能做到 | 会按依赖关系拆任务；知道什么时候恢复旧会话、什么时候分叉、什么时候干脆新开 |
| 今天的小练习 | 拿一个“迁移整个代码库的测试框架”需求，拆成步骤并标出能并行的；再判三种情况该恢复、分叉还是新开 |
| 旁白 | 约 3,300 字，一个人讲 15 分钟左右 |
| 素材 | 本包 L06（coordinator 的任务分解、会话接着用还是另起一个）；L08（plan mode 与 Explore subagent）；L10（事实块、scratchpad、manifest）；L13 自测第 1 题 |

---

## 开场 · 开场

### welcome-01 · 欢迎回来

你好，我是小飞老师。昨天讲了 hook：PreToolUse 在工具前，能 `deny`、`ask`、`allow`，PostToolUse 在工具后，只能补充或改写模型看到的输出；必须百分之百做到的用 hook，偏好用 prompt。

今天是第一域的收尾，同时讲两条考点，1.6 和 1.7：怎么把一个复杂任务拆开，以及会话该接着用、分叉，还是另起一个。

### welcome-02 · 这两件事其实是一件事

这两条为什么放在同一天？因为它们问的是同一个问题：我手里已经有的东西，现在还算不算数。

拆任务的时候，你要问：后一步要不要等前一步的结果。接会话的时候，你要问：昨天读到的东西，今天还对不对。判断的依据都是“依赖”。把这条线抓住，今天的内容你一遍就能串起来。

### welcome-03 · 下课以后

下课以后，你拿到一个大需求，能把它拆成步骤，并标出哪些能并行；拿到一个“要不要接着用旧会话”的情景，能马上说出该恢复、分叉，还是新开，并且讲得出理由。

## 讲解 · 拆任务，看依赖

### idea-01 · 拆得好不好，决定报告缺不缺

先讲拆任务。前几天讲 coordinator 的时候，有一句话你应该还记得：汇总报告缺了整块，根因几乎一定在 coordinator 的任务分解。

这个结论反过来看，就是拆任务这一步的责任：拆出来的这几块，要把需求覆盖全。再给你一个典型情形：有一个选课报告功能，要对每门候选课程总结四个维度，学分、开课学期、先修条件、往届学生评价。结果每份报告都缺了先修条件。每个 subagent 都正常交了活，没有报错，也没有返回空结果，交给汇总 agent 的输入里压根没有先修条件的任何内容。该先查哪里？查 coordinator 的任务分解，因为根本没有人去创建先修条件那一路任务。

所以拆任务的第一条要求，是别漏。拆之前，先把一份合格的结果需要覆盖哪几个维度列出来，再按这张清单去拆。

### idea-02 · 独立的并行，依赖的排队

拆的时候第二条要求，是看块和块之间的关系。

彼此独立的，可以同时派出去。前面的面试情报研究，四路互不等待，所以可以并行。有依赖的就要排队：后一步要用前一步的结果，那它必须等。比如你要先搞清楚一个模块依赖了谁，才知道改它会影响哪些地方；先查出受影响的范围，才能决定要改哪些文件。这几步是一条链，硬并行，后面的步骤就是在没有输入的情况下乱做。

怎么判断？对每一块问一句：我开工之前，需要别的哪一块的结果吗？不需要，能并行；需要，排在它后面。

### idea-03 · 大改动先看清楚，再动手

还有一种拆法，是把“看清楚”和“动手”分成两个阶段。

改动大、有好几种做法、牵涉架构、要动很多文件的，比如迁一个库，影响四十五个以上的文件，适合先用 plan mode，先把情况看清楚、方案定下来，省得返工。范围清楚的小改动，比如有明确报错的单文件 bug，直接做就行。两者还可以接着用：先用 plan mode 查清楚，定好方案，再直接执行。

探索阶段如果会产生很多输出，可以交给 Explore subagent，它只带摘要回来，你的主对话不会被撑满。这和前面讲的 subagent 隔离脏活，是同一个思路。

## 讲解 · 会话：接着用、分叉，还是另起

### read-01 · 判断只有一条

再讲 1.7，会话。你在 Claude Code 里有三个选择，判断的依据只有一条：之前读到的东西，现在还算不算数。

第一个选择，接着用旧会话，用 `--resume`，后面跟会话名。适合这样的情况：昨天查了一半的问题，今天接着查，代码基本没动，旧上下文大多还有效。如果中间改过几个文件，要明确告诉它改了哪几个，让它只重看这几个，不用从头再探索一遍。

### read-02 · 分叉和新开

第二个选择，分叉，`fork_session`。适合这样的情况：同一份代码的分析已经做完了，你想分头试两种方案，比如两种测试策略，或者两种重构做法。从同一个起点分出两条独立的线，互不干扰，再比较结果。两条线共享的是分叉之前的那部分理解，分叉之后各走各的。

第三个选择，新开一个会话，带上一份结构化的摘要。适合这样的情况：代码大改过，旧的工具结果已经过期了。把你已经得出的结论整理成摘要，带进新会话，比接着用一堆过期的文件内容可靠。

### read-03 · 最诱人的错项

这里很多人会卡住：题目里最诱人的错项，是“接着 resume，反正它都记得”。

它记得，没错，可它记得的是改之前的文件内容。越是自信地按旧内容往下推，越容易错。所以看到“代码已经大改过”这类线索，别选 resume，选新开加摘要。

摘要怎么写，前面讲上下文的时候提过：关键事实，比如学员 ID、金额、日期，要单独拎出来放在摘要外面，别被压成一句含糊的话。长流程里也可以让各个 agent 把自己的状态导出到约定位置，也就是状态清单，恢复的时候 coordinator 先读清单，再把内容放进各个 agent 的 prompt。

## 课堂提问 · 考考你

### check-01 · 两道快问

停一下，考你两句。

第一句：昨天分析到一半的线上问题，今天接着查，期间只有两个文件被同事改过。该怎么做？

接着用旧会话，`--resume`，明确告诉它是哪两个文件改了，让它只重看这两个。

第二句：同一份代码分析完了，你想同时试两种重构方案，互不影响。用什么？

分叉，`fork_session`。从同一个起点分出两条线，各做各的，再比较。

## 老师演示 · 迁移测试框架

### demo-01 · 先把它拆开

我来演示一下，拿一个很常见的活：把整个代码库的测试框架，从旧的迁移到新的。

先拆。我先问：一份合格的迁移，要覆盖哪些方面？我列出来：搞清楚现在有多少测试、分布在哪些目录；搞清楚新框架要求的配置；把现有的测试逐个迁过去；迁完以后跑一遍，确认没有丢测试；更新团队文档和持续集成里的配置。

再看依赖。“搞清楚现有测试的情况”和“搞清楚新框架的配置要求”，互相不等，可以并行。可是“逐个迁移”，要等这两样都搞清楚才能开始。迁移各个目录的测试，目录之间如果互不影响，又可以并行。“跑一遍确认”必须等迁移完成。“更新文档和配置”，要等配置要求清楚，不一定等迁移完。

### demo-02 · 再看会话怎么管

接着看会话。周一我用一个会话做了前期的调研，两个并行的探索都完成了。

周二继续，代码基本没动，同事只改了两个文件。我选 `--resume`，告诉它这两个文件变了，让它重看。

周三我想对比两种迁移方案，一种按目录逐个迁，一种先写一个适配层。同一份调研，两种做法。我选 `fork_session`，分出两条线，各做一阵，再比较。

周四有人把整个目录结构重组了，大量文件被移动、改写。旧会话里读到的文件内容基本都过期了。这时候我不会接着用，我把已经确认的结论写成一份结构化摘要，新开一个会话，把摘要带进去。

## 你来做 · 你来做

### practice-01 · 第一件：拆步骤

现在轮到你。第一件事，拿“迁移整个代码库的测试框架”这个需求，自己拆一遍。步骤你自己定，写五到七步，然后在每一步后面标一个：能和哪一步并行，或者必须等哪一步。写完回头检查一遍，有没有漏掉一个维度。

### practice-02 · 第二件：三种情况各判一次

第二件事，判三种情况，该恢复、分叉还是新开，每个写一句理由。

情况一，昨天的排查做到一半，今天代码没变，你想接着做。情况二，分析做完了，你想分别评估“用适配层”和“逐个迁移”两种做法。情况三，上周之后团队重构了整个目录，你想接着上周的会话继续。

写完自查：情况一接着用，情况二分叉，情况三新开加摘要。如果你情况三选了接着用，回头想想我说的那个最诱人的错项。

## 常见错误 · 这里很多人会卡住

### verify-01 · 三个常见的坑

再说三个坑。

第一个，拆任务时凭感觉拆，没有先列需要覆盖的维度。报告缺了一块，才发现那一块从来没有人负责。

第二个，把有依赖的步骤强行并行。后一步没有前一步的结果，只能乱做，做完还得返工。

第三个，一概选 resume。它方便，可是方便不等于对。代码大改过，旧的工具结果已经过期，接着用就是在拿旧信息做新判断。

## 小结与小测 · 小结与小测

### wrap-01 · 今天就记三句

今天就记三句话。一，拆任务先列覆盖清单，别漏维度；彼此独立的并行，有依赖的排队。二，会话的判据只有一条：之前读到的东西，现在还算不算数。三，大体没变就 resume 并告知改了什么，要试多个方案就 fork，大改过就新开加摘要。

到这里，第一域的六条核心判据你都有了。明天开始进第二域，工具设计。第一件事是工具描述：模型靠它来选工具，写得好不好，直接决定它会不会选错。明天见。

### 小测（5 题）

> 匠人自己出的题，不是官方题。题干和选项是英文，解析是中文。

**1.** You investigated a performance issue in a repository yesterday and want to continue today. Only two files have changed since then. What is the best approach?

- A. Start a brand-new session and rediscover everything from scratch.
- B. Fork the session so that the two changed files are isolated.
- C. Resume the previous session and tell the agent which two files changed so it re-reads only those.
- D. Resume the session and say nothing, because the agent will notice the changes by itself.

答案：C。大体没变的情况适合 `--resume`，同时要明确告诉它哪几个文件变了，让它只重看这几个。A 浪费已有的上下文，B 分叉用于并行比较不同方案，D 它记得的是改之前的内容，不会自己察觉。

**2.** You have finished analysing a codebase and want to try two different refactoring strategies independently from the same starting point, then compare the results. What fits best?

- A. Resume the same session twice.
- B. Start two new sessions with no shared context.
- C. Ask a single session to do both strategies one after the other in the same thread.
- D. Fork the session so each strategy continues from the same point on its own branch.

答案：D。`fork_session` 从同一个起点分出两条互不干扰的线，适合比较两种方案。A 会把两种尝试混在一条历史里，B 丢掉了已经做完的分析，C 让第二个方案受第一个的影响。

**3.** Last week's session contains many file reads. Since then, the team reorganised the directory structure and rewrote most of the files involved. What should you do?

- A. Start a new session and carry over a structured summary of the conclusions that are still valid.
- B. Resume the old session, because the model remembers the whole codebase.
- C. Fork the old session and continue from there.
- D. Resume the old session and ask it to ignore anything that looks outdated.

答案：A。旧的工具结果已经过期，带着结论摘要新开会话更可靠。B、C、D 都会继续沿用过期的文件内容，而模型记得的是改动之前的版本。

**4.** A migration plan has four steps: (1) inventory the existing tests, (2) read the new framework's configuration requirements, (3) migrate the tests, (4) run everything and confirm that no test was lost. Which pair of steps can run in parallel?

- A. Steps 1 and 3.
- B. Steps 1 and 2.
- C. Steps 3 and 4.
- D. Steps 2 and 4.

答案：B。第 1、2 步互不需要对方的结果，可以并行。第 3 步要等前两步都清楚才能开始，第 4 步必须等第 3 步做完，所以 A、C、D 都把有依赖的步骤放到了一起。

**5.** A team must migrate 45 files to a new library, with several possible approaches and architecture implications. Which workflow is the best fit?

- A. Start with plan mode to explore and choose an approach, then execute the plan directly.
- B. Edit files immediately and adjust the approach when something breaks.
- C. Use plan mode for everything, including one-line fixes.
- D. Avoid planning, because exploration pollutes the main context.

答案：A。改动大、有多种做法、涉及架构、文件多，适合先用 plan mode 看清楚，再直接执行。B 容易返工，C 把 plan mode 用在了范围清楚的小改动上，D 的探索输出可以交给 Explore subagent 隔离，不是不做计划的理由。

---

## 今天配套的官方内容

1. **官方文档 · [Work with sessions](https://code.claude.com/docs/en/agent-sdk/sessions)**（Claude Code文档，预留 10 分钟）
   - 看哪里：「Continue, resume, and fork」
   - 为什么看：接着用、恢复、分叉，三个词放在一起讲，直接对上今天的三选一。
   - 打开方式：点链接到官网看，免费

2. **视频 · Steering Claude Code Through Hours-Long Sessions: Plan Mode, Compact, Rewind, Goals**（Anthropic 官方 YouTube，全长 3:45）
   - 看哪段：全片
   - 为什么看：长会话怎么不跑偏：先出计划，再用压缩、回退和目标来掌舵。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/RWH3Z0ROCVc>，原视频：<https://www.youtube.com/watch?v=RWH3Z0ROCVc>
   - 配套图文课：[Steering long sessions（Claude Code in action）](https://academy.claude.com/courses/claude-code-in-action/steering-long-sessions)，官方标注 6 分钟

3. **官方文档 · [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Chain complex prompts」
   - 为什么看：看官方现在怎么建议拆多步任务。
   - 打开方式：点链接到官网看，免费
