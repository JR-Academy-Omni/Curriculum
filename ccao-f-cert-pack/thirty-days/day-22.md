# Day 22 · 连接器还是上传

- **所属段**：第 21–25 天 · 配置、知识和用例边界
- **对应考点**：Domain 5 · Configuration and Knowledge Management（15%）· Connector and Knowledge Management
- **学完能做到**：权衡连接 Google Drive、Gmail 等来源和直接上传；保持知识新鲜、没有噪音
- **今天的小练习**：给你的 Project 知识源做一次清点：哪些该连、哪些该传、哪些该删、谁负责更新。用昨天配的那个 Project；每份资料一行，写清更新日期、处理决定和负责人，就算完成
- **时长**：约 15 分钟

## 旁白剧本

> 讲者：小飞老师

### 1. 开场 · welcome

昨天我们把一个 Project 的骨架搭起来了：规则放指令，资料放知识源，流程做 Skill。今天我们只盯着其中一样：知识源。

你有没有过这种经历：文件夹里躺着“报价表_最终版”“报价表_最终版2”“报价表_真的最终版”，你都不确定哪个才是现在用的。如果你把这三份一股脑传给 Claude，它也不知道。

今天做完，你会有一张知识源清单，每份资料该连、该传还是该删，谁来更新，写得清清楚楚。这是考纲里 Connector and Knowledge Management 这个考点的核心。

### 2. 讲解 · idea

#### 两条路：上传，或者接连接器

给 Project 喂资料，有两条路。

第一条是上传。你把文件传进去，Claude 看到的就是你传的那一刻的版本。

第二条是连接器。Connector 说白了就是一座桥，把 Claude 和你的 Google Drive、Gmail 这类来源接起来，Claude 读的是源头当前的版本。

两条路没有谁更高级，各有各的合适场合。

#### 什么时候传，什么时候连

先看上传。适合已经定稿、很少变的东西：品牌规范、已经发布的课程大纲、去年的年度总结。它们本来就不怎么动，传进去一份，稳稳当当。

上传的风险是：原件改了，Project 里的还是旧的。而且 Claude 不会提醒你“这份可能过期了”。它会很自信地引用旧数据。

再看连接器。适合经常更新的东西：每周刷新的价格表、团队共享文档里的项目进度、你需要它去查邮件往来的场景。连着源头，原件一改，Claude 读到的就跟着改。

连接器的风险在另一头：范围。你授权了整个网盘，Claude 能读到的就可能比你想的多得多。所以连接器要“只授权需要的文件夹”，别图省事一口气全开。

所以判断很简单。资料会不会变？会变，倾向连接器。不会变，上传就够。再补一句：连接器给出去的是读取的范围，上传给出去的是这一份文件。你想收得紧，就看哪个范围更小。

#### Gmail 这类连接器，多想一步

Google Drive 里放的多是文档。Gmail 不一样，邮箱里什么都有：客户的来往邮件、同事的私下吐槽、别人转发给你的合同。你接上 Gmail，等于让 Claude 有机会读到这一堆东西。

所以接之前问自己一句：这个 Project 要干的活，真需要读邮件吗？比如你要它帮你整理“本周客户来信里的共同问题”，需要。要是只是写周报，那就不必接。用不到的来源，不接。还有一点，公司有规定的先看规定，哪些来源能接，不是你一个人说了算。

#### 知识不管，就会变成负担

不管用哪一条路，知识都需要有人管。管三件事。

第一，保持新。过期的价格表，比没有价格表更危险。没有，Claude 会说“资料里没有”；有一份旧的，Claude 会言之凿凿地报出旧价格，你还发现不了。

第二，保持干净。草稿、重复版本、不相关的文件，都是噪音。噪音多了，Claude 可能引用到不该引用的那份。比如你的招生 Project 里混进了一份内部的薪酬调整草稿，学员问“你们老师薪资怎么样”，它真有可能翻出来。传之前先筛一遍，这个动作很便宜。

