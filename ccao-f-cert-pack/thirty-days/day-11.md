# Day 11 · 这件活用哪几样功能

- **所属段**：第 11–15 天 · 选对能力、模型和上下文
- **对应考点**：Domain 3 · Capability, Model, and Context Selection（15%）· Capability Selection
- **学完能做到**：在 chat、Projects、Artifacts、research、代码执行分析、Skills、连接器、记忆之间选组合
- **今天的小练习**：列出你这周的 5 件工作，每件写出用哪几样功能、为什么。做法：拿一张纸或一个文档，每件工作占三行（这件事是什么 / 用哪几样 / 为什么不用别的），至少有两件工作要用到三样及以上的组合，写完算完成。
- **时长**：约 15 分钟

## 旁白剧本

> 讲者：小飞老师

### 1. 开场 · welcome

前面十天，我们一直在聊“怎么说”和“怎么验”。你会交代任务了，也知道输出不能直接信。今天开始，换一个角度：Claude 这个工具箱里东西不少，你到底该拿哪一样？

这是 Domain 3 的第一天。这个域占 15%，考的不是功能清单，是“这件活，你配哪几样”。

今天学完，你手里会有一张自己的工作配方表：五件你这周真要做的事，每件都配好了功能组合，还写了理由。别小看这张表，考场上那种“某某要做什么，最合适的配置是哪个”的题，思路就是它。

### 2. 讲解 · idea

#### 先把八样东西各归各位

我用一句话把八样说一遍，你听的时候想一想自己用过哪几样。

普通对话：问一次，答一次。一次性的问题，用它就够。

Projects：一个带固定指令和资料的工作空间。同一类事反复做，每次都要同样的背景，就该开一个。

Artifacts：对话旁边单独的一块成品。文档、页面、图表这种要反复改、要拿出去用的东西，放在这里改着方便。

research：让 Claude 多轮搜索、读资料，给你一份带引用的报告。要查很多来源的调研，用它。

代码执行分析：Claude 在对话里帮你写代码并跑起来，处理你上传的文件。统计、算数、画图、转格式，都归它。

Skills：打包好的一套做法，需要时调用。比如“按公司模板出周报”。

连接器：让 Claude 去读你的 Google Drive、Gmail、日历。资料在别的系统里，而且天天在变，就靠它。

记忆：Claude 跨对话记住关于你的信息。你的岗位、偏好、常用的写法，不用每次重讲。

#### 三样最容易混，题目最爱在这里设坑

很多人卡在 Project 指令、Skill 和代码执行这三个上。我给你一个最简单的判断：先问这个需求是规则、做法，还是计算。

规则，是一直生效的要求。比如“所有回复用简体中文，读者是零基础的新同事”。放进 Project 的指令。

做法，是一套能重复调用的步骤。比如“竞品分析按这七步做，最后出这张表”。打包成 Skill。

计算，是要算得准的数。比如“这 200 条反馈里，提到加班的占百分之几”。交给代码执行，别让 Claude 心算。

题目问“这个需求该放哪”，你先给它归类，答案基本就出来了。

#### 真实任务都是组合

一个功能打天下的活很少。比如你是运营，每个月要给管理层出销售复盘。

先开一个 Project，指令里写清读者是谁、口径怎么定。再用连接器读当月的销售表，因为表在 Drive 里，每个月都更新。然后用代码执行算环比同比。成品放在 Artifact 里，方便你一遍遍改。做过两三次，做法稳了，打包成 Skill，下个月一句话调用。

你看，五样东西各管一段，谁也没抢谁的活。

#### 记忆和 Project 别搞混

还有一对常被混的：记忆和 Project。记忆是 Claude 对“你这个人”的了解，比如你做运营、喜欢先看结论再看细节。Project 是“这一类活”的工作空间，里面放这类活要用的指令和资料。

比如你同时给两个客户做方案，各开一个 Project，两边的资料互不串。如果你把所有客户的东西都往记忆里塞，迟早有一天，A 客户的口径会出现在 B 客户的方案里。这个坑，Day 14 我们再细讲。

#### 反过来，别把大炮对准蚊子

