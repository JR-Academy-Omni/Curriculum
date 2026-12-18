# Day 19 · 把重复任务做成能交接的工作流

- **所属段**：第 16–20 天 · 把 Claude 放进工作流
- **对应考点**：Domain 4 · Workflow Design and Integration（18%）· Repeatable Workflow Design
- **学完能做到**：用 Projects、Skills、连接器、代码执行步骤把随手提示变成可复用、可交接的流程
- **今天的小练习**：给一项每周都做的任务写一页交接说明：入口、步骤、输入、验收、出问题找谁。材料：你的一个周期性任务（周报、数据汇总、课表通知都行）和你现有的随手提示；写完交给一位同事看，他不问你就知道怎么开始，算完成
- **时长**：约 15 分钟

## 旁白剧本

> 讲者：小飞老师

### 1. 开场 · welcome

第 19 天，今天这一课特别实用。前三天我们讲的是怎么把一份交付物走完，怎么决定谁做哪一步，怎么认出过度委托。今天讲的是另一个问题：你摸索出来的好用做法，别人能不能接过去？

我猜你有这样的经历：你有一段用了很久的提示，每次都要从旧聊天里翻出来，复制，改几个词。你休假的时候，同事问你“那个周报你是怎么让 Claude 写的”，你说不清楚，因为全在你脑子里和聊天记录里。

今天做完，你会有一页交接说明，一个没参与过的同事拿着它，能做出差不多的结果。

### 2. 讲解 · idea

#### 随手提示的问题在哪

先说一句我的看法：随手提示本身没有问题。它灵活，适合一次性的事。问题出在它被反复使用的时候。

你想，每次都要重新交代同样的背景，今天漏了一句，明天多了一句，输出就会忽好忽坏。更要命的是，这些东西只存在你的聊天记录里，同事看不到，换人接手就得从头摸。

所以考点叫 Repeatable Workflow Design，可复用的工作流设计。核心问题就一个：这件事里，哪些东西是“每次都一样”的，哪些是“每次不一样”的？每次一样的，要固定下来。每次不一样的，留出入口。

#### 四样东西，各放各的位置

把一次性的做法变成工作流，常用四样东西。我把它们和你每周做的事对上。

第一，固定的背景和规则，放在 Project 的指令里。Project 就是 claude.ai 里为一类工作建的独立空间。比如你是培训公司的运营，每周写学员通知。“读者是学员，语气友好，不超过 200 字，不要承诺没确定的事”，这些每周一样的话，写进指令，不用再说。

第二，每次都要查的资料，放在 Project 知识里，或者用连接器接到源头。连接器可以让 Claude 读你的 Google Drive、Gmail、日历。比如课表每周都改，资料放在 Drive 里，用连接器接上，就不用每周手动上传，也不容易用到旧版本。当然，能不能连、连哪些，要看你公司的政策。

第三，固定的步骤和输出样式，做成 Skill。Skill 是一套打包好的做事流程，比如“先核对课表，再写通知，最后按固定格式列出变更点”。你可以理解成：把你脑子里的“标准做法”写成一份说明书，Claude 需要时就按它做。考试里用的是预置的，或者组织审批过的 Skill，不用你自己从头发明。

第四，需要计算的部分，明确写上用代码执行。比如“统计本周报名人数和续报率”，写明让 Claude 在对话里跑代码算，而不是让它凭印象估一个数。算数的部分用代码执行，结果才靠得住。

这四样加在一起，还差一样，也是最容易被忘的：一页说明。

#### 一页交接说明

说明写什么？我给你五项：入口，从哪里开始，是哪个 Project；步骤，每一步做什么；输入，每次要给它什么；验收，人要检查哪几处，怎样算合格；出问题找谁。

衡量好不好，只有一个标准：一个没参与过的同事，拿着这个 Project 和这页说明，能不能做出差不多的结果。不用做得一模一样，差不多就行。

#### 一个容易混的判断

