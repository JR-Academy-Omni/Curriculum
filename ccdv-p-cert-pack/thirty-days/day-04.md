# Day 04 · 要不要拆成多个 agent

| 项 | 内容 |
|---|---|
| 阶段 | 第 1–5 天 · 看清这张证，开始拆 agent |
| 考纲 | 域 1 Advanced Agent Architecture and Orchestration（17%）· 考点 1.1 Multi-Agent Orchestration |
| 学完能做到 | 判断拆不拆；认得四种编排形态和各自的风险；写出能独立看懂的派工说明和固定格式的返回 |
| 今天的小练习 | 给工单助手的「查政策」子 agent 写一份派工说明 |
| 讲课时长 | 约 15 分钟 |
| 老师 | 小飞老师 |
| 底稿 | public/outline.json L06（1.1 部分） |

## 旁白剧本

### 开场 · welcome

**welcome-01 · 接上昨天**

欢迎回来，我是小飞老师。先说一句：从今天起，每天的节奏就固定下来了，讲解、一道课堂提问、一个演示、一个小练习，十五分钟左右。前三天，你看清了考试、打通了报名、把前提补了一遍。从今天开始，我们进入第一个域：Advanced Agent Architecture and Orchestration，权重 17%，是第二大的域。

**welcome-02 · 今天做完手里有什么**

这个域有四个考点，今天讲第一个：Multi-Agent Orchestration，多 agent 编排。讲完以后，你手里会有一份真正能用的东西：给工单助手的「查政策」子 agent 写的派工说明。写好它，你就明白为什么「交接」是整个多 agent 里最容易出事的地方。这份说明很短，但它是多 agent 系统里最值钱的一页纸。

### 讲解 · idea — 先问一句：真的需要多个 agent 吗

**idea-01 · 多 agent 不是越多越高级**

很多人一听「多 agent」，就觉得这是进阶，是更高级的架构。但官方考纲问的第一个问题，恰恰是：你真的需要吗？

每多一个 agent，你就多付出三样东西。一是多一份上下文的 token。二是多一次交接时丢信息的机会。三是多一条要追踪的链路。出了事，你要在更多地方找。所以拆，是有代价的，不是免费的。考试里也是这个思路：好的架构不是最复杂的那一个，而是在满足约束的前提下，最简单、出了事最好查的那一个。

**idea-02 · 什么时候该拆**

适合拆的情况，只有四种。

第一种，子任务之间互不依赖，可以并行。假设工单助手要同时查三个来源，退款政策、套餐条款、地区附加条款，三个互不干扰，并行最合适。

第二种，子任务会产生大量中间内容，主 agent 只需要结论。比如翻几十个文件找一个函数。让子 agent 在自己的上下文里折腾，只把摘要带回来，主上下文保持干净。

第三种，子任务需要不同的权限或工具。能读生产库的 agent，和能发邮件的 agent，最好分开。

第四种，需要一份不被前文影响的独立判断。审查者不该看到作者的推理过程，不然就容易被带着走。

**idea-03 · 什么时候别拆**

反过来，不适合拆的情况也有三种。子任务之间要频繁共享细节。前一步的结果，决定后一步怎么做。任务本身，一个上下文就装得下。

这时候，一个 agent 加几个好用的工具，更便宜，也更好查。想象一下退款流程：先查订单，订单是什么套餐，决定适用哪条政策，政策又决定能不能退。每一步都依赖前一步，硬拆成三个 agent，只会让交接多出来三次。

**idea-04 · 三个自问**

判断拆不拆，我给你三个简单的自问。第一问：这块活儿，换一个人来做，需不需要知道前面发生了什么？需要，就别拆。第二问：这块活儿读进来的东西，主流程以后还用不用得上？用不上，拆出去更干净。第三问：拆出去以后，出了错，我能不能只重来这一块？能，才值得拆。三个问题里，答错一个，就先别急着拆。

### 讲解 · steps — 四种形态，和最难的一步：交接

**steps-01 · 四种常见的编排形态**

官方考纲里的形态很多，我们抓住最常见的四种。

第一种，编排者加工人。一个主 agent 拆任务、派给子 agent、再汇总。适合任务拆法要到运行时才知道的场合。风险有两个：主 agent 容易成为瓶颈；派工说明写得含糊，工人们就会各干各的。

第二种，流水线。固定的几步，每步一个 agent，输出交给下一步。适合步骤稳定、每步能单独验收的场合。风险是前面错了，后面跟着错，所以步骤之间要设检查。