组合不是越多越好。你只是想问一句“这个英文邮件怎么回比较礼貌”，开 Project、接连接器、跑 research，那是自找麻烦。考场上，选项里最“全”的那个，常常就是干扰项。

再补一个我自己看题的习惯：题干里有几个关键词，我会拿笔圈出来。“每周都要”，说明有重复，往 Project 和 Skill 想。“资料在 Drive 里天天更新”，往连接器想。“要精确”，往代码执行想。“要反复改”，往 Artifact 想。圈完词，答案基本就在你面前了。

### 3. 课堂提问 · check

我问你一个。HR 同事每个季度要汇总离职访谈，材料是几十份文档，放在公司 Drive 里，每季度都有新的。她希望每次用同一个格式出报告，还要算出各离职原因的占比。你觉得需要哪几样？

（停 3 秒）

我的答案是：Project 放读者和口径，连接器读 Drive 里的新文档，代码执行算占比，格式稳定之后做成 Skill。一次性问答、记忆，这里都不是主角。

为什么不是只靠记忆？因为记忆管的是“关于你的”信息，不是“这一季度的资料”。资料会变，要靠连接器或上传，不靠记忆。

你可能会问：万一一件事两种功能都能做怎么办？那就看题目里的限定词。题目通常会给你一个理由，比如“要交接给新同事”，那就是偏向 Skill 或 Project，因为它们可以留下来、能交接；随手一次的做法交接不了。

### 4. 老师演示 · demo

我现在在 claude.ai 里演示一下怎么用 Claude 帮你配组合。我发这样一段话：

> 我是一家培训公司的运营。每周一我要做三件事：整理上周报名数据并算转化率；根据课程资料写一条公众号推送草稿；把本周要跟进的客户列成清单。请你帮我判断，每件事分别该用 Projects、Artifacts、代码执行分析、Skills、连接器、记忆里的哪几样，并说明理由。

Claude 回来的大意是：转化率要代码执行，因为要算得准；推送草稿放 Artifact，因为要反复改；课程资料放 Project 知识里；客户清单的来源如果在邮箱里，用连接器。

我看完不会直接照收，会问自己两件事。第一，它有没有把“规则、做法、计算”分清？这里分得挺清楚。第二，有没有哪一样是多余的？它顺口提了一句“可以用记忆记住你的偏好”，这个我觉得可有可无，不是这件事的关键，我就不放进我的配方。

你看，Claude 给的是建议，取舍还是你来。

另外，写“为什么”的时候别偷懒。“因为方便”不算理由。“因为每周都要、格式固定、能交接给同事”才算理由。理由越具体，说明你越清楚每样功能是干什么的。

### 5. 你来做 · practice

现在轮到你了。打开一个文档，写下你这周真要做的五件工作。不要写“写文章”这种大词，写具体：“周三给三位客户各发一份进度邮件”“周五整理 120 份问卷结果”。

每件工作，写三行。第一行，这件事是什么。第二行，用哪几样功能。第三行，为什么，还有为什么不用别的。

写的时候，对着我刚才那个小办法：它是规则、做法，还是计算？资料是不是在别的系统里？成品是不是要反复改？

五件里，至少有两件要用到三样或更多的组合。如果你发现五件都只用普通对话，那说明你要么没想全，要么你的工作确实简单，两种情况都值得停下来看一眼。

做对的标志：每个“用哪几样”后面都跟了一个具体理由，而且能说出“为什么不用另一样”。交的东西，就是这五行五件的配方表。

### 6. 这里很多人会卡住 · pitfalls

第一个卡点：把 Skill 当成“更高级的指令”。很多人觉得 Skill 就是写得更长的 prompt。其实 Project 指令管的是“一直生效的规则”，Skill 管的是“需要时才调用的一套做法”。你问自己：这个要求，是每次对话都要带着，还是只在做某件事时才用？前者放指令，后者做 Skill。

第二个卡点：该用连接器的时候，选了上传。资料天天变，你每次手动传，传的永远是旧版本。资料在别的系统里还在更新，连接器更对。反过来，一份定稿的文件，上传就够，没必要接。

