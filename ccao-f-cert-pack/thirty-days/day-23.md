# Day 23 · Project 变差了，按层排查

- **所属段**：第 21–25 天 · 配置、知识和用例边界
- **对应考点**：Domain 5 · Configuration and Knowledge Management（15%）· Configuration Lifecycle and Degradation（并连 Domain 1 · Prompt Diagnosis and Iteration）
- **学完能做到**：判断是指令、知识过期、Skill 版本还是累积记忆出了问题，并修好
- **今天的小练习**：拿 3 个“最近变差了”的情景，按排查顺序写出先查什么、怎么修。情景可以用下面课里讲的，也可以换成你自己遇到过的；每个情景写三行：先查哪一层、看到什么算证实、怎么修，就算完成
- **时长**：约 15 分钟

## 旁白剧本

> 讲者：小飞老师

### 1. 开场 · welcome

前两天，我们把 Project 配好了，也把知识源清点过了。今天讲最让人头疼的一幕：原本好好的 Project，有一天突然不对劲了。

答案变啰嗦了，引用了一个早就停用的政策，语气跟平时不一样，甚至冒出一段你根本没给过它的背景。你会怎么办？很多人的反应是：重写指令，或者换一个更强的模型。

今天我要教你的是一个更稳的办法：按层查。做完你手里会有一张自己的排查顺序，下次遇到“最近变差了”，不慌，一层一层往下走。这是 Configuration Lifecycle and Degradation 这个考点，考场上它特别爱出题。

### 2. 讲解 · idea

#### 先分清是哪一种“不好”

排查的第一步，不是动手改，是先判断问题在哪个位置。

有三种情况。一种是这一次没答好：新对话，第一次问就不理想。这多半是请求本身的问题，Day 4 讲过。一种是聊着聊着变差了：对话很长以后跑偏，这是上下文的问题，Day 13 讲过。还有一种，是以前一直好，最近变差了。同一个 Project，同样的问法，结果不如从前。

今天只讲第三种，查配置。这类问题的特点是：不是你这次的问法有毛病，而是 Project 本身有东西变了。

#### 查四层，一层一层来

我给你一个顺序，四层。

第一层，指令。有没有人改过？有没有互相冲突？比如你的 Project 好几个同事都能编辑，有人为了让回答更详细，加了一句“尽量完整”，而原来还有一句“不超过 150 字”。两条打架，Claude 只能猜。现象是整体语气、格式、长度变了。

第二层，知识。是不是过期了？有没有混进无关的文件？现象是引用了旧数据、旧政策，或者答案里出现跟问题不相关的内容。比如 HR 的休假问答 Project，员工问年假怎么算，Claude 报的是去年的规则，而新规则已经在共享盘里更新了。上传的那份没换，答案自然是旧的。

第三层，Skill。Skill 有没有换版本？现象是某个固定流程的输出样式变了。比如每周的汇总报告，本来分三个板块，现在变成了四个。去查一下，是不是有人更新了那个 Skill。

第四层，记忆。有没有旧信息，或者从别的工作串进来的信息？现象是冒出你没给过的背景。比如老师备课的 Project，写三年级的教案，里面突然出现“按你们六年级的进度……”。这个背景不是你这次给的，是记忆里留下的，或者是别的工作串进来的。

#### 两个最常见的根因，单独记

这四层里，有两个根因出现得最多，我让你单独记。

一个是知识过期。修法只有一个：换掉旧文件。不是在指令里加一句“请使用最新数据”。为什么？因为资料里没有新数据，说什么都没用。Claude 能做的，只是读你给它的东西。

另一个是记忆串线。现象是答案里冒出别的客户、别的项目的背景。修法是查看并清理记忆，同时把不相关的工作放进各自的 Project。这跟 Day 14 管记忆是连着的。

有个小窍门帮你定顺序：先查最容易看清的，再查最难看清的。指令和知识，你打开就能读到，几分钟就能排除。Skill 要看版本，稍微费点事。记忆藏得最深，要去设置里翻。所以顺序不是随便排的，是由易到难。你按这个走，大多数时候在前两层就找到了。

#### 三种看着积极、其实没用的做法

做题时，先把这三类选项划掉。

