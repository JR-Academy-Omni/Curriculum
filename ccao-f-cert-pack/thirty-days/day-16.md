# Day 16 · 用 Claude 走完一份调研交付物

- **所属段**：第 16–20 天 · 把 Claude 放进工作流
- **对应考点**：Domain 4 · Workflow Design and Integration（18%）· End-to-End Deliverable Workflows
- **学完能做到**：从需求分析、带引用的调研、代码执行做数据分析，到综合成可执行计划，每段留一个人工检查点
- **今天的小练习**：给一个真实问题画出四段流程图，标出每段的检查点和验收标准。材料：你这个月真要交的一份调研或方案；做到四段都有“Claude 做什么、你查什么、怎样算过关”三栏就算完成
- **时长**：约 15 分钟

## 旁白剧本

> 讲者：小飞老师

### 1. 开场 · welcome

欢迎来到第 16 天。前面十五天，我们把“交代任务”“判断输出”“选对能力和上下文”三块练完了，昨天还做了阶段测试。今天开始进 Domain 4，工作流设计与集成，权重 18%，是六个域里排第二的。

前面你练的多是单个动作：写一个 prompt，看一份输出。可工作里的交付物不是一个动作。一份调研报告，要问清需求、查资料、算数据、写结论，一环扣一环。

今天做完，你手里会有一张自己的四段流程图，每一段都标着“谁做什么、在哪里停下来检查”。考场上遇到整条流程的题，你就知道该往哪一段看。

### 2. 讲解 · idea

#### 一份交付物，其实是四段接力

我们拿一个具体的场景讲。你是一家培训公司的运营，老板说：“帮我看看，要不要在下个季度加开一个线上的团队课程。”

这件事丢给 Claude，一句话问“要不要开”，你会得到一篇看起来头头是道的文章。但它能用吗？不一定。

好的做法，是拆成四段。

第一段，需求分析。老板那句话其实很模糊。开课给谁？比什么？看什么指标？你让 Claude 反过来问你，把模糊的要求变成一张清单：目标客户、预算范围、截止日期、老板最在意的三个问题。然后你拿着清单回去跟老板确认一下，这就是第一个检查点。

第二段，调研。你用 research 功能，也就是让 Claude 联网查资料、整理成带来源链接的结论。它给的每个结论后面都带引用，这很好，但引用不等于正确。第二个检查点：你抽几条关键结论，点开原始链接，看原文是不是真这么说。尤其是数字、日期、专有名词。

第三段，数据分析。比如你手里有过去两年的报名表。你让 Claude 在对话里帮你跑代码，算各个课程的报名人数变化、续报率。这叫代码执行，你不用写代码，它在对话里帮你算。第三个检查点：你检查它用的是哪份数据、口径对不对。比如“续报率”是按人算还是按单算，它默认怎么算的，你得问出来。

第四段，综合成可执行计划。把调研和分析合起来，写成一页建议：开不开、什么时候开、谁负责、预算多少。第四个检查点最重。这份计划合不合公司的实际情况，最后拍板的是你和老板，不是 Claude。

#### 为什么每段后面都要停一下

因为错误会往后滚。调研里一个数字抄错了，到了分析里就变成一个错的基准，到了计划里就变成一条错的建议。到那时候你再回头查，已经不知道从哪一步开始歪的了。

所以考试里这类题，答案的方向很固定：在每一段交棒的地方放一个人工检查点，而且检查点要具体。“最后整体看一遍”不算检查点，那是把四个错误混在一起看。

#### 检查点要写“验收标准”

光写“检查调研”太空。验收标准是：做到什么样，你才让它进入下一段。比如调研段的标准可以写成：“每个关键结论至少有一个可点开的来源，我抽查了五条，原文都支持。”分析段可以写成：“用的是最新的报名表，续报率的算法我看过，抽三行手算一致。”写成这样，换个同事来也能照着检查。

#### 每一段，Claude 和你各管什么

