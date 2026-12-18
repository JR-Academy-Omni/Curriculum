# Day 24 · 场景题怎么做：6 抽 4 和四步法

| 项 | 内容 |
|---|---|
| 所属阶段 | 第 21–25 天 · 上下文、可靠性，然后上场景题 |
| 考纲对应 | 全部五个域（场景题的答题方法，不对应单一考点）；考试结构：6 个场景抽 4 个 |
| 学完能做到 | 用“抓约束 → 判域 → 排雷 → 选最贴”做场景题；认出过度工程、忽略成本、靠 prompt 保证必须执行这几类干扰项 |
| 今天的小练习 | 用四步法做 3 道场景题，每题写下靠哪条约束选的 |
| 旁白 | 约 3,300 字，一个人讲 15 分钟左右 |
| 素材 | 本包 L11、L12；`../SYLLABUS_OFFICIAL.md` 第四节 |

---

## 开场 · 开场

### welcome-01 · 欢迎

你好，我是小飞老师。欢迎来到第二十四天。

昨天我们讲完了第五个域的最后两条：subagent 出错要说清楚，带着部分结果往上报，不装没事也不全停；综合多个来源，结论要带出处，分歧要摆出来。到这里，五个域、三十条考点，我们全部过了一遍。

### welcome-02 · 从知识转到做题

从今天开始，课的重心变了：今天和明天，教你怎么在考场上把这些知识用出来。

考试考的不是背定义。官方的题型叫场景选择题：先铺一段真实系统的情境，告诉你它在什么规模下、卡在什么问题上、有什么业务约束，然后问你，这里最合适的做法是什么。麻烦在于，好几个选项字面上都是对的，你要选的是最贴合这段情境的那个。

今天，我教你一套固定的流程。考场上你没有机会查资料，闭卷，全程监考，靠的就是脑子里这一套能稳定复现的动作。

## 讲解 · 场景题的结构，和四步法

### idea-01 · 6 抽 4 是什么意思

先把一个说法讲清楚。你听过“6 抽 4”。它的意思是：考试从六个场景的题库里，抽四个场景出到你的卷子上，每个场景挂一组题。它不是说某道题有六个选项。

这六个场景，我们第一天报过，再念一遍。客服工单处理 agent，用 Claude Code 写代码，多 agent 研究系统，开发者生产力工具，Claude Code 接进 CI/CD，结构化数据抽取。每个场景主要考哪几个域，明天逐个过。

### idea-02 · 第一步，抓约束

四步法的名字是：抓约束，判域，排雷，选最贴。

第一步，抓约束。读题干的时候，先别看选项，用笔圈出四类信号。规模，也就是并发量、高峰、数据量。延迟，要不要实时，用户等得起几秒。成本，token 预算，调用频次。合规，涉钱、涉法、涉隐私，要不要人工背书。

题干里每一个具体的数字和形容词，“高峰”“偶尔”“绝对不能”，都是线索，不是废话。同一个技术方案，在“给内部十个人做周报汇总”里是对的，在“给上万人做实时下单助手”里就是错的。所以约束是先于选项存在的一把尺子，别看完选项再回头找。

### idea-03 · 第二步，判域

第二步，判域。这道题主要考五个域里的哪一个？判对了，你才知道该拿哪一套判据。

看关键词。出现单 agent、多 agent、coordinator、loop、升级人工，是第一域。出现退款、转账“必须百分之百不发生”、hook、前置验证，也落在第一域的可靠性这一块。工具选哪个、MCP、参数 schema，是第二域。CLAUDE.md、配置放哪、权限、plan mode、CI，是第三域。输出格式、误报、few-shot、校验重试，是第四域。上下文塞不下、成本、升级、复审、出处，是第五域。

一道题可能横跨两个域，这时候判主域：题干最后问你解决的是什么，就以那个域的判据为主。别在次要的细节上纠结，那常常是出题人埋的烟雾。

### idea-04 · 第三步，排雷

第三步，排雷。不要一上来就找最优，先做减法，删三类明显错的。

一类是事实错，比如“Claude 不支持多 agent”这种硬伤。一类是方向反了，比如用 PostToolUse 去阻止一笔转账，它触发的时候钱已经出去了。一类是反模式，比如拿内容里有没有文字来判断任务完成，把 `tool_choice` 长期钉死成 `any`，把迭代上限当成正常的终止信号。

还有一类，叫张冠李戴：拿别的域的正确做法，来答这道题。题干考的是历史塞不下，选项给你一个“改进 prompt 措辞”，字面没错，答非所问。第二步判对域，就能识破。排雷做完，通常能砍掉一半选项。

### idea-05 · 第四步，选最贴

第四步，选最贴。剩下的选项往往都技术上正确，这时候唯一的裁判，是第一步圈出来的约束。逐个拿去对：这个方案，在题干那个规模、延迟、成本、合规下，是不是最优？

判不下来的时候，问一句官方最爱的原则：先用最简单能解决的方案，只有简单方案顶不住，才加复杂度。这是场景题的万能裁决器。两个方案都对，选更简单的那个，往往就是答案。