第三种，并行分片加汇总。同一件事分给多个 agent，各做一片，最后合并。适合大批量、互相独立的任务。风险是合并时会冲突，还有某一片失败，容易拖住全部。

第四种，生成者加审查者。一个做，一个独立检查。质量要求高、错误代价大的时候用。风险特别隐蔽：如果审查者拿到的上下文跟作者一模一样，它就只会点头。

**steps-02 · 放到工单助手上，分别长什么样**

把四种形态放到我们的工单助手上，就好理解了。夜里给几万张旧工单打标签，是并行分片加汇总：切成几十份，各打各的，最后合并。处理一张退款工单，是流水线：查订单、判断政策、退款、回复客户，每一步交给下一步，每一步之间要检查。写回复草稿再让另一个 agent 审查，是生成者加审查者。而遇到一个客户的问题，要不要先查政策、还是先查订单，得看工单内容才知道，那就是编排者加工人，由主 agent 现场决定派谁去。

同一个系统里，四种形态可以同时存在。关键是每一处，你都说得出为什么用这一种。

**steps-03 · 子 agent 看不到你的对话**

现在讲最关键的一条。子 agent 看不到主 agent 的对话。它知道的一切，就是你派工时给它的那段话。

这很容易被忽略。主 agent 聊了二十轮，心里清楚得很，派给子 agent 的却只有一句「去查一下政策」。子 agent 不知道客户是谁，不知道已经排除了什么，不知道该查哪里。它只能瞎猜，然后给你一个看起来像样的错答案。

**steps-04 · 派工说明要写成一份任务书**

所以派工说明要写成一份能独立看懂的任务书。里面要有五样东西。目标是什么。已经排除了什么。去哪里找材料。交回来的东西长什么样。什么情况算做不了，要直接说。

你可以把它想成，你要把活儿交给一个今天刚到岗、什么都不知道的同事。他不能来问你，因为你不在。给他的纸条，得让他一个人也能把事办对。

**steps-05 · 返回也要有固定格式**

交回来的结果，同样要有固定格式。用结构化输出，约束子 agent 的返回：结论、证据、没查到的部分、置信度。这样，主 agent 才能用代码去校验，而不是再让模型去「读一读，看起来对不对」。后者听起来省事，其实是在把不确定性一层一层地叠上去。

**steps-06 · 失败要隔离，预算要设上限**

最后一条，是失败。一个工人超时或报错，编排层要能只重试那一片，或者带着「这一片缺失」继续往下走，而不是整个任务从头再来。

另外，给每个子任务设 token 和轮次的预算。防止某个工人陷进死循环，把整笔预算烧光。这个预算不是为了省钱，是为了让一个出问题的部分，不会把别的部分一起拖下去。

举个例子。假设某个来源的接口偶尔返回乱码，子 agent 读不懂，就反复换着花样去读。没有轮次上限的话，它会一直试下去，几个小时的预算，一个下午就见底了。有了上限，它试到第十轮就停，交回一句「这个来源读不了」，主 agent 马上知道该怎么办。这才是预算真正的价值。

### 课堂提问 · check

**check-01 · 考考你**

来，选一个。假设你们组要给工单助手加功能，有四个子任务，你要决定哪一个最适合交给独立的子 agent。

> **Question.** A ticket assistant must answer refund questions. Which subtask is the best candidate for a separate sub-agent?
> A. Looking up the order, because the next step depends on the plan type found there.
> B. Searching three independent policy repositories and returning only the clauses that apply, as a short summary.
> C. Writing the final reply, which needs every detail from the earlier steps.
> D. Deciding whether to issue the refund, which depends on all the earlier results.

**check-02 · 揭晓**

答案是 B。三个来源互不依赖，可以并行；中间会读到很多条款，但主 agent 只需要适用的那几条，让子 agent 在自己的上下文里读完，只带回摘要。这正好是「并行」加「大量中间内容」两条适合拆的理由。

A 的问题是，下一步依赖这一步的结果，拆开只会多一次交接。C 要用到前面所有的细节，拆出去等于把细节丢一遍。D 同样依赖前面全部结果，还涉及不可逆的动作，更不该放给一个看不到全局的子 agent。看，三个错误选项，都是在不该拆的地方硬拆，都没对准「什么时候该拆」这个约束。

### 老师演示 · demo

**demo-01 · 算一笔上下文的账**

先算一笔账，看看拆的好处和代价。假设查政策要翻三个来源，每个来源读进来大约 20,000 token 的内容。如果主 agent 自己查，三个来源加起来，主上下文一下多出 60,000 token。其中真正有用的，可能只有几百 token。

