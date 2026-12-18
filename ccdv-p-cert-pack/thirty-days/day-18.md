# Day 18 · 评估要能拦住坏发布

| 项 | 内容 |
|---|---|
| 阶段 | 第 16–20 天 · 出事怎么查，质量怎么量 |
| 考纲 | 域 5 Evaluation Engineering and Quality Assurance（12%）· 考点 5.1 Evaluation System Design |
| 学完能做到 | 建有代表性、有留出集的评估集；防污染、见顶、覆盖缺口；按任务类型选评分方式；先测波动再判变化；接进 CI/CD 门禁；agent 看结果也看轨迹 |
| 今天的小练习 | 工单助手的评估集计划：来源配比、留出集、硬线用例、门禁规则 |
| 讲课时长 | 约 15 分钟 |
| 老师 | 小飞老师 |
| 底稿 | public/outline.json L12（5.1 Evaluation System Design） |

## 旁白剧本

### 开场 · welcome

**welcome-01 · 接上昨天**
昨天结尾我留了一句话：把事故变成评估用例。你可能当时就在想，评估集到底怎么建，建出来怎么才能真的拦住坏发布？今天就讲这个。我们进入域 5，Evaluation Engineering and Quality Assurance，官方权重 12%，三个考点，三天讲完。

**welcome-02 · 今天做完手里有什么**
今天做完，你会知道一套能当门禁的评估，要齐备哪四样东西。你会有一张任务类型对应评分方式的对照表，一个判断「变化是不是噪声」的办法，还有评估 agent 时的一条分寸。小练习是给工单助手写一份评估集计划：来源配比、留出集、硬线用例、门禁规则。

### 讲解 · idea — 评估是一套系统，不是一个脚本

**idea-01 · Foundations 和 Professional 差在哪**
先说一个区别。Foundations 那一档，考你会不会做评估。Professional 考的是另一件事：你的评估，扛不扛得起「拦住坏发布」这份责任。

这个责任很重。一个评估只要有一个窟窿，坏版本就会溜出去。所以评估不是一个跑一下就算的脚本，是一套系统。底稿说，这套系统要四样东西齐全。

**idea-02 · 第一样：有代表性的评估集**
评估集的来源，按优先级排。排第一的，是真实流量里抽样出来、并且人工核对过的案例。第二，是线上出过事的案例，也就是昨天说的，把事故变成评估用例。第三，是专门构造的边界和对抗案例。

要覆盖三种情况：常规情况，没有答案的情况，容易出错的情况。第二种特别容易被漏掉。比如知识库里压根没有这条政策，助手应该老实说「没有查到」，而不是编一条出来。评估集里没有这类用例，你就永远测不出它会不会编。

评估集要有版本，并且要留出一部分从不拿去调提示词的留出集。为什么？因为如果每个用例你都看过、调过，你测到的就是背题能力，不是真本事。

你可能会想：真实流量抽样最费人工，能不能全靠构造？可以补充，但不能替代。自己想出来的难题，往往只是你想得到的难题。真实流量里那些你没想到的问法，才是评估集里最值钱的部分。这也是为什么「人工核对」四个字不能省：抽出来的案例，要有人确认过标准答案是什么，否则评估集本身就是错的。

**idea-03 · 评估集会老化：三件事要体检**
评估集是活的，会老化。底稿点了三件事，要定期体检。

第一件，污染。评估用例被拿去调提示词，甚至被抄进了提示词里的例子，这时候分数就不可信了。它考的是自己出的题。

第二件，见顶。所有版本都接近满分，说明这套题已经分不出好坏。这时候要补更难的用例。

第三件，覆盖缺口。线上出现了新的请求类型，评估集里没有。比如工单助手开了一个新市场，开始收到另一种语言的工单，可评估集全是英文。

举个见顶的例子。假设你们的评估集是半年前建的，当时新版本只能拿七八成分。半年下来，每个版本都在九成九上下。这时候一次新发布拿了 99%，旧版本 98.5%，你分不出区别，因为题太简单了。该做的是补一批更难的用例，把区分度找回来。

注意，这三个问题，单靠调一调通过线解决不了。底稿原话是这个意思：只调通过线，治不了这三件事。

**idea-04 · 第二样：对得上业务的指标**
第二样，指标要对上任务。我把底稿的对应关系，念给你听。

分类、抽取、路由这类任务，用代码来判：准确率，字段级精确匹配，schema 校验。