第三个卡点：算数交给对话。“占比大概三成多”这种话，Claude 直接说也说得出来，但数据一多就可能算错。凡是要精确的数字，走代码执行。这条和你前面学的 Day 10 是同一条线。

### 7. 小结 · wrap

三句话收住今天。第一，每样功能各有分工，先判断需求是规则、做法还是计算。第二，真实工作多是组合，但不是越多越好。第三，考场上那个最全的选项，经常是错的。

明天我们讲另一个选择：模型档位和 effort，什么时候该用强的，什么时候“更快更便宜”才是对的。

你今天写的五行配方表，别扔，下周真去用一次。你会发现自己写过的组合，用起来比想象中顺手。

## 小测

> 题干和选项用英文（考试语言），解析用中文。全部为匠人原创练习题。

**1.** A project manager at a design agency writes the same kind of client status update every Friday. The format is always the same: three sections and a short risk table. The numbers come from a spreadsheet the team edits throughout the week. Which setup fits best?

- A. Open a new chat each Friday and paste the format and the spreadsheet contents by hand.
- B. Store the format in memory and ask Claude to guess the numbers from last week's update.
- C. Use a Project for the client background, a connector for the live spreadsheet, and a Skill that captures the fixed format.
- D. Run a research task every Friday to rebuild the status update from public sources.

**答案：C**。背景长期有效放 Project，表格每周都在变用连接器读，格式固定的做法打包成 Skill。A 靠手动粘贴，容易漏也难交接。B 让 Claude 猜数字，记忆也不是放每周资料的地方。D 的 research 是查公开来源，这里的数据在团队自己的表格里。

**2.** A school administrator needs the exact percentage of 340 survey responses that rated the cafeteria "poor". She uploaded the responses as a spreadsheet. Which choice is best?

- A. Ask Claude to use code execution to count the ratings and calculate the percentage.
- B. Ask Claude to estimate the percentage after reading the first 50 rows.
- C. Put the question in a Skill so the answer stays consistent.
- D. Turn on memory so Claude can remember the result next time.

**答案：A**。要精确的数，就是计算，交给代码执行。B 只读一部分再估，不精确。C 把一个计算需求塞进 Skill，Skill 是重复的做法，不是计算工具。D 记忆是记住个人偏好，不是算数。

**3.** A consultant is asked a quick, one-off question about how to word a polite reminder email to a client. She is tempted to set up a Project, connect her inbox, and run a research task. What is the best judgment?

- A. Set all three up, because more tools always give a better result.
- B. Run research first, then decide whether a Project is needed.
- C. Create a Skill for polite reminders and call it each time.
- D. Ask in a normal chat, because the task is a one-off and needs none of that setup.

**答案：D**。一次性的小问题，普通对话就够。A 以为越多越好，其实是浪费，也是干扰项常见写法。B 的 research 是多来源调研，措辞问题用不上。C 只问一次，没必要打包成 Skill。

---

## 今天配套的官方内容

1. **官方课程 · [Research for deep dives（Claude 101）](https://academy.claude.com/courses/claude-101/research-mode-for-deep-dives)**（Claude Academy，整节官方标注 10 分钟）
   - 看哪里：「When to use Research」
   - 为什么看：什么时候该开 Research，什么时候普通搜索就够。
   - 打开方式：点链接到官网看，免费，不登录也能看

2. **官方课程 · [Working with skills（Claude 101）](https://academy.claude.com/courses/claude-101/working-with-skills)**（Claude Academy，整节官方标注 15 分钟）
   - 看哪里：整节
   - 为什么看：重复的做法交给 Skill。看完再给你的任务选功能组合。
   - 打开方式：点链接到官网看，免费，不登录也能看

3. **官方教程 · [Choosing between Claude Cowork or Chat](https://academy.claude.com/tutorials/choosing-between-claude-cowork-or-chat)**（Claude Academy，整节官方标注 5 分钟）
   - 看哪里：整节
   - 为什么看：同一件事在聊天里做还是交给 Cowork，五分钟有答案。
   - 打开方式：点链接到官网看，免费，不登录也能看
