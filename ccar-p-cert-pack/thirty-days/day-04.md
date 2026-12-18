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

昨天我们决定了哪些步骤交给 Claude。今天要问的是：交给 Claude 的那几步，是一次调用就能做完，还是要按固定顺序串起来，还是要让它自己边做边决定？这个选择，决定了系统好不好测、好不好排查，也决定了每个月的账单。很多团队上线后遇到的不稳定、查不清、太贵，根子都在这一步选错了。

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

## 讲解 · 一个团队怎么从 agent 退回到 workflow

我讲一个很典型的过程，很多团队都经历过。

一个团队要做合同审核：读合同，提取关键条款，和公司模板比对，生成风险摘要。他们第一版做成了 agent，给它五个工具，让它自己决定先做什么后做什么。演示的时候效果很惊艳。

上线两周，问题来了。同样一份合同，今天跑出来的摘要有八条，明天跑出来只有五条，因为它有时候跳过了比对那一步。法务问：「为什么这次少了？」团队答不上来。成本也比预期高了一倍，因为它有时候会反复读同一部分。

最后他们改成了 workflow：第一步固定提取条款，第二步固定比对模板，第三步生成摘要。每一步还是用 Claude，但顺序是代码定的。结果稳定了，成本降了，哪一步出错也一眼能看出来。

这个故事不是说 agent 不好，而是说：步骤能写清楚的事，交给代码去定顺序，让 Claude 专心把每一步做好。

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

## 老师演示 · 审方案时我会先画一张「出错路线图」

审多 agent 方案的时候，我有一个小习惯：不看它正常怎么跑，先在纸上画它出错的时候怎么跑。

我会假设每个 subagent 各出一次错：超时、返回乱码、权限不够。然后顺着箭头看，这个错误会流到哪里去？是被 orchestrator 接住并报告了，还是被吞掉变成了一句「无异常」？

画完你就会发现，很多方案画得很漂亮，但出错的那条路线是断的，或者干脆没画。这里很多人会卡住，因为评审会上大家都在讨论「它能做什么」，很少有人问「它坏了会怎样」。考试的题，偏偏总是在问后一个问题。所以你练习审方案的时候，就逼自己先画这张出错路线图。

## 你来做

课程里有 4 个需求。一，把客服对话按 12 个类别打标签。二，根据用户描述排查一个从没见过的部署失败。三，每周把销售数据生成固定格式的周报。四，所有对外文案都要遵守一份 40 页的品牌写作规范。

每个需求选一种模式，写一句理由。然后看课程里那个多 agent 的方案，用今天的三句话，找出至少两处问题。

做对的标准：第二个需求才适合 agent；第四个需求用到 Skills；多 agent 方案里，你能指出「失败被当成正常」这一处。

如果你在第二个需求和第三个需求之间犹豫，问自己一句话：我能不能在开工前把每一步写成清单？周报能，排查一个从没见过的故障不能。能写成清单的，就别交给 agent 自己决定。

审多 agent 方案的时候，三句话一句一句问，问到第二句「失败会不会被当成成功」时，多花一点时间。

## 常见坑

三个坑。

第一，默认 agent。看到 AI 项目就上 agent，步骤明明固定也要让模型自己决定。考题里这种选项通常是干扰项。

第二，把 Skills 当成第四种跑法。Skills 是打包方式，解决的是指令和资料太多、不想一直占上下文的问题。

第三，审多 agent 方案只看分工漂不漂亮，不看出错的时候会发生什么。P 的题，十有八九在问出错的时候。

第四个坑，把 orchestrator 设计成什么都管的「大总管」。它既规划又执行又汇总，上下文越堆越多，最后自己也乱了。好的拆分是 orchestrator 只做规划和汇总，具体的脏活交给 subagent，每个 subagent 的任务边界和返回格式都写清楚。你在审方案的时候，如果看到 orchestrator 手里拿着二十个工具，大概率就是这个问题。

另外，别为了「看起来高级」去拆多 agent。一个 agent 能做好的事，拆成三个，只会多出两个交接点、两个可能出错的地方。

## 讲解 · 考场上这类题怎么读

选模式的题，题干里往往有几个信号词，你看到就能大概定方向。

「每次都按同样的顺序」「必须可预测」「需要审计每一步」，指向 workflow。「事先不知道要查哪些」「需要根据中间结果决定下一步」，指向 agent。「规范很长、只在部分任务用到」，指向 Skills。「回答一个问题、查一下资料就够」，指向单次增强调用。

多 agent 的题，问法通常是「这个设计最大的风险是什么」。你就用今天的三句话去套：留痕、失败、交接，哪一个在题干里没有被处理，答案就在那里。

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

---

## 今天配套的官方内容

1. **官方 Notebook · Basic Multi-LLM Workflows**（anthropics/claude-cookbooks，MIT 许可，预留 20 分钟）
   - 看哪里：整份
   - 为什么看：三种 workflow 的最小代码，读完你会发现不少需求到这一步就够了。
   - 放在哪：[`official/claude-cookbooks/patterns/agents/basic_workflows.ipynb`](../official/claude-cookbooks/patterns/agents/basic_workflows.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/patterns/agents/basic_workflows.ipynb>

2. **官方文章 · [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)**（Anthropic 工程博客，预留 10 分钟）
   - 看哪里：「Building blocks, workflows, and agents」
   - 为什么看：今天要选的模式，名字和图都从这里来。
   - 打开方式：点链接到官网看，免费

3. **视频 · Tool, skill, or subagent? Decomposing an agent that outgrew its prompt**（Anthropic 官方 YouTube，全长 45:06）
   - 看哪段：全片
   - 为什么看：一个长胖了的 agent，怎么拆成工具、skill 和 subagent。想看现场取舍就看这场。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/mWvtOHlZM-I>，原视频：<https://www.youtube.com/watch?v=mWvtOHlZM-I>
