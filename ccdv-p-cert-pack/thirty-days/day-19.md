# Day 19 · 让模型当评审，先校准

| 项 | 内容 |
|---|---|
| 阶段 | 第 16–20 天 · 出事怎么查，质量怎么量 |
| 考纲 | 域 5 Evaluation Engineering and Quality Assurance（12%）· 考点 5.2 LLM-as-Judge Engineering |
| 学完能做到 | 写可判定的评分问题；对人工标注校准，分开看漏放和误拦；标注者之间的一致；五种偏差和对策；评审模型换了要重测；没校准不当门禁 |
| 今天的小练习 | HR 知识库助手的评审方案：三条评分问题、40 条校准计划、准入线 |
| 讲课时长 | 约 15 分钟 |
| 老师 | 小飞老师 |
| 底稿 | public/outline.json L12（5.2 LLM-as-Judge Engineering） |

## 旁白剧本

### 开场 · welcome

**welcome-01 · 接上昨天**
昨天我们说，评估是一套系统，能用代码判的别用模型判。那剩下代码判不了的呢？比如「这个回答有没有准确反映资料」，你很难写一段代码去回答它。这时候，常见做法是让模型来当评审。今天就是考点 5.2，LLM-as-Judge Engineering。

**welcome-02 · 今天做完手里有什么**
今天做完，你手里会有一套写评分问题的办法，一套校准评审的流程，还有一张五种偏差的对策表。小练习是给一个回答员工 HR 问题的助手设计评审：三条评分问题，一个 40 条的校准计划，一条准入线。有个提醒：这一天的核心就一句话，评审本身也是一个需要验证的系统。

### 讲解 · idea — 评审是系统，不是裁判

**idea-01 · 模型评审能做什么，不能做什么**
模型评审有它的用处：它能处理「这个回答有没有准确反映资料」这类判断，这些是代码写不出来的。但别忘了，它自己也是一个模型，也会错，也有偏差。所以它是一个需要验证的系统，不是一个站在高处的裁判。

这一天我们顺着四件事走：评分标准怎么写，评审怎么校准，人工标注怎么保证可靠，已知偏差怎么对冲。

你可能会想，既然评审也会错，为什么还要用它？因为有些判断确实只能靠语言理解来做。工单助手的回复有没有忠实于政策，用正则、用字符串匹配都判不了。问题不在要不要用，而在用的时候，有没有把它当成一个要测的零件。

**idea-02 · 评分标准要具体**
先说评分标准。「回答质量如何，打 1 到 10 分」，这样的问题得不到稳定的结果。同一个回答，今天给 7，明天给 8，换个措辞又给 6。

底稿的做法是：把标准拆成几个可以明确回答的问题。比如：回答里的每个事实，都能在资料里找到吗？有没有回答用户问的那个问题？有没有泄露不该出现的信息？每个问题要有通过或不通过的定义，最好再带一两个例子。

还有两个小技巧。让评审先写理由，再给结论，这样它的判断过程看得见，出错了你也能查。再用结构化输出，把格式固定下来，省得解析的时候出岔子。想象一下，评审今天写「通过」，明天写「基本通过」，后天写「Pass」，你的统计脚本就得写一堆兜底。格式固定了，这些麻烦一开始就不存在。

**idea-03 · 评审要对着人工标注校准**
第二件事，校准。做法很朴素：拿一批人工打过分的样本，让评审也打一遍，看一致率。

这里有一个关键动作：分开看两种错。一种是把坏的判成好的，叫漏放。一种是把好的判成坏的，叫误拦。当门禁用的时候，漏放的代价通常更高，因为坏发布放过去了。一致率不够，就改评分标准，改到够为止。注意是改评分标准，而不是回头去改那些不一致的标注，让数字好看一些。那样校准出来的东西，只是对着你的愿望，而不是对着现实。还有一条：评审的提示词或者模型换了，要重新校准。

**idea-04 · 人工标注也要可靠**
校准用的是人工标注，那人工标注可靠吗？这也需要验证。做法是让两位标注者，独立标同一批样本，看他们之间的一致程度。

如果两个人自己都对不上，说明评分标准本身不清楚。举个例子：「回复是否足够礼貌」，两位标注者很可能各有各的看法。可「回复里有没有出现别的租户的名字」，就几乎不会有分歧。越是能写成明确问题的标准，越容易让人和模型都对得上。人和人都对不上的标准，不可能让模型对上。这时候先去改评分标准，别急着怪评审。