第一种：换更强的模型。缺信息、资料过期、记忆串线，换谁来都一样。只有其他原因都排除了，任务本身确实需要更强的推理，换模型才对。

第二种：在指令里加一句更严厉的叮嘱。比如“务必使用最新数据！”它没有碰到真正的原因。

第三种：让 Claude 自己检查哪里出了问题。它看不到你的配置历史，不知道谁改过指令，也不知道哪份文件换过版本。它只会给你一个听着合理的猜测。

这三种有个共同点：都显得很积极，都是“做了点什么”。但对症吗？不对症。考场上，看着最努力的那个选项，往往就是干扰项。

#### 修的时候，一次只动一处

查到了原因，修的时候也有纪律。一次只改一处。你同时改了指令又换了资料，好了，你也不知道是哪个起了作用。

改完用同一个问题再试一次，跟之前的坏结果并排比较。如果几个人共用这个 Project，把改了什么记下来，写在说明里。这样下次出问题，就有迹可查。

### 3. 课堂提问 · check

来一个。一家小公司的客服 Project，上个月还好好的。这周开始，回答里常常出现一款已经停售的耳机型号。负责的同事说：“我觉得是模型不够聪明，要不换最强的那个？”你怎么判断？

（停 3 秒）

先别换。症状是“出现已停售的产品”，这是旧信息，指向知识层。该去查产品清单那份文件是不是还是旧版本，是不是有人上传了新版却没删旧版，两份都在里面。找到旧的，换掉或删掉，然后用同一个问题再试。

换模型的选项，错在没碰到原因。资料里还有停售产品的信息，换谁来都会引用。

### 4. 老师演示 · demo

我现场演示一次。我有个“课程咨询”Project，学员反馈说，最近回答里会说“课程含一次免费补课”，但这个政策上个月已经取消了。

我先不动手改。我按顺序查。

第一层，指令。我打开指令，读了一遍，没有提补课，也没有互相打架的句子。这一层排除。

第二层，知识。我看知识列表，有两份文件：《课程介绍》和《课程介绍（旧）》。点开旧的那份，里面果然写着“含一次免费补课”。旧版没删，新旧两份同时在，Claude 引用了旧的。

我做了一件事：删掉旧版。只改这一处，不碰别的。

然后我用学员问过的那个问题再问一次：“报名之后可以补课吗？”这次回答是按新政策讲的。把前后两次回答放在一起对比，问题解决。

最后，我在 Project 说明里补了一行：“替换文件时，必须同时删除旧版。”这样下次不会再犯。

我没有重写指令，没有换模型，也没有问 Claude“你为什么答错了”。整个过程就是看日期、看文件、改一处、验证。

### 5. 你来做 · practice

今天的练习，不用真的操作，写出你的判断。我给你三个情景，你按排查顺序写：先查哪一层、看到什么算证实、怎么修。

情景一：公司的报销问答 Project，这周开始，员工问出差餐补标准，答出来的数字比公司现行标准低。

情景二：每周例会纪要 Project，本来按“决议、待办、风险”三块输出，这个月开始变成了五块，格式变了，没有人说过要改。

情景三：一位老师的备课 Project，写初一语文的教案，却总是出现“结合你们校的高三冲刺安排”这样的话。

每个情景，写三行。第一行：先查哪一层，为什么先查它。第二行：怎么证实，比如打开哪个页面、看什么。第三行：怎么修，且只改一处。

写完，对照今天的四层顺序和“看着积极但没用”的三类做法，看你有没有走偏。比如你的修法里有没有出现“换模型”“加叮嘱”“让 Claude 自查”。出现了，回头改。

写的时候别急着下结论。每个情景先问自己一句：这个现象，更像旧的、乱的，还是串来的？

提示一下：情景一多半指向知识，情景二指向 Skill 或指令，情景三指向记忆。但我更希望你自己写出理由。

### 6. 这里很多人会卡住 · pitfalls

第一个卡点：一出问题就重写指令。重写指令感觉最有掌控感，因为指令是你自己写的。但很多时候指令一个字没动，错的是资料。怎么想？先排除，不要先动手。四层按顺序看，花不了几分钟。

第二个卡点：分不清“知识过期”和“记忆串线”。两者现象有点像，都是答案里出现不对的内容。区别在于：过期是出现“旧的、本项目的”信息；串线是出现“别的客户、别的项目的”背景。前者去换文件，后者去清记忆、拆 Project。