我把分工说得再直白一点。Claude 擅长的是：把模糊的话问清楚，把一堆资料读完并归拢，把表格算出来，把零碎的结论写成一页纸。它不擅长的是：知道你们公司上个季度内部拍过什么板，知道老板其实更在意哪个客户，知道哪个数字已经过时了。

这些“它不知道的事”，全在你的脑子里。所以检查点上，你检查的不只是对错，还有“有没有漏掉只有你知道的背景”。比如调研段，Claude 查到的竞品价格很全，可你知道其中一家上个月已经退出市场了。这一条，只有你能补。

#### 一个很实用的小动作

每一段结束，让 Claude 用三行话交棒：这一段我做了什么，依据是什么，有哪些我不确定的地方。你读这三行，比读整篇输出快得多。它说“不确定”的地方，就是你检查的重点。注意，这三行是帮你找重点的，不是替你检查的。查，还是要你自己查。

### 3. 课堂提问 · check

我来问你一个。你让 Claude 做完调研，它给了一份带引用的总结，每条结论后面都有链接。你时间很紧，接下来最该做哪一件事？

A，直接拿去做数据分析。B，让 Claude 再检查一遍自己的总结。C，抽几条关键结论点开原始来源核对。

（停 3 秒）

答案是 C。A 是跳过检查点，错会往后滚。B 看着积极，其实是让同一个来源给自己打分，没有新的信息进来。考场上看到“让 Claude 再检查一遍”，先警惕。C 才是人回到原始来源，这一步别人替不了。

再多说一句我自己很看重的点：这样做，慢吗？一开始会觉得慢，多了四次停顿。可你想想另一种情况，报告交到老板手上，老板问一句“这个数是哪来的”，你答不上来。那一刻的尴尬，比四次停顿贵多了。而且熟了以后，每个检查点只要五分钟左右。

### 4. 老师演示 · demo

我现在在 claude.ai 里做第一段。我发：

> 老板让我评估下个季度要不要加开一个线上团队课程。请先不要给结论。请问我不超过八个问题，把目标客户、预算、截止日期、判断标准问清楚，然后整理成一份需求清单。

Claude 回来问了七个问题，其中一个我没想到：“老板说的‘要不要开’，是看利润还是看品牌影响？”这问得好，我一直没问过老板。

我回答完，它给了一张清单。我把清单发给老板，老板回了一句：“利润为主，但不能亏。”清单就改了一行。这一行，就是检查点救下来的。如果我跳过它，后面三段都是照着“看起来合理”的方向在做。

接着我做第二段。我发：

> 请用 research 查一下国内外线上团队培训课程的常见交付形式和定价思路，每条结论后面附来源。查不到的地方直接说查不到，不要补。

它回了六条结论，每条带链接。我挑了最关键的两条点开。第一条原文确实支持。第二条，它写的是“多数机构采用按人收费”，可原文只是一家机构的做法。我在对话里指出来：“这条只有一个来源，请改写成‘有机构采用’。”它改了。

你看，这一步我没有花多久，但这条概括如果带进计划里，老板问“多数是多少家”，我就答不上来了。

### 5. 你来做 · practice

现在轮到你。拿一个你这个月真要交的东西，调研、方案、复盘都行。

第一步，在纸上或文档里画四个框：需求、调研、分析、计划。

第二步，每个框下面写三行。Claude 做什么；我查什么；怎样算过关。

第三步，特别盯着“我查什么”那一行。要写得具体，比如“抽五条引用点开原文”，不要写“检查一下”。

做对的样子是：任何一个同事拿到你的图，不问你就知道每段该停在哪里。交出来的就是这张图。没有真实任务的话，用开头那个线上课程的例子画也行。

### 6. 这里很多人会卡住 · pitfalls

第一个卡点：觉得有引用就可以信了。引用是线索，不是证明。链接可能存在，但原文说的未必是 Claude 概括的那个意思。检查点就设在这里。