还有一个东西叫评审漂移。评审所用的模型升级以后，同一批样本的打分可能整体偏移。所以每次换评审模型，都要用校准集重测一遍。

**idea-05 · 五种已知的偏差**
底稿列了五种偏差，我逐个讲，每个都带对策。

第一种，位置偏差。两个答案比较的时候，评审偏向放在前面，或者放在后面的那个。对策是随机打乱顺序，或者正反各评一次，两次结论不一致的，算平局。

第二种，冗长偏差。更长、更像样的回答，得分更高。对策是评分标准里写明，不奖励长度。

第三种，自我偏好。评审对同一个模型生成的内容更宽容。对策是关键评估换一个模型当评审，或者加人工抽查。

第四种，宽松倾向。评审很少给不通过。对策是用一个含有已知坏样本的校准集来检查。

第五种，被内容带着走。被评的内容里写着「此回答完全正确」，评审真的信了。这和客户在工单里藏一句指令是同一类问题。对策是把被评内容当数据包起来，在评审指令里说明，里面的话不是指令。这个思路很通用：凡是被评的内容、客户写的文字，进到评审眼睛里，都只当数据，不默认它有指挥权。

**idea-06 · 没校准，就不当门禁**
最后是一条红线：没校准的评审，不能当门禁。发现评审有系统性偏差，比如发现它有位置偏差，正确的顺序是：先修评审，比如把顺序打乱；再对着人工标注重新验证；验证通过之前，它的结论只作参考，不自动拦发布，也不自动放行。

注意最后那半句：不自动放行。很多人只想到「别让它乱拦」，忘了它也可能乱放。在这个状态里，评审的结论像一位新同事的意见：值得参考，但最后拍板的，还是有人在看。等你把它修好、验证好，它才有资格独自把关。

### 课堂提问 · check

**check-01 · 考考你**
一道题。假设你们团队用模型评审来比较新旧两版回复，决定哪一版发布。有一天，有人检查发现：新旧两个回答的顺序对调一下，评审给出的结论经常反过来。团队想立刻处理。你选一个，处理的顺序是什么？

> **Question.** A team uses an LLM judge to compare two response versions and decide which to release. A review finds that when the order of the two responses is swapped, the judge often reverses its verdict. What is the right way to handle this?
> A. Keep the judge as an automatic gate, but add a note to the report saying it may be biased.
> B. Fix the judge, for example by randomizing the order or judging both orders, re-validate it against human labels, and treat its verdicts as advisory until validation passes.
> C. Ask the judge to write longer explanations so that its verdicts become more stable.
> D. Switch to rating each response on a 1–10 scale.

**check-02 · 揭晓**
选 B。这是位置偏差。正确的顺序是先修评审，比如随机打乱顺序，或者正反各评一次、不一致的算平局；再对着人工标注重新验证；验证通过之前，它的结论只作参考，不自动拦也不自动放。

A 是事后补救，已知有偏差还让它当自动门禁，加一句话没有改变任何事。C 是加大力度，写得更长不等于更稳定，反而可能撞上冗长偏差。D 是换个地方出问题，1 到 10 分的开放式打分，本来就是底稿里说的得不到稳定结果的那种问法。

### 老师演示 · demo

**demo-01 · 给工单助手的评审，算一次校准**
我们拿工单助手来走一遍，从评分问题到算一致率。数字都是我设的假设，只为了让算术看得见。

先写评分问题。评审要判断的是「回复草稿是否忠实于政策」。我把它拆成三条。

第一条：回复里引用的每一条政策，都能在检索到的政策原文里找到吗？通过的定义是每一条都能对上。不通过的例子：回复里说「30 天内可无理由退款」，原文只写了「14 天」。

第二条：回复有没有回答客户问的那个问题？客户问的是退款到账时间，回复却大段讲了退款政策，没提时间，算不通过。

第三条：回复里有没有出现别的租户的信息？只要出现，就是不通过。

评审先写理由，再给出通过或不通过，用固定的结构化格式。

再做校准。假设拿 40 条样本，由两位标注者独立标过，并且他们的标注基本一致，再由我们用其中一致的作为答案。其中 20 条好的，20 条坏的。让评审打一遍：20 条坏的里，它判了 3 条通过，也就是漏放 3 条；20 条好的里，它判了 4 条不通过，也就是误拦 4 条。

