# Day 26 · 评估：golden set 和校准过的 LLM 评审

- 域：4 Eval, Testing, and Debugging（10%）· Evaluation Design
- 学完能做到：建 golden set；在代码检查、LLM 评审、人工之间选；用人工标注校准评审；看过程而不只看答案
- 小练习：建 20 条 golden set，其中 5 条用代码判对错；10 条自己先打分，再算评审模型和你的一致率
- 时长：约 15 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

最后一个域，评估，10%。旧考纲里它不到 3%，现在翻了好几倍。

其实这一路你已经在做评估了：第 13 天跑十次看通过率，第 14 天升级前跑回归，第 17 天改 prompt 重跑全部。今天把这些散的做法收拢成一套。

我先说一句心里话：没有评估，改 prompt 就是凭感觉。凭感觉能撑一阵，撑不了上线。

### 今天做完你手里会有什么

一套 20 条的 golden set，和一个你算出来的评审一致率。

---

## 讲解 · golden set

### 少而精

一批有代表性的输入，配上期望的结果或评判标准，就是 golden set。

来源优先用真实的线上样本，包括出过问题的那些。几十条认真挑选的用例，比几千条随手生成的有用。

---

## 讲解 · 三种打分方式

### 代码、LLM、人

代码检查：能明确判断对错的，格式、字段、精确匹配、有没有调对工具。最便宜、最稳定，能用就优先用。

LLM 评审：需要判断质量的，是不是答到点上、语气合不合适。

人工：标准的最终来源。贵，所以用来建标注、校准评审。

### 校准 LLM 评审

这一条考试特别爱考。

拿一批人工已经打过分的样本，让评审模型也打一遍，看两者一致的比例。不一致，就改评审的提示和评分标准，直到一致率可以接受。

没校准过的评审分数，不能拿来当上线的门槛。

评分标准要具体。「是否包含退款金额和到账时间」比「是否有帮助」可靠得多。这里很多人会卡住：评分标准写得太虚，评审模型只能凭感觉打分，然后你又拿它的感觉去管你的发布。

### 回归、行为、指标

回归测试：每次改 prompt、换模型、改工具，都把整套用例重跑一遍。出过的 bug 要变成用例留在里面。

行为检查：对 agent 来说，光看最终答案不够。还要看过程：调对工具了吗？参数对吗？有没有做不该做的动作？该拒绝的拒绝了吗？

指标跟着业务走：客服场景看「问题有没有解决」，不是看「回答和参考答案有多少词重合」。

---

## 课堂提问

### 你先想一想

一个团队用 LLM 评审给回答质量打分，平均分掉了就拦住发布。一次改 prompt 以后，评审的分数涨了，可人工抽查发现新回答更差了。

第一步该做什么？

### 讲一讲

拿一批样本，对比评审打分和人工标注，修改评审标准，直到两者一致。

评审和人工得出了相反的结论，说明评审量的不是大家在乎的东西。它的分数只有在和人工对齐以后才有意义。换更强的评审模型，不保证标准对齐；提高门槛，是在一把不准的尺子上调刻度；去掉人工抽查，是把唯一可靠的参照扔了。

---

## 老师演示

### 我建一套 golden set

我拿第 20 天那个 CRM 助手。从线上日志里挑 20 条真实提问，包括两条以前出过错的。

每条写期望。其中 8 条能用代码判：该调 get_order 还是 list_orders，订单号参数对不对，输出 JSON 字段齐不齐。这 8 条写成断言。

剩下 12 条要判断质量，比如「回答有没有告诉客户预计送达日期和下一步怎么办」。

我挑其中 10 条，自己先打分，通过还是不通过。再写一个评审提示，评分标准写具体：「回答包含预计送达日期；如果延误，说明原因和客户可以做什么；不编造订单里没有的信息。」让模型也打一遍。

