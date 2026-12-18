# Day 23 · 出错怎么传，信息从哪来

| 项 | 内容 |
|---|---|
| 所属阶段 | 第 21–25 天 · 上下文、可靠性，然后上场景题 |
| 考纲对应 | 考点 5.3（Implement error propagation strategies across multi-agent systems）、5.6（Preserve information provenance and handle uncertainty in multi-source synthesis） |
| 学完能做到 | 会设计多 agent 里错误的上报：说清楚、带上下文、不装没事也不全停；会在综合多来源时保留出处、标出冲突 |
| 今天的小练习 | 给研究系统设计 subagent 失败时交回的内容；把一段没有出处的综合报告改成带出处和冲突说明的版本 |
| 旁白 | 约 3,300 字，一个人讲 15 分钟左右 |
| 素材 | 本包 L10 ④；L07 错误返回两节；L12 类型 1、类型 6；`../SYLLABUS_OFFICIAL.md` 第五节 Domain 5 |

---

## 开场 · 开场

### welcome-01 · 欢迎

你好，我是小飞老师。欢迎来到第二十三天。

昨天我们讲了升级给人，和人工复审。升级看规则，不看情绪；整体准确率会盖住局部，信心分要用标注样本校准，高信心的也要分层抽查。今天是第五个域的最后一天，讲 5.3 和 5.6。

### welcome-02 · 两件事

今天两件事。一件，多个 agent 配合的时候，下面的 agent 出了错，这个错怎么传给上面的 agent，才不会出事。另一件，综合多个来源写报告的时候，信息从哪来的，怎么保留住，几个来源说得不一样，怎么办。

场景是官方六个场景里的多 agent 研究系统：一个 coordinator，调度搜索、分析、综合、报告几个 subagent。你把这个场景想清楚了，今天的两条考点就都有地方放。

## 讲解 · 出错了怎么往上报

### idea-01 · 先自己消化，消化不了再报

先说一个原则。subagent 遇到暂时性的故障，比如超时、服务暂时不可用，先自己重试。很多问题重试一两次就过了，没必要每次都惊动 coordinator。

重试解决不了，再往上报。这时候报什么，是今天最重要的一个判据。

### idea-02 · 报的时候带上四样东西

上报要带四样：哪一类失败；试了什么；拿到了哪些部分结果；还能怎么办。

为什么要带这么多？因为 coordinator 要做决定。它看到“搜索 subagent 查论文库超时，试了三次，已经拿到前两个来源的内容，另一个备用的数据库可以试”，它就能决定：用备用数据库重新派一次，还是先用已有的两个来源继续。如果只收到一句“failed”，它什么也决定不了，只能瞎猜。

这和我们第九天讲工具报错是一脉相承的：要给 errorCategory，哪一类；isRetryable，值不值得重试；一句人看得懂的说明。往上报，是同一个思路，只是多带了试过什么和部分结果。

### idea-03 · 两个反面做法

考试爱考的，是两个反面做法。

第一个，把失败当成“没查到”返回。搜索 subagent 连不上数据库，却回了一个空列表，coordinator 就以为这个主题真的没有资料，最后的报告里就写了“没有发现相关研究”。这是最危险的一种，错误被伪装成了一个正常的答案，没人知道出过事。

第二个，一个来源挂了，就让整个流程停掉。四路查询，三路都回来了，只因为一路超时，就全部作废重来。这也不对，已经拿到的部分结果还有价值。

要的是中间那条路：说清楚出了什么事，带着部分结果往前走，把缺口标出来。

### idea-04 · “没连上”和“确实没有”

还有一个必须分清的区分，这里很多人会卡住。“没连上”和“连上了，确实没有结果”，是两回事。

没连上，是访问失败，要决定重不重试。连上了，查询成功，但没有匹配，这就是一个正常的答案，空结果本身就是信息，重试只会一直空。比如查一个冷门的签证类别，知识库里确实没有对应规则，工具应当返回“没有匹配的规则”这个结果，不应该把它标成错误。如果错标成错误，模型会以为是抓取失败，反复重试，最后白白转人工。

L12 里还给过一个按类别来分的写法：暂时性的错误，可以重试；输入有误的，改了再试；违反业务政策的，绝不重试，走升级；没权限的，换凭证。你不用把它背成一张表，只要记住这个判断：这个错，重试有救吗？

### idea-05 · 最后的报告怎么写

最后，报告也要诚实。研究系统的最终报告，要标明哪些结论证据足，哪一块因为来源不可用而有缺口。比如“关于第三个主题，因为论文库当时不可用，本报告没有覆盖，建议稍后补查”。这一句话，比一份看起来完整却暗藏缺口的报告，有价值得多。

## 讲解 · 综合多个来源，信息从哪来

### read-01 · 结论和出处，绑在一起走

5.6 讲的是综合。研究系统最后一步，是把多个 subagent 找回来的东西，综合成一份报告。这一步最容易出的问题，是信息的来路丢了。

