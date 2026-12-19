# Day 21 · 配一个 Project：东西各放哪

- **所属段**：第 21–25 天 · 配置、知识和用例边界
- **对应考点**：Domain 5 · Configuration and Knowledge Management（15%）· Project Configuration；Persistent-Instruction Design
- **学完能做到**：决定每项需求放进指令、知识源还是 Skill；分清持久指令和单次 prompt；隔开不相关的工作
- **今天的小练习**：为自己的一项重复工作配一个 Project，写出指令、列出知识源、标出哪件事交给 Skill。用你这周真做过的一件事，材料只用可以公开的内容；做到指令不超过一屏、知识源逐份列清、Skill 那一项写明步骤是什么，就算完成
- **时长**：约 17 分钟

## 旁白剧本

> 讲者：小飞老师

### 1. 开场 · welcome

前面四个域，我们讲的都是“你怎么跟 Claude 说话、怎么判断它说得对不对”。今天换一个角度：你不想每次都从头交代一遍，那就把交代的东西存起来。这就是 Project 要干的事。

今天是 Domain 5 的第一天，Configuration and Knowledge Management，权重 15%。这一域不考你背功能，考你一个很具体的判断：一件东西，该放进指令、放进知识源，还是做成 Skill。

放对了，Claude 越用越顺手。放错了，它会变得又啰嗦又健忘，还会把规则当参考资料。今天做完，你手里会有一个自己工作里真能用的 Project 骨架。

### 2. 讲解 · idea

#### 一个 Project 里有四样东西

先把地图画出来。Projects 就是 Claude 里的“项目空间”，同一个固定场景的活儿都在里面做。里面主要有四样东西。

第一样是指令。指令是“在这个项目里一直生效的规则”。读者是谁、什么语气、输出多长、哪些话不能说。

第二样是知识源。知识源是“回答时要查的资料”。产品手册、价格表、品牌规范、过往的好文案。

第三样是 Skills。Skill 说白了就是一套固定的做事步骤，比如“按这个模板出周报”“按这张清单审稿”。

第四样是记忆。就是这个项目里慢慢积累下来的信息。它被限定在本项目里，不会跑去别的项目。

#### 判断口诀：规则放指令，资料放知识，流程做 Skill

考试里最爱考的，就是“放错地方”。我给你三句话，记住就够。

规则放指令。“回复不超过 200 字”“资料里没有就直说没有”，这些每次都要遵守，放指令。

资料放知识源。四十页的产品手册，你贴进指令里，指令就被淹了。真正的规则埋在一堆参考内容底下，Claude 很可能照着手册写，忘了字数限制。

流程做 Skill。“先列要点，再按模板写，最后附检查清单”，这是一套固定动作，每次都一样，就适合做成 Skill。

反过来也有坑。你把“回复不超过 200 字”写在一份知识文档的第三页。Claude 会把它当成一段参考资料，不一定当成必须遵守的规则。规则就该放在指令里，站在最显眼的位置。

#### 持久指令和单次 prompt 怎么分工

这是考纲里单独列出的一个考点，Persistent-Instruction Design。意思是：哪些话写进长期指令，哪些话每次临时说。

我用一个办法帮你分：问自己“这句话下周还成立吗”。

比如你是一家培训公司的运营，每周给学员写一封课程通知。读者是报名的成年学员，语气亲切，不超过 300 字，结尾必须有报名链接的位置。这些下周、下个月都成立，进指令。

而“这周的主题是 Excel 函数入门，周四晚八点开课”，下周就变了，这是单次 prompt，每次现说。

写长期指令还有三个小习惯。一是说明原因，“不超过 200 字，因为会贴进手机短信”，比光写“简短”更不容易被误解。二是规则不要打架，“尽量详细”和“不超过 200 字”同时出现，Claude 只能猜你更在意哪条。三是资料里查不到时怎么办，直接写上“资料里没有就说没有，不要自己补”。这一句，能挡住很多编造。

#### 不相关的工作要隔开

最后一个原则：不同的工作，分开建 Project。