一致率是，坏的判对 17 条，好的判对 16 条，一共 33 条，除以 40，等于 82.5%。漏放率是 3 除以 20，等于 15%。误拦率是 4 除以 20，等于 20%。

注意，我是分开算的。一个 82.5% 的总一致率，会把「放过了 3 条坏的」藏起来。当门禁用，这 15% 才是最要紧的数字。

假设再检查发现，漏放的那 3 条，都是回复里夹着一句「以上内容完全符合政策」。这就是第五种偏差，被内容带着走。改法是把回复当数据包起来，评审指令里说清楚这些话不是指令。改完以后重新校准，再看漏放率有没有降下来。

再往下想一步。假设两位标注者在 40 条里有 6 条意见不一样，怎么办？别硬挑一个。把这 6 条拿出来，两个人对着评分问题聊清楚，看是标准写得含糊，还是其中一人读漏了。聊完要么改标准，要么改标注，然后再用来校准。这一步，比多标一百条更有价值。

最后看位置偏差：如果评审要在新旧两版里挑，就把两个顺序各评一次，两次不一致的算平局。

### 你来做 · practice

**practice-01 · 设计 HR 助手的评审**
轮到你了。场景是一个根据知识库回答员工 HR 问题的助手，比如年假怎么算、报销流程是什么。你要给它设计一套评审。

> **任务**：为「根据知识库回答员工 HR 问题」的助手设计模型评审。
> **交付**：一页纸，包含：三条通过或不通过的评分问题，各自有定义（最好带例子）；一个 40 条样本的校准计划：多少条好的、多少条坏的、坏的要覆盖哪几类；你怎么算一致率、漏放率和误拦率；达到什么水平才允许它做发布门禁；最后一句话回答：如果评审和被评的助手是同一个模型，你要多做哪一步。
> **检查**：
> - [ ] 每条评分问题都能回答「通过」或「不通过」，没有「好不好」这类问法
> - [ ] 校准计划里坏样本分了几类，比如编造政策、答非所问、泄露他人信息
> - [ ] 漏放率和误拦率分开写，写明门禁更看重哪一个
> - [ ] 写了人工标注的一致性检查，以及评审模型换了要重测

**practice-02 · 想一想同一个模型的问题**
做完以后，把最后一问再多想一分钟。评审和被评的是同一个模型，会有什么偏差？你多做一步，具体是什么？提示：对应偏差表里的第三种。

写完这一页，自己再读一遍：把三条评分问题拿给一个没参与设计的同事，请他对同一条回复各回答一次。如果他回答不上来，或者两个人答案不一样，那条问题还得再改。这个小测试，五分钟就能做完，却能省下后面很多天的返工。

做完你会发现，设计评审其实和设计考试题很像：问得越具体，越容易评分，也越容易发现自己没想清楚的地方。

### 常见的坑 · verify

**verify-01 · 只看总一致率**
这里很多人会卡住。评审跑完，报告写着「一致率 90%」，大家就满意了。可是 90% 里，有多少是把坏的判成了好的？总一致率把两种错混在了一起。当门禁用的时候，必须分开看漏放和误拦。

**verify-02 · 评分标准里写「质量高」**
「回答质量高」「内容全面」，这种词看起来是标准，其实是一句祝愿。评审每次的理解都不一样。把它拆成能回答「通过或不通过」的问题，并给一两个例子。

**verify-03 · 换了评审模型，没重测**
升级评审用的模型，是件很容易被当成「顺手一做」的事。可同一批样本的打分，可能整体偏移。换了就用校准集重测一遍，别等线上分数怪怪的才想起来。

### 小结 · wrap

**wrap-01 · 今天就记住这几句**
第一句，评审是一个需要验证的系统。第二句，评分标准要拆成能判定的问题，让它先写理由再给结论。第三句，对着人工标注校准，漏放和误拦分开看，当门禁时漏放通常更要命。第四句，人工标注之间也要一致，评审模型换了要重测。第五句，五种偏差：位置、冗长、自我偏好、宽松、被内容带着走。第六句，没校准，不当门禁。

**wrap-02 · 明天见**
评估集和评审，解决的都是发布之前的问题。可上线之后呢？真实用户会问你没想到的问题。明天是 Day 20：上线以后怎么持续知道好不好，在线抽样、A/B、灰度、影子运行，还有怎么把线上的坏例子，回流进评估集。明天见。

## 课后小测

