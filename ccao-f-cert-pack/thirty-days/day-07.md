# Day 07 · 认出编出来的内容

- **所属段**：第 6–10 天 · 判断输出靠不靠谱
- **对应考点**：Domain 2 · Output Evaluation and Quality Control（20%）· Hallucination Detection and Verification
- **学完能做到**：认出编造的引用、说得很肯定却没出处的细节、前后不一致和偏向一边
- **今天的小练习**：在一段 300 字的行业简报里圈出所有要核的句子，按信号分类。简报可以让 Claude 现写（要求带数字和来源），也可以用你手边的一段；每圈一句，旁边标上是哪一类信号。
- **时长**：约 15 分钟

## 旁白剧本

> 讲者：小飞老师

### 1. 开场 · welcome

昨天我们学会了给一份输出下三档结论。但有个问题我们没细讲：怎么发现里面混着编出来的东西？

今天专门练这个眼力。做完以后，你拿到任何一段文字，眼睛会自动在几个地方停一下，像看到路上有个坑，绕不过去也要先看一眼。

先说一句让你放心的话。这不是 Claude 不好用，是它的工作方式决定的。你知道坑在哪，走路就稳了。

### 2. 讲解 · idea

#### 它为什么会编

Claude 写东西，是在“接下来最像样的话是什么”上做判断。大部分时候，像样的话刚好就是对的。但有时候，它手里缺一块信息，又要把句子写完整，就会补上一块“看起来对”的。

它不是故意骗你。它也不会像人一样，在不确定时红着脸说“我记不清了”。它常常用同样笃定的语气，写对的话和编的话。

这就是为什么我们要学认信号。

#### 五个信号

我把常见的信号归成五类，你记下来。

第一类，具体数字，没有出处。比如“行业平均复购率为 68.3%”。小数点后一位，看着特别精确，但没说是谁统计的、哪一年的。越精确越要多看一眼。

第二类，引用看着很真。比如“王明等人，2021，《某某管理评论》”。作者、年份、期刊名一应俱全。这类最危险，因为它长得和真的一模一样。有时候文献是真的，但里面根本没有这句话。

第三类，和你给的材料对不上。你上传的通知写 3 月 15 日上线，摘要里写成了 4 月初。这种错最容易漏，因为读起来完全通顺。

第四类，前后不一致。第二段说用户增长了，第五段说同一个指标在下滑。或者前面叫“试点项目”，后面变成“正式项目”。写长文的时候特别常见。

第五类，说得很满，或者偏向一边。“所有专家一致认为”“毫无疑问”“显然”，这种全称的话，现实里很少成立。另外还有偏向：比如让它评价几位候选人，描述总是对某一类背景的人更热情。这不是事实错误，是平衡出了问题。

#### 有一个反直觉的点

越是细节丰富、语气肯定的句子，越要核。

我们的直觉是，说得具体的人更可信。对人来说多半如此。但对 Claude 来说，具体不等于有根据。它很擅长生成“有细节的句子”。

所以别问“这段话读着让我信不信”，要问“这句话我能指着哪里说，它是从那儿来的”。

#### 什么时候它最容易编

信号会认了，还得知道坑常出现在哪儿。我给你三个高发的场合。

第一，你问的是很冷门或很新的东西。资料少，它手里没东西，就更容易拼凑。比如问某个小众行业协会去年的会员数。

第二，你要求它“必须带数字”“必须带来源”。你一逼，它就给。你在 prompt 里写“请给出三个具体数字和两条来源”，等于是在催它交作业，没有就硬写。这也是为什么上一节的练习我故意这么要求，让你能看见。

第三，任务很长，写到后面。前面说的口径，后面可能悄悄变了。

反过来，你给它材料、让它只根据材料回答，编造的概率会小很多，但并不会变成零。你仍然要对一遍。

#### 编造和写错，有什么不一样

还有一点要分清。写错和编造，看起来像，处理方式略有不同。

写错，是材料里有，它搬错了，比如把 3 月写成 4 月。这种回材料对一下就能发现，也容易改。

编造，是根本没有这回事，比如一份不存在的调查。这种你对不到任何东西，只能搜，搜不到就删。

所以你一看到问题，先问自己：这句话有没有一个“应该存在的地方”？有，就去那里对。没有，就是要独立去查的。这一步想清楚，明天的核实就顺了。

### 3. 课堂提问 · check

来，一个小判断。你让 Claude 写一份关于远程办公的简报，里面有这么一句：“一项 2023 年的跨国调查显示，76% 的员工更愿意选择混合办公。”没有链接，也没写谁做的调查。你怎么办？

（停 3 秒）

答案是：这句话要圈出来，当成待核的信号。属于第一类，具体数字没出处，也有一点第二类的味道，因为它在暗示有个调查存在。

接下来是去查这个调查是不是真有，数字对不对。查不到，就删，或者改成不带数字的说法。

错误的做法是，因为它听着太合理了，就留着。合理的话，恰恰是最容易溜过去的。

### 4. 老师演示 · demo

我在 claude.ai 里试一下。我发：

> 写一段 300 字的在线教育行业简报，要带三个具体数字和两条参考来源。

Claude 回了一段，带着三个数字，两条来源。其中一条写着“某教育研究院，2022，《在线学习趋势报告》”。

现在我不急着看内容，我拿笔圈。

第一圈，“市场规模年增长约 24.6%”，具体数字，没说出处。信号一。

第二圈，“某教育研究院，《在线学习趋势报告》”，引用。信号二，要搜。

第三圈，第一段说“竞争趋于平稳”，最后一段说“价格战愈演愈烈”。这两句放一起看，说法矛盾。信号四。

