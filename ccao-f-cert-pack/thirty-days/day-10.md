# Day 10 · 选对输出形态

- **所属段**：第 6–10 天 · 判断输出靠不靠谱
- **对应考点**：Domain 2 · Output Evaluation and Quality Control（20%）· Output Adaptation and Format Selection
- **学完能做到**：按读者和渠道选内联回答、artifact、结构化数据、代码执行算数或 Skill 生成的文档
- **今天的小练习**：6 个需求各配一种输出形态，其中一个要精确计算的用代码执行做出来。选一个有真实数字的表格（比如费用或报名数据），让 Claude 在对话里用代码执行算出合计和占比，并把你算的结果和它的对一遍。
- **时长**：约 17 分钟

## 旁白剧本

> 讲者：小飞老师

### 1. 开场 · welcome

这五天里的最后一块拼图，是形态。

前面我们一直在问：这份输出对不对。今天问另一个问题：它长得对不对。同样一份内容，用错了形态，读的人要多花十分钟，甚至直接读不下去。

做完今天，你会有一张形态选择的清单，还会亲手做一次“让 Claude 算数”的操作。你会发现，有些数，千万别让它直接报。

### 2. 讲解 · idea

#### 先问两件事：给谁看，放哪儿用

选形态之前，先问两个问题。读的人是谁？这东西最后放在哪儿用？

比如你让 Claude 整理培训报名情况。如果是你自己想知道“哪个班人最多”，一句话回答就够。如果是要发给老板每周看，你需要一份能反复修改、能单独拿出去的文档。如果是要导进公司系统，那得是系统能读的格式。

形态由用途决定，不由 Claude 的默认习惯决定。

#### 五种常用形态

第一种，内联回答。就是直接在对话里回。适合一句话的答案、简短的解释、快速的建议。不用为一句话专门做个文档。

第二种，Artifact。你可以把它理解成对话旁边一个独立的“成品窗口”，里面是一份可以单独看、反复修改的东西：一个网页、一份文档、一个小工具。适合需要来回改、需要单独拿出去用的内容。比如一份活动日程页，你要改三轮，每一轮都在同一份东西上改。

第三种，结构化数据。表格、CSV、JSON 这些。适合要贴进电子表格、导入系统的内容。你让它给你一大段文字，再自己往表格里抄，就是形态选错了。

第四种，代码执行。这是今天的重点，下面细说。

第五种，Skill 生成的文档。Skill 可以理解成一套提前写好的做事方法，比如公司的周报模板、品牌格式的 PPT。当你需要符合公司统一模板的 Word、PPT、Excel，就用对应的 Skill，而不是每次手把手教它排版。

#### 为什么算数要交给代码执行

这是考试里的高频考点，我说得慢一点。

Claude 本质上是在写文字。你让它直接报出“这 200 条评论里有多少百分比提到了加班”，它是靠“估计”和“感觉”在写数字。条数少的时候可能对，数据一多，就可能出错，而且错得很自然，没有任何提示。

代码执行的意思是：Claude 在对话里写一小段程序，真的去数、去算，再把结果给你。程序算出来的结果是确定的，同样的数据永远是同样的答案。而且它会把计算过程展示出来，你可以检查。

所以凡是要精确的数：求和、占比、平均、统计、增长率，正确做法都是让它用代码执行去算，而不是让它在文字里“心算”。

不过要注意，代码算的是你给它的数据。如果数据本身是错的，或者分类标错了，结果照样错。所以算完以后，还要抽查一下源数据和分类。

#### 读者决定细节

形态选对之后，还要看读者。

同一份季度总结，给老板看，他要的是一页结论加三个关键数字，用结构化的表格最清楚。给执行团队看，他们要的是每个人的待办，用带负责人的清单。给客户看，要的是干净的正式文档，用 Skill 套模板。

所以在请求里，把读者和渠道说清楚，是你对输出形态负责的第一步。比如直接说一句：这份内容要贴进邮件正文，所以不要用复杂表格，用简短的分点。Claude 照着做，你就不用事后重排版了。

还有一点，渠道有限制。手机上读的东西，宽表格会很难看。要粘进微信的内容，复杂格式会丢。你想想最后在哪儿看，再选形态。

### 3. 课堂提问 · check

来一题。你有一份 150 行的报名表，要在汇报里写出“各城市报名占比”。哪种做法最稳？

（停 3 秒）

答案是：上传表格，让 Claude 用代码执行算出各城市的人数和占比，再抽几行核一下分类对不对。

错误选项会这样出现：让 Claude 直接看一眼，报出大概的占比。或者让它算完，再问一遍“你确定吗”。前一个是心算，后一个是自己问自己。

另外还有一种很隐蔽的错误：让它多算几遍，取一致的结果。多次一致，只能说明它每次估得差不多，不是精确计算。

### 4. 老师演示 · demo

我现场做。我上传一份很小的表格：一家小型培训机构 12 个班的月度收费，列有班级、人数、单价、折扣。我发：

> 请用代码执行计算每个班的实收金额（人数乘单价再乘折扣），再算全部班级的总收入，以及收入最高的三个班各占总收入的比例。把结果整理成表格。

Claude 写了一小段程序，运行，给了一个表格：12 行实收金额，总收入，前三名的占比。

我先看它展示的计算步骤，公式是人数乘单价乘折扣，对。然后我挑三行，用手机计算器自己算了一遍，数字一致。最后我看有没有班级被漏掉，12 行都在。

