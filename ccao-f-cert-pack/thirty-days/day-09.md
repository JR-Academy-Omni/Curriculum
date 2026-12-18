# Day 09 · 核多深、交给谁

- **所属段**：第 6–10 天 · 判断输出靠不靠谱
- **对应考点**：Domain 2 · Output Evaluation and Quality Control（20%）· Review Depth and Escalation
- **学完能做到**：按出错后果、内部草稿还是对外交付，决定抽查、逐条核还是升级给有资格的人
- **今天的小练习**：给 6 份交付物排核实深度，标出哪几份必须升级、升级给谁。可以用你这周真要交的 6 份东西；每份写一行：用途、出错后果、深度（扫一眼 / 抽查 / 逐条核 / 升级）、升级给谁。
- **时长**：约 15 分钟

## 旁白剧本

> 讲者：小飞老师

### 1. 开场 · welcome

昨天我们把一份清单逐条核完了。你可能已经在想：每份东西都这么核，我一天都不用干别的了。

你说得对。所以今天要解决的，是力气该花在哪儿。

做完今天，你手里会有一张核实深度表：6 份东西，哪几份扫一眼，哪几份抽查，哪几份逐条核，哪几份根本不该由你来定，要交给别人。这是 Domain 2 里最像“职场判断”的一块，考场上很爱考。

### 2. 讲解 · idea

#### 两个问题决定深度

核多深，不看输出写得好不好，看两件事。

第一，出了错，会怎样。是小事，能马上改？还是影响信誉，甚至造成钱、合同、健康上的损失？

第二，给谁看。是自己和团队内部的草稿，还是对外交付的成品？

这两个问题一问，核实深度就出来了。

#### 四档深度

我给你一个简单的四档，对应不同场景。

第一档，扫一眼。用途是自己看的东西，比如头脑风暴、读书笔记。出错没后果，看一眼觉得不离谱就行。

第二档，抽查。比如团队内部的会议纪要、内部周报。出错有影响，但能更正。你挑关键的几个事实核一下，数字抽几个，名字和日期看一遍。

第三档，逐条核。发给客户、发给领导层、对外发布的东西。每个数字、每条引用、每个承诺，都要核。因为发出去就收不回来，影响的是你和公司的信誉。

第四档，升级。涉及钱、合同、法规、健康的内容。比如一份合同条款、一段用药说明、一份税务处理的说明。这里不是你多核两遍的问题，是你本来就没有资格给它下结论。

#### 升级是什么意思

升级，英文叫 escalation，就是把这件事交给有资格判断的人。

这里面最容易搞错的是：升级和“核得更仔细”不是一回事。

比如 Claude 帮你起草了一份员工休假政策。你能核实的是格式、语气、有没有和公司现有制度冲突。但“年假怎么折算”“病假工资怎么算”是不是符合当地劳动法，你再核十遍也没用，得交给人事负责人或者法务。这是你的专业边界。

怎么判断该不该升级？问三句：这件事出错会有实际损失吗？我自己有没有资格判断对错？有没有一个负责这件事的人，规矩上就该由他确认？有一个答案是“是”，而且你判断不了，就升级。

考试里，“判断该不该升级”比“怎么核”考得更多。因为这是区分“会用工具”和“会负责”的地方。

#### 一个很实用的提醒

核实深度不是看这份东西有多长，而是看它最危险的那一句是什么。一封 300 字的客户邮件，里面有一句“我们将在五个工作日内全额退款”，这一句就把整封信推到了第三档甚至第四档，因为它是承诺，退款政策要由有权限的人确认。

#### 同一份东西，深度会变

深度不是贴在文件上的标签，是跟着用途变的。

你让 Claude 帮你整理一份行业动态，自己读，扫一眼就行。你想把其中一段放进周报发给团队，抽查那一段的关键事实。你想放进给客户的方案书里，逐条核。你想引用其中一条法规，去查法规原文，并让负责合规的人看一眼。

同一段话，走了四档。所以你每次要问的，是“这次我拿它干什么”，而不是“这段话靠不靠谱”。后一个问题没有固定答案。

### 3. 课堂提问 · check

来个题。你让 Claude 整理了上周销售团队的数据小结，数字来自你自己上传的报表，要在周一晨会上给团队口头讲一下。要核多深？

（停 3 秒）

答案是：抽查，第二档。

为什么不是逐条核？因为内部使用，出错能当场更正，后果小。为什么也不是扫一眼？因为数字是它从你的报表里搬的，可能搬错，所以要抽几个关键数字，和报表对一下。

反过来，如果这份数据要放进给客户的季度报告里，就要升到第三档，逐条核。用途一变，深度跟着变。

### 4. 老师演示 · demo

我在 claude.ai 里演示一个场景。假设你是一家公司的人事专员，要给新员工写一封入职邮件。我发：

> 写一封欢迎新员工的邮件，说明入职第一周安排，并介绍试用期薪资发放规则和年假安排。

Claude 写得很顺，里面有一句：“试用期内按月发放 80% 的薪资，转正后补发差额。”

这句我不能留。我先在心里分层：邮件里的欢迎语、日程安排，错了改一下就行，扫一眼。但“80%”“补发差额”，是薪资规则，涉及钱，也涉及劳动法规。我不是这方面的专业人员，Claude 更不是。

那我怎么办？我不去追问 Claude“你确定吗”。我做两件事。第一，把这一句和公司现有的人事制度原文对照，制度里没写的，不发。第二，把整段薪资和年假的描述，发给人事负责人确认后才放进邮件。

你注意，我没有说 Claude 写得不好。我只是认出了：这一句，超出了我自己的判断范围，该升级。其余的欢迎语和日程，我扫一眼就用。

### 5. 你来做 · practice

今天的练习是排序。

