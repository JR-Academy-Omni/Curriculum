---
day: 4
title: 选模式：workflow、agent、augmented LLM、Skills
segment: 第 1–5 天 · 看清这门考试，开始做架构判断
domain: 1 · Solution Design and Architecture（18%）
durationMin: 15
teacher: 小飞老师
---

# Day 4 · 选模式：workflow、agent、augmented LLM、Skills

- **学完能做到**：按任务的确定性选模式；看出 orchestrator / subagent 拆分在可观测性和错误恢复上的坑。
- **当天小练习**：给 4 个需求各选一种模式；给一个多 agent 方案指出出错时查不到的地方。

## 开场

欢迎回来。昨天我们学会了分工，今天往下走一层：交给 Claude 的那部分，用什么样子搭起来。

这两年大家都爱说 agent，好像不做 agent 就落伍了。我跟你讲，P 的考题恰恰很喜欢考「这里不该用 agent」。选错模式，是架构评审里最常见、也最贵的错误之一。今天我们把四种模式摆在桌上，挨个看它们适合干什么。

## 讲解 · 四种模式一字排开

第一种，augmented LLM，增强的单次调用。一次调用，模型带着检索结果、工具或者记忆，给出一个回答。比如客服问答，查一下知识库，回答一个问题，完事。简单、便宜、好排查。

第二种，workflow，工作流。步骤是你事先定好的，代码控制顺序。比如合同处理：先抽字段，再比对模板，再生成摘要。每一步可能调一次 Claude，但走哪条路是代码说了算。它的好处是可预测，每一步可以单独测试。

第三种，agent。模型自己决定下一步做什么，调哪个工具，什么时候停。适合步骤事先说不清的任务，比如「帮我查清楚这个线上故障的原因」，你没法提前写死要查哪几个日志。代价是不可预测、更贵、更难测试。

第四种，Skills。它不是一种跑法，而是一种打包方式。把一套做某件事的指令、脚本、参考资料打成一个包，agent 需要的时候才加载。比如公司的财报格式规范、品牌写作规范，做成 Skill，平时不占上下文，用到才拿出来。

## 讲解 · 怎么选：看步骤能不能事先写清楚

选模式，最核心的一个问题：这个任务的步骤，能不能事先写清楚？

能写清楚，就用 workflow，甚至单次调用就够。写不清楚，路径要根据中间结果决定，才考虑 agent。

这里很多人会卡住。他们会说：「agent 更灵活啊，万一以后需求变了呢？」灵活是有成本的。agent 每多一轮，就多一次调用、多一份 token、多一个可能出错的点。一个步骤固定的发票处理流程，你用 agent 去做，它今天可能三步做完，明天可能绕到第七步，你根本没法给财务一个稳定的承诺。

还有一个信号：如果需求里反复出现「必须」「每次都要」「按这个顺序」，那就是在告诉你用 workflow。

## 讲解 · 拆成多个 agent 之后，坑在哪

好，有些任务确实复杂，你决定用一个 orchestrator，也就是总调度，下面挂几个 subagent，各干各的。这是 P 很爱考的地方，考的不是怎么拆，而是拆完以后哪里会出问题。

第一个坑，可观测性。subagent 在自己的上下文里干活，只把结论交回来。主 agent 拿到一句「没有发现异常」，可这句话是怎么来的？它查了哪些东西、漏了哪些，如果你没记录 subagent 自己的 trace，出了事你根本查不到。

第二个坑，错误恢复。一个 subagent 中途失败了，orchestrator 知不知道？它会重新派一次，还是把失败当成「没发现问题」往下走？最危险的就是后一种：失败被吞掉，变成了一个看起来正常的结论。

第三个坑，交接丢信息。orchestrator 给 subagent 下任务的时候，只传了一句话，关键约束没传过去。比如「只查过去 24 小时的日志」这个限制没传，subagent 查了一个月，结论全是噪音。

所以审一个多 agent 方案，你要问三句话：每个 subagent 的过程有没有留痕？失败了会不会被当成成功？派任务的时候约束有没有传全？

## 课堂提问

问你一个问题。财务部要每天把 500 张供应商发票的金额、税号、日期抽出来，和采购单比对，对不上的标红给人看。你选哪种模式？

