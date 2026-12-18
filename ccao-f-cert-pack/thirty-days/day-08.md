# Day 08 · 核实不能靠 Claude 自己说

- **所属段**：第 6–10 天 · 判断输出靠不靠谱
- **对应考点**：Domain 2 · Output Evaluation and Quality Control（20%）· Hallucination Detection and Verification
- **学完能做到**：用查源、核引用、找第二个独立来源来核实；知道“让 Claude 再检查一遍”不算核实
- **今天的小练习**：把 Day 7 圈出的句子逐条核，记下核实了几条、对不上几条、查不到几条。每一条写明你是靠哪种办法核的（查源、核引用、独立来源），三类数字加起来要等于圈出的总数。
- **时长**：约 15 分钟

## 旁白剧本

> 讲者：小飞老师

### 1. 开场 · welcome

昨天你手里多了一张清单，上面是一堆圈出来的句子。今天，我们把它们一条一条核掉。

做完以后，你会有一份核实记录：几条是真的，几条对不上，几条根本查不到。这份记录比任何“我觉得没问题”都有分量。

先打个预防针。今天的内容里，有一个动作几乎每个人都会想到，也最容易被考题拿来当陷阱。我们先把它放在最后讲，你听到的时候就知道了。

### 2. 讲解 · idea

#### 核实的四种办法

核实的意思是，拿一个不是 Claude 本人的东西，去和它的话比一比。

第一种，查源。回到你给它的材料，或者它说的原始出处。你上传了一份政策文件，它说“第三条规定了试用期三个月”。你就翻到第三条看。

第二种，核引用。这一步分成两小步，缺一不可。第一小步，这篇东西存在吗？去搜，去数据库里找。第二小步，里面真的说了这句话吗？打开它，找到对应的段落。很多编造的引用是“文章是真的，但没有那句话”。只做第一步，会被骗。

第三种，独立确认。去找第二个不依赖 Claude 的来源：官方网站、原始数据、懂行的同事。注意“独立”这个词。如果第二个来源也是 Claude 在另一个对话里写的，那不叫独立，那叫同一个源头问了两遍。

第四种，让它标依据。你可以在请求里就加一句：每个结论后面，注明出自材料的哪一段。它标得出的，你去对。标不出来的，或者标得含糊的，就是你要重点看的地方。这一招不是核实本身，是帮你缩小范围。

#### 为什么 Claude 自己说的不算

好，现在讲那个动作。

你把清单里一句话拿给 Claude，问：“你刚才说的这个，是对的吗？请再检查一遍。”它常常回答：“经过检查，这个数据是准确的。”

听上去很踏实，对吧？

问题在于，它检查用的还是同一套“看起来最合理”的判断。当初让它写出这句话的原因，现在同样会让它认为这句话没错。有时候它甚至会为了解释自己，补出更多编造的细节。

所以规则很简单：让 Claude 确认自己的话，不算核实。它可以帮你找哪些地方需要核，可以帮你整理核实清单，但“对不对”的最终判断，要来自它之外的东西。

考试里这条是反复出现的。凡是选项写“请 Claude 再检查一遍并确认”“新开一个对话再问一次，答案一致就采用”，把这当成最终核实手段的，基本都不对。两次一致，只说明它两次犯了同样的错，不说明对。

#### 查不到怎么办

查不到，不等于它是错的，也不等于它是对的。查不到就是没有证据。

这时候你有三种处理：删掉这一句；改成不带具体数字和出处的说法；或者留着，但明确标成“待确认”，不拿它支撑任何结论。绝不能因为“可能是真的”就当成已核实。

#### 什么时候该找第二个来源

不是每一句都要找第二个来源。一个小规则：这句话如果错了，后果大，而且你手里只有一个来源，就找第二个。

比如一个监管政策的生效日期。你读到一个网站写 7 月 1 日。再去政府官网看一下，两个对上了，才放心。又比如同事口头告诉你的一个数字，你去原始报表看一眼，这也是第二个来源。

找第二个来源时，要特别留意它是不是真独立。两家网站引的是同一份报告，那就只是一个来源转了两遍。

### 3. 课堂提问 · check

我问一个。你让 Claude 推荐五本关于团队管理的书，它给了书名、作者、出版年份。你想知道这个书单能不能发给新上任的主管们。你该怎么核？

（停 3 秒）

答案是：每本书单独去搜。在图书网站或图书馆目录里，确认这本书存在，作者对，年份对。书单是编造细节的高发地带，书名可能是真的但作者是错的，或者整本是拼出来的。

不对的做法有两个。让 Claude 再确认一遍书单是否准确，这是自己问自己。把书单拿到另一个对话里重新生成，看哪几本重复出现，重复出现只能说明它“想得一致”，不说明书存在。

### 4. 老师演示 · demo

我现场做一遍。昨天的简报里，我圈了四个地方，现在逐条核。

第一条，“市场规模年增长约 24.6%”。我先问 Claude：这个数字出自哪里？它回答说出自某咨询机构的报告，但给不出具体的报告名。给不出，我就不信它。我去搜行业协会官网和公开的年度报告，找到的是一个相近的数字，但口径不同，是“企业收入增长”，不是“市场规模增长”。结论：对不上，要改成官方口径的数字，并写上出处。

第二条，“某教育研究院，《在线学习趋势报告》”。我搜，找不到这个题目的报告。机构存在，报告题目没有。结论：查不到，删。

第三条，前后矛盾的两句。这条不用搜，把它们并排放，让自己判断。我回到有数据的来源上看，价格确实有上调也有促销，两种都有。结论：改成“部分机构促销，部分机构提价”。

