# Day 15 · 几百万条 trace 怎么看

| 项 | 内容 |
|---|---|
| 阶段 | 第 11–15 天 · 变更、检索和看得见 |
| 考纲 | 域 3 Observability and Production Monitoring（12%）· 考点 3.3 Trace Analysis at Scale |
| 学完能做到 | 读一条 trace 的五个问题；先聚合再下钻；有偏抽样；给失败打标签做排行；对比两个群体 |
| 今天的小练习 | 看一份按版本和停止原因分组的聚合表，找出系统性问题，写下要抽读哪些 trace |
| 讲课时长 | 约 15 分钟 |
| 老师 | 小飞老师 |
| 底稿 | public/outline.json L10（3.3 部分） |

## 旁白剧本

### 开场 · welcome

**welcome-01 · 接上昨天**
昨天你写了三条告警，告警响了，下一步是什么？去看 trace。可是这里有个现实问题：你们的工单助手，一天会产生多少条 trace？几万条、几十万条、几百万条，都有可能。一个人一天读三十条，已经算勤奋了。所以今天讲的是：怎么用人读得过来的功夫，把几百万条 trace 里的问题找出来。这是域 3 的最后一个考点，也是前两天内容的收尾。

**welcome-02 · 今天做完手里有什么**
今天做完，你会拿到一份自己的分析：看着一张聚合表，找出系统性问题在哪，再写下具体要抽读哪些 trace，为什么抽这些。这个本事，是在线上排查里最值钱的一类：不靠运气，靠方法。别慌，我们先学怎么读一条，再学怎么读一百万条。

这一块在考试里常用「情景判断」的形式出现：题目给你一个现象，让你选最合理的分析方式。你只要记住一个思路就行：人读不过来，就先让数据帮你缩小范围；样本不够代表，就让抽样偏向有问题的那边。

### 讲解 · idea — 一条 trace 怎么读

**idea-01 · 五个问题，按顺序问**
拿到一条有问题的 trace，不要从头开始一行一行读。按顺序问五个问题。

第一，哪一轮开始走偏的？从后往前找，找第一个「看起来不对」的模型输出或者工具调用。为什么从后往前？因为最后的错误是结果，往前追，你会碰到第一个出错的那一轮。

第二，那一轮模型看到了什么？把当时的完整输入摆出来：系统提示的版本、历史、工具结果。多数「模型犯傻」，其实是输入里就带着错的或缺的信息。这一点要记牢：先怀疑输入，再怀疑模型。

举个具体点的场景。假设客户问「我这单能退吗」，agent 回答「可以退，30 天内」，可这个客户买的是企业版，政策里写的是另一个期限。你一看回答，会想：模型怎么这么不靠谱。可是你把那一轮的输入摆出来，发现检索回来的片段，是个人版的政策，没有企业版的。模型照着它看到的说，说得一点没错。责任在检索，不在模型。要是你一开始就怪模型，去改提示词，改多少遍也修不好。

第三，工具返回了什么？空结果、报错、超大返回、过期数据，都会把后面带歪。

第四，有没有循环？同一个工具用差不多的参数，被连着调了很多次，是卡住的典型特征。

第五，token 和时间花在哪？一条 40 轮的 trace 里，往往有两三轮占了大半成本。找出那两三轮，优化才有目标。

**idea-02 · 为什么这五个问题能用**
这五个问题，每个都对着我们前几天讲过的东西。第一个问题，靠昨天和前天的字段，能定位到哪一轮。第二个问题，靠提示词版本、工具集版本，还有 Day 12 讲的检索记录，才能把「当时的输入」还原出来。第三个问题，靠工具调用的返回大小和状态。第四个问题，靠工具名加参数。第五个问题，靠 token 和耗时字段。所以我说，埋点是根，今天的分析是树，字段没记，这五个问题就一个也答不了。

我们拿第五个问题多说两句，因为它最容易被忽略。很多人排查只盯着「错在哪」，不看「钱和时间花在哪」。假设一条 40 轮的 trace，总共消耗了 400,000 个输入 token。你一轮一轮看，发现有三轮，每轮都是 80,000，合计 240,000，占了 60%。这三轮恰好都是同一个工具返回了一大坨内容，被原样塞进了上下文。你不需要去优化 40 轮里的每一轮，只修这一个工具的返回大小，成本就能降下一大截。这样的发现，只有把 trace 按轮展开，才看得出来。

