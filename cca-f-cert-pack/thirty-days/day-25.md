# Day 25 · 关卡 · 六个场景走一遍 + 阶段测试

| 项 | 内容 |
|---|---|
| 所属阶段 | 第 21–25 天 · 上下文、可靠性，然后上场景题 |
| 考纲对应 | 全部五个域；官方 6 个考试场景（抽 4 个）各自主考的域 |
| 学完能做到 | 对六个官方考试场景各说出它主要考哪几个域、最常见的陷阱 |
| 今天的小练习 | 闭卷做阶段测试（15 题，五域按权重出），对答案后标出最弱的两个域；把第 21–25 天的判据收成几句话写进判据卡 |
| 旁白 | 约 3,300 字，一个人讲 15 分钟左右 |
| 素材 | 本包 L12、L13；`STAGE_TESTS.md` 阶段一；`../SYLLABUS_OFFICIAL.md` 第四节 |

---

## 开场 · 开场

### welcome-01 · 欢迎

你好，我是小飞老师。欢迎来到第二十五天。

昨天我们学了场景题的四步法：抓约束，判域，排雷，选最贴；也认了干扰项的四副面孔，加强 prompt 冒充保障、盲目重试、加迭代上限治错病、过度工程。今天是关卡日，前面的东西要拿到一起用一次。

### welcome-02 · 今天做两件大事

今天做两件事。上半段，我带你把官方的六个考试场景逐个走一遍：每个场景主要考哪几个域，最常见的陷阱是什么。下半段，你闭卷做一份阶段测试，十五道题，按五个域的权重出，做完对答案，标出你最弱的两个域。

后面的两次模考是整套六十题。今天这份十五题，是模考之前的一次体检，让你知道接下来的时间该花在哪。

## 讲解 · 六个官方场景，逐个走

### idea-01 · 场景一：客服工单处理 agent

官方的第一个场景，客服工单处理 agent，处理退货和账单争议。它的工具是查客户、查订单、处理退款、转人工。主考三个域：第一域，第二域，第五域。

这个场景里，最常见的陷阱有四个。第一，退款必须先验证身份，有人用 prompt 来保证，正解是 hook 层的前置门槛。第二，工具选错，比如查订单号却去调了查会员资料的工具，根因多半在工具描述太薄，先改描述，别急着上分类器。第三，升级人工，客户明确要人就转，政策空白才转，不看情绪不看自评信心。第四，查询成功但没结果，和访问失败，要分开处理。

### idea-02 · 场景二：用 Claude Code 写代码

第二个场景，用 Claude Code 做代码生成：自定义命令、CLAUDE.md、先出计划还是直接动手。主考第三域，和第五域。

陷阱集中在“放哪”和“强不强制”。CLAUDE.md 是几层拼接，不是覆盖，冲突了没有谁赢。全队要用的配置进版本控制，个人的不进。禁令，比如不准读某些目录，要进权限规则的 deny 或者 hook，写在 CLAUDE.md 里是软约束。改动大、牵涉文件多，用 plan mode；小改动直接做。还有，跨很多目录的同一种文件约定，比如所有测试文件，用 `.claude/rules/` 的路径规则，别复制几十份 CLAUDE.md。

### idea-03 · 场景三：多 agent 研究系统

第三个场景，多 agent 研究系统，一个 coordinator 调度搜索、分析、综合、报告几个 subagent。主考第一域、第二域、第五域。

第一，报告缺了一整块，根因在 coordinator 的任务分解，别怪某个 subagent。第二，subagent 拿不到 parent 的历史，要的路径和前面的结论，必须显式写进派活的说明。第三，通信只经 coordinator，subagent 之间不直连。第四，工具按角色分，别把所有工具都给所有 agent。第五，出错要往上报：哪类、试了什么、部分结果、可选办法，不伪装成空结果，也不整个停掉。第六，综合时结论带出处，分歧摆出来。

