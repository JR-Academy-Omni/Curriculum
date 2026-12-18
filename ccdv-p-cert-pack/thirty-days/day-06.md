# Day 06 · 用线上数据决定工作流还是 agent

| 项 | 内容 |
|---|---|
| 阶段 | 第 6–10 天 · 架构、上下文和可靠性 |
| 考纲 | 域 1 Advanced Agent Architecture and Orchestration（17%）· 考点 1.3 Architecture Selection at Scale |
| 学完能做到 | 按单次调用 → 工作流 → agent 的顺序选；用路径、成本、出错数据决定收回还是放开；考虑多租户、平台差异、零数据保留、模型分层 |
| 今天的小练习 | 看一组工单助手的路径统计，写出收回或放开哪一段、依据是什么 |
| 讲课时长 | 约 15 分钟 |
| 老师 | 小飞老师 |
| 底稿 | public/outline.json L07 |

## 旁白剧本

### 开场 · welcome

**welcome-01 · 接上昨天**
前面几天，我们一直在讲怎么拆 agent、断了怎么接。今天先退一步，问一个更朴素的问题：这件事，到底要不要上 agent？说实话，这是线上最贵的一类错误，不是代码写错，是一开始就选重了。

**welcome-02 · 今天做完手里有什么**
今天结束的时候，你手里会有一张短短的判断表：看着一组工单助手的线上统计，你能说出该把哪一段收回成固定流程，或者该把哪一段放开给模型自己决定，并且讲得出依据。考试里这个考点叫 Architecture Selection at Scale，题目不会问你喜欢哪种架构，它问的是：数据摆在这儿，你怎么选。

### 讲解 · idea — 从最简单的开始往上加

**idea-01 · 三层阶梯**
先记住一个顺序。能用一次调用解决的，不上工作流。能用代码写死流程的，不上 agent。只有任务步骤很多、事先说不清走哪条路、而且出了错能被发现和纠正，才值得让模型自己决定下一步。

为什么这么保守？因为每往上一层，你就多交出一份控制权，也多背一份成本。

第一层，单次调用。没有流程可言，适合分类、抽取、摘要、问答。它最便宜，也最好评估：一个输入，一个输出，对一对就行。

第二层，工作流。流程由你的代码决定，比如先分类，再路由，再生成。每一步都可以单独写测试，行为可预测。

第三层，agent。流程由模型决定，路径要到运行时才知道。它能处理开放式任务，代价是成本和延迟都不固定，所以必须有追踪，必须有预算上限。

**idea-02 · 用了 agent 但其实不需要**
考试特别爱出一种场景：明明每张发票都走同样的五步，团队却让 agent 自己摸索。结果呢？成本高了三倍，偶尔还跳步。

你想想，如果五步每次都一样，那这五步就是代码，不是决策。让模型每次重新发现一遍，等于每次都付一次学费，还要担心它哪天忘了第三步。碰到这种题，答案往往是改成工作流。

这里有个小提醒：别因为「agent 听起来更先进」就选它。考官要看的是你能不能给出理由，而理由只有一类，就是任务本身需不需要运行时决策。

反过来也一样。有人看了这个例子，就觉得 agent 是坏东西，凡事都写死。那也不对。开放式的任务，比如拿到一个陌生的故障现象，要自己去翻日志、查配置、再决定下一步查什么，这种路径事先真的说不清，写死反而写不出来。选哪一层，看的是任务的样子，不看你的喜好。

**idea-03 · 跑了一段时间，怎么演进**
更难的是系统已经在跑了。考纲这一条的原话意思是：根据线上的成本、可靠性、质量数据，决定一个运行中的系统要不要在工作流和 agent 之间演进。

注意，依据是数据，不是偏好。

什么时候从 agent 收回到工作流？底稿给了三个信号。第一，追踪显示九成以上的任务走的是同一条路径。第二，成本或延迟的波动大到影响业务。第三，出错集中在模型自由发挥的那几步。

什么时候反过来，从工作流放开到 agent？也是三个信号。规则分支越加越多，还是覆盖不了长尾。大量任务在固定流程里失败，然后转了人工。评估显示，放开某一步的选择权之后质量明显更好，而且错误能被发现和纠正。

演进有一条纪律：只动有数据支持的那一段，其余保持固定，并且像其他变更一样灰度发布。别一听说要收回，就整套重写。

**idea-04 · 规模带来的四个新约束**
系统大了以后，选型还要多考虑四件事。

