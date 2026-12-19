# Day 20 · 跟不熟悉 AI 的人讲清楚

- **所属段**：第 16–20 天 · 把 Claude 放进工作流
- **对应考点**：Domain 4 · Workflow Design and Integration（18%）· Capability Communication
- **学完能做到**：向老板或同事讲清 Claude 能做什么、不能做什么、哪里保留人工监督
- **今天的小练习**：写一段 150 字的说明，讲你的新工作流省了哪一步、哪里仍然要人看。材料：前几天做出的流程图、分工表或交接说明；写完后，一个没用过 Claude 的人读完能说出“Claude 做了什么、什么没交给它、谁来把关”，算完成
- **时长**：约 16 分钟

## 旁白剧本

> 讲者：小飞老师

### 1. 开场 · welcome

第 20 天，Domain 4 的最后一天。这几天你画了流程图，填了分工表，改了过度委托，还写了交接说明。今天要解决一个很现实的问题：怎么让别人也明白你做了什么？

你有没有遇到过这样的场面。你兴冲冲地跟老板说，我用 Claude 把周报时间从两小时压到四十分钟。老板的第一反应不是夸你，而是皱着眉问：“那数据对吗？不会出岔子吧？”或者另一个极端，老板说：“太好了，那所有部门的报告都让它来吧。”

两种反应，其实是同一个问题：他对 Claude 的能力和边界，没有一个准确的画面。今天做完，你手里有一段 150 字的说明，拿去给老板或同事看，他们能看懂，也放心。

### 2. 讲解 · idea

#### 听的人，常有两种误会

向不熟悉 AI 的人讲，先知道他们心里是哪种误会。

一种是“AI 什么都能做”。听说你用 Claude 省了时间，就想让它包揽更多，包括不该包的。结果把高风险的事也交过去了。

另一种是“AI 的东西都不能信”。看见是 AI 写的，就全盘怀疑，什么都要重做一遍，反而把你省下的时间又吃掉了。

你的说明，要同时回应这两种误会。既不能吹，也不能怕。

#### 讲清楚，要说三件事

我给你一个很好记的结构，三件事，缺一不可。

第一，它在这件事里做了哪一步。要说具体。不要说“用 AI 辅助完成”，这句话听了等于没听。要说：“Claude 把二十份面谈记录整理成了分类表，并起草了总结初稿。”

第二，它做不了，或者不该做的部分。比如：“它不知道我们上季度内部的决定，也不了解每位员工的具体处境，所以建议和结论由我来判断。”这句话特别重要，它让对方知道边界在哪里。

第三，保留了哪些人工把关。比如：“表里的数字我对过原始表，涉及个人的内容由 HR 负责人最后过目。”

三件事说完，听的人就有了一个完整的画面：谁做了什么，边界在哪，谁负责。

#### 别拿“AI 说的”当依据

这里还有一条，是考试里的重点，也是做人的底线。不要用“这是 AI 说的”来为一个结论背书。

想象你在会上说：“Claude 分析说我们应该进入这个市场。”这句话有两个问题。第一，AI 没有为这个结论负责，你才负责。第二，听的人根本没法判断它靠不靠谱。

换一种说法：“我用 Claude 整理了三个市场的数据，我核对了关键数字，我的判断是……”这样，结论是你的，依据是核对过的数据，Claude 是工具。用 Claude 做出来的东西，责任在提交它的人。

#### 说清楚，不等于说得多

还有个小提醒。说明要短。对不熟悉 AI 的人，长篇大论反而吓人。150 字足够。放进去的，是对方做决定需要的信息：省了什么、边界在哪、谁看过。不用讲模型原理，也不用讲你调了多少次提示。

#### 对不同的人，说法要换

同一件事，对老板、对同事、对客户，说法不一样。对老板，他关心的是结果和风险：省了多少时间，哪里可能出错，谁兜底。对一起干活的同事，他关心的是怎么接手：入口在哪，要检查什么。对客户，他关心的是你交付的东西靠不靠谱，谁对它负责。