### 讲解 · steps — 几百万条 trace 的四种看法

**steps-01 · 先聚合再下钻，抽样要有偏向**
人只能读几十条，所以要靠聚合和抽样。四个办法。

第一个：先聚合，再下钻。按版本、路由、租户、工具、停止原因分组，看分布。找到异常的那一组，再从里面抽样读。不要一上来就在百万条里翻，那是大海捞针。

第二个：抽样要有偏向。出错的、被用户点踩的、耗时或成本在长尾的、评分低的，全量保留。正常的，按比例随机抽。为什么？想象一下，你们有 100 万条 trace，真正有问题的只有 1%，也就是一万条。如果纯随机抽 1000 条，里面只会有大约 10 条问题样本，最需要看的那 1%，就被正常的 99% 淹掉了。有偏向的抽样，是把「值得读的」先留下来。

**steps-02 · 给失败打标签，对比两个群体**
第三个：给 trace 打标签归类。用规则，或者用一个模型，给失败的 trace 归因：检索没命中、工具报错、陷入循环、答非所问。然后统计各类占比。这一下，「读 trace」就变成了「看失败原因排行榜」，修哪个最划算，一目了然。

第四个：对比两个群体。成功的和失败的，新版本和旧版本，差别最大的那个属性，往往就是原因。比如失败的那一群，绝大多数来自同一个租户、同一个工具、同一个版本，那你的调查方向就缩到一个很窄的范围了。

这四个办法不是互相替代的，而是一条流水线。第一步聚合，缩小范围。第二步有偏向地抽样，保证样本里有你要找的东西。第三步打标签，把样本变成排行榜。第四步对比群体，把排行榜里排第一的那一项，继续缩到具体的版本、租户或工具。每一步都在把「一百万条」往「几十条」压，到最后你读的那几十条，是被层层筛选出来的，不是碰运气翻出来的。

### 课堂提问 · check

**check-01 · 考考你**
来一道场景。你们的工单助手每天产生大约一百万条 trace。最近用户点踩的比例慢慢升高，但没有哪次告警被触发。你负责找出原因，时间只够读几十条。自己先选。

> **Question.** A support agent produces about one million traces per day. Thumbs-down feedback has been rising, and you have time to read only a few dozen traces. Which approach is most likely to find the cause?
> A. Group traces by version, route, tenant, tool and stop reason to find the group that differs most, then sample traces from that group, keeping all errors, thumbs-down and long-tail traces
> B. Read the first fifty traces of the day in order
> C. Randomly sample fifty traces uniformly and read them
> D. Wait for customers to complain more specifically

**check-02 · 揭晓**
答案是 A。先聚合，找到异常的那一组，再从组里有偏向地抽样，这是在人力有限的时候，最有效的办法。点踩、出错、长尾的 trace 全量保留，正好是最值得读的那批。

B 是没对准约束，当天最早的五十条没有任何代表性。C 是加大力度，但方向不对：纯随机抽五十条，一万条问题样本里大概只能碰到半条，最需要看的那批被正常样本淹没了。D 是事后补救，更糟：等用户投诉，意味着问题已经伤到了更多人。记住这个套路：先聚合、再下钻、抽样要有偏向。

还有一点值得说：这道题里没有一个选项是「读得更用力」。人力有限的时候，答案从来不是多熬夜多读几条，而是换一种看法。考试里凡是出现数据量大到读不完的题干，选项里「缩小范围再抽样」这一类，基本就是正确方向。

### 老师演示 · demo

**demo-01 · 做一次失败归因，排出排行榜**
我给你演示一遍第三个办法：给失败打标签。场景：工单助手最近一周任务完成率降了。假设我们从低评分和点踩的 trace 里，保留了 1,000 条失败样本，然后按规则加一个模型辅助，给每条打上一个失败原因。下面数字是我设定的假设。

| 失败原因 | 条数 | 占比 |
|---|---|---|
| 检索没命中 | 430 | 43% |
| 答非所问 | 200 | 20% |
| 工具报错 | 220 | 22% |
| 陷入循环 | 150 | 15% |

我们把它按占比排：检索没命中 43%，工具报错 22%，答非所问 20%，陷入循环 15%。四个加起来是 100%。你看，一张表，修哪个最划算就很清楚。修好检索，最多能挽回 43% 的失败；修循环，最多 15%。所以第一个动手的是检索，拿着 Day 12 的定位表，去判断是召回、排序还是新鲜度。