第三，写明谁负责。谁更新、多久查一次，记在 Project 的说明里。没写负责人的知识，基本等于没人管。过三个月，大家都以为是别人在更新。

#### 一张小表，管住所有知识源

我建议你做一张很朴素的表，五列：文件名、最后更新日期、连还是传、多久查一次、谁负责。别嫌土。考场上有一类题，就是给你一个知识乱七八糟的 Project，问你最该先做哪一步。答案往往就是“清点一遍：删旧的、去重复的、标日期、定负责人”，而不是“加一句请用最新数据”。

资料里本来就没有新数据，你在指令里写十遍“请使用最新信息”，一点用没有。

### 3. 课堂提问 · check

出一道小题。一位市场经理有个“竞品简报”Project。里面有三份东西：去年定稿发布的行业白皮书，团队每天在共享表格里更新的竞品价格，还有一份没写完的发言稿草稿。她要决定怎么处理。你怎么安排？

（停 3 秒）

白皮书已经定稿不会变，上传。竞品价格天天变，用连接器接到那张表，并且只授权这一张表。发言稿草稿是噪音，拿掉。

注意第三项。很多人会想“留着万一用得上”。留着的代价是，Claude 可能把草稿里没定的观点当成公司口径写出来。考场上，“把草稿也留着，让 Claude 自己分辨”，是一个看着省事、其实不对的选项。

### 4. 老师演示 · demo

我在 claude.ai 里演示一个清点的过程。我手里有一个“门店答疑”Project，知识源里有五份文件。

我打开知识列表，一份份看。第一份《门店服务手册》，三个月前定稿，不常变，保留，写上“上传，每季度查一次，负责人：店长”。第二份《促销价格表》，我点进去看更新日期，是上个月的，可是这张表每周都会改。我的决定是改用连接器接共享表格，授权只给那一个文件，不给整个网盘。

第三份和第四份文件名只差一个“副本”两个字。我打开比较，内容一模一样。删掉一份。第五份是《新品发布会彩排稿》，跟门店答疑一点关系都没有，拿掉。

整理完，我用一个老问题再试一次：“现在满 200 元能减多少？”它答的是最新的促销规则，还主动说明“根据促销价格表”。我拿这个答案去对照共享表格，一致，这一轮清点就算过关。

最后我顺手在 Project 说明里加了一行：“知识由店长负责，每月第一周检查一次。”这一行不起眼，三个月后它就是救命稻草，因为到时候没人记得这些文件是谁放进去的。

我的判断过程就三问：会不会变？是不是干净？有没有人管？

### 5. 你来做 · practice

现在你来做。打开昨天配的那个 Project，找到知识源列表。如果你昨天还没配，就找一个你正在用的 Project。

第一步，把每份资料列成一行。五列：文件名、最后更新日期、连还是传、多久查一次、谁负责。

第二步，每份资料问三个问题。会变吗？会变就考虑连接器，且只授权需要的文件或文件夹。干净吗？草稿、重复版本、无关文件，拿掉。有人管吗？写上具体的人，不写“团队”。

第三步，如果你公司有规定哪些来源可以接，先看规定。没有规定，就按最小范围来：能连一个文件夹就不连整个网盘。

第四步，在 Project 的说明里写一行：“知识由＿＿负责，每＿＿检查一次。”

做完的标准是：表格填完，至少找出一份该删的或该换的文件，并且处理了它。交一张清单就行。

### 6. 这里很多人会卡住 · pitfalls

第一个卡点：以为连接器一定比上传好。连接器听着更“智能”，所以很多人一律选它。可是连接器的范围可能比你想的大，而且定稿不变的资料，连不连没区别。怎么想？不是哪个先进，是这份资料会不会变、范围能不能收紧。

第二个卡点：把过期问题当成指令问题。输出里出现旧数字，第一反应是“再加一句提醒”。但资料本身是旧的，提醒没用。怎么想？先看知识源的更新日期，换掉旧文件。这一点明天还会用到。