放哪里的问题，考试很爱考。我给你一个口诀式的判断：每次都要重新说的规则，进指令。每次都要查的事实，进知识或者连接器。固定的步骤和格式，进 Skill。要算的数，用代码执行。每次输入的具体内容，留在对话里。

#### 交接之后，流程也会变旧

工作流不是做完就结束。课表换了版式，公司改了写通知的口径，Project 里的资料却没人更新，三个月后输出就悄悄变差了。所以交接说明里，还要写“谁负责更新、多久查一次”。这是 Domain 5 要细讲的内容，今天先埋个种子：能交接，不光是能接手，还要能维护。

还有一点，试着让接手的人先跑三次，用不同的真实输入。第一次顺利可能是运气，三次都过，流程才算立住了。

### 3. 课堂提问 · check

来一个。一位项目经理每周都要把项目周报写成同样的格式：本周进展、风险、下周计划，每次都要手动告诉 Claude 这个格式。她想一劳永逸，该把“固定格式和步骤”放在哪里？

A，每周粘贴到聊天里。B，做成 Skill。C，放进上传的知识文件。

（停 3 秒）

B。固定的步骤和输出样式，是 Skill 的位置。C 也有人选，但知识文件是给 Claude 查事实的，不是用来规定做事步骤的。A 就是随手提示，每周重复，也容易漏。

### 4. 老师演示 · demo

我演示一遍怎么把一个随手提示整理成工作流。我手里有一个每周用的提示，大概是“帮我写周通知，语气友好，课表在附件”。我在 claude.ai 里发：

> 这是我每周用的提示：“帮我写学员周通知，语气友好，课表在附件。”我想把它做成同事也能接手的流程。请帮我拆：哪些该写进 Project 指令，哪些该放知识，哪些适合做成 Skill，哪些要用代码执行。最后帮我起草一页交接说明。

它给了一份拆分。指令里放读者、语气、字数、不要承诺未定的事。知识里放课表和讲师名单。Skill 放“核对课表、写通知、列变更点”的流程。统计报名人数的部分，建议用代码执行。

交接说明它也起草了。我看了一遍，改了两处：它写“出问题找管理员”，我改成了具体的人，我自己；它漏了“发出前我要看一遍讲师姓名”，我补上了。这两处都是它不可能知道的，因为这是我们的做法。

再补一个我常用的检查：我问 Claude 自己。

> 如果一位从没见过这个流程的同事，只拿到这个 Project 和这页说明，他最可能在哪一步卡住？请列三个。

它列了三个：一是不知道课表在哪个文件夹，二是不知道“变更点”要列到多细，三是不清楚发给谁。我一个个补进了说明。这类问题你自己很难看出来，因为你太熟了，Claude 反而能从“新人”的角度提醒你。不过它列的是猜测，最终要不要信，还是得让真同事试一次才算数。

### 5. 你来做 · practice

现在你来。选一项每周都做的任务。

第一步，把你现在的提示找出来，哪怕只有一句话。

第二步，问自己：每次一样的是什么，每次不一样的是什么？一样的，分到指令、知识、Skill、代码执行。不一样的，写成“每次输入”。

第三步，写一页说明，五项都要有：入口、步骤、输入、验收、出问题找谁。

第四步，交给同事。让他不问你，自己试一次。他问的每一个问题，都是你说明里缺的内容，补上。

做对的样子：同事能做出差不多的结果，你不用在旁边解释。第四步别省，这一步最有用。

### 6. 这里很多人会卡住 · pitfalls

第一个卡点：把所有东西都塞进指令。资料、格式、步骤一股脑贴进去，指令变成一大篇，互相打架。不同类型的东西，应该放在不同的位置。

第二个卡点：只做了 Project，没写说明。Project 配得再好，别人不知道什么时候用、用完查什么、出问题找谁，还是接不了手。这是考试里“可交接”这个词的意思。

第三个卡点：验收那一项写成“检查一下”。要写得具体：哪几处要人看，比如数字对原始表，姓名对名单。写得越具体，接手的人越稳。