多租户。每个租户的配额、成本、数据要分开。一个大客户的批量任务，不能把其他人的限流额度吃光。常见做法是按租户分 workspace 或分 key，再配合应用层的排队和公平调度。

平台差异。直接用 Anthropic API，和通过 Amazon Bedrock、Google Cloud Vertex AI、Microsoft Foundry 用，功能上线时间、可用的 beta 功能、配额管理方式都可能不一样。你的设计如果依赖某项新功能，换平台之前先查那个平台有没有。

数据要求。零数据保留，也就是 ZDR 的安排下，一部分需要服务端存状态的功能用不了。所以题干里只要出现合规、数据驻留这样的字眼，先把不满足的选项排掉，再谈别的。

模型分层。不是每一步都要用最强的模型。分类和路由用小模型，难的推理用大模型。但要记住，每多一个模型，就多一套缓存，多一套评估。

还有团队层面的一件事：统一用哪套 agent 运行框架、哪些可复用的模式。标准定下来，追踪字段、权限模型、评估方式才能跨项目通用。每个项目各写一套循环，平台团队就没法统一做可观测性和护栏。

**idea-05 · 多租户，算一笔账**
多租户这一条，我们算个数感受一下。先说清楚，下面是我假设的额度，只为了让你看到问题长什么样。

假设你们组织的限流额度，是每分钟 1,000 次请求。夜里有个大客户把一批历史工单一股脑灌进来，一分钟发了 900 次。剩下一百多个租户呢？只剩 100 次可以分。白天他们正常用，可能还撑得住；到了这个客户跑批量的时候，小客户的工单助手开始大面积返回 429，而他们什么都没做错。

怎么办？给每个租户一个自己的桶，比如每个租户每分钟最多 50 次，再加一个全局的桶卡在 1,000。大客户再怎么灌，也只能用自己那一桶，其他人的额度不会被它吃掉。这就是底稿里说的：按租户分 workspace 或分 key，配合应用层的排队和公平调度。你看，这不是什么高深的东西，只是在选型的时候就把「谁会挤占谁」想清楚。

### 课堂提问 · check

**check-01 · 考考你**
来，先别急着翻笔记。假设你们组的工单助手上线一个月了，统计出来是这样的情况，你先选一个再听我讲。

> **Question.** A support-ticket assistant runs as a fully autonomous agent. A month of traces shows that 94% of tasks follow the same three steps: classify the ticket, fetch the tenant's policy, draft a reply. Cost per task swings widely, and nearly all failures occur in the step where the agent decides which knowledge source to query. What should the team do first?
> A. Keep the agent as is and add a larger token budget so the cost swings stop mattering.
> B. Replace the whole system with a single model call and drop the policy lookup.
> C. Move the common three-step path into a fixed workflow and keep model-driven choice only where traces justify it.
> D. Add more tools to the agent so it has more options in the failing step.

**check-02 · 揭晓**
答案是 C。九成多的任务走同一条路径，这是收回的第一个信号；成本波动大是第二个；失败集中在模型自己选知识源那一步，是第三个。三个信号都指向同一个方向，所以把常见的三步写死成工作流，只在数据支持的地方保留模型的选择权。

A 错在加大力度。预算加大了，波动还在，出错还在，只是账单更贵。B 错在换了个地方出问题：整套换成单次调用，政策查询没了，回复就没有依据，等于把一个问题换成另一个更大的问题。D 错在没对准约束：问题恰恰出在那一步选择太多，你再多加工具，只会让它更容易选错。

你看，四个选项没有一个是荒唐的，每个都像是一个忙起来的人会做的动作。考试就是这样出题的。

### 老师演示 · demo

**demo-01 · 看一组路径统计，一步步推**
我们来真做一遍。先说清楚，下面这些数字是我为了练习假设的，不是哪个真实系统的统计。

假设工单助手这个月处理了 2,000 个任务，追踪按路径分组，是这样：

| 路径 | 任务数 | 平均成本（相对值） | 失败数 |
|---|---|---|---|
| 分类 → 查政策 → 起草 | 1,860 | 1.0 | 22 |
| 分类 → 查政策 → 查订单 → 起草 | 100 | 1.8 | 9 |
| 其他（多次回头查、绕路） | 40 | 6.5 | 24 |

第一步，算占比。1,860 除以 2,000，是 93%。超过九成，这是收回的信号。