要是交给子 agent 查，每个子 agent 在自己的上下文里读 20,000 token，只带回一份大约 500 token 的摘要。三份加起来 1,500 token。主上下文只多了 1,500，是自己查的四十分之一。

再看时间。假设每个来源要查 40 秒。串行查，是 120 秒。并行查，是大约 40 秒，加上汇总。你看，拆有好处。可别忘了另一边：每个子 agent 自己也消耗 60,000 token 的读入，总用量没有变少，只是主上下文干净了。所以拆的理由是干净和并行，不是省钱。

**demo-02 · 写一份派工说明**

现在来写那份派工说明。我们给「查政策」子 agent 写，用上面的五样东西。

```
目标：判断客户租户 T-482 的 Pro 套餐，对订单 #9917 的退款申请，哪些政策条款适用。
已排除：客户并没有提出换货；订单已确认存在且已付款，不必再查订单。
去哪里找：退款政策库、套餐条款库、地区附加条款库，只能读，不能改。
交回格式：JSON，字段为 conclusion、evidence（条款编号加原文摘录）、not_found（没查到的来源）、confidence（high/medium/low）。
做不了：任何一个库读不到，或者条款互相矛盾，就在 not_found 里写明，不要猜。
```

逐项看：目标里有租户和订单，子 agent 不用再问；已排除告诉它不要重复劳动；去哪里找限定范围；交回格式能被代码校验；「做不了就直说」，避免它为了交差编一个答案。

**demo-03 · 主 agent 怎么校验返回**

有了固定格式，主 agent 就能用代码做判断，而不是靠感觉。我拿上面那份返回来推一遍。假设子 agent 交回来的 JSON 里，conclusion 是「适用 30 天内全额退款条款」，evidence 里有一条条款编号和一段原文摘录，not_found 是空的，confidence 是 high。代码先检查字段是不是都在、evidence 是不是至少有一条，通过了再往下走。

再假设另一份返回里，not_found 写着「地区附加条款库读取失败」，confidence 是 low。代码一看就知道：这一片缺失，不能把它当成「没有适用的附加条款」。于是它要么只重试这一个来源，要么带着一句「地区条款未核实」继续，并把这句话传给后面的步骤，甚至转给人工看一眼。

你看，没查到，和查到了但没有，是两回事。固定格式里专门留一个 not_found 字段，就是为了让这两种情况不被混在一起。这种细节，正是上线以后才会咬你的地方。

### 你来做 · practice

**practice-01 · 写你的派工说明**

轮到你了。你要给工单助手的「查政策」子 agent，写一份自己的派工说明。

> **任务**：用上面五样东西（目标、已排除、去哪里找、交回格式、做不了怎么说），给「查政策」子 agent 写一份派工说明。场景可以用退款，也可以换成你们自己的某个流程。
> **交付**：一份派工说明加一份返回格式的字段表（结论、证据、没查到的部分、置信度）。
> **检查**：
> - [ ] 子 agent 只看这份说明，不看任何对话，也知道要做什么
> - [ ] 写明了已经排除的事，避免重复劳动
> - [ ] 返回字段能用代码校验，不是一段自由文本
> - [ ] 写了「做不了」的情形，并且要求直说而不是猜

**practice-02 · 补一行预算**

写完以后，补最后一行：这个子 agent 最多跑几轮、最多用多少 token。数字你自己定，比如假设 10 轮、40,000 token。重点是有上限，并且超了怎么办：是报错回主 agent，还是带着缺失继续。这一行，很多人会漏。

### 常见的坑 · verify

**verify-01 · 派工只写一句话**

这里很多人会卡住。主 agent 心里什么都清楚，派工时只写一句「去查一下」。子 agent 没有上下文，只能猜。出了错，你很难分清是子 agent 笨，还是你没说清。养成习惯，写完问自己：如果这份说明发给一个完全不了解情况的人，他能做吗？

**verify-02 · 审查者和作者看到同样的东西**

第二个坑，是生成者加审查者的时候，把作者的推理过程一并交给审查者。审查者读完作者的思路，自然会觉得顺理成章，然后点头。想要独立的判断，就只给它成品和评判标准。

**verify-03 · 子 agent 失败就整个重来**

第三个坑，是一片失败，整个任务从头再来。成本翻倍，时间翻倍，还不一定成功。要设计成只重试失败的那一片，或者带着缺失的说明继续往下走。

**verify-04 · 拆得太碎**

还有一个坑，是拆得太碎。看到「多 agent」好看，就把一个能在一个上下文里做完的任务，切成七八个角色。结果是交接比干活还多，出了问题没人说得清谁的责任。记住第一句话：拆是有代价的，每一刀都要有理由。