对比：10 条里一致 7 条。不一致的 3 条我细看，发现评审把「语气热情但没给日期」判成了通过。我在标准里加一句「没有给出日期的，一律不通过，无论语气如何」。再跑，一致 9 条。

现在这个评审，我才敢拿它来跑那 12 条，再拿它当回归的一部分。

---

## 动手

### 建你的 golden set

给你的练习应用建 20 条 golden set，每条写明期望结果。至少 5 条用代码就能判断对错，写成断言。

挑 10 条需要判断质量的，你自己先打分。写一个评审提示让模型打分，算一致率。改一次评分标准，再算一次。

看到什么算做对？有代码断言；评分标准里没有「是否有帮助」这种虚词；你有两个一致率，第二个更高，或者你能说清为什么没变。

---

## 常见错误

### 这里很多人会卡住

第一个，没校准就拿评审分数当门槛。

第二个，评分标准写得太虚。

第三个，agent 只看最终答案。工具调对没有、有没有做多余的动作，都要查。

---

## 小结

### 今天带走三句话

golden set 少而精，用真实样本，出过的 bug 留进去。

能用代码判的用代码；要判断质量的用 LLM 评审，但先用人工标注校准，标准写具体。

每次改动都重跑全部；agent 要看过程，不只看答案；指标跟着业务走。

明天是最后一节新课：失败模式诊断。顺便把这一路做的东西串成一个完整的小应用。

---

## 小测

**Q1.** A team's LLM judge scores rise after a prompt change, but human reviewers find the new answers worse. What should the team do first?

- A. Replace the judge with a more capable model.
- B. Raise the release threshold.
- C. Compare the judge's scores with human labels on a sample and revise the judging criteria until they agree.
- D. Remove human review because it disagrees with the automated score.

答案：C。解析：评审和人工结论相反，说明评审没在量大家在乎的东西。只有和人工标注校准后，它的分数才有意义。A 不保证标准对齐；B 在不准的尺子上调刻度；D 扔掉唯一可靠的参照。

**Q2.** Which check is best done with code rather than an LLM judge?

- A. Whether the tone feels empathetic.
- B. Whether the answer is persuasive.
- C. Whether the agent called the correct tool with a valid order ID.
- D. Whether the explanation is easy to understand.

答案：C。解析：工具名、参数格式这类能明确判断对错的，用代码检查最便宜、最稳定。语气、说服力、易懂程度才需要 LLM 评审或人工。

**Q3.** A support agent's evaluation only checks the final reply text. In production, it sometimes issues refunds it should have escalated, while the reply still reads well. What is missing from the evaluation?

- A. Behavioral checks on the steps taken: which tools were called, with what arguments, and whether forbidden actions occurred.
- B. More test cases with the same checks.
- C. A word-overlap score against reference answers.
- D. A faster model.

答案：A。解析：评估 agent 不能只看最终答案，还要检查过程：工具调对没有、参数对不对、有没有做不该做的动作。

---

## 今天配套的官方内容

1. **视频 · Build a minimum viable eval**（Anthropic 官方 YouTube，全长 4:44）
   - 看哪段：全片
   - 为什么看：五十个用例、一个会说“不确定”的评审，golden set 就这么起步。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/UiC4gbDGnoU>，原视频：<https://www.youtube.com/watch?v=UiC4gbDGnoU>
   - 配套图文课：[Build a minimum viable eval（Introduction to evals）](https://academy.claude.com/courses/introduction-to-evals/build-a-minimum-viable-eval)，官方标注 15 分钟

2. **官方 Notebook · Building Evals**（anthropics/claude-cookbooks，MIT 许可，预留 20 分钟）
   - 看哪里：「Eval Grading Methods」「Model-based Grading」
   - 为什么看：代码检查、人工、模型三种打分放在一起，有现成代码。
   - 放在哪：[`official/claude-cookbooks/misc/building_evals.ipynb`](../official/claude-cookbooks/misc/building_evals.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/misc/building_evals.ipynb>