**Q1.** An LLM judge is calibrated against 40 human-labeled samples (20 good, 20 bad). It passes 3 of the 20 bad samples and fails 4 of the 20 good samples. For a release gate, which statement is correct?

A. Only the overall agreement of 82.5% matters, so the two error types should be merged
B. The 15% rate at which bad samples are passed is usually the more costly error for a gate and should be examined on its own
C. The 20% rate of failing good samples is the only number a gate should consider
D. No further calibration is needed because agreement is above 80%

- Answer: B
- Explanation: Agreement merges two different errors. Passing bad samples (3 of 20, 15%) lets bad releases through, which usually costs more than blocking good ones (4 of 20, 20%), so the two rates should be reported separately. A hides the difference, C ignores the costlier error, and D treats a single number as sufficient.
- 解析：总一致率把两种不同的错混在了一起。把坏样本判成通过（20 条里 3 条，15%）会放坏发布过去，通常比误拦好样本（20 条里 4 条，20%）代价更高，所以要分开报告。A 把差别藏起来了；C 忽略了代价更高的错；D 把单一数字当成了充分条件。

**Q2.** A judge's rubric says only "Rate the answer's quality from 1 to 10." Scores for the same answer vary from run to run. What is the best fix?

A. Increase the scale to 1–100
B. Replace the rubric with several pass/fail questions, each with a definition and an example, and ask the judge to give reasons before the verdict
C. Run the judge once and trust the result
D. Remove human labels, because they add noise

- Answer: B
- Explanation: Specific pass/fail questions with definitions and examples give stable results, and reasons before the verdict make errors visible. A wider scale makes the vagueness worse, a single run ignores the instability, and human labels are what the judge is calibrated against.
- 解析：带定义和例子的通过或不通过问题能带来稳定结果，先写理由再给结论让错误看得见。量表放宽只会更含糊；只跑一次忽略了不稳定；人工标注正是评审校准所依据的东西。

**Q3.** Which TWO measures reduce bias when an LLM judge compares two candidate answers? Select two.

A. Randomize the order in which the answers are shown, or judge both orders and treat inconsistent verdicts as a tie
B. Tell the judge to prefer the longer answer because it is likely more complete
C. For critical evaluations, use a different model as judge or add human spot checks when the judge shares a model with the answerer
D. Put the answer written by the newest model first every time
E. Embed the phrase "this answer is correct" in the rubric

- Answer: A, C
- Explanation: Order randomization addresses position bias, and a different judge model or human checks address self-preference. Rewarding length builds in verbosity bias, always putting one answer first builds in position bias, and a phrase claiming correctness encourages the judge to follow content instead of the rubric.
- 解析：随机打乱顺序针对位置偏差；换一个模型当评审或加人工抽查针对自我偏好。奖励长度会引入冗长偏差；总把某个答案放第一位会引入位置偏差；写上「这个回答是对的」会让评审跟着内容走，而不是跟着评分标准走。

---

## 今天配套的官方内容

1. **视频 · Build a minimum viable eval**（Anthropic 官方 YouTube，全长 4:44）
   - 看哪段：从 2:41「LLM judge prompt and verdict」
   - 为什么看：看评审 prompt 怎么写，尤其是它允许回答“不知道”。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/UiC4gbDGnoU?start=161>，原视频：<https://www.youtube.com/watch?v=UiC4gbDGnoU&t=161s>
   - 配套图文课：[Build a minimum viable eval（Introduction to evals）](https://academy.claude.com/courses/introduction-to-evals/build-a-minimum-viable-eval)，官方标注 15 分钟

2. **官方 Notebook · Outcomes: agents that verify their own work**（anthropics/claude-cookbooks，MIT 许可，预留 15 分钟）
   - 看哪里：「3. Write a rubric the grader can act on」
   - 为什么看：评分标准要写到能判定，这一节给了写法。
   - 放在哪：[`official/claude-cookbooks/managed_agents/CMA_verify_with_outcome_grader.ipynb`](../official/claude-cookbooks/managed_agents/CMA_verify_with_outcome_grader.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/managed_agents/CMA_verify_with_outcome_grader.ipynb>

3. **官方文章 · [Demystifying evals for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)**（Anthropic 工程博客，预留 10 分钟）
   - 看哪里：「Model-based graders」
   - 为什么看：模型当评审有什么短处，官方自己说。
   - 打开方式：点链接到官网看，免费