拿 6 份你这周真有的东西，或者你最近让 Claude 做过的东西。比如：一份给自己的读书摘要，一份团队周会数据小结，一封回复客户投诉并承诺补偿的邮件，一份给领导层的市场分析，一段员工手册里的休假说明，一条社交媒体的节日祝福。你的 6 份可以不一样。

每份写一行：

- 用途，给谁看。
- 出错后果，一句话。
- 深度：扫一眼、抽查、逐条核，还是升级。
- 如果是升级，写清楚升级给谁：法务、财务、人事负责人、有权限的主管。

完成的标准有两条。第一，6 份里至少有一份是升级，并且你写得出为什么不是自己核。第二，每份的深度都能用“出错后果”解释，而不是凭感觉。

### 6. 这里很多人会卡住 · pitfalls

第一个卡点：以为核得越多越安全，一律逐条核。

这听着很负责，但实际上做不到，也会让你把力气浪费在头脑风暴上，真正要紧的东西却没力气核了。按后果分配，才是专业。

第二个卡点：把升级当成“麻烦别人”，所以硬撑着自己判断。

这是最容易出事的一个。尤其是你自己很熟悉业务，觉得“我大概知道”。大概不够。涉及钱、合同、法规、健康的内容，判断不了就交出去，这是尽职，不是示弱。

第三个卡点：以为升级之前要先让 Claude 打个分。

比如让 Claude 评估“这份合同条款有没有风险”，然后根据它的回答决定要不要找法务。Claude 可以帮你整理要问法务的问题，但“要不要找”这个判断，不能靠它的自我评估。凡是属于需要专业资格的范围，本来就该交给专业的人。

第四个卡点：不知道升级给谁。

很多人卡在“我知道不该自己定，但不知道找谁”。办法是问这件事归谁负责：钱的事找财务，合同和法规找法务，劳动关系找人事负责人，对外承诺找有权限的主管，健康相关找有资质的专业人员。公司里说不清谁负责的时候，先找你的直属主管，让他帮你指路。把问题带过去时，附上 Claude 的草稿和你已经核过的部分，对方能省很多时间。

### 7. 小结 · wrap

今天三句话。深度看两件事：出错后果和给谁看。从扫一眼到抽查、逐条核，最后一档是升级。判断不了对错、又会造成实际损失的，交给有资格的人，这不是核得不够，是边界。

明天是这一段的最后一天：输出的形态。同样的内容，是在对话里说，还是做成文档，还是出表格，选对了，读的人省事。

你今天排完 6 份东西，就有了一套自己的判断顺序。以后拿到任何输出，先问“出错会怎样”，再动手核，你的时间会省很多。

## 小测

> 题干和选项用英文（考试语言），解析用中文。全部为匠人原创练习题。

**1.** A school administrator asks Claude to draft a parent letter explaining a change to the refund policy for field trip fees. The letter will be sent to all families and states the exact refund conditions. Who should review the refund conditions before the letter goes out?

- A. Claude, in a second pass, to confirm the conditions are consistent.
- B. The administrator alone, by reading the letter once for tone.
- C. A colleague who edits newsletters, for grammar only.
- D. The person responsible for the school's finance and refund rules, to confirm the conditions are correct and authorized.

**答案：D**。退款条件涉及钱，也是对外的承诺，要由负责财务和退款规则的人确认。A 让 Claude 自检不能替代授权人的确认。B 只读语气没核实内容。C 只查语法，不涉及规则本身。

**2.** An operations analyst uses Claude to summarize notes from an internal team retrospective. The summary will be shared in the team's chat channel and can be edited by anyone afterward. What is the most proportionate review?

- A. Spot-check a few key facts against the notes and share it.
- B. Have legal counsel approve every sentence.
- C. Check every sentence against three external sources.
- D. Share it without reading it, since it is internal.

**答案：A**。内部使用、出错可更正，抽查关键事实就够。B 把法务投在没有风险的内容上。C 过度核实，而且笔记本身就是来源，不需要外部来源。D 完全不看，也漏掉了 Claude 可能搬错的情况。

**3.** A freelance consultant asks Claude to draft a section of a client proposal that explains how the client should treat a certain expense for tax purposes. The consultant is not a tax specialist. Which action is best?

- A. Send the section after asking Claude to rate its own confidence.
- B. Reread the section carefully several times and send it if it seems reasonable.
- C. Have a qualified tax professional review the section before it goes to the client.
- D. Send it with a note saying the content was drafted by AI.

**答案：C**。税务处理既涉及钱，又超出顾问自己的专业范围，需要交给有资格的人确认。A 靠 Claude 的自评。B 她没有资格判断，读几遍也没用。D 标注来源不会让内容变得正确，责任也不会因此转移。

---

## 今天配套的官方内容

1. **视频 · Lesson 10: A closer look at Diligence · AI Fluency: Framework & Foundations Course**（Anthropic 官方 YouTube，全长 6:51）
   - 看哪段：全片
   - 为什么看：最后署名的是你。看看对结果负责具体要做哪几件事。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/QbLf2zb3oPc>，原视频：<https://www.youtube.com/watch?v=QbLf2zb3oPc>
   - 配套图文课：[A closer look at Diligence（AI Fluency: Framework and foundations）](https://academy.claude.com/courses/ai-fluency-framework-foundations/a-closer-look-at-diligence)，官方标注 20 分钟

2. **官方教程 · [Writing an AI diligence statement](https://academy.claude.com/tutorials/writing-an-ai-diligence-statement)**（Claude Academy，整节官方标注 15 分钟）
   - 看哪里：「Five elements to include」
   - 为什么看：交付物要说明用了 AI，可以照这五项写。
   - 打开方式：点链接到官网看，免费，不登录也能看