搜索 subagent 找到了十条，分析 subagent 压成了五条要点，综合 subagent 又压成了三段话。到最后读报告的人看到一句“某项措施使成本降低了 12%”，却不知道这句话是哪个来源说的，原文怎么写的，可不可信。

所以判据是：每一条结论，带着它的出处一起走。我们前一天讲滑动窗口的时候，提过一句，检索结果滑走之前，先把结论和出处记下来，是同一件事。出处不是最后补的脚注，是从最上游就跟着结论一起往下传的。

### read-02 · 来源之间说得不一样怎么办

第二个，冲突。两个来源对同一件事，说法不一样：一个说成本降了 12%，另一个说降了 8%。

最糟的做法，是综合 subagent 悄悄选一个，或者取个平均，报告里只写一个数字。读的人完全不知道这里有分歧。

正确的做法是把分歧摆出来：两个说法各自是什么，各自来自哪里；如果能看出为什么不一样，比如统计范围不同，也一并写上；不能确定谁对，就写“来源之间不一致，需要进一步核实”。该有不确定，就如实有不确定。

我要说一句实话：出处跟着走、冲突要摆出来，这两条没有哪一句官方原文可以逐字背，是我顺着考点的标题和前面讲过的原则，推给你的判据。官方对这条的标题叫“在多来源综合中保留信息出处并处理不确定性”，考题多半会让你判断：一份综合报告，哪种写法保住了出处，哪种写法悄悄吞掉了冲突。你按“结论带出处，分歧摆出来，缺口标出来”这三条去判，不会偏。

### read-03 · 缺了一整块，先查哪

再补一个相关的诊断。研究报告里，缺了一整个维度，比如四个维度里整个少了“学区”。各个 subagent 都正常交了活，没有报错，也没有空结果，综合 subagent 收到的输入里压根没有这块材料。根因先查哪？查 coordinator 的任务分解，它根本没有派这个子任务。别去怪某个 subagent 关键词不好，也别去换一个更强的汇总 agent，它们领到的是同一份残缺的任务。

## 课堂提问 · 考考你

### check-01 · 两道快问

停一下，考你两句。

第一句：搜索 subagent 连不上论文库，返回了一个空列表。coordinator 这样处理对吗？

不对。把失败伪装成了“没查到”。应当上报失败的类别、试了什么、拿到的部分结果、可选的办法。

第二句：两个来源的数字不一致，综合 subagent 取了其中一个写进报告，没提另一个。这样可以吗？

不可以。分歧要摆出来，两个说法各自的出处都要保留。

## 老师演示 · 我怎么设计这份交回的内容

### demo-01 · 搜索 subagent 失败时交回什么

我来演示一下。研究系统要研究“澳洲远程办公政策的变化”，coordinator 派了四个搜索 subagent，分别查政府网站、行业协会报告、新闻、学术论文。学术论文那一路，数据库超时了。

我设计它交回的内容，会用一个固定的结构。失败类别，写“暂时性故障，数据库超时”。试了什么，写“重试三次，间隔递增，全部超时”。部分结果，写“已经取到前两页的八条摘要，附链接”。可选的办法，写“可改用备用的预印本库，或者稍后重试”。这四样，coordinator 拿到就能决定。

### demo-02 · 一段没有出处的报告怎么改

再演示第二件。有一段报告写：“多数雇主在过去两年增加了远程办公安排，成本平均下降一成左右。”这句话没有任何出处。

我改的时候，先回到上游，找每个说法是哪个 subagent 带回来的，原文怎么说的。找到以后，把句子拆开：“来源 A 的调查显示，样本中多数雇主增加了远程安排；来源 B 报告成本下降 12%，来源 C 报告下降 8%，两者统计范围不同。”每个数字后面跟上出处。如果有一块我找不到出处，我就不留这句话，或者明确标成“未能找到来源支持”。

## 你来做 · 你来做

### practice-01 · 第一件：设计失败交回的内容

现在轮到你。第一件事，给研究系统设计 subagent 失败时交回的内容。写出固定结构的四个字段，再各举一个具体的例子。另外加一条：你怎么让 coordinator 区分“访问失败”和“查询成功但结果为空”。

### practice-02 · 第二件：改写一段报告

第二件事，找一段你自己写过的、综合了多个来源的文字，或者随便找一段没有出处的总结，把它改写成带出处和冲突说明的版本。每条结论后面跟上来源，来源不一致的地方摆出来，实在没有出处的地方，标明“未找到来源支持”。改完你会发现，这一段变长了，也变得更可信了。

## 常见错误 · 这里很多人会卡住

### verify-01 · 三个常见的坑

最后说三个坑。

第一个，把失败当成空结果。这是最隐蔽的，报告表面完整，实际有一块根本没查。

第二个，一路挂了全流程停。已经拿到的部分结果被扔掉，浪费了前面所有的工作。