再看一个细节：「陷入循环」只占 15%，是最小的一类，但它很可能是单条 trace 里最贵的一类。一条陷入循环的 trace，可能比正常 trace 多花十几倍的 token。占比和成本，是两个维度。所以排行榜出来以后，最好再加一列「这一类的平均成本」。如果循环那一类，虽然条数少，成本却占了大头，那它的优先级就要往前挪。

接着第四个办法：对比两个群体。在这 430 条「检索没命中」里，我们按租户分组，发现假设有 340 条来自同一个租户，占 79%。再比较这个租户和别的租户，差别最大的属性是：这个租户上个月刚导入了一批新文档。那调查方向就缩到：这批新文档的切分或同步，是不是出了问题。到这一步，你才需要抽读几条具体的 trace：从这 340 条里，读几条，看检索返回了什么，查询词和文档有什么差别。

整个过程里，你读了多少条 trace？可能不到二十条。而你在一百万条里，找到了方向。

最后补一个提醒：打标签的规则本身也要抽查。不管是规则还是模型给失败归因，都会判错。每次抽几十条，对着 trace 看一眼标签对不对，错得多就调规则。标签不准，排行榜就是歪的，你照着歪的榜单去修，修了半天，指标还是不动。

### 你来做 · practice

**practice-01 · 看聚合表，找系统性问题**
轮到你了。下面是一份假设的聚合数据，工单助手最近一天的情况，按版本和结果分组。你的任务是看数据，找出系统性问题，写下你要抽读哪些 trace，以及为什么。

> **任务**：先看按版本分的表，再看按租户分的第二张表，找出系统性问题。
>
> | 版本 | 请求数 | 正常结束 | max_tokens 截断 | 拒绝 | 平均轮数 |
> |---|---|---|---|---|---|
> | v21 | 18,000 | 17,370 | 180 | 450 | 6.1 |
> | v22（灰度） | 2,000 | 1,640 | 20 | 340 | 5.8 |
>
> v22 的 340 次拒绝按租户分：
>
> | 租户 | v22 请求数 | v22 拒绝数 |
> |---|---|---|
> | 租户 A | 1,200 | 330 |
> | 其他租户合计 | 800 | 10 |
>
> **交付**：三五句话的分析，加一份「要抽读的 trace」清单（说明按什么条件抽、抽几类、为什么）。
> **检查**：
> - [ ] 算出了两个版本的拒绝率，并指出哪个版本异常
> - [ ] 指出问题集中在哪个租户，而不是泛泛说「v22 有问题」
> - [ ] 清单里包含有偏向的抽样：v22 的拒绝样本，加一组正常结束的对照
> - [ ] 写明了读这些 trace 时先问五个问题里的哪一个（提示：模型那一轮看到了什么）

**practice-02 · 给自己的系统列一份归因标签**
再做一个小任务。为你们的工单助手，列出你认为失败 trace 最可能的 5 到 6 个归因标签，像我们今天的「检索没命中、工具报错、陷入循环、答非所问」那样。每个标签旁边写一条能自动判断的规则，比如「同一个工具、相近参数连续调用 5 次以上」。规则能自动判断的，就别靠人读。

> **任务**：写一份失败归因标签表。
> **交付**：每个标签一行：名称、自动判断规则、对应的字段。
> **检查**：
> - [ ] 至少有检索没命中、工具报错、陷入循环三类
> - [ ] 每条规则都能从 trace 字段里算出来
> - [ ] 标签之间不重叠，一条失败 trace 只归到一个主要原因

### 常见的坑 · verify

**verify-01 · 纯随机抽样**
这里很多人会卡住。觉得随机最公平，于是随机抽一百条来读，结果一百条全是正常的，得出「系统没问题」的结论。随机抽样适合看整体水平，不适合找问题。找问题要有偏向：出错的、点踩的、长尾的、低分的，全量留着。

**verify-02 · 从头读 trace**
一条 40 轮的 trace，从第一轮读到最后一轮，既慢又容易被无关信息带跑。按五个问题来：先从后往前找第一个不对的那一轮，再摆出那一轮的输入。多数时候，问题就在输入里。

**verify-03 · 只看单条，不看群体**
读了三条 trace，发现都是检索没命中，就断定检索是主要问题。可这三条是怎么挑出来的？如果只是碰巧，可能只是冰山一角。要用聚合先确认，这类失败占多少，集中在哪一群，再下结论。

