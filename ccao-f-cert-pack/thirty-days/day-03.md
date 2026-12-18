# Day 03 · 大活拆小步，每步设检查点

- **所属段**：第 1–5 天 · 起步 & 把任务交代清楚
- **对应考点**：Domain 1 · Task Definition and Prompting（15%）· Task Decomposition and Sequencing
- **学完能做到**：把一份太大的交付物拆成几步 prompt、追问或 Project 流程，知道检查点放在哪、不同任务换不同问法
- **今天的小练习**：把一份季度汇报拆成 4–5 步，每步写清输入、输出和你要检查什么。做到什么算完成：一张四到五行的小表，每一行有“这一步给 Claude 什么、拿回什么、我看哪里”，并且标出哪一步是最贵的检查点。
- **时长**：约 15 分钟

## 旁白剧本

> 讲者：小飞老师

### 1. 开场 · welcome

昨天你学会了把一句话 prompt 补成六样齐全的版本。今天要解决另一个很常见的问题：任务本身太大。

你一定遇到过。让 Claude 一口气写一份完整的方案，结果每一部分都有，每一部分都浅，读完你不知道该从哪里改起。

今天做完，你手里会有一张自己的拆分表：一份真实的大交付物，被你切成四五步，每一步都写着要检查什么。以后再碰到大活，你不会再从头到尾赌一把。

### 2. 讲解 · idea

#### 一口气写完，为什么会浅

我们先想一下 Claude 是怎么干活的。你让它写三十页的东西，它得在一次回答里同时决定结构、内容、详略、前后呼应。每一块能分到的“注意力”就很有限。

更麻烦的是，你没有中途干预的机会。它从第一页写到第三十页，方向一旦偏了，你要到最后才发现。

我给你打个比方。你请一位新来的同事做季度汇报，你会说“做完发我”，然后三天后收到一份三十页的文件，发现方向全错了吗？不会。你会先让他拿大纲来看一眼，对了再往下写。给 Claude 派活，也是这个道理。

#### 拆开，每一步都能检查

拆分的办法很朴素，三步：

先让它列大纲，你确认结构。大纲错了，在这一步改只要一分钟。

再一个章节一个章节写。每写完一章，你看一眼方向对不对，再往下。

最后让它通读全文，找前后矛盾的地方、重复的地方、数字对不上的地方。

这里最关键的是“检查点”。检查点不是随便停一下，而是你在那个位置要看什么，要先想好。比如大纲这一步，我看的是“有没有漏掉领导最关心的那一块”。每章写完，我看的是“数字是不是来自我给的材料”。

#### 检查点放在哪

我给你一个判断办法：出错成本最高、又最早能发现的地方，放检查点。

季度汇报里，最早能发现问题的地方是结构。结构错了，后面全白写。所以大纲是第一个检查点。第二个是数据部分，因为数字错了，是要对外说的。最后的通读，是第三个。

交付物越大、出错越贵，越应该多设检查点。反过来，一封三句话的邮件，没必要拆，拆了反而折腾。这是考场上常见的取舍：题目会给你“一步到位”和“分步加检查点”两个选项，看交付物的大小和出错的代价来选。

#### 不同的任务，换不同的问法

拆步骤之外，还有一件事：任务类型不同，问法也不同。

创意类的，让它一次给多个方向，你来挑。比如活动的主题，让它给你五个，你选两个往下写。

分析类的，让它先列出依据，再下结论。顺序别反了，先结论后找依据，它很容易为结论去凑。

要按固定样式写的，给它一两个范例。你们公司周报是什么样，贴一份上周的。

要准确引用材料的，让它标出每句话出自材料的哪一段。这样你核对的时候，直接去那一段看就行。

#### 步骤也可以放进 Project

如果这件事你每个季度都要做，拆好的步骤可以固定下来，放进一个 Project 里，把指令和资料配好。这个我们在后面的课里专门讲，今天你只要知道：拆分不是一次性的技巧，是可以变成你固定工作流程的东西。

### 3. 课堂提问 · check

出一道题。一位项目经理要让 Claude 帮忙写一份给客户的项目复盘，大概二十页，涉及三个月的数据。她打算一次性把所有资料贴进去，说“写完整的复盘”。更合适的做法是哪一种？

A，一次性发出去，写得不好再逐段修改。B，先让 Claude 列出复盘的结构，她确认后再分章节写，最后让它通读找矛盾。C，让 Claude 用最强的模型一次性写完。D，让 Claude 写完后自己评分，低于八分就重写。

（停 3 秒）

答案是 B。交付物大、对外、出错贵，分步加检查点最对症。A 是把检查推到了最后，错了就是整篇重来。C 换模型改变不了“没有中途检查”这个结构问题。D 让它自己给自己打分，没有一个外部的检查点。

认题的办法：看到“一次性”“自己评分”“自己重写”，先问一句，这里有没有我这个人在中间看一眼的位置。没有的，大多不是答案。

### 4. 老师演示 · demo

我现场拆一个。假设我是公司的运营负责人，要做一份季度汇报，给老板和各部门负责人看。

我不直接说“写季度汇报”。我先发：

> 我要做一份季度汇报，读者是老板和三位部门负责人，他们最关心增长和成本。我会给你本季度的数据表和三条重点事项。先不要写正文，请只给我一份大纲：每个部分一句话说明要讲什么，并说明你打算用我给的哪些材料。

Claude 回了一份五个部分的大纲。我看的第一件事：成本有没有单独成一块？有。第二件：有没有一部分是“下季度计划”？没有。我追问一句：“老板会问下一步，请补上下季度计划这一部分。”