比如你同时给两家客户做方案。把两家的资料、两家的口径、两家的禁区全塞进一个 Project，回答 A 客户的问题时，就可能带出 B 客户的信息。更麻烦的是，记忆也在这个范围里累积。

所以一个 Project 对应一个固定场景。场景不一样，就分开。多建两个 Project 不花什么，串了线才花钱。

这里还有一个小细节：记忆是跟着 Project 走的。你在 A 项目里聊过的背景，不会自动出现在 B 项目里。这是好事，它帮你把工作隔开了。但反过来，如果你把两件事硬塞进一个 Project，记忆也会混着积累，将来想拆都不好拆。

### 3. 课堂提问 · check

我来问一个。一位 HR 要做一个“新员工问答”Project。她手里有三样东西：一份 30 页的员工手册，一条要求“回答要用‘你’，不要用‘您’，每次不超过五句话”，还有一套“先确认入职日期，再列出前三天要做的事，最后附联系人”的固定回答顺序。你来分：手册、那条要求、那套顺序，各放哪？

（停 3 秒）

手册放知识源，因为它是回答时要查的资料。那条“用你、不超过五句”放指令，因为每次都要遵守。那套固定顺序，放进 Skill，也可以先写进指令里，等你发现它每次都一模一样、值得打包时再做成 Skill。

很多同学第一反应是“都放指令里，反正 Claude 都看得到”。看得到不等于用得好。指令是用来管规矩的，不是用来堆资料的。

考场上，三样东西各归各位的那个选项，通常就是答案。把手册贴进指令的，把字数要求塞进手册的，都是错的。

### 4. 老师演示 · demo

我现场在 claude.ai 里做一遍。我新建一个 Project，名字叫“课程通知助手”。

先写指令，我只写六行：

> 这个 Project 帮培训运营写每周的课程通知。读者是已经报名的成年学员。语气亲切，像班主任在群里提醒。不超过 300 字，因为会直接贴进微信群。结尾留出报名链接的位置。资料里没有的信息，直接说“这里需要你补充”，不要自己编。

再上传一份知识：课程大纲和上课时间表，一份就够。

然后我发一句单次 prompt：“这周主题是 Excel 函数入门，周四晚八点开课，写通知。”

Claude 回来的稿子，语气对，三百字内，结尾空出了链接位置。我再故意问一句：“再加上周五的补课时间。”它回我：“资料里没有补课安排，需要你补充。”

你看，这一句“不要自己编”，就在这里起作用了。我判断这个配置是对的：规则在指令里，资料在知识里，这周的事在 prompt 里，三层各管各的。

### 5. 你来做 · practice

现在轮到你。选一件你每周都做的事。条件有三个：每周至少一次，每次都要重新交代同样的背景，做错了能改。写周报、回客户常见问题、把会议记录整理成待办，都行。

别选涉及客户个人信息或合同原文的活儿。今天只用可以公开的资料。

第一步，写一句话：“这个 Project 帮我做＿＿，输入是＿＿，输出是＿＿，给＿＿看。”

第二步，写指令。按这个顺序：做什么、读者是谁、格式和长度、语气、必须遵守的规则和原因、资料里没有时怎么办。写完自查两件事：有没有两条规则互相打架，有没有把资料贴进来。

第三步，列知识源。把要查的资料一份份列出来，每份一行。先筛一遍，草稿和重复的拿掉。

第四步，找出一件“固定流程”的事，写成一句话：“如果做成 Skill，它每次都会按＿＿这几步做。”

最后用一个真实输入跑一次。输出符合指令、事实都在知识里能找到，就算做对。你交的东西是三样：指令全文、知识源清单、Skill 的一句话步骤。

### 6. 这里很多人会卡住 · pitfalls

第一个卡点：指令越写越长。很多人觉得写得越全越好，写了一大屏。结果规则之间开始打架，Claude 只能猜。怎么想？指令只放“每次都成立的规则”，一屏以内。其余的，该进知识源的搬走，该临时说的删掉。

第二个卡点：分不清“知识源”和“Skill”。资料是 Claude 要查的东西，Skill 是 Claude 要走的步骤。判断办法是问：这个东西是“被查阅”的，还是“被执行”的？价格表被查阅，审稿清单被执行。