### idea-04 · 场景四：开发者生产力工具

第四个场景，开发者生产力：探索陌生代码库，用内置工具加 MCP。主考第二域、第三域，也会碰到第一域。

这里的重点是“探索不要把主对话撑满”。探索交给 subagent，只收总结，关键发现记进 scratchpad 文件，必要时 `/compact`。工具上，要会在内置的读、写、改、搜、跑命令之间选对那一个。MCP 的配置，团队共用的 server 进 `.mcp.json`，密钥用环境变量引用，不明文写进去提交。

### idea-05 · 场景五：Claude Code 接进 CI/CD

第五个场景，Claude Code 接进 CI/CD：自动 code review、生成测试、给 PR 反馈、降低误报。主考第三域和第四域。

陷阱一，流水线里要用 `-p` 非交互运行，不然会卡在等人输入；要程序读结果，用 `--output-format json` 加 `--json-schema`；用 `--max-turns` 和 `--max-budget-usd` 让它自己停下来，只调短超时或者在 prompt 里写“最多试五次”，都是错的。陷阱二，审查要另开独立实例，不要让写代码的会话自己审。陷阱三，误报多，先写明确的判据，报什么、跳过什么，某一类误报特别高就先关掉那一类。陷阱四，新提交后重跑，带上上次的发现，只报新的和没修的。

### idea-06 · 场景六：结构化数据抽取

第六个场景，结构化数据抽取：从非结构化文档里抽出，用 JSON schema 校验。主考第四域和第五域。

陷阱：要保证结构，用工具加 schema，不靠在 prompt 里叮嘱“必须返回合法 JSON”；源文档里可能没有的字段，设成可空，别逼模型编；语法错靠 schema，语义错靠校验加带具体错误的重试，而源文档里没有的信息，重试没用；批处理只给能等的活，在线等的留同步；准确率要按文档类型和字段拆开看，高信心的也要分层抽查。

## 讲解 · 阶段测试怎么做，怎么对答案

### read-01 · 做题的规矩

十五道题，按五个域的权重出，第一域四道，第二、三、四域各三道，第五域两道。全部是匠人自己出的题，不是官方题，题干和选项是英文，和真考一样，解析是中文。

规矩有四条。闭卷，不查资料，不问 AI。掐时间，给自己三十分钟，真考大约一题两分钟，我们按这个节奏。每道题，先走一遍四步，在草稿上写下选的字母，加一句靠哪条约束选的。写不出这句话的，就算蒙对也要标记。最后，做完再看答案，不要做一道看一道。

### read-02 · 怎么对答案，怎么标弱域

对答案，我教你一个顺序。先数每个域错了几道，换成这个域的正确率。再把这个域的正确率，和它的权重放在一起看。同样错两道，错在权重高的第一域，比错在权重低的第五域，影响大。

然后选出最弱的两个域，标出来。这两个域，就是接下来几天补强的对象。回去读哪几天：第一域，是第二天到第七天；第二域，第八天到第十一天；第三域，第十二天到第十五天；第四域，第十六天到第二十天；第五域，第二十一天到第二十三天。

每道错题，再多问一句：我是在四步的哪一步错的？是约束没圈到，域判错了，还是没识破某一副干扰项的面孔？这个答案，比“错了几道”重要得多。

### read-03 · 关于那条参考线

这份测试有一条参考线，百分之七十。这是匠人课程自己设的一个参照，用来帮你判断现在的状态，不是官方的及格线。官方的七百二十是量表分，我们第一天讲过，不能换算成答对的百分比。课程里的测试分数，包括后面考证匠的模考分数，也不能换算成官方的量表分。它们的用处是找出弱点，不是预测成绩。

## 课堂提问 · 考考你

### check-01 · 两道快问

停一下，考你两句。

第一句：官方六个场景里，哪一个主要考第三域和第四域？在这个场景里，“只调短 job 超时”算不算控制花费的正确办法？