大纲定下来了，我再发：

> 现在只写第二部分“增长数据”。只用我附的数据表。每个数字后面标出它在表里的哪一行。

它写完了，我看的是：每个数字有没有标行号，我随手抽三个去表里对。对上了，我才往下一部分走。

整个过程，我停了三次。每一次停，都是在最便宜的时候发现问题。

### 5. 你来做 · practice

好，今天的练习。材料就用你自己工作里的一份大交付物。没有季度汇报，就用你最近做过或要做的最大的那份文件：方案、复盘、调研报告都行。

第一步，写下这份交付物最后长什么样：给谁看，大概多长。

第二步，把它拆成四到五步。比如：确认结构、写数据部分、写分析部分、写建议部分、通读检查。

第三步，每一步写三样东西：这一步给 Claude 什么材料，让它拿回什么，我要检查什么。

第四步，在表上圈出你觉得最贵的检查点，也就是出错后代价最大的那一步，并写一句为什么。

怎么算做对？每一步的“检查什么”都具体到能动手核对。写“看看对不对”不算，写“抽三个数字去原表核对”才算。

### 6. 这里很多人会卡住 · pitfalls

第一个卡点：拆得太碎。拆成二十步，每一步都要来回确认，比自己写还累。为什么会这样？因为你把“拆”当成了目的。四到五步够了，交付物特别大再多拆。判断办法还是那个：出错成本高的地方才值得停。

第二个卡点：设了检查点，却没想好看什么。你停下来，扫了一眼，说“还行”，继续往下。那这个检查点等于没有。检查点要在发出这一步之前，就写好你要看什么。

第三个卡点：不同类型的任务用同一种问法。创意类你让它给唯一答案，分析类你让它先下结论。结果要么单调，要么站不住。记住：创意要多个方向，分析先依据后结论。

第四个卡点：每一步都把上一步的结果全贴回去。对话一长，Claude 前面的内容越来越多，你自己也越来越难找。更省事的办法是，确认完的那一步，用两三句话把结论写成一个小摘要，下一步只带摘要和这一步需要的材料。这样每一步都轻，也更容易检查。

### 7. 小结 · wrap

今天三句话。一，大活一次写完通常每块都浅，拆开才能检查。二，检查点放在出错成本最高又最早能发现的地方，而且要事先想好看什么。三，不同任务换不同问法：创意要多个方向，分析先依据后结论，引用要标出处。

明天我们讲输出不理想的时候，怎么诊断。你会拿到四段写坏了的输出，每段判一个病因。

你今天拆出来的这张表，有可能就是你下个月真要用的流程。这一步，值得好好留着。

## 小测

> 题干和选项用英文（考试语言），解析用中文。全部为匠人原创练习题。

**1.** An HR manager needs Claude to help produce a 15-page onboarding handbook for a new regional office. She plans to paste in all policies and ask for the complete handbook in one request. What is the best adjustment?

- A. Ask for the full handbook in one request, then decide afterwards which chapters to rewrite.
- B. Keep the single request but add "check your own work carefully before answering."
- C. Send the same request to a more capable model and compare.
- D. Ask Claude to propose a chapter outline first, confirm it, then draft chapter by chapter with a final consistency read-through.

**答案：D**。交付物大且要给新员工用，分步加检查点能在最便宜的时候发现方向错误。B 的自查没有人的检查点。C 换模型不改变一次成稿的结构。D 把检查全推到了最后，错了就是整篇重来。

**2.** A marketing manager wants Claude to analyze why a webinar series had lower sign-ups this quarter, using a spreadsheet she attaches. Which instruction best fits an analysis task?

- A. "Tell me the main reason in one sentence, then explain."
- B. "Give me five different catchy explanations to choose from."
- C. "First list the patterns you see in the data with the rows that support each. Then give your conclusion about the likely causes."
- D. "Write the explanation in the style of last quarter's report."

**答案：C**。分析任务先列依据、再下结论，能避免它为了结论去凑。A 先结论后解释，容易倒推。B 是创意类的问法，不适合分析。D 是格式范例，但没有要求依据。

**3.** A consultant is breaking a client proposal into steps for Claude. Which step is the most important place to put a human checkpoint?

- A. After Claude proposes the section structure, before any section is drafted.
- B. After the final formatting is applied to the document.
- C. After Claude suggests a title for the proposal.
- D. Only after the client has read the full proposal.

**答案：A**。结构错了后面全白写，这里最早能发现、改动最便宜。B 格式问题改起来成本低，不是最高价值的检查点。C 标题可以随时改。D 让客户来发现问题，代价最高。

---

## 今天配套的官方内容

1. **官方文档 · [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Chain complex prompts」
   - 为什么看：大任务为什么要拆、什么时候才值得拆，官方说得很短。页面是给开发者写的，只看这一节就够。
   - 打开方式：点链接到官网看，免费

2. **视频 · Lesson 6: A closer look at Description · AI Fluency: Framework & Foundations Course**（Anthropic 官方 YouTube，全长 4:21）
   - 看哪段：全片
   - 为什么看：把要做什么、怎么做、怎么配合你都说清楚，拆完的每一步才接得上。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/DmgujoZ1mmk>，原视频：<https://www.youtube.com/watch?v=DmgujoZ1mmk>
   - 配套图文课：[A closer look at Description（AI Fluency: Framework and foundations）](https://academy.claude.com/courses/ai-fluency-framework-foundations/a-closer-look-at-description)，官方标注 15 分钟