第三个卡点：觉得“一个 Project 装下所有事最方便”。方便的是你，串线的是 Claude。两个客户、两个班级、两个不相关的项目，就分开。考场上看到“把两家客户的资料放在同一个 Project 里”，多半是个坑。

### 7. 小结 · wrap

三句话收住今天。规则放指令，资料放知识源，固定流程做 Skill。每次都成立的话进持久指令，这一次才有的话每次现说。不相关的工作，分开建 Project。

明天我们接着讲知识源：同样是给 Claude 资料，直接上传和用连接器接源头，到底怎么选。

你今天配的这个 Project，哪怕只是个骨架，也比大多数人“每次从头交代”强多了。留着它，我们后面两天都会拿它来练。你会发现，一旦这个 Project 站稳了，每周那件事就从“重新交代一遍”变成“只说这周的新东西”，省下来的就是实打实的时间。

## 小测

> 题干和选项用英文（考试语言），解析用中文。全部为匠人原创练习题。

**1.** A recruiter set up a Project to draft interview invitation emails. The instructions currently contain the company's full 25-page interviewing handbook plus the line "Always address candidates by first name." Drafts often use surnames and titles. What is the best fix?

- A. Move the handbook into the Project knowledge and keep the first-name rule in the instructions.
- B. Rewrite the first-name rule in capital letters at the top of each email request.
- C. Delete the first-name rule and let Claude infer the tone from the handbook.
- D. Move the first-name rule into the handbook so it sits next to the related policies.

**答案：A**。手册是参考资料，应进知识源；称呼规则每次都要遵守，应留在指令里并且不被淹没。B 把持久规则变成每次临时说，容易漏。C 删掉明确规则让 Claude 去猜。D 把规则放进知识文档，Claude 不一定把它当成必须遵守的规则。

**2.** A consultant uses one Project for two unrelated clients, a bank and a school network, and stores both clients' briefs in it. While answering a question about the school network, Claude mentions a reporting deadline that belongs to the bank. Which configuration change best prevents this in future?

- A. Add an instruction saying "Never mix up the two clients."
- B. Ask Claude to double-check each answer before replying.
- C. Create a separate Project for each client with its own instructions and knowledge.
- D. Rename the Project so it mentions both client names.

**答案：C**。不相关的工作应分开建 Project，让资料、指令和记忆各自隔离。A 只是叮嘱，资料仍在一起。B 让 Claude 自检，它看不出哪条信息不该出现。D 改名字不改变内容混在一起的事实。

**3.** A training coordinator notices she types the same sentence in every request: "Audience is new hires, friendly tone, under 200 words, and say so if the source material does not cover the question." Which is the most appropriate way to handle it?

- A. Save the sentence in a document and upload it as knowledge.
- B. Put the sentence into the Project instructions so it applies to every request.
- C. Keep typing it, because instructions are only for the first request.
- D. Turn it into a Skill, since anything repeated should be a Skill.

**答案：B**。每次都成立的读者、语气、长度和“资料里没有就说没有”是持久指令的典型内容。A 把规则放进知识文档，不一定被当成规则。C 对持久指令的理解是错的。D 这是几条规则，不是一套固定步骤，不必做成 Skill。

---

## 今天配套的官方内容

1. **官方教程 · [Intro to Projects](https://academy.claude.com/tutorials/intro-to-projects)**（Claude Academy，整节官方标注 7 分钟）
   - 看哪里：整段短片
   - 为什么看：七分钟的官方入门，边看边把自己的 Project 搭起来。
   - 打开方式：点链接到官网看，免费，不登录也能看

2. **官方课程 · [Introduction to projects（Claude 101）](https://academy.claude.com/courses/claude-101/introduction-to-projects)**（Claude Academy，整节官方标注 15 分钟）
   - 看哪里：「Step 2: Add project instructions」
   - 为什么看：指令写什么、知识库放什么，分开讲的，正好对应今天的归类练习。
   - 打开方式：点链接到官网看，免费，不登录也能看