是 Claude Code 接进 CI/CD 的场景。不算，要让它自己停下，用 `--max-turns` 和 `--max-budget-usd`。

第二句：多 agent 研究系统的报告缺了一整个维度，每个 subagent 都正常交了活，先查哪里？

先查 coordinator 的任务分解。

## 老师演示 · 我怎么对一份答案

### demo-01 · 对答案的示范

我来演示对答案。假设有一个人，十五题错了五道。第一域四道错了一道，第二域三道错了一道，第三域三道全对，第四域三道错了两道，第五域两道错了一道。

换成正确率：第一域百分之七十五，第二域约百分之六十七，第三域百分之一百，第四域约百分之三十三，第五域百分之五十。最弱的两个域，第四域和第五域。他会先去回看第十六天到第二十天，再回第二十一天到第二十三天。

然后他再看那两道第四域的错题。其中一道，他写的理由是“加强 prompt 更保险”，这就是干扰项第一副面孔，加强 system prompt 冒充保障。另一道，他的约束根本没圈对，把“源文档里可能没有这个信息”看漏了，选了重试。两道错，两种原因，补的办法也不一样。

### demo-02 · 把判据收进卡里

对完答案，我会把这五天的判据，收进自己的卡。我的写法是这样的，你拿去改成自己的话。

上下文是预算，窗口大不等于看得准，关键事实放事实块，探索大代码库交给 subagent。升级看规则，客户要人、政策空白、推进不了，不看情绪。整体准确率盖住局部，要分层抽查。出错要上报，带着类别、试了什么、部分结果，不伪装成空结果。综合带出处，分歧摆出来。场景题四步：抓约束，判域，排雷，选最贴。

## 你来做 · 你来做

### practice-01 · 第一件：闭卷做阶段测试

现在轮到你。第一件事，闭卷做阶段测试。关掉资料，关掉 AI，计时三十分钟。每道题写下字母，加一句靠哪条约束选的。做完再对答案，按我刚才讲的顺序，标出最弱的两个域，写下它们各自的正确率。

### practice-02 · 第二件：关卡回顾，写进判据卡

第二件事，是关卡日的回顾。把第二十一天到第二十五天的判据，收成几句话，写进你自己的判据卡。我给你的起点，就是上面示范里那一段。你用自己的话写，写完读一遍，每一句都要能回答一个问题：遇到什么情况，选哪个，为什么另一个不行。答不上来的句子，就是还没吃透的。

## 常见错误 · 这里很多人会卡住

### verify-01 · 三个常见的坑

最后说三个坑。

第一个，做测试时偷看资料，或者问 AI。那个分数是假的，它骗的是你自己。

第二个，只看总分。总分好看，可能盖着一个很弱的域，要按域拆开看。

第三个，只改错题，不问为什么错。同一种干扰项，换个情境你还会再选一次。要记的是“我在哪一步错”。

## 小结与小测 · 小结与小测

### wrap-01 · 今天就记三句

今天就记三句话。一，六个场景，各有主考的域和常见陷阱，场景一主考一二五，场景二三五，场景三一二五，场景四二三一，场景五三四，场景六四五。二，阶段测试闭卷、掐时间、写下靠哪条约束，对答案按域看正确率，标出最弱的两个。三，课程里的分数只用来找弱点，不能换算成官方量表分。

明天，是第二十六天，模考 A。你要在考证匠的 CCAR-F 模考里，照正式考试的条件做一整套：六十题，一百二十分钟，不查资料，不问 AI。今天先把弱点标好，明天去考场上试一试。明天见。

### 小测（5 题）

> 匠人自己出的题，不是官方题。题干和选项是英文，解析是中文。

**1.** A candidate finishes the 15-question stage test and gets 4 of 4 right in Domain 1, but only 1 of 3 right in Domain 4. What is the most useful next step?