### 7. 小结 · wrap

三句话。固定的东西固定下来，变化的留出入口。指令、知识或连接器、Skill、代码执行，各放各的位置。最后加一页说明，让没参与的人也能接手。

明天是这一段的最后一天：你的流程做好了，怎么跟老板、同事讲清楚它能做什么、不能做什么。

你今天写的这页说明，哪怕只有半页，也比大部分人手里的东西强。因为它是真的能被别人拿去用的。

## 小测

> 题干和选项用英文（考试语言），解析用中文。全部为匠人原创练习题。

**1.** A recruiter writes the same candidate-update email every Friday and pastes a long set of instructions into a new chat each time. A colleague covering for her cannot reproduce the result. What is the best change?

- A. Ask the colleague to copy the recruiter's old chat and keep editing it.
- B. Move to a more capable model so the instructions matter less.
- C. Shorten the instructions so they are easier to remember.
- D. Create a Project with the standing rules in the instructions and add a one-page handoff note covering inputs, checks, and who to ask.

**答案：D**。可复用要把固定规则放进 Project 指令，再写交接说明，让接手的人拿得到。A 继续依赖私人聊天记录。B 换模型不解决可交接。C 缩短指令也没有让别人能接手。

**2.** A sales operations analyst needs Claude to report each week's closed deals and the exact percentage growth over the previous week from an exported spreadsheet. Which setup is most appropriate?

- A. Ask Claude to estimate the percentage from the spreadsheet by reading it.
- B. Specify in the workflow that Claude runs the calculation with code execution on the uploaded file, and have the analyst spot-check a few figures.
- C. Put the percentage formula into the Project knowledge as a document.
- D. Let Claude calculate and send the report to the sales team directly.

**答案：B**。精确的数字要用代码执行来算，再由人抽查。A 靠估算，不可靠。C 把公式当知识放进去，并不能保证被正确执行。D 去掉了人的检查，发出前没有人把关。

**3.** A team's weekly report uses a fixed three-part structure and a fixed checklist of steps. Today the lead pastes the structure into the chat every week. Where should this fixed process most naturally live?

- A. In an uploaded knowledge file about last year's reports.
- B. In the instructions as a single long paragraph along with the quarterly figures.
- C. In a Skill that packages the steps and output format.
- D. In the user's memory only.

**答案：C**。固定的步骤和输出样式是 Skill 的位置。A 知识文件用来查事实。B 把步骤和变动的数字混在一起，容易冲突。D 只靠记忆，别人用不到，也不稳定。

---

## 今天配套的官方内容

1. **视频 · What are skills?**（Anthropic 官方 YouTube，全长 2:54）
   - 看哪段：全片
   - 为什么看：教一次，以后它自己照做。三分钟看懂 Skill 能帮你把流程固定下来。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/bjdBVZa66oU>，原视频：<https://www.youtube.com/watch?v=bjdBVZa66oU>
   - 配套图文课：[What are skills?（Introduction to agent skills）](https://academy.claude.com/courses/introduction-to-agent-skills/what-are-skills)，官方标注 9 分钟

2. **官方教程 · [Teach Claude your way of working using skills](https://academy.claude.com/tutorials/teach-claude-your-way-of-working-using-skills)**（Claude Academy，整节官方标注 10 分钟）
   - 看哪里：整节
   - 为什么看：用大白话讲怎么把自己的做事方法交给 Claude，不用写代码。
   - 打开方式：点链接到官网看，免费，不登录也能看

3. **官方 Skill 文件 · internal-comms**（anthropics/skills，Apache-2.0 许可，预留 10 分钟）
   - 看哪里：整份
   - 为什么看：一份真实的内部沟通 skill，文字都看得懂。看它怎么把“写周报”拆成别人也能接手的步骤。
   - 放在哪：[`official/anthropics-skills/skills/internal-comms/SKILL.md`](../official/anthropics-skills/skills/internal-comms/SKILL.md)，原文件：<https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/internal-comms/SKILL.md>
