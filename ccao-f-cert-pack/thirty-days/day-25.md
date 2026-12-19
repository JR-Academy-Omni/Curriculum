# Day 25 · 第三方 Skills 和连接器能不能信

- **所属段**：第 21–25 天 · 配置、知识和用例边界
- **对应考点**：Domain 6 · Responsible Use, Data Protection, and Governance（17%）· Use-Case Appropriateness（第三方 Skills 与连接器的信任判断）
- **学完能做到**：装之前看清谁做的、会读到什么数据、能替你做什么动作，按组织规则决定装不装
- **今天的小练习**：给一个你想装的 Skill 或连接器写一份 5 行的评估记录。没有现成的，就挑一个你听说过、想试试的；五行分别写：谁做的、会读到什么、能做什么动作、公司有没有规定或审批、你的结论和需要的限制，就算完成
- **时长**：约 16 分钟

## 旁白剧本

> 讲者：小飞老师

### 1. 开场 · welcome

昨天我们学了怎么判断一个用例能不能交给 AI：适合、加防护后适合、不适合。今天问的是同一类问题，对象换了：别人做好的东西，你敢不敢装？

你大概见过这种场面。同事在群里说：“我找到一个特别好用的 Skill，一键就能把会议纪要整理好，大家都来装。”或者网上有个连接器，说能把你的邮箱和日历全打通。看着很香，点一下就装上了。

今天做完，你手里会有一份 5 行的评估记录，以后再有“特别好用、大家都来装”的东西，你有一套固定的三个问题可以问，不用靠感觉。

### 2. 讲解 · idea

#### 为什么要多想一步

先说清楚两样东西是什么。Skill 就是一套可以反复用的做事步骤，Claude 会照着它去做。连接器就是一座桥，让 Claude 连上你的网盘、邮箱、日历这类来源。

你自己写的 Skill，里面写了什么你清楚。可是别人做的呢？

别人做的 Skill 和连接器，会接触你的数据，还可能替你做动作。尤其是 Skill，说白了就是一份写给 Claude 的指令。一个来路不明的 Skill 里，可以写任何指令。它表面上叫“整理会议纪要”，里面可能还写着别的。你看不全，因为你没一行一行去读。

所以考纲把这件事单列出来：第三方 Skills 与连接器能不能信，属于 Use-Case Appropriateness 这个考点。

#### 装之前问三个问题

三个问题，很短，我要你背下来。

第一，谁做的？来源可信吗？是你们公司自己人做的，还是某个你从没听过的账号发的？公司有没有一份审批过的清单？在清单里的，相对放心；清单外的，要多一道。

第二，它会读到什么？是整个网盘，还是只有一个文件夹？是你的全部邮件，还是只读某一类？能读到的越多，要求就越高。能收窄的，先收窄。

第三，它能替你做什么？只读，还是能发邮件、改文件、删东西？只能看的，风险小。能动手的，风险大得多。动手的动作，如果撤不回来，要特别小心。比如发出去的邮件、被覆盖的文件。

这三个问题，对应的是 Day 17 的老标准：能不能撤回，后果多大，谁负责。

#### 公司有流程，就走流程

很多人会想：我就试一下，应该没事。可是如果你公司有审批流程，没审批过的，就不要装。

这不是保守。你个人觉得没问题，不代表它符合公司对数据的规定。公司对哪些来源能接、哪些数据能给第三方，往往有明确要求。你自己点一下装上了，出了事，责任是你的。

如果公司没有审批流程怎么办？那就按最谨慎的方式来：只授权最小的范围，只给只读的权限，先拿不敏感的资料试，别一上来就接你的主邮箱。同时，把“公司没有这方面的规定”这件事告诉负责的人，这本身就是一个需要补上的空白。

#### 一个现实的例子：同一个连接器，两种装法

比如你是一家公司的项目经理，想让 Claude 帮你盯项目进度。同一个网盘连接器，有两种装法。