- A. Review the Domain 4 days, and for each wrong item note which step of the four-step method went wrong.
- B. Treat the total score as a prediction of the official scaled score.
- C. Redo the same 15 questions immediately until every one is correct.
- D. Skip Domain 4, because Domain 1 has the highest weight.

答案：A。按域看正确率，找到弱域，再回去补；每道错题问清楚是四步里的哪一步出了错。B 课程分数不能换算成官方量表分；C 马上重做是在记答案；D 第四域权重也是百分之二十，不能放弃。

**2.** Which scenario has Claude Code in a pipeline, automatic code review and reduction of false positives as its main concerns?

- A. Structured data extraction
- B. Customer support resolution agent
- C. Claude Code for CI/CD
- D. Multi-agent research system

答案：C。Claude Code 接进 CI/CD，自动 review，降低误报，主考第三域和第四域。A 是抽取，B 是客服 agent，D 是研究系统。

**3.** In a CI pipeline, a team wants Claude Code to stop by itself if a review run takes too many turns or spends too much. Which approach is correct?

- A. Shorten the job timeout and add "try at most five times" to the prompt.
- B. Add a sentence to REVIEW.md asking the reviewer to be economical.
- C. Use `-p` alone, since non-interactive mode limits cost automatically.
- D. Use `--max-turns` and `--max-budget-usd`.

答案：D。`--max-turns` 管轮数，`--max-budget-usd` 管花费，让 Claude Code 自己停下。A 是靠超时和 prompt 碰运气；B 的 REVIEW.md 只说审什么，不管花费；C 的 `-p` 只是非交互运行，不限制花费。

**4.** In a multi-agent research system, a coordinator delegates a task to a subagent that needs the file paths and conclusions from an earlier stage. What must be done?

- A. Rely on the subagent to read the parent conversation history.
- B. Write the paths and conclusions into the prompt that delegates the task, because the subagent does not inherit the parent's history.
- C. Let the subagent ask another subagent directly for the earlier conclusions.
- D. Give the subagent every tool, so that it can find the information itself.

答案：B。subagent 跑在全新的对话里，拿不到 parent 的历史，要传的路径和前面的结论必须显式写进派活的说明。A 与事实相反；C 通信只经 coordinator，subagent 之间不直连；D 把所有工具都给，既不解决问题，也增加选错的机会。

**5.** The four-step method gives a strong clue about distractors. A stem says an action must never happen, and one option says to state the rule more forcefully in the system prompt. How should that option be treated?

- A. As a probable distractor, because a prompt is probabilistic while a hard requirement needs a deterministic mechanism.
- B. As a strong candidate, since clear instructions always work.
- C. As correct only if combined with a lower temperature.
- D. As irrelevant to the domain being tested.

答案：A。“绝不”是硬要求，要用 hook 或权限规则这类确定性机制。prompt 是概率性的，能提高遵守率，压不到零。B 把概率当成保证；C 降 temperature 不改变这一点；D 这正是第一域可靠性最爱出的干扰项。

---

## 今天配套的官方内容

1. **官方测验 · [Quiz on Agents and Workflows（Building with the Claude API）](https://academy.claude.com/courses/building-with-the-claude-api/quiz-on-agents-and-workflows)**（Claude Academy，整节官方标注 5 分钟）
   - 看哪里：整份测验
   - 为什么做：官方课里的小测，拿来热身。它不是认证考题，错了就回到对应那天补。
   - 打开方式：点链接到官网看，免费；登录免费的 Claude 账号才会保存成绩

2. **视频 · Building headless automation with Claude Code · Code w/ Claude**（Anthropic 官方 YouTube，全长 20:58）
   - 看哪段：全片
   - 为什么看：六个场景里的 CI/CD 和开发者生产力还没底？看这场现场讲解，边看边记它用了哪些控制手段。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/dRsjO-88nBs>，原视频：<https://www.youtube.com/watch?v=dRsjO-88nBs>