## 讲解 · 四副常见的干扰项面孔

### read-01 · 干扰项翻来覆去就这几副脸

干扰项看着千变万化，摊平了看，就那么几副面孔。认得它们，遇到新题也能一眼看出哪个是坑。

第一副，加强 system prompt，来冒充确定性保障。这是最高频的一个。题干要的是“百分之百”“绝对”“必须”，而某个选项是“在 prompt 里写清楚，加一句 always”。几乎都是坑。prompt 是概率性的，能把遵守率推得很高，压不到零次失败。硬要求要的是 hook，要的是代码级的门槛。

第二副，盲目重试。重试只对再来一次有可能成功的错有效。对“查询成功但空结果”，对违反业务政策的错，对源文档里压根没有的信息，重试是白烧 token。看到“重试 N 次”“提高重试上限”，先问一句：这个错，重试有救吗？

第三副，加迭代上限，去治本该查 `stop_reason` 的问题。agent 提前退出，根因是没看 `stop_reason`。调大上限是反方向的药。上限是防失控的安全网，不是正常的终止信号。

第四副，过度工程。不必要地上多 agent，上分类器，换更大的窗口，忽略成本和延迟。读着高级，可题干只要有成本或延迟约束，第一个被排除的，往往就是它。多 agent 比单纯对话多用大约十五倍的 token，不是白来的。

### read-02 · 一条收口的自检

最后给你一条自检的话，每次选完都过一遍：把你选的这一项，和题干那条硬约束对一次，它是正面解决了约束，还是用一个听着合理的手段绕过了约束？绕过的，就是干扰项。

## 课堂提问 · 考考你

### check-01 · 两道快问

停一下，考你两句。

第一句：题干写“绝对不能出现未验证身份就退款”，有个选项是“在 system prompt 里用大写强调必须先验证”。第三步你怎么处理它？

当作雷删掉。这是概率手段冒充硬保障，要选 hook 层的前置门槛。

第二句：题干里有“黑五高峰、延迟吃紧”，有个选项是把所有查询都改成多 agent 编排“更稳”。这个选项要怎么处理？

先怀疑它。多 agent 多用 token，延迟和成本只会更糟，在这条约束下，它是反方向。

## 老师演示 · 我做一道场景题

### demo-01 · 一道题的完整四步

我来演示一次。题干是这样的：一个课程平台的客服 agent，目前是单 agent。开学选课高峰，响应变慢了。另外，客户明确提出退款超过阈值的时候，agent 偶尔会自己处理掉，没有转给人工。团队有四个想法：一，退款工具上加 PreToolUse hook，超过阈值就返回 deny 或者 ask，转人工；二，把查课程信息这种只读的活，保持单 agent 单轮处理；三，在 system prompt 里加一句“超过阈值必须转人工”；四，把所有环节都拆成多 agent，说这样“更专业”。问：该采纳哪些。

第一步，抓约束。两条：开学高峰，延迟吃紧；退款超阈值必须转人工，涉钱，“偶尔漏转”就是当前的 bug。

第二步，判域。单还是多 agent，升级人工，hook，主域是第一域，含可靠性。拿的判据是：由简入繁，高风险动作要确定性门槛。

第三步，排雷。第三个，用 prompt 保证转人工，概率手段，“偶尔”本来就是概率漏下来的部分，删。第四个，在高峰期延迟约束下，反向加复杂度，删。

第四步，选最贴。第一个，hook 在工具执行前触发，把“偶尔”压成“绝不”，直击 bug。第二个，只读小活单 agent 最省，贴延迟约束。所以采纳一和二。

## 你来做 · 你来做

### practice-01 · 三道题，各写下靠哪条约束

现在轮到你。我给你三个短情境，每个情境两个选项，你用四步法，各写下选哪个，靠的是哪条约束，属于哪个域。写不出“靠哪条约束”的，就算蒙对也要标记。

第一题：一个十人团队的内部周报汇总工具，每周跑一次，没有实时要求。选项甲，按主题拆成几个 subagent 各写一块再合并；选项乙，一个 agent 一次读完所有输入，直接写。

第二题：发票抽取，手写收据经常没有 ABN，模型总是给 ABN 编出一个看起来合理的数字。选项甲，在 prompt 里加“没有就不要编”；选项乙，把 ABN 设成可空，从必填里去掉。

第三题：一个汇总 agent，总是在还要继续调工具的时候就提前给出最终回答。选项甲，把迭代上限从十调到三十；选项乙，检查循环有没有按 `stop_reason` 判断，`tool_use` 就继续，`end_turn` 才收尾。

### practice-02 · 对一下答案

答案。第一题选乙。约束是低频、无实时、无风险，简单方案够用，甲是过度工程，主域第一域。第二题选乙。源文档里可能根本没有这个信息，必填字段在逼模型编，设成可空才能让它诚实返回空，主域第四域。第三题选乙。提前退出的根因是没看 `stop_reason`，调大上限是反方向的药，主域第一域。

有一题没做对，先找出是哪一步错的：约束没圈到，域判错了，还是没识破干扰项。