但三种说法背后，是同一个事实：Claude 做了哪一步，人做了哪一步。事实不能随听众改，改的只是详细程度和重点。你不能对老板说“全是我做的”，对同事又说“Claude 全包了”。前后不一，一被问就露馅。

#### 被问到“它会不会出错”，怎么答

这个问题你一定会遇到。老实的答案是：会，所以我们设了检查点。别说“基本不会”，也别说“经常出错”。说一个具体的做法：“数字我对原始表，抽查比例是……，涉及人的内容有人专门看。”这个答案比任何保证都让人放心，因为它是可以被验证的。

### 3. 课堂提问 · check

来一个。你要向部门主管汇报，你用 Claude 整理了客户反馈并写了改进建议。下面哪句话最合适？

A，“这是 Claude 分析出来的改进建议，很可靠。”B，“Claude 整理了三百条反馈并归类，我抽查了其中四十条，归类基本准确；改进建议是我根据归类结果和我们的实际情况写的，涉及预算的部分还要你来定。”

（停 3 秒）

当然是 B。A 把依据放在“AI 说的”上，没有说它做了什么，没有说边界，也没有说谁核对过。B 三件事都有：做了哪一步、人做了哪一步、把关在哪里。

### 4. 老师演示 · demo

我在 claude.ai 里演示一下，怎么让 Claude 帮你写这段说明。我发：

> 我用 Claude 做了一件事：把二十份离职面谈记录整理成分类表，并起草了给管理层的总结。我核对了表里的数字，涉及个人的内容我没有写进总结。请帮我写一段 150 字以内的说明，给不熟悉 AI 的老板看，要讲清楚三件事：Claude 做了哪一步、它不能做或不该做什么、哪里保留了人工把关。不要夸大，也不要贬低。

它给了一段。我读了一遍，有一句写“Claude 保证了分类的准确性”。这句我划掉了，因为 Claude 不能保证，是我抽查之后觉得基本准确。我跟它说：“改成‘我抽查了其中十份，分类与原文一致’。”它改了。

这个小细节很典型：它写得顺的地方，往往是它自己多说了一点的地方。你一定要对着事实逐句看一遍。

我再试一个更难的场景，让 Claude 扮演一位多疑的老板：

> 请你扮演一位对 AI 很怀疑的老板，读我这段说明，然后提三个你最担心的问题。

它问了三个：数据有没有泄露的风险？抽查了多少，凭什么说够？如果它错了，最后谁签字？前两个我的说明里没写。我把“用的是公司允许的账号，没有上传客户个人信息”和“抽查十份，每份对原文”补了进去。第三个，我本来写了，就是“我负责”。

你看，让它挑刺，比让它夸你有用得多。不过它挑出来的问题，是帮你补说明，并不代表真老板的想法，真去汇报前，还是要找个真人试读一次。

### 5. 你来做 · practice

现在你来写你自己的那一段。

材料用前几天的成果：流程图、分工表或者交接说明，选一个你最想让别人知道的。

写 150 字左右，包含三件事：Claude 做了哪一步；它做不了或不该做什么；哪里保留人工把关，由谁做。

写完以后，找一个没用过 Claude 的人读。读完问他三个问题：Claude 做了什么？什么事没交给它？谁来把关？他能答出来，就是合格。答不出来，是你的说明还不够清楚，不是他理解力不够。

没有这样的人可以找，也可以拿给 Claude 当“不熟悉 AI 的老板”来读，让它复述这三件事。不过真人读，永远比让 Claude 扮演更靠谱。

### 6. 这里很多人会卡住 · pitfalls

第一个卡点：为了让对方放心，把 AI 的作用说得很小。“只是帮我润色一下”。这样说，别人以为你没怎么用 AI，一旦以后发现用得很多，信任反而掉下来。如实说，才是透明。