你看，我做了两层检查：代码负责精确，我负责抽查数据范围和公式。这样的结果我才放心放进汇报里。

然后我再换一个需求：同一批数据，让它直接用文字说“哪个班最赚钱”。这种一句话的问题，内联回答就够了，我不需要为此做一个文档。

### 5. 你来做 · practice

今天的练习有两件事，一起做。

第一件，选形态。给下面六种需求，各配一种形态：

1. 你想快速知道一个营销术语是什么意思。
2. 你要写一份活动页面，需要来回修改三轮。
3. 你要把客户名单整理成能导入 CRM 的格式。
4. 你要算出 200 条问卷的平均分和各档占比。
5. 你要做一份符合公司品牌模板的汇报 PPT。
6. 你想让同事在群里快速看到一个结论。

写下每一个你选的形态和一句理由。参考的思路是：1 和 6 内联，2 用 Artifact，3 用结构化数据，4 用代码执行，5 用 Skill。理由比答案重要，你的理由要能说明“读者和用途”。

第二件，亲手算一次。找一份有真实数字的表格，让 Claude 用代码执行算合计和占比。你自己再用计算器算三行，对一遍。如果一致，写一句“核过了”。如果不一致，找出差在哪，是公式、数据范围，还是分类。

### 6. 这里很多人会卡住 · pitfalls

第一个卡点：什么都做成 Artifact。

Artifact 看着高级，很多人看到它就想用。但一句话能说清的事，做个文档反而多了一步。形态是为用途服务的，越简单越好。

第二个卡点：以为让 Claude “仔细算”和“用代码执行算”是一回事。

“仔细算”还是文字推理，会出错。必须明确要求用代码执行，或者上传文件让它分析。考试选项里，“请它一步一步仔细计算”常常是个诱人的错误答案。

第三个卡点：算对了数，就以为整份东西没问题。

代码只保证算术。分类是否标对、数据是否漏行、公式是不是你想要的那个，仍然要你看。精确计算解决的是“算”，不解决“算什么”。

第四个卡点：要结构化数据，却拿到一段文字。

比如你要把名单导进系统，Claude 回了一大段话，还夹着解释。这时候不要自己手工整理，直接告诉它：只输出表格，不要多余说明，列名分别是什么。输出形态是可以明确要求的。

### 7. 小结 · wrap

今天三句话。形态跟着读者和用途走：内联、Artifact、结构化数据、代码执行、Skill 文档，各有各的位置。要精确的数，交给代码执行，不要让它心算。代码算对了，还要你抽查数据和公式。

这样，Domain 2 的五天就讲完了。你手里有了三档结论、五个信号、四种核实办法、四档深度和五种形态。

明天开始进入 Domain 3：面对一件活，该选哪几样功能、哪个档位的模型。你这五天练出来的判断习惯，到那里也用得上。今天能把一个数算对、核对、放进汇报，就已经是一件实实在在的事了。

## 小测

> 题干和选项用英文（考试语言），解析用中文。全部为匠人原创练习题。

**1.** A sales operations manager has a spreadsheet of 400 deals and needs the exact total value and win rate by region for a quarterly review. Which approach is best?

- A. Paste the data into chat and ask Claude to estimate the totals quickly.
- B. Ask Claude to calculate carefully step by step in its written reply.
- C. Ask Claude to use code execution on the uploaded spreadsheet, then spot-check a few regions against the source data.
- D. Ask Claude the same question twice and use the figures if the answers match.

**答案：C**。要精确的数就交给代码执行，再抽查数据和分类。A 是估算。B 的文字推理仍是心算。D 两次一致也可能是同样的错。

**2.** A community manager needs an event schedule page that the events team will edit over several rounds before publishing. Which output form fits best?

- A. A single long paragraph in the chat reply.
- B. An artifact that can be viewed on its own and revised repeatedly.
- C. A JSON file for import into an accounting system.
- D. A code execution result showing totals.

**答案：B**。需要反复修改、单独拿出去用的页面，适合做成 Artifact。A 难以反复修改。C 是给系统导入的格式，和需求无关。D 是计算结果，不是页面。

**3.** An office administrator must produce a monthly report that always follows the company's approved Word template, with fixed headings and branding. What is the most reliable way to produce it consistently?

- A. Describe the template layout in a new chat each month.
- B. Ask Claude for plain text and format it manually every time.
- C. Request a one-line summary in the chat reply.
- D. Use a Skill built for the company template to generate the document.

**答案：D**。每月都要符合固定模板的文档，适合用对应的 Skill 生成。A 每次重新描述容易走样。B 每次手工排版费力。C 一句话摘要满足不了模板要求。

---

## 今天配套的官方内容

1. **官方课程 · [Creating with artifacts（Claude 101）](https://academy.claude.com/courses/claude-101/creating-with-artifacts)**（Claude Academy，整节官方标注 10 分钟）
   - 看哪里：「What are artifacts?」
   - 为什么看：什么适合做成 artifact，什么直接回答就好，看完再做今天的配对练习。
   - 打开方式：点链接到官网看，免费，不登录也能看

2. **官方教程 · [Create and edit files with Claude to eliminate hours of busy work](https://academy.claude.com/tutorials/create-and-edit-files-with-claude-to-eliminate-hours-of-busy-work)**（Claude Academy，整节官方标注 10 分钟）
   - 看哪里：「See file creation at work」
   - 为什么看：表格、报告、批量改文件各走一遍，帮你对输出形态有个画面。
   - 打开方式：点链接到官网看，免费，不登录也能看