第四圈，“几乎所有机构都已布局直播课”。“几乎所有”，信号五。

四个圈，一段 300 字。你看，这就是它的常见密度。我还没开始核，只是圈。圈好之后，下一步就是明天要学的核实。

### 5. 你来做 · practice

今天的练习，就是我刚才做的那件事，你自己来一遍。

先要一段 300 字左右的行业简报。你可以像我一样让 Claude 写，要求带三个数字和两条来源。也可以拿你手头已有的一段，比如同事写的，或者你以前让 Claude 写过的。

然后拿一支笔，或者在文档里高亮，把所有你觉得要核的句子圈出来。每圈一个，旁边写一个字母或词，标明它属于哪一类信号：数字、引用、对不上材料、前后矛盾、说太满。

注意，今天只圈，不核。很多人忍不住圈一个就去搜，搜着搜着忘了圈。先圈完，明天再统一核。

做完你会有一张清单。数一数，一般会有 4 到 8 句。如果你只圈出一两句，再读一遍，多半是还没习惯，把数字和人名都再看一眼。

### 6. 这里很多人会卡住 · pitfalls

第一个卡点：只圈数字，漏掉引用。

数字很显眼，大家都会圈。但引用常常藏在括号里、脚注里，或者一句“据某某报告”。这类编造的杀伤力更大，因为读者会以为你有依据。读到“据”“根据”“研究表明”“调查显示”，都当成要查的信号。

第二个卡点：觉得前后矛盾自己能看出来，所以不专门找。

长文里看不出来，因为你读到后面，早就忘了前面。办法是把同一件事的说法放在一起：同一个指标，从头到尾拉出来对一遍。

第三个卡点：以为偏向只是价值观的事。

考试里的“偏向”，是评估输出平衡不平衡。比如让 Claude 汇总员工反馈，它不小心把意见多的部门写得很详细，意见少的部门一笔带过。你要问：有没有漏掉重要的一面？这不是挑刺，这就是交付前该问的事。

第四个卡点：圈得太多，圈到自己崩溃。

有人把整段话都圈了，说“全都有可能错”。这样没法做事。圈的标准是：这一句如果错了，会影响读者的判断或者我的信誉吗？是，才圈。过渡句、常识性的话、纯观点，不用圈。圈 4 到 8 句就是合理的范围。

### 7. 小结 · wrap

今天记住五个信号：数字没出处、引用像真的、对不上材料、前后矛盾、说太满或偏向一边。越具体、越肯定，越要多看一眼。圈，是第一步。

明天我们拿着今天的这张清单，学怎么核。核实有几种办法，其中一种看着最顺手，却是考试里最常见的错误答案。

今天你只做一件事：圈出来。能圈出来，就说明你已经开始用审稿人的眼睛看 Claude 的东西了。

## 小测

> 题干和选项用英文（考试语言），解析用中文。全部为匠人原创练习题。

**1.** A marketing coordinator asks Claude to write a competitor brief. The brief says in section one that the competitor "is cutting prices to gain share" and in section four that the competitor "has deliberately raised prices across all plans." No source is given for either claim. What is the most useful observation about this draft?

- A. The two statements contradict each other, so the claims need to be checked against real sources before use.
- B. The tone is confident, which suggests the information is reliable.
- C. The brief is long enough that small inconsistencies can be ignored.
- D. The contradiction shows that Claude has misunderstood the word "competitor."

**答案：A**。前后矛盾是编造或错误的信号，两处又都没有出处，所以要回到真实来源核实。B 把语气肯定当成可靠。C 把篇幅当成放过的理由。D 是凭空解释，和问题无关。

**2.** An HR specialist asks Claude to list research supporting a four-day work week. The answer includes "Hartmann & Lindqvist (2020), Journal of Workplace Studies" with a specific finding. The specialist cannot find that exact paper in a quick search. Which conclusion fits best?

- A. The paper must exist but be behind a paywall.
- B. The reference is a warning sign; she should not cite it until she finds the paper and confirms it says what Claude claims.
- C. The reference is probably fine because it includes authors, a year, and a journal.
- D. She should ask Claude to add a page number to make it more credible.

**答案：B**。作者、年份、期刊齐全，恰恰是编造引用的常见样子，查不到就不能引用，直到找到原文并确认内容。A 是替它找借口。C 把格式完整当成真实。D 加页码只会让编造看起来更真。

**3.** A team lead uploads a customer survey report and asks Claude to summarize results by region. The summary describes feedback from the northern region in detail and gives only one sentence to the other three regions, all of which had similar response counts. Which issue does this most clearly show?

- A. A fabricated citation.
- B. A calculation error that code execution would fix.
- C. An imbalance in coverage that could mislead readers about the other regions.
- D. A formatting problem that does not affect the content.

**答案：C**。三个区域样本相当，却被写得轻重不均，这是完整与平衡的问题。A 这里没有引用。B 没有涉及计算。D 低估了读者会因此误读。

---

## 今天配套的官方内容

1. **官方教程 · [Why do AI models hallucinate?](https://academy.claude.com/tutorials/why-do-ai-models-hallucinate)**（Claude Academy，整节官方标注 5 分钟）
   - 看哪里：整段短片
   - 为什么看：五分钟短片讲模型为什么会编，还编得很自信。先懂原因，再练今天的找茬。
   - 打开方式：点链接到官网看，免费，不登录也能看

2. **视频 · What is sycophancy in AI models?**（Anthropic 官方 YouTube，全长 6:08）
   - 看哪段：全片
   - 为什么看：你说什么它都附和，也是一种不可靠。这段讲怎么认出来。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/nvbq39yVYRk>，原视频：<https://www.youtube.com/watch?v=nvbq39yVYRk>