workflow。步骤固定：抽取、比对、标红。每一步可以单独测试，出错能定位到哪一步。用 agent 也能做，但你换来的只有不可预测和更高的成本。

## 老师演示 · 审一个多 agent 方案

我们来看一个方案。一家公司做安全告警分析：orchestrator 收到一条告警，派三个 subagent，一个查网络日志，一个查登录记录，一个查最近的代码部署，最后汇总成一份结论给值班工程师。

看着挺漂亮。我们用三句话审它。

留痕？方案里只记录了 orchestrator 的输入和最终结论。三个 subagent 查了什么、用了什么查询，没记。那值班工程师问「你确定查过登录记录了吗」，没人答得上来。

失败？查网络日志的 subagent 如果超时了，方案里写的是「返回空结果」。空结果到了 orchestrator 那里，就成了「网络日志无异常」。这是最危险的一处，失败被伪装成了正常。

交接？orchestrator 派任务时只传了告警 ID，没传告警时间窗口。subagent 只能自己猜查多久的数据。

三处问题，三个改法：每个 subagent 的查询和结果都写入 trace；失败要返回明确的错误状态，orchestrator 看到错误就在结论里写明「这部分没查成」；派任务时把时间窗口、范围这些约束显式传过去。

## 你来做

课程里有 4 个需求。一，把客服对话按 12 个类别打标签。二，根据用户描述排查一个从没见过的部署失败。三，每周把销售数据生成固定格式的周报。四，所有对外文案都要遵守一份 40 页的品牌写作规范。

每个需求选一种模式，写一句理由。然后看课程里那个多 agent 的方案，用今天的三句话，找出至少两处问题。

做对的标准：第二个需求才适合 agent；第四个需求用到 Skills；多 agent 方案里，你能指出「失败被当成正常」这一处。

## 常见坑

三个坑。

第一，默认 agent。看到 AI 项目就上 agent，步骤明明固定也要让模型自己决定。考题里这种选项通常是干扰项。

第二，把 Skills 当成第四种跑法。Skills 是打包方式，解决的是指令和资料太多、不想一直占上下文的问题。

第三，审多 agent 方案只看分工漂不漂亮，不看出错的时候会发生什么。P 的题，十有八九在问出错的时候。

## 小结与小测

今天四种模式：单次增强调用、workflow、agent、Skills 打包。选模式看步骤能不能事先写清楚。多 agent 方案审三件事：留痕、失败、交接。

明天是 Domain 1 里信息量最大的一天：部署面和 agent 运行时怎么选。数据驻留、合规、运维归属，一个约束就能决定答案。做完小测，休息一下。

### 小测（匠人练习题，非官方真题）

**Q1.** A finance team needs to extract fields from 500 invoices daily, match them against purchase orders, and flag mismatches for review. The steps never change. Which approach fits best?

- A. A fully autonomous agent that decides its own steps.
- B. A workflow with fixed steps, where each step may call Claude and can be tested independently.
- C. A multi-agent system with one subagent per invoice.
- D. A single prompt containing all 500 invoices.

答案：B。解析：步骤固定、要求可预测和可单独测试，用 workflow。agent 只会带来不可预测和更高成本。

**Q2.** In an orchestrator/subagent design, a log-search subagent times out and returns an empty result. The orchestrator reports "no anomalies in network logs." What is the core design flaw?

- A. The subagent uses the wrong model tier.
- B. A failure is indistinguishable from a valid "nothing found" result, so the error is silently absorbed.
- C. The orchestrator should search the logs itself.
- D. The timeout is too short.

答案：B。解析：失败必须返回明确的错误状态，orchestrator 才能在结论里说明这部分没查成。调长超时治标不治本。

**Q3.** A team must apply a 40-page brand writing guide to every external document, but most agent tasks do not involve writing. What is the most context-efficient approach?

- A. Paste the full guide into the system prompt of every request.
- B. Package the guide as a Skill that the agent loads only when a writing task requires it.
- C. Fine-tune a new model on the guide.
- D. Ask users to paste the guide into each conversation.

答案：B。解析：Skill 按需加载，不用的时候不占上下文；全塞进 system prompt 会让每次调用都背着这 40 页。