第二步，看成本。主路径相对成本是 1.0，而那 40 个绕路的任务是 6.5。它们只占 2% 的任务数，却占了不小的账单：40 乘 6.5 等于 260，主路径是 1,860 乘 1.0 等于 1,860，加上第二条路径 100 乘 1.8 等于 180，总共 2,300，绕路的占了约 11%。成本波动就是它们造成的。

第三步，看失败。总失败 55 个，其中绕路任务占了 24 个，约 44%。再看失败率：主路径 22 除以 1,860，大约 1.2%；绕路是 24 除以 40，高达 60%。

结论怎么写？别写成「改成工作流」四个字就完事。要写得具体：把主路径和带订单的第二条路径固定成工作流，用一个简单的判断决定要不要查订单；绕路这一小部分，不是靠放任 agent 去闯，而是先看这 40 条追踪为什么绕，看是不是确实需要运行时决策。如果抽读下来发现全是政策库缺内容，那就是检索的问题，不是架构的问题。

最后一条，灰度。固定后的工作流先放一小部分流量，和旧的 agent 并排比，成本、失败率、质量三个指标都不退步再放量。

**demo-02 · 反过来：什么时候该放开**
再做一个反方向的，同样是假设的数字。退款流程现在是固定工作流，有 14 条分支。过去三个月，每个月都在加新规则，每次两条左右，可「其他情况」这一类还是占了 18% 的任务，这些任务在固定流程里走不下去，最后转了人工。

这就是放开的第一和第二个信号凑在一起：分支越加越多仍然覆盖不了长尾，大量任务失败后转人工。但别急着把整个退款流程交给 agent。退款这件事涉及钱，不可逆。你更稳妥的做法是只放开「判断这个例外该走哪条处理路径」这一小步，让模型给出建议，退款动作本身继续由固定流程和审批来执行。

放开之前，还要问第三个问题：评估显示放开之后质量真的更好吗？错误能不能被发现？如果你们还没有能发现错误的办法，先别放。

### 你来做 · practice

**practice-01 · 自己写一份判断**
下面这个练习，就是今天的小练习。拿一组你自己设定或你们真实系统里的路径统计，哪怕只有三行也行。

> **任务**：给一组工单助手的路径统计（可以用上面演示里的表，或者你自己造一份并写明是假设的数字），写出该收回还是放开哪一段，并写出依据。
> **交付**：一段不超过八行的判断，写在你的运行手册草稿里。
> **检查**：
> - [ ] 写明了占比的算式，并指出它是否超过「九成以上同一路径」
> - [ ] 至少引用了成本波动、失败集中位置中的一项数据
> - [ ] 只动了一段，其余明确写了「保持固定」
> - [ ] 写了灰度怎么做、看哪三个指标不退步

**practice-02 · 再加一道约束题**
接着做第二个小任务，十分钟内就够。

> **任务**：设想工单助手要服务一家有零数据保留要求的客户，同时还要在另一个云平台上部署。列出你要先核对的三件事。
> **交付**：三行，每行一件事加一句理由。
> **检查**：
> - [ ] 有一条是核对依赖服务端存状态的功能在零数据保留下能不能用
> - [ ] 有一条是核对目标平台上有没有你设计里依赖的那个功能
> - [ ] 有一条跟租户的配额或成本隔离有关

### 常见的坑 · verify

**verify-01 · 把「更智能」当成理由**
这里很多人会卡住：看到选项里写着 agent、自主、动态规划，就觉得更高级，选它。考试里「更高级」从来不是理由。理由只能是路径要到运行时才知道，而且错了能发现。

**verify-02 · 把数据读反**
另一个坑，是看到「成本高」就立刻想收回，看到「质量好」就立刻想放开。别急，要成对看：质量好但成本高三倍，要不要放，取决于业务；放开以后错误能不能被发现，也要看。单一指标下结论，是最容易被题目设陷阱的地方。

**verify-03 · 一次改一整套**
还有一个，是演进的时候想全部推倒重来。底稿的原则很清楚：只动有数据支持的那一段。题目里如果有选项说「全部重写为 X」，先警惕。

**verify-04 · 把成本只看平均**
还有个细节：只看平均成本，会把那 2% 的绕路任务淹掉。看路径的时候，把任务按路径拆开，再看每一类的成本和失败，别只盯一个总数。

### 小结 · wrap