**verify-04 · 标签打完不检查**
排行榜出来了，直接照着修，这也是个坑。标签是规则或者模型打的，会有错。上线前抽几十条，对着原始 trace 核对一遍，误判率高就先调规则。不然你可能在修一个根本不存在的头号问题。

### 小结 · wrap

**wrap-01 · 今天就记住这几句**
读一条 trace 问五个问题：哪一轮开始走偏，那一轮模型看到了什么，工具返回了什么，有没有循环，token 和时间花在哪。读几百万条要靠方法：先聚合再下钻，抽样要有偏向，出错、点踩、长尾、低分的全量保留；给失败的 trace 打标签，做成失败原因排行榜；对比成功和失败、新版本和旧版本，差别最大的属性往往就是原因。

**wrap-02 · 明天见**
域 3 到这里就讲完了：埋点、监控、分析，三天一条线。明天进入域 4，高级调试和事故响应。第一天的题目是：一切返回 200，结果却悄悄变差。你会学到八层定位法，和五种经典的复合故障。今天学的 trace 分析，会成为明天的主要工具。

## 课后小测

**Q1.** When reading a problematic agent trace, what is the best first step?
A. Read every turn from the beginning in order
B. Work backwards from the end to find the first turn whose output or tool call looks wrong
C. Delete the trace and retry the request
D. Check only the final answer's wording

- Answer: B
- Explanation: Working backwards from the end finds the first turn where things went wrong, and that is where to inspect what the model saw. Reading everything in order is slow and distracting, retrying loses the evidence, and the final wording is only the consequence.
- 解析：从后往前找，能找到第一个出错的那一轮，再去看模型当时看到了什么。从头顺序读又慢又容易被带偏，重试会丢掉证据，最终措辞只是结果。

**Q2.** Which sampling policy is best for analysing quality problems in a high-volume agent service?
A. Keep a uniform random 1% of all traces and discard the rest
B. Keep all traces with errors, thumbs-down feedback, long-tail latency or cost, and low scores, and randomly sample a share of normal traces
C. Keep only traces from the first hour of each day
D. Keep only traces that succeeded

- Answer: B
- Explanation: Problem traces are rare, so uniform random sampling can bury them under normal traces. Keeping all problem traces and sampling normal ones preserves what needs to be read while keeping a baseline. The other options hide the problems or discard them.
- 解析：问题样本本来就少，纯随机抽样会被正常样本淹没。出问题的全量保留、正常的按比例抽，既保住该读的，又有对照基线。其余选项要么丢掉问题样本，要么没有代表性。

**Q3.** The failed traces of an agent are tagged with causes such as retrieval miss, tool error, loop, and off-topic answer. What are the two main benefits of this practice? (Select two.)
A. It turns reading individual traces into a ranking of failure causes by share, so the most worthwhile fix is clear
B. It allows comparing groups, for example whether one tenant or version is overrepresented in a cause
C. It removes the need to record tool call parameters
D. It guarantees that failed requests succeed on retry
E. It replaces the need for evaluation sets

- Answer: A and B
- Explanation: Tagging failures yields a ranking by share and makes group comparison possible, which together point to the most valuable fix. It does not remove the need for instrumentation, does not change retry outcomes, and does not replace evaluation sets.
- 解析：给失败归因打标签，能得到按占比排序的原因排行榜，也能比较不同群体，两者合起来指出最值得修的地方。它不能取代埋点，不会改变重试结果，也不能取代评估集。

---

## 今天配套的官方内容

1. **官方 Notebook · The SRE Incident Response Agent**（anthropics/claude-cookbooks，MIT 许可，预留 20 分钟）
   - 看哪里：整份
   - 为什么看：让 agent 去查一次真实感很强的线上事故，看它先看哪些数据、后看哪些。
   - 打开方式：文件较大，直接在 GitHub 上看：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/claude_agent_sdk/03_The_site_reliability_agent.ipynb>

2. **官方 Notebook · Trace Claude API requests and Managed Agents sessions with OpenTelemetry**（anthropics/claude-cookbooks，MIT 许可，预留 20 分钟）
   - 看哪里：「How to read this span」「How to read a session trace」
   - 为什么看：读一条 trace 的基本功，今天先把单条读顺，再谈聚合。
   - 放在哪：[`official/claude-cookbooks/observability/opentelemetry_tracing.ipynb`](../official/claude-cookbooks/observability/opentelemetry_tracing.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/observability/opentelemetry_tracing.ipynb>