## 常见错误 · 这里很多人会卡住

### verify-01 · 三个常见的坑

最后说三个坑。

第一个，先看选项，再回头找约束。这样你会被最“高级”的那一项吸走。约束是尺子，先于选项。

第二个，选“看起来最全面”的方案。场景题里，最全面的往往是过度工程。

第三个，只记答案，不记理由。你背下“这题选 hook”，换一个情境就不会了。每道题都要写下一句：我靠哪条约束选的。

## 小结与小测 · 小结与小测

### wrap-01 · 今天就记三句

今天就记三句话。一，四步：抓约束，判域，排雷，选最贴。二，干扰项四副脸：加强 prompt 冒充保障，盲目重试，加迭代上限治错病，过度工程。三，判不下来，选更简单的，再把选项和那条硬约束对一次。

明天是第二十五天，也是第五个域的关卡。我们把六个官方场景逐个走一遍，看每个主要考哪几个域，最常见的陷阱是什么，然后你闭卷做一份阶段测试。明天见。

### 小测（5 题）

> 匠人自己出的题，不是官方题。题干和选项是英文，解析是中文。

**1.** In the four-step method for scenario questions, what should be done first when reading the question stem?

- A. Read all the options and eliminate the weakest ones.
- B. Circle the constraints in the stem: scale, latency, cost and compliance.
- C. Pick the most comprehensive architecture and check it against the stem.
- D. Decide which technology the question is really about.

答案：B。先抓约束：规模、延迟、成本、合规。约束是先于选项存在的一把尺子。A 是在没有尺子的情况下做减法；C 容易选中过度工程；D 属于第二步判域。

**2.** A stem says an internal tool is used by ten people and runs once a week with no real-time requirement. One option proposes splitting it into an orchestrator and several worker agents "to be more robust". How should this option be treated?

- A. As the best answer, because multi-agent systems are always more robust.
- B. As correct only if the budget is unlimited.
- C. As neutral; the stem gives no basis to choose.
- D. As likely over-engineering: the constraints allow a simpler solution, and multi-agent designs cost noticeably more tokens.

答案：D。题干里的约束是低频、无实时，简单方案就够；多 agent 约多用十五倍 token，是拿成本和延迟换的。A 的“总是更稳”不成立；B 把成本当成唯一问题；C 忽略了题干已经给了依据。

**3.** A scenario states that refunds above a threshold must never be processed without human approval. Which option fits best?

- A. Add "ALWAYS ask a human for large refunds" in capital letters to the system prompt.
- B. Add three few-shot examples of correct escalations to the system prompt.
- C. Add a PreToolUse hook on the refund tool that denies or asks when the amount exceeds the threshold.
- D. Lower the temperature so that the agent follows the rules more strictly.

答案：C。题干要的是“绝不”，这是硬要求，要用 hook 做确定性门槛。A 和 B 是概率手段，能提高遵守率，压不到零；D 降 temperature 管的是随机性，管不了规则是否被遵守。

**4.** An agent sometimes ends its turn before all required tool calls have been made. The team proposes raising the maximum number of loop iterations from 10 to 30. What is the best assessment?

- A. It treats the wrong cause; the loop should continue on `stop_reason: tool_use` and end on `end_turn`, with the iteration cap kept only as a safety net.
- B. It is the correct fix, because the agent runs out of iterations.
- C. It is correct if the model is switched to a larger context window.
- D. It is incorrect because loops should never have any limits.

答案：A。提前退出的根因是循环没有按 `stop_reason` 判断。迭代上限是防失控的安全网，不是正常的终止信号。B 把症状当成病因；C 的窗口大小与此无关；D 的“不要任何上限”也不对，安全网要保留。

**5.** In a scenario question, two remaining options are both technically correct. What is the best tie-breaker?

- A. Pick the option that uses the most components.
- B. Pick the option that is simpler, provided it still satisfies the constraints in the stem.
- C. Pick the option that mentions the newest feature.
- D. Pick the longer option, since it is usually more complete.

答案：B。官方的原则是先用最简单能解决的方案，简单的顶不住再加复杂度；前提是它仍然满足题干里的约束。A 和 D 都是在用复杂度和长度壮胆，C 与约束无关。

---

## 今天配套的官方内容

1. **官方 Notebook · Creating a Customer Service Agent with Client-Side Tools**（anthropics/claude-cookbooks，MIT 许可，预留 20 分钟）
   - 看哪里：整份
   - 为什么看：场景一的活教材。遮住说明，用四步法自己讲一遍它的架构，再对答案。
   - 放在哪：[`official/claude-cookbooks/tool_use/customer_service_agent.ipynb`](../official/claude-cookbooks/tool_use/customer_service_agent.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/tool_use/customer_service_agent.ipynb>

2. **官方文章 · [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)**（Anthropic 工程博客，预留 10 分钟）
   - 看哪里：「When (and when not) to use agents」
   - 为什么看：场景题最常见的陷阱是方案太重，这一节帮你校准手感。
   - 打开方式：点链接到官网看，免费