### 小结 · wrap

**wrap-01 · 今天就记住这几句**

拆是有代价的：多一份上下文、多一次交接、多一条链路。该拆的四种情况：可并行、中间内容多、权限不同、需要独立判断。四种形态：编排者加工人、流水线、并行分片加汇总、生成者加审查者。子 agent 看不到主 agent 的对话，派工说明要像任务书。返回用固定格式，失败只重试那一片，每个子任务都有预算。

**wrap-02 · 明天见**

明天是第 5 天，讲考点 1.2：长任务一定会断，断了以后怎么办。我们会学状态放哪、检查点怎么切、幂等键怎么生成，还要给退款流程画一张步骤恢复表。今天的派工说明写好，明天见。

## 课后小测

**Q1.** A team builds a generator-plus-reviewer pipeline for drafting customer replies. The reviewer is given the author's full reasoning and approves nearly every draft. What is the most direct improvement?

A. Give the reviewer a larger context window.
B. Give the reviewer only the finished draft and the review criteria, not the author's reasoning.
C. Ask the author to write longer explanations.
D. Run the reviewer twice and take the average.

- Answer: B
- Explanation: A reviewer that sees the same context as the author tends to agree with it, so it adds little independent judgement. Withholding the reasoning and supplying only the artefact and the criteria restores independence. A larger window, longer explanations or repeated runs do not change what the reviewer sees.
- 解析：审查者拿到和作者一样的上下文，就容易点头，起不到独立判断的作用。只给成品和评判标准，才能恢复独立性。更大的窗口、更长的解释、跑两遍取平均，都没有改变审查者看到的内容。

**Q2.** Which dispatch note is the most useful for a sub-agent that cannot see the main agent's conversation?

A. "Check the policy for this customer."
B. "Do what we discussed earlier."
C. A note stating the goal, what has already been ruled out, where to look, the format of the reply, and what to do when the task cannot be completed.
D. A copy of the full 20-turn conversation with no instructions.

- Answer: C
- Explanation: A sub-agent knows only what the dispatch note tells it, so the note must work as a standalone brief. Options A and B depend on context the sub-agent does not have, and D gives raw material without a goal or an output format.
- 解析：子 agent 只知道派工说明里写的内容，所以说明必须能独立看懂。A、B 依赖子 agent 没有的上下文，D 只给原始材料，没有目标也没有返回格式。

**Q3.** A worker agent sometimes loops on a hard source and consumes a large part of the run's budget. Select TWO controls that address this directly.

A. Set a token budget and a turn limit for each sub-task.
B. Let the orchestrator retry or skip only the failed piece and continue with a note about the missing part.
C. Merge all workers into one agent so there is only one budget.
D. Remove the structured return format so the worker can respond freely.

- Answer: A, B
- Explanation: Per-task budgets stop one stuck worker from burning the whole budget, and isolating the failure lets the rest of the run continue. Merging workers removes parallelism and isolation, and dropping the return format makes the results harder to validate.
- 解析：每个子任务单独设 token 和轮次预算，可以防止一个卡住的工人烧光整笔预算；把失败隔离到那一片，其余部分才能继续。合并成一个 agent 会丧失并行和隔离，去掉返回格式则让结果更难校验。

---

## 今天配套的官方内容

1. **视频 · Tool, skill, or subagent? Decomposing an agent that outgrew its prompt**（Anthropic 官方 YouTube，全长 45:06）
   - 看哪段：全片
   - 为什么看：现场把一个四百多行 prompt 的 agent 拆开，每拆一步都跑评估。有空看全，没空先看前十分钟。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/mWvtOHlZM-I>，原视频：<https://www.youtube.com/watch?v=mWvtOHlZM-I>

2. **官方文章 · [How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system)**（Anthropic 工程博客，预留 10 分钟）
   - 看哪里：「Benefits of a multi-agent system」
   - 为什么看：多 agent 换来什么、又多花了什么，拆之前先算这笔账。
   - 打开方式：点链接到官网看，免费

3. **官方 Notebook · Orchestrator-Workers Workflow**（anthropics/claude-cookbooks，MIT 许可，预留 15 分钟）
   - 看哪里：「Limitations & Considerations」
   - 为什么看：代码跑通不难，难的是这一节写的限制。
   - 放在哪：[`official/claude-cookbooks/patterns/agents/orchestrator_workers.ipynb`](../official/claude-cookbooks/patterns/agents/orchestrator_workers.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/patterns/agents/orchestrator_workers.ipynb>