第二个卡点：把检查点全放在最后。很多人最后读一遍，觉得没问题，就交了。可是最后读的人，已经看不出哪个数字是前面哪一步带进来的。考试里“只在最终交付前统一核对”通常不是最好的答案。

第三个卡点：以为数据分析是 Claude 的活，人不用管。代码跑出来的数字是准的，但喂进去的数据和口径是你定的。算得再对，用错了表也白算。

### 7. 小结 · wrap

三句话。一份交付物是四段接力：需求、调研、分析、计划。每段后面放一个具体的人工检查点。错误会往后放大，所以别把检查全堆到最后。

明天我们接着讲，这四段里哪些步骤交给 AI，哪些留给人，有一套四条标准可以用。

你今天画出的这张图，其实已经是一份能交接的流程雏形了。先把它留着，第 19 天做交接说明的时候，你会再用到它。

## 小测

> 题干和选项用英文（考试语言），解析用中文。全部为匠人原创练习题。

**1.** An HR coordinator uses Claude to prepare a report on why employees leave. The workflow is: clarify the request, research industry turnover trends, analyze the company's exit-interview spreadsheet, then draft recommendations. She plans to review only the final recommendations. What is the best improvement?

- A. Ask Claude to rewrite the final recommendations in a more cautious tone.
- B. Add a human checkpoint after each stage, such as confirming the scope and spot-checking sources and calculations.
- C. Upload more exit-interview files so the analysis has more data.
- D. Switch the research stage to a more capable model.

**答案：B**。错误会在阶段之间传递并放大，所以每段交棒处都要有人工检查点。A 只改语气，不影响错误传递。C 增加数据不等于检查口径对不对。D 换模型是看着积极但不对症的动作，没有解决“没人检查”。

**2.** A project manager uses Claude to build a vendor comparison: gather requirements, research three vendors, then draft a recommendation for the steering committee. In the requirements step, Claude lists "must integrate with our payroll system", but the manager is not sure the committee agreed to that requirement. What should she do before moving to the research step?

- A. Move on, because Claude can drop the requirement later if it turns out to be wrong.
- B. Confirm the requirement list with the committee owner, then start the research with the confirmed list.
- C. Ask Claude to research vendors both with and without the requirement and decide at the end.
- D. Let Claude choose whichever requirements produce the shortest vendor list.

**答案：B**。需求是整条流程的起点，后面的调研和推荐都建立在它上面。在需求这一段留检查点，把不确定的那条找对的人确认，比调研做完再返工便宜得多。A 错的需求会一路带到推荐里。C 工作量翻倍，问题也没解决：最后还是要有人确认。D 让结果反过来决定需求，顺序颠倒了。

**3.** A marketing analyst wants Claude to calculate month-over-month signup growth from a spreadsheet and then use the result in a plan. Which checkpoint best fits the analysis stage?

- A. Ask Claude to write the plan before looking at any numbers.
- B. Ask Claude to summarize the analysis in fewer words.
- C. Check which file and which definition of "signup" Claude used, and recompute a few rows by hand.
- D. Wait until the plan is approved and then review the data.

**答案：C**。分析段的风险在输入数据和口径，抽几行手算能验证。A 把顺序反了。B 压缩文字不检查正确性。D 把检查推到后面，错误已经传进计划。

---

## 今天配套的官方内容

1. **官方教程 · [Using Research](https://academy.claude.com/tutorials/using-research)**（Claude Academy，整节官方标注 3 分钟）
   - 看哪里：整段短片
   - 为什么看：调研这一步怎么开、怎么问，三分钟短片跟着做。
   - 打开方式：点链接到官网看，免费，不登录也能看

2. **官方课程 · [Get better results faster（Introduction to Claude Cowork）](https://academy.claude.com/courses/introduction-to-claude-cowork/research-analysis-at-scale)**（Claude Academy，整节官方标注 2 分钟）
   - 看哪里：整节
   - 为什么看：资料一多该怎么交代任务，两分钟读完，接着做今天的交付物。
   - 打开方式：点链接到官网看，免费，不登录也能看