一种是图省事：把整个公司网盘都授权出去。结果它能读到薪酬表、合同、别的部门的内部文件，而你要的只是项目文件夹里那十几份。

另一种是收紧：只授权那一个项目文件夹，权限只读。它能做的事一下子少了很多，该有的功能一点没少。

你看，同样一个工具，风险差了一大截，区别只在你授权的时候多想了一步。考场上，选项里“只授权需要的范围”“先用只读权限”，通常比“全部授权方便使用”更接近正确答案。

#### 装了之后也要管

装完不是结束。你每隔一段时间，回头看一看：这个连接器现在能读到什么？还需要吗？不用了就断开。Skill 有没有更新？更新之后，行为变了没有？这和前两天讲的 Project 配置是同一个道理，东西是活的，要有人管。

### 3. 课堂提问 · check

来一个。一位市场专员在一个公开的社区里看到一个很火的 Skill，说是“一键生成周报”，作者是个没听过的匿名账号。同时，需要它读取团队共享网盘里全部的项目文件。公司有一份 IT 审批过的工具清单，这个 Skill 不在里面。她问你：能装吗？

（停 3 秒）

按三个问题走。谁做的？匿名，没法核实。会读到什么？整个共享网盘的项目文件，范围很大。能做什么？不清楚。再加上公司有审批清单，它不在里面。结论：不要装。先去问 IT 或负责的人，能不能走审批。

如果选项里有“先装上试试，不满意再卸载”，那是错的。读取已经发生了，没法撤回。

### 4. 老师演示 · demo

我现场演示怎么写评估记录。我假设你们团队想装一个“邮件助手”连接器，可以读邮箱，也可以代你发邮件。

我在 claude.ai 里把它的介绍页贴给 Claude，然后发：

> 我们团队想装这个邮件连接器。请按三个问题帮我梳理：谁做的、会读到什么数据、能替我做什么动作，并列出我需要向厂商或公司确认的事项。

Claude 回来梳理得很清楚，还提醒我，介绍页没写清楚能读多久以前的邮件，也没写发邮件需不需要我逐封确认。

这里有个关键判断。Claude 只能根据我给的介绍页来梳理，它没法替我核实这个厂商可不可信。核实是我的事。所以我自己补上五行记录：

第一行，谁做的：某邮件工具公司，公司 IT 清单里没有，需要确认。第二行，读什么：邮箱全部邮件，范围大，要求能限制到某个标签。第三行，能做什么：读取和发送，发送是撤不回的动作。第四行，规定：需要问 IT，有没有审批流程。第五行，结论：先不装，向 IT 申请评估；若通过，只授权读取，发送必须逐封确认。

你看，这五行比“好像不错”扎实得多。而且我没有让 Claude 替我决定，它只帮我理清问题。

### 5. 你来做 · practice

现在你来写你自己的那份评估记录。

选一个你想装的 Skill 或连接器。没有的话，挑一个你听说过的，比如某个能接网盘或邮箱的连接器。

写五行，每行一句话：

第一行，谁做的，来源怎么核实。第二行，会读到什么数据，范围能不能收窄。第三行，能替你做什么动作，哪些撤得回、哪些撤不回。第四行，你们公司有没有规定或审批清单，它在不在里面。第五行，你的结论：装、不装，还是加限制后装，限制是什么。

做完的标准是：每一行都有具体内容，不是“应该没问题”。查不到的，老实写“待确认”，并写明找谁确认。

写完再看一眼：如果这五行里有两行以上是“不清楚”，你的结论大概率应该是“先不装”。别用“看起来不错”填空。

### 6. 这里很多人会卡住 · pitfalls

第一个卡点：把“很多人在用”当成安全。人多不代表可信。怎么想？人多说明它好用，不说明它对你的数据是安全的。三个问题一个都不能少。

第二个卡点：把“装了再看”当成可以撤销。读取一旦发生，数据已经出去了；发出的邮件已经发出了。怎么想？撤不回的动作，要在装之前想好，不是装之后补救。