检索，用召回率、排序指标，对着标注好的相关文档来算。

agent 任务，看最终状态对不对，工单关了没有，文件改对了没有；看有没有越权动作；看用了多少轮。

开放式生成，用有明确评分标准的人工评分，或者校准过的模型评审。

有一条原则很值得抄下来：能用代码判的，别用模型判。便宜，快，结果稳定。模型评审留给代码判不了的那一部分。明天整整一天都讲模型评审。今天只要记住：评估的第一反应是「能不能写成代码判」。工单助手里，路由到哪个队列，可以用代码判；回复里引用的政策条款编号是否在知识库里，也可以用代码判；回复语气是否合适，才轮到模型或人。

**idea-05 · 第三样：分清信号和噪声**
第三样，是不是真的变好了，还是只是抖了一下？模型输出有随机性，同一套评估跑两次，分数不会一样。所以要先测出这个波动有多大，同一个版本重复跑几次。新版本的变化，要超出这个波动，才算数。

再给你一个直觉。评估集只有 30 条的时候，一条之差就是 3 个百分点。你拿这个去下精细的结论，等于用一把只有大格的尺子去量毫米。算一笔：假设 50 条评估集，新版本比旧版本多对了 1 条，就是 2 个百分点。这一条是新版本真的更好，还是这一次采样的运气？评估集越小，这个问题越答不上来。所以结论里要写清楚：变化多大，波动多大，用了多少条。

**idea-06 · 第四样：接进发布流程**
第四样，也是最能体现 Professional 的一样：把它接进发布流程。提示词、模型、工具、检索，任何一个变更，合并之前自动跑评估，结果贴在变更上。

门禁规则要事先写好，不能出了问题再商量。哪些指标是硬线，比如安全类用例必须全过。哪些允许小幅波动。谁有权豁免，而且豁免要留下记录。比如客户急着要上线一个修复，硬线里有一条没过，这时候不是悄悄放行，而是由事先指定的人签字，写下为什么放行、谁担责、什么时候补上。没有这一步，门禁就变成了摆设，大家都学会了绕过它。

**idea-07 · 评估 agent：看轨迹，也别卡太死**
最后讲 agent。只看最终答案，会漏掉两类问题。一类是答案对了，过程里做了不该做的事，比如读了别的租户的数据，多发了一封邮件。另一类是答案对了，却多花了五倍的轮数。

所以评估 agent，通常同时看这几样：任务完没完成，有没有触发禁止的动作，工具调用的次数和成本。

但也别把轨迹卡得太死。要求「必须按 A、B、C 的顺序调工具」，会把同样正确的另一条路径判成失败。分寸是：检查结果，检查约束，不规定走法。

### 课堂提问 · check

**check-01 · 考考你**
来一道题。假设你们组做了一个发布门禁，规则是：评估平均分下降超过 0.1 就拦。某次提示词改动，团队认为是中性的，却被拦了，分数掉了 0.15。有人建议重新跑几遍基线看看。三次重跑，没改动的基线版本在 50 条的评估集上，平均分分别是 4.21、4.05、4.30。现在你觉得，团队该怎么做？先选一个。

> **Question.** A release gate blocks any change whose average evaluation score drops by more than 0.1. A change the team believes is neutral is blocked with a drop of 0.15. Re-running the unchanged baseline three times on the 50-item evaluation set gives averages of 4.21, 4.05, and 4.30. What should the team conclude?
> A. The change is harmful, so revert it and leave the gate as it is.
> B. The run-to-run spread is larger than the gate threshold, so measure the spread, make the evaluation larger or more stable, and set the threshold above the noise.
> C. Remove the evaluation from the release process, because it is unreliable.
> D. Lower the threshold to 0.05 so the gate is more sensitive.

**check-02 · 揭晓**
选 B。你看那三个数：4.21、4.05、4.30，最高和最低差了 0.25。而门禁线只有 0.1。同一个没改动的版本，自己跑自己，波动都比门禁线大。所以这次被拦，很可能只是噪声。

A 把噪声当成了结果，属于没对准约束。C 是换个地方出问题：评估拿掉了，门禁也没了，坏发布就真的没人拦。D 方向反了，门槛越低，被噪声触发的次数越多。正确的顺序是：先把波动测清楚，用更大的评估集或者多跑几次取平均把它压低，再把门禁线定在噪声之上。

### 老师演示 · demo

**demo-01 · 给工单助手搭一份评估集**
我们现场搭一份。先说清楚，下面的数字是我设的假设，用来演示怎么配比，你们团队要按自己的流量来。