第二个卡点：只讲 AI 做了什么，不讲人做了什么。听的人看完，以为全是 AI 的功劳，也就不知道谁对结果负责。

第三个卡点：把“保留人工监督”写成一句空话，“会有人工审核”。谁审核？审核什么？写不出来，就说明这一环可能不存在。要像“HR 负责人逐条看涉及个人的内容”这么具体。

### 7. 小结 · wrap

三句话。向不熟悉 AI 的人讲，要同时纠正“什么都能做”和“什么都不能信”。三件事：做了哪一步、做不了什么、哪里有人把关。别拿“AI 说的”当依据，责任在提交的人。

明天开始进入 Domain 5，配置与知识管理。你会把今天学的“固定的东西放对位置”，往里再深挖一层。

回头看，这五天你从一张流程图，走到了一段能说给老板听的话。这段话你随时都可以拿出来用。

## 小测

> 题干和选项用英文（考试语言），解析用中文。全部为匠人原创练习题。

**1.** A project coordinator used Claude to draft a vendor comparison and wants to explain this to her director, who has never used AI. Which explanation is most appropriate?

- A. "Claude compared the vendors and the result is reliable."
- B. "Claude drafted the comparison table from the vendor documents. I checked the prices against the quotes, and the final recommendation is my own judgment."
- C. "I only used Claude to tidy the wording; the content is entirely mine."
- D. "The comparison was produced by AI, so please review it as you see fit."

**答案：B**。B 讲清了 Claude 做了什么、人核对了什么、判断由谁做。A 没有说明做了哪一步，也没有人为可靠性负责。C 把作用说小了，不透明。D 把责任推给了看的人。

**2.** A department head hears that a colleague saved hours with Claude and says, "Then let's have it decide all of our staffing allocations." Which response best communicates Claude's limits?

- A. Agree, because the colleague's experience shows it works.
- B. Decline, because Claude cannot be trusted with any work.
- C. Explain that Claude can prepare options and summaries, but allocation decisions affect people and need a human owner who understands context.
- D. Suggest running the allocation twice with Claude and using the more common result.

**答案：C**。要同时讲清能做什么（准备选项和汇总）和不该做什么（决定涉及人的安排），并指出由谁负责。A 过度委托。B 走向另一个极端。D 重复运行不会补上人的判断和责任。

**3.** A manager wants to include a short note in a client deliverable that was produced with Claude's help. Which note best reflects responsible capability communication?

- A. "This report was prepared with AI and has been fully verified."
- B. "AI was used."
- C. No note is needed as long as the content is accurate.
- D. "Initial analysis was supported by Claude; all figures were checked against source data by our analyst, and conclusions were reviewed by the engagement lead."

**答案：D**。D 具体说明了 Claude 的参与、核对的内容和负责人。A 的 fully verified 说得过满，没有说明谁核对了什么。B 太笼统，对方看了不知道哪里需要把关。C 忽视了向干系人讲清楚的必要；是否披露还要看组织政策，但至少要能说明。

---

## 今天配套的官方内容

1. **官方教程 · [What happens when you talk to AI?](https://academy.claude.com/tutorials/what-happens-when-you-talk-to-ai)**（Claude Academy，整节官方标注 5 分钟）
   - 看哪里：整段短片
   - 为什么看：五分钟讲清背后发生了什么，学它的讲法，再去跟同事解释。
   - 打开方式：点链接到官网看，免费，不登录也能看

2. **官方课程 · [Claude in action: use-cases by role（Claude 101）](https://academy.claude.com/courses/claude-101/claude-in-action-use-cases-by-role)**（Claude Academy，整节官方标注 2 分钟）
   - 看哪里：整节
   - 为什么看：按岗位列了用法，挑一个和你同事相关的当开场，比讲原理管用。
   - 打开方式：点链接到官网看，免费，不登录也能看