第三个卡点：觉得多传点总没坏处。多传的是噪音。传之前先筛一遍：这份资料，回答这个 Project 的问题时会用到吗？用不到，不传。

第四个卡点：清点只做一次。知识源是活的，今天干净，三个月后又乱了。怎么想？把“多久查一次”写进表里，到点就查，哪怕只花十分钟。考纲讲的是 Knowledge 的整个生命周期，不是一次性的搭建。

### 7. 小结 · wrap

今天三句话。会变的资料倾向连接器，定稿不变的资料上传就好。知识要保持新、保持干净，还要写明谁负责。连接器只授权需要的范围。

明天我们进入一个很实用的场景：一个原本好用的 Project，突然变差了，怎么一层一层查出原因。

你今天做的这张清单，其实就是明天排查时最先翻开的那张表。表做得越清楚，出问题时你越不慌。

## 小测

> 题干和选项用英文（考试语言），解析用中文。全部为匠人原创练习题。

**1.** A sales operations manager built a Project that answers reps' questions about discount rules. The rules live in a shared document that finance edits several times a month. Reps have started quoting outdated discounts. Which setup best prevents this?

- A. Upload a fresh copy of the document each quarter and tell reps to double-check.
- B. Connect the Project to the finance document through a connector, limited to that file.
- C. Add an instruction telling Claude to always use the latest discount rules.
- D. Paste the current rules into the instructions so they are always visible.

**答案：B**。折扣规则经常变，连接器读的是源头当前版本，范围只给这一个文件也符合最小授权。A 在两次上传之间依然会过期。C 资料本身是旧的，叮嘱没有用。D 把资料贴进指令，仍然是一份静态拷贝，还会淹没规则。

**2.** A teacher's lesson-planning Project holds the approved curriculum, three older drafts of the same unit plan, and a colleague's personal notes on a different subject. Answers sometimes mix details from the drafts into the lesson plan. What should the teacher do first?

- A. Ask Claude to ignore anything that looks like a draft.
- B. Switch to a more capable model that handles conflicting sources better.
- C. Upload the approved curriculum a second time so it carries more weight.
- D. Remove the outdated drafts and unrelated notes, keeping only the approved material.

**答案：D**。草稿和无关资料是噪音，源头清理最对症。A 让 Claude 去分辨，它没有可靠的办法知道哪份才算定稿。B 换模型不解决资料混乱。C 重复上传只会再增加重复文件。

**3.** A team connected its whole company drive to a Project that only needs the current quarter's marketing plan. A security reviewer asks what should change. Which answer is most appropriate?

- A. Nothing, because Claude only reads files that are relevant to the question.
- B. Disconnect the connector and upload every file individually instead.
- C. Narrow the connection to the folder or file the Project actually needs.
- D. Keep the connection but tell users not to ask about confidential files.

**答案：C**。连接器应只授权 Project 真正需要的范围。A 假设 Claude 会自己避开不相关的文件，这一点没有保证。B 全部改上传会增加过期风险，也没有必要。D 靠用户自觉，不是对授权范围的控制。

---

## 今天配套的官方内容

1. **视频 · Getting started with connectors in Claude.ai**（Anthropic 官方 YouTube，全长 3:43）
   - 看哪段：全片
   - 为什么看：不到四分钟，看连上以后到底是什么样子。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/_jjSS0qGFbI>，原视频：<https://www.youtube.com/watch?v=_jjSS0qGFbI>

2. **官方课程 · [Connecting your tools（Claude 101）](https://academy.claude.com/courses/claude-101/connecting-your-tools)**（Claude Academy，整节官方标注 15 分钟）
   - 看哪里：「Security and permissions」
   - 为什么看：连之前先看它能读到什么，这一节讲权限。
   - 打开方式：点链接到官网看，免费，不登录也能看