第三个，综合时悄悄选一个数字，不提分歧。读报告的人以为所有来源都一致，其实没有。

## 小结与小测 · 小结与小测

### wrap-01 · 今天就记三句

今天就记三句话。一，subagent 先自己重试，不行再上报，上报带四样：哪类失败、试了什么、部分结果、可选办法；不要伪装成空结果，也不要整个流程停掉。二，没连上要看是否重试，连上了没结果就是答案。三，综合多来源时，结论带出处，分歧摆出来，缺口标出来。

第五个域到这里，六条考点都过完了。明天我们换一个角度：场景题怎么做。六个场景抽四个，题干很长，选项个个看着都对，我教你一套四步的做法。明天见。

### 小测（5 题）

> 匠人自己出的题，不是官方题。题干和选项是英文，解析是中文。

**1.** In a multi-agent research system, a search subagent cannot reach a regulations database. It returns an empty list to the coordinator, which then writes "no relevant regulations found" in the report. What is the core problem?

- A. The subagent should have tried a different search engine automatically.
- B. The failure was disguised as a normal empty result, so the coordinator concluded that nothing exists.
- C. The coordinator should have retried the subagent indefinitely.
- D. The subagent should have stopped the whole workflow immediately.

答案：B。访问失败被伪装成了“没查到”，coordinator 会以为真的没有。要上报失败类别、试了什么、部分结果和可选办法。A 没有依据；C 无限重试没有出路；D 一路挂了就全停，是另一个反面做法。

**2.** A subagent hits a timeout on a lookup. Which behaviour matches good error propagation?

- A. Retry within the subagent first; if that fails, report the failure type, what was tried, any partial results and possible alternatives.
- B. Report the timeout to the coordinator immediately, without retrying.
- C. Silently skip the lookup and continue with the other sources.
- D. Return the single word "failed" so the coordinator can decide.

答案：A。暂时性故障先在 subagent 里自己重试，解决不了再带着四样信息上报。B 一出错就惊动上级；C 悄悄跳过会让缺口无人知道；D 信息太少，coordinator 无法判断。

**3.** A visa-rule lookup tool queries its database successfully for a rare category and finds no matching rule. What should it return?

- A. An error with a retry flag, so the agent tries again.
- B. An escalation request to a person.
- C. A normal result stating that no matching rule was found.
- D. A random similar rule, to avoid an empty answer.

答案：C。查询成功但没有匹配，空结果本身就是答案，不该标成错误。标成错误会让模型反复重试，结果永远一样。A 重试没有用；B 不是升级的情形；D 是编造。

**4.** Two sources give different figures for the same cost reduction: 12% and 8%. The synthesis subagent writes "about 10%" without mentioning either source. Why is this a poor design?

- A. A single rounded figure is always easier to read, so there is no problem.
- B. It should have chosen the larger figure to be safe.
- C. The report hides the disagreement and loses the provenance of both claims, so a reader cannot check or weigh them.
- D. It should have left the figure out of the report altogether.

答案：C。报告把分歧和两个出处都抹掉了，读者没法核对。应当把两个说法各自的出处摆出来，能解释差异就解释，不能就写明来源不一致。A 把可读性放在真实性前面；B 同样是悄悄选了一个；D 把有价值的信息也丢了。

**5.** A research report covers three of four requested dimensions. Every subagent finished normally, none returned an error or an empty result, and the synthesis input contains no material on the missing dimension. Where should the investigation start?

- A. The search subagent's keywords.
- B. The synthesis agent's ability to summarise.
- C. The error handling of every tool.
- D. The coordinator's task decomposition, which may never have created a subtask for the missing dimension.

答案：D。没有报错、没有空结果、输入里压根没有这块材料，说明这一块从没被研究，要查 coordinator 的任务分解。A、B 它们领到的是同样残缺的任务；C 的前提已被排除，没有任何失败发生。

---

## 今天配套的官方内容

1. **官方文章 · [How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system)**（Anthropic 工程博客，预留 10 分钟）
   - 看哪里：「Production reliability and engineering challenges」
   - 为什么看：多 agent 出错会一路放大，官方讲了自己踩过的坑。
   - 打开方式：点链接到官网看，免费

2. **官方文档 · [Citations](https://platform.claude.com/docs/en/build-with-claude/citations)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「How citations work」
   - 为什么看：“信息从哪来”落到接口上就是引用，看返回里带了哪些出处字段。
   - 打开方式：点链接到官网看，免费

3. **官方 Prompt 文件 · citations_agent.md**（anthropics/claude-cookbooks，MIT 许可，预留 10 分钟）
   - 看哪里：整份
   - 为什么看：专门管补引用的 agent prompt，看它怎么限制自己不改原文。
   - 放在哪：[`official/claude-cookbooks/patterns/agents/prompts/citations_agent.md`](../official/claude-cookbooks/patterns/agents/prompts/citations_agent.md)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/patterns/agents/prompts/citations_agent.md>