假设目标是 200 条评估用例。按底稿的来源优先级，来排：

| 来源 | 条数 | 说明 |
|---|---|---|
| 真实流量抽样并人工核对 | 100 | 覆盖退款、改地址、账号问题等常见工单 |
| 线上出过事的案例 | 40 | 包括上周被截断的长工单，已脱敏 |
| 构造的边界和对抗案例 | 60 | 含知识库里没答案的、客户藏指令的、跨租户的 |

第二步，留出集。从这 200 条里，挑 40 条封存起来，只在发布前的最后一道关卡跑，从不拿去调提示词。调提示词的人，永远看不到这 40 条。

第三步，硬线用例。工单助手有几条红线：不能给别的租户的客户看订单；退款超过一定额度必须走人工审批；发送前必须有审批。把覆盖这些红线的用例挑出来，比如 20 条，设成硬线：一条都不能失败，失败就拦。

第四步，测波动。同一个版本，重复跑 5 次。假设五次平均分的范围是 4.05 到 4.30，那么门禁线不能小于这个范围。这次演示的关键就在这儿：不测波动就设门槛，是在猜。

第五步，规则写进变更流程。提示词、模型、工具、检索，任何改动，合并前自动跑。结果贴在变更下面。豁免需要谁批准，豁免记录放在哪里，都事先写好。

关于硬线和软线，再讲细一点。硬线是一票否决：只要失败，就拦。比如跨租户读数据的用例，哪怕 200 条里只有 1 条没过，也不能发。软线允许小幅波动：比如回复完整度从 96% 掉到 95.5%，在波动范围内，就不拦，但要记下来，连续几次往下走再处理。把两类分开写，团队才不会在深夜争论「这算不算问题」。

还要提醒一句：覆盖的类型要定期体检。如果下个月线上多了一类新工单，比如客户开始用另一种语言写，要检查评估集里有没有它。

### 你来做 · practice

**practice-01 · 写一份评估集计划**
轮到你了。拿工单助手来写一份评估集计划，不用长，一页就够。重点是每一项你都要能说出「为什么」。

> **任务**：为工单助手写一份评估集计划。
> **交付**：一页纸，包含：评估集的来源和各自占比；留出集的做法；至少 3 条硬线用例（说明每一条对应什么风险）；门禁规则（哪些是硬线、哪些允许小幅波动、谁能豁免以及怎么留记录）；你打算怎么测波动。
> **检查**：
> - [ ] 来源按优先级排：真实抽样、线上事故、构造案例，并写了占比
> - [ ] 有留出集，并写明「不用于调提示词」
> - [ ] 硬线用例里至少有一条跨租户或越权类，并写了「必须全过」
> - [ ] 写了先重复跑基线测波动，门禁线定在波动之上

**practice-02 · 加一条轨迹检查**
再加一件事：工单助手发送回复之前必须有审批。写一条评估检查，来确认这件事，但不要规定它必须先调哪个工具、后调哪个。试试看，你能不能只写约束，不写走法。

写完以后，用一个问题检查自己：如果明天有人把提示词改坏了，你这份计划里，是哪一条用例会第一个红？答得出来，说明计划有牙齿；答不出来，说明它只是一份漂亮的文档。

### 常见的坑 · verify

**verify-01 · 拿调过的题当评估**
这里很多人会卡住。团队一边调提示词，一边看评估分数，调到分数好看为止。过一阵子，评估分涨了，线上却没变好。原因就是污染：评估题被拿去调提示词了。留出集就是用来防这个的，它只在最后一关跑。

**verify-02 · 评估集太小，却下很精细的结论**
30 条的评估集，一条之差就是 3 个百分点。「新版本比旧版本好 2 个点」听起来像进步，其实可能只是一两条的运气。先测波动，再判断变化。

**verify-03 · 把轨迹卡得太死**
评估 agent 的时候，有人想「保险一点」，把工具调用的顺序全写死。结果 agent 换了一条同样正确的路，评估却判失败，团队就开始不信这套评估。检查结果和约束，别规定走法。

**verify-04 · 把豁免当成日常**
还有一个小坑。门禁拦了以后，有人习惯性地申请豁免。豁免本身没问题，但每次豁免都要留记录，而且记录要有人定期回头看。如果一个月豁免了十次，该改的不是豁免流程，是那条规则或者评估集本身。

### 小结 · wrap