**wrap-01 · 今天就记住这几句**
记住四句话。从最简单的往上加。路径、成本、出错数据，是决定收回还是放开的依据。只动有数据支持的那一段，灰度上线。规模大了，多租户、平台差异、零数据保留、模型分层，这四条都要在选型时过一遍。

如果考试里遇到「该不该用 agent」的题，先在心里问三句：这个流程是不是每次都一样？出了错有没有人或者程序能发现？数据说了什么？三句问完，大半的选项就已经被你排掉了。

**wrap-02 · 明天见**
明天是第 7 天，我们讲上下文。你会发现，上下文窗口大不代表应该塞满：它是预算，不是仓库。我们会把四种管理手段拆开，再看它们和缓存是怎么打架的。你可能会想，今天的内容好像没有太多新名词。对，这一天考的是判断力，不是记忆力。今天辛苦了，去把那份判断写完吧。

## 课后小测

**Q1.** A team's order-processing agent follows an identical seven-step sequence for almost every order. Traces show occasional skipped steps and a cost per order that varies threefold. Which change best addresses both symptoms?
A. Give the agent a stronger model so it skips fewer steps.
B. Convert the fixed sequence into a code-driven workflow, with one model call per step that needs language understanding.
C. Add a second agent to check whether the first agent skipped any steps.
D. Increase the maximum number of agent turns.

- Answer: B
- Explanation: When the steps are the same for nearly every order, the sequence is code, not a decision. A code-driven workflow makes the order fixed, so skipped steps disappear and cost becomes predictable. A stronger model and a checker agent add cost without fixing the cause, and more turns only widens the cost range.
- 解析：几乎每个订单都走同样的七步，说明这个顺序是代码而不是决策。写成工作流后顺序固定，不会跳步，成本也可预测。换更强的模型、加一个检查用的 agent 都是加成本却没动根因，放宽轮数只会让成本区间更大。

**Q2.** A company is considering moving part of a workflow back to an agent. Which two findings from production data best support loosening that step? Select two.
A. Rule branches keep multiplying, and the long tail of cases is still not covered.
B. More than 90% of tasks follow the same path.
C. Many tasks fail inside the fixed flow and are handed to a person.
D. Cost per task has become more predictable over the last month.

- Answer: A, C
- Explanation: Growing rule branches that still miss the long tail, and many fixed-flow failures ending in human handoff, are both signals that a step needs model-driven choice. A common path above 90% and more predictable cost point toward keeping or tightening the workflow.
- 解析：规则分支越加越多仍然覆盖不了长尾，以及固定流程里大量任务失败后转人工，都是该放开某一步的信号。九成以上走同一路径、成本更稳定，说明应该保持甚至收紧工作流。

**Q3.** A design review notes that the architecture depends on a recently released feature of the Claude API. The company also needs to run on a cloud platform and has a zero data retention agreement. What should the team check before committing to the design?
A. Whether the feature is available on the target platform and works under the zero data retention arrangement.
B. Whether the feature has a catchy name in the platform's documentation.
C. Nothing, because every platform releases features at the same time as the Anthropic API.
D. Only whether the model has a larger context window on the target platform.

- Answer: A
- Explanation: Feature availability, beta access and quota management can differ across platforms, and some features that need server-side state are unavailable under zero data retention. B is irrelevant, C is wrong because release timing can differ, and D checks a different constraint than the one at risk.
- 解析：各平台功能上线时间、可用的 beta 功能、配额管理可能不同，需要服务端存状态的功能在零数据保留下也可能用不了，所以要先核对这两件事。B 与问题无关，C 的前提不成立，D 查的是另一条约束。

---

## 今天配套的官方内容

1. **官方教程 · [One request, a workflow, or an agent](https://academy.claude.com/tutorials/one-request-a-workflow-or-an-agent)**（Claude Academy，整节官方标注 10 分钟）
   - 看哪里：「Move to an agent only when you can't」
   - 为什么看：从简单往复杂走的顺序，官方也这么教。
   - 打开方式：点链接到官网看，免费，不登录也能看

2. **视频 · Building more effective AI agents**（Anthropic 官方 YouTube，全长 18:58）
   - 看哪段：6:40–9:30「The evolution of workflows and agents」和「The value of simple agent architectures」
   - 为什么看：两段连着听，三分钟不到，讲的就是“别急着放开”。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/uhJJgc-0iTQ?start=400>，原视频：<https://www.youtube.com/watch?v=uhJJgc-0iTQ&t=400s>