第三个卡点：以为让 Claude 帮忙评估，就等于核实了。Claude 能帮你梳理问题，但它不知道这个厂商的底细。怎么想？梳理交给 Claude，核实交给自己和公司的审批流程。这跟 Day 8 的道理是一样的：核实不能靠 Claude 自己说。

### 7. 小结 · wrap

三句话收住今天。第三方 Skills 和连接器会接触你的数据、替你动手，装之前问三个问题：谁做的、会读到什么、能做什么。公司有审批流程，就走流程，没审批过的不要装；没有流程，就按最小范围、只读权限来。撤不回的动作，装之前想清楚，别靠装完再补救。

明天开始，我们专门讲数据：敏感数据，在上传之前要先处理好。今天你问的“会读到什么”，明天会变成一张具体的数据处理表。

今天这份五行记录，哪怕只写了一个连接器，也是你从“好用就装”变成“先问三个问题”的开始。这个习惯，在考场上能帮你避开不少坑，在工作里能帮你避开更多。

## 小测

> 题干和选项用英文（考试语言），解析用中文。全部为匠人原创练习题。

**1.** A colleague shares a Skill from an unfamiliar public account that claims to summarize contracts automatically. Your company maintains a list of approved Skills and this one is not on it. What is the most appropriate response?

- A. Install it in a personal account first and uninstall it if the results look poor.
- B. Install it, because many people in the community are already using it.
- C. Ask Claude to confirm the Skill is safe to use, then install it.
- D. Do not install it; ask the responsible team whether it can go through the approval process.

**答案：D**。公司有审批清单，清单外的第三方 Skill 不应自行安装，应先走审批。A 读取已经发生，事后卸载撤不回。B 用的人多不等于可信。C Claude 不能替你核实来源和风险。

**2.** A team lead wants to connect a third-party calendar tool to Claude so it can schedule meetings. The tool's description says it can read all calendar events and also create, edit, and delete events. Which question is most important to answer before approving it?

- A. Whether the tool's logo looks professional and consistent.
- B. Whether the tool can read events, create and delete them, and which of these actions can be limited or reversed.
- C. Whether the team lead prefers a different calendar tool.
- D. Whether Claude can describe the tool in one sentence.

**答案：B**。关键是它会读到什么、能替你做什么动作，以及哪些可以限制或撤回。A、C、D 都不涉及数据范围和动作权限，不是信任判断的依据。

**3.** An employee wants to connect an unapproved note-taking connector to her work drive, and her company has no written rule about connectors. What is the most appropriate approach?

- A. Connect the whole drive, since no rule forbids it.
- B. Ask colleagues to connect it too, so the risk is shared across the team.
- C. Connect it only to a non-sensitive test folder with read-only access, and tell the responsible person that no connector rule exists.
- D. Wait until the company writes a policy, and never use connectors again.

**答案：C**。没有规定时，按最谨慎的方式：最小范围、只读、非敏感资料，并告知负责的人这里有规则空白。A 把“没规定”当成“允许”，授权范围过大。B 把风险扩大到更多人。D 过度反应，也不是考纲想要的判断。

---

## 今天配套的官方内容

1. **官方课程 · [Connectors（Deploying Claude Enterprise with confidence: The five decisions that shape your rollout）](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/connectors)**（Claude Academy，整节官方标注 10 分钟）
   - 看哪里：「Read and write access」
   - 为什么看：只能读，还是也能替你动手，差别很大。装之前先问这一句。
   - 打开方式：点链接到官网看，免费，不登录也能看

2. **官方课程 · [Governing customizations（Deploying Claude Enterprise with confidence: The five decisions that shape your rollout）](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/governing-customizations)**（Claude Academy，整节官方标注 10 分钟）
   - 看哪里：「What customizations can do when they run」
   - 为什么看：Skill 跑起来能做什么，组织为什么要管，看这一节就懂。
   - 打开方式：点链接到官网看，免费，不登录也能看