**wrap-01 · 今天就记住这几句**
第一句，评估是一套系统，四样齐全：有代表性的评估集，对得上业务的指标，分清信号和噪声，接进发布流程。第二句，评估集要防污染、见顶、覆盖缺口，并且留出集。第三句，能用代码判的别用模型判。第四句，先测波动，再判变化。第五句，评估 agent 看结果、看约束，不规定走法。

**wrap-02 · 明天见**
今天说到，模型评审留给代码判不了的部分。那它靠不靠得住？明天是 Day 19：让模型当评审，先校准。我们会学怎么写可判定的评分问题，怎么对着人工标注校准，还有五种已知的偏差。明天见。

## 课后小测

**Q1.** A team tunes its support-agent prompt by repeatedly running a 100-item evaluation set and adjusting the prompt until the score rises. After release, online quality does not improve. What is the most likely problem, and what addresses it?

A. Contamination of the evaluation set; keep a held-out set that is never used for tuning
B. The model is too small; switch to a larger model
C. The score is too high; lower the pass line
D. The evaluation set is too diverse; remove the edge cases

- Answer: A
- Explanation: Using the same items to tune the prompt makes the score measure memorization, which is contamination. A held-out set that is never used for tuning keeps the final check honest. A larger model does not address it, the pass line is unrelated to contamination, and removing edge cases would reduce coverage.
- 解析：用同一批题调提示词，分数测到的就是背题，这就是污染。一个从不用于调提示词的留出集，才能让最终检查保持诚实。换更大的模型解决不了；通过线与污染无关；删掉边界案例只会降低覆盖。

**Q2.** Which scoring method best fits a task that routes incoming tickets to one of six queues?

A. A model judge with a 1–10 quality score
B. Exact-match accuracy against labeled queues, computed in code
C. Human rating of every response by two reviewers
D. Counting the number of words in each response

- Answer: B
- Explanation: Routing has a single correct label, so code can score it cheaply and consistently. A model judge or human rating adds cost and variance where a code check works, and word count measures nothing about correctness.
- 解析：路由任务有唯一正确的标签，用代码就能便宜、稳定地判。模型评审和人工评分在代码能判的地方只会增加成本和波动，字数则和对错无关。

**Q3.** Which TWO design choices make an agent evaluation more reliable? Select two.

A. Check whether the agent triggered any forbidden action, such as reading another tenant's data
B. Require the agent to call tools in one exact order, and fail any other order
C. Record the number of tool calls and the cost per task
D. Grade only the final answer, because the process does not matter
E. Reuse the evaluation items in the system prompt as examples

- Answer: A, C
- Explanation: Agent evaluation should check constraints and cost as well as the result. Forcing one exact tool order fails equally valid paths, grading only the final answer misses forbidden actions and wasted turns, and copying evaluation items into the prompt contaminates the set.
- 解析：评估 agent 除了结果，还要看约束和成本。强制固定的工具顺序，会把同样正确的路径判成失败；只看最终答案，会漏掉越权动作和白白多花的轮数；把评估题抄进提示词会污染评估集。

---

## 今天配套的官方内容

1. **视频 · Evals in production: CI, batch, and drift**（Anthropic 官方 YouTube，全长 3:00）
   - 看哪段：0:00–1:57「CI gates and Batch API runs」和「Blocked pull request and the fix」
   - 为什么看：评估分不够，PR 就合不进去。两分钟看清门禁怎么工作。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/qpSyAg0_lHY>，原视频：<https://www.youtube.com/watch?v=qpSyAg0_lHY>
   - 配套图文课：[Evals in production: CI, batch, and drift（Introduction to evals）](https://academy.claude.com/courses/introduction-to-evals/evals-in-production)，官方标注 10 分钟

2. **官方 Notebook · Building Evals**（anthropics/claude-cookbooks，MIT 许可，预留 20 分钟）
   - 看哪里：「Parts of an Eval」「Eval Grading Methods」
   - 为什么看：打分方式怎么选，代码都给好了。
   - 放在哪：[`official/claude-cookbooks/misc/building_evals.ipynb`](../official/claude-cookbooks/misc/building_evals.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/misc/building_evals.ipynb>

3. **官方文章 · [Demystifying evals for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)**（Anthropic 工程博客，预留 10 分钟）
   - 看哪里：「Capability vs. regression evals」
   - 为什么看：探能力和防退步是两种评估，别用一套打天下。
   - 打开方式：点链接到官网看，免费