第四条，“几乎所有机构都已布局直播课”。我找一份公开的机构名单抽样看了十家，有七家有直播课。结论：改成“多数”，并标明是抽样的结果。

我记下来：四条里，对不上一条，查不到一条，改写两条，一条都没有被我直接放过。整个过程，我没有让 Claude 替我下一次最终结论。

### 5. 你来做 · practice

今天你核昨天圈出的清单。做的时候，拿一张表，三列：句子、用的办法、结果。

结果只能填三种：核实了、对不上、查不到。

每一条按顺序做。有数字，就去找原始数据或官方来源。有引用，先搜存在，再打开看是否真有那句话。有对不上材料的，回材料对原文。有前后矛盾的，把两处并排放，决定以哪一个为准。

遇到查不到的，不要硬找超过五分钟。你的目的不是证明它是真的，是决定它能不能留。

做完以后数一数三种结果各几条，加起来应该等于你昨天圈的总数。再写一句：如果这份东西明天要用，你会怎么处理查不到的那几条。

### 6. 这里很多人会卡住 · pitfalls

第一个卡点：把“有链接”当成“核实了”。

Claude 有时会附上看着很像样的网址。网址可能打不开，也可能打开了页面里没有那句话。链接只是线索，不是证明。你得点进去看，找到那一句。

第二个卡点：只核引用存不存在，不核它说没说。

书是真的，不代表书里有这个观点。所以核引用有两步。很多人做完第一步就收工了，这正是被骗的地方。

第三个卡点：找来找去，找到的是另一篇转述 Claude 观点的文章。

现在网上有很多内容本身也是 AI 写的，互相转引。核实要尽量回到原始来源：原报告、原始数据、官方页面。如果你找到的第二个来源也没有出处，它不算独立来源。

第四个卡点：核到一半，开始心软。

查了半天没查到，会开始想“应该是真的吧，它说得那么具体”。这时候提醒自己：具体不是证据。你没有查到证据，它就是未核实的状态，处理方式就那三种，删、改、标待确认。

### 7. 小结 · wrap

今天三句话。核实靠查源、核引用、独立确认，再加上让它标依据来缩小范围。核引用要两步：存在吗，说了吗。让 Claude 自己再确认一遍，不算核实。

明天我们回答一个现实问题：不可能所有东西都核到底，到底核多深？哪些该升级给别人？

你今天做完一份核实记录，就已经知道“查不到”是什么感觉了。这个感觉很有用。下次 Claude 再给你一个漂亮的数字，你心里会先问一句：我能指着哪里说？

## 小测

> 题干和选项用英文（考试语言），解析用中文。全部为匠人原创练习题。

**1.** A training manager asks Claude for a reading list of six books on onboarding for a new-hire program. Each entry has a title, author, and year. Which action best verifies the list before it is shared with participants?

- A. Ask Claude to confirm that all six books are real.
- B. Regenerate the list in a new chat and keep the books that appear in both lists.
- C. Remove the years, since they are the most likely details to be wrong.
- D. Search a library catalogue or bookseller for each title and confirm the author and year match.

**答案：D**。书单是编造细节的高发区，要逐本去独立目录里核对存在、作者、年份。A 是 Claude 自己确认自己。B 两次一致不等于真实。C 只是删掉可疑的一部分，其他细节仍没核。

**2.** A consultant uploads a client's 30-page policy document and asks Claude to summarize the rules on remote work. To make the summary easier to check, she wants the output organized for review. Which prompt addition helps most with verification?

- A. "Write the summary in a confident, authoritative tone."
- B. "After each rule in the summary, note which section of the document it comes from."
- C. "Make the summary as short as possible."
- D. "Use only words that appear in the document."

**答案：B**。让它为每条结论标明出自哪一节，她就能逐条回原文对，标不出来的就是重点怀疑对象。A 语气不影响准确性。C 篇幅和核实无关。D 限制用词不等于每条都有出处。

**3.** A communications specialist finds a statistic in a Claude draft and cannot locate any source for it after ten minutes of searching. The draft is for an internal newsletter. What is the best way to handle the statistic?

- A. Keep it, because it is probably correct and the newsletter is only internal.
- B. Ask Claude to provide a source, and keep the statistic if Claude names one.
- C. Remove it or rewrite the sentence without the figure; do not present it as verified.
- D. Keep it and add a footnote saying that Claude produced it.

**答案：C**。查不到就是没有证据，该删掉或去掉数字改写，不能当成已核实。A 凭“可能对”留下。B 如果 Claude 给出的来源也是编的，就是循环。D 加一句说明并没有让数字变得可靠。

---

## 今天配套的官方内容

1. **官方教程 · [Can you trust what AI tells you?](https://academy.claude.com/tutorials/can-you-trust-what-ai-tells-you)**（Claude Academy，整节官方标注 5 分钟）
   - 看哪里：整段短片
   - 为什么看：讲怎么判断该信几分，和今天“让它自己再查一遍不算核实”是同一件事。
   - 打开方式：点链接到官网看，免费，不登录也能看

2. **官方 Skill 文件 · discernment-nudge**（anthropics/skills，Apache-2.0 许可，预留 10 分钟）
   - 看哪里：整份
   - 为什么看：官方写的一份“提醒人去核实”的 skill。看它会追问哪几类问题，抄成你的核实清单。
   - 放在哪：[`official/anthropics-skills/skills/discernment-nudge/SKILL.md`](../official/anthropics-skills/skills/discernment-nudge/SKILL.md)，原文件：<https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/discernment-nudge/SKILL.md>