第三个卡点：修完不验证。你改了，感觉应该好了，就不再试。怎么想？用同一个问题再问一遍，并排比较。没有对比，你不知道是真的修好了，还是这次碰巧。

### 7. 小结 · wrap

三句话收住。输出变差，先分清是一次的问题、对话太长，还是配置变了。查配置按四层：指令、知识、Skill、记忆。一次只改一处，改完用同一个问题再验证。

明天我们进入 Domain 6，负责任使用、数据保护与治理。第一个话题很实际：这件事，到底能不能交给 AI 做。

你今天写下的这三个排查，不要觉得是练习。以后你真遇到“最近怎么变差了”，翻出来就能用。

## 小测

> 题干和选项用英文（考试语言），解析用中文。全部为匠人原创练习题。

**1.** A team's weekly status-report Project used to produce three sections. This month the reports suddenly contain five sections. A teammate says the Project's saved report Skill was updated last week, but nobody has checked what changed. What is the best next step?

- A. Review the updated Skill, compare it with the previous version, and restore or correct it if needed.
- B. Add an instruction saying "always use exactly three sections" and leave the Skill as it is.
- C. Switch to a more capable model so formatting stays consistent.
- D. Ask Claude to explain why the report format changed.

**答案：A**。输出样式变了，且 Skill 刚更新过，应先查 Skill 版本，对比并恢复或修正。B 在指令里叠加叮嘱，原因没处理，还可能与 Skill 冲突。C 换模型不碰原因。D Claude 看不到配置变更历史，只会给出听着合理的猜测。

**2.** A staff-training Project answers questions about the company's laptop replacement process. Employees report that answers mention a request form that was retired two months ago. The instructions are short and unchanged. The knowledge folder contains both the current process guide and last year's guide. What should be done first?

- A. Add an instruction: "Never mention retired forms."
- B. Delete the old guide from the knowledge source and test again with the same question.
- C. Clear all saved memory in every Project the company owns.
- D. Rewrite the instructions from scratch with stricter wording.

**答案：B**。旧指南和新指南同时在知识源里，答案引用了旧信息，应删掉旧文件再用同一个问题验证。A 指令里没有退役表格的信息，叮嘱帮不上忙。C 范围过大，原因也不在记忆。D 指令没变，重写是对不上症的动作。

**3.** A support team's Project drafts replies to customer complaints. Two team leads each edited the Project instructions last month: one added "Keep every reply under 80 words", the other added "Always restate the customer's full complaint before answering." Since then, replies are cut off mid-sentence or skip the restatement at random. The knowledge files have not changed. What is the best next step?

- A. Upload a fresh copy of every knowledge file.
- B. Clear the Project's memory and start again.
- C. Read the instructions as a whole, resolve the conflict between the two rules with both leads, and test with the same complaints.
- D. Ask customers to write shorter complaints.

**答案：C**。两条后加的指令互相打架：80 个词装不下完整复述，所以输出时而截断、时而漏复述。这是第一层“指令”的问题，要把指令当成一个整体读，和两位负责人一起定下取舍，再用同一批投诉验证。A 知识文件没变，重新上传不对症。B 记忆里没有这两条规则，清空帮不上忙。D 把配置问题推给客户，不现实也不解决问题。

---

## 今天配套的官方内容

1. **官方页面 · [How can I create and manage projects?（Claude 帮助中心）](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects)**（预留 10 分钟）
   - 看哪里：整篇
   - 为什么看：Project 的设置都在哪改，排查时按这篇一项项翻。
   - 打开方式：点链接到官网看

2. **视频 · Troubleshooting skills**（Anthropic 官方 YouTube，全长 3:37）
   - 看哪段：全片
   - 为什么看：Skill 不触发、加载不出来、互相打架，各怎么查。画面用的是 Claude Code，排查思路一样适用。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/YBa1cwaG7is>，原视频：<https://www.youtube.com/watch?v=YBa1cwaG7is>
   - 配套图文课：[Troubleshooting skills（Introduction to agent skills）](https://academy.claude.com/courses/introduction-to-agent-skills/troubleshooting-skills)，官方标注 8 分钟
