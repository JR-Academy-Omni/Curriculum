# Day 30 · 考前 48 小时和考场

| 项 | 内容 |
|---|---|
| 阶段 | 第 26–30 天 · 编码 agent 集群，然后上考场 |
| 考纲 | 全部八个域 · 考试政策：预约与改期、证件、线上监考（OnVUE）、成绩单、重考与续证 |
| 学完能做到 | 核对预约、时区、姓名、证件、OnVUE 环境；最后两天只看「知道但判断错」的题和八域速查；考场节奏；考完之后续证或重考怎么办 |
| 今天的小练习 | 打完考前 48 小时清单，隔至少两天后做第二场模考再进考场 |
| 讲课时长 | 约 15 分钟 |
| 老师 | 小飞老师 |
| 底稿 | public/outline.json L18 |

## 旁白剧本

### 开场 · welcome

**welcome-01 · 最后一天**
第 30 天了。先停一下，我想让你回头看看。三十天前，你可能只知道 CCDV-P 是一门很难的、考生产环境的认证。现在，你有了一本自己的上线后运行手册：拆 agent 的派工说明，步骤恢复表，失败分类函数，降级阶梯，变更发布单，埋点字段表，三条告警，一页事故复盘，一套校准过的评审方案，一次成本对账，一张三样齐全排查表，一份配置分层表，还有一次完整的发布评审、一场模考的归因表。这些东西，是你自己一天一天做出来的。

**welcome-02 · 今天做完手里有什么**
今天讲最后一件事：怎么平平稳稳地走进考场。考前 48 小时要核对什么，八个域最容易丢分的判断是什么，考场上怎么用你练好的节奏，考完之后不管通过还是没通过，下一步是什么。讲完你手里会有一张考前清单，和一页八域速查。

### 讲解 · idea — 什么时候可以去考

**idea-01 · 第二场模考看什么**
在讲清单之前，先回答一个问题：你到底准备好了没有？这要看你的第二次模考。条件和第一次完全一样：70 题，120 分钟，一次做完。做完同样按域统计、逐题归因。

这次多看两件事。第一，上次丢分最多的两个域，正确率有没有上来。第二，「知道但判断错」和「读题失误」的数量有没有降下来。这两类降了，说明读题的动作起作用了。

那怎么判断可以去考？两次模考都稳定在你自己满意的水平，没有哪个域明显塌掉，时间有富余。有两句实话我要讲：平台模考的分数不能换算成官方量表分，而且没有任何资料能保证你通过。如果某个大权重的域，比如域 1 或域 2，还在一半上下徘徊，把考试往后改几天，比硬上划算。改期有时限，等一下我讲。

**idea-02 · 报名那条路，再走一遍**
顺便把报名链路再理一遍，免得最后一刻手忙脚乱。Partner Academy 不对个人开放自助注册，需要用挂在 Claude Partner Network 成员公司 partner record 上的公司域名邮箱。个人邮箱，比如 gmail、qq，是注册不了的。你的公司如果已经是成员，可以直接用公司邮箱；匠人也可以为你开通 Partner Academy 账号。

账号有了，剩下的都是你本人做：在认证页点 Register，确认考试和考试资料，再点 Continue to Pearson，选线上监考还是考场，选日期，付考试费。考试费你本人在 Pearson 结账时付，金额以结账页为准。匠人不能代报名，也不能代购考试名额。

### 讲解 · steps — 考前 48 小时清单

**steps-01 · 账号和预约**
先看账号和预约。登录 Partner Academy，点 Go to my Pearson account，确认考试的日期、时间和时区。时区看错，是真实发生过的缺考原因。你想象一下：你住在一个时区，预约系统显示的是另一个，你按自己的时钟晚到了几个小时，这场考试就没了。

然后确认考试资料里的姓名，和你要出示的证件，完全一致。考场预约每天只同步一次，要改，必须至少提前 24 小时。考生自己改姓名，只有一次机会。所以姓名这件事，别拖到最后一天。

**steps-02 · 改期的时限**
万一要改期，时限是这样的：线上监考，最晚开考前 1 小时；考场，最晚开考前 48 小时。过了时限再改，考试费作废。缺考、迟到超过允许时间，同样作废，要重新报名。所以如果你发现自己状态不对，宁可在时限内改期，也别硬着头皮上。

**steps-03 · 证件**
证件必须有效、没过期、政府签发、带照片，姓名和报名时一致。就这四条，一条都不能少。头天晚上把它放在门口，别等到出门那一刻才翻抽屉。

**steps-04 · 线上监考的环境**
如果你选线上监考，也就是 OnVUE，要准备得更细。用考试当天要用的那台电脑、那个网络，提前跑一遍 Pearson 的系统检测。公司电脑常有安全软件、VPN、防火墙策略，会让监考程序起不来，有条件就用个人电脑。网络用有线或稳定的 Wi-Fi，关掉其他占带宽的设备。

房间：一个人，关上门，桌面清空。不能有笔记、书、手机、第二块屏幕。考试中要一直在摄像头视野里，不能和别人说话。入场时，按 Pearson 确认邮件里写的时间提前登录办理，会核验证件和考试环境。迟到超过允许时间，按缺考处理。

选考场的话，查好路线，按确认邮件里要求的时间提前到，带上证件。

**steps-05 · 脑子的准备**
最后两天，不学新东西。这条很难做到，但很重要。你只看两样：复盘表里「知道但判断错」的题，和一页八域速查。然后睡够。120 分钟读 70 段英文场景，拼的是注意力，不是你最后一晚多背了几条。

### 讲解 · steps — 八个域的一页速查

**steps-06 · 域 1 到域 4**
我带你过一遍速查表，每个域一句最容易丢分的判断。域 1，架构与编排：多 agent 不是默认选项；长任务靠检查点和幂等键恢复，不是从头重跑；清上下文要成批，否则打掉缓存。域 2，集成与可靠性：先分清限流、过载、截断、拒绝，再决定重不重试；看是哪个限流维度到顶；变更一次只动一样、灰度、能回滚；检索按提问者权限过滤。

域 3，可观测性：200 不等于正确，要看停止原因分布；指标按版本切片；全文日志有隐私代价；告警对着症状。域 4，调试与事故：先界定范围、对时间线，一次只改一个变量；事故中先止血；事故后变成评估用例。

**steps-07 · 域 5 到域 8**
域 5，评估：能用代码判的不用模型判；评审要对着人工标注校准，没校准不当门禁；小样本的小差异是噪声；安全用例是硬线。域 6，成本与延迟：先做不伤质量的，缓存、精简、批处理，再做换质量的，调 effort、换模型；算每完成一单的成本；看 p95；分清首 token 和完成时间。

域 7，护栏与安全：模型提议，系统批准；私有数据、不可信输入、对外通道三样齐全就拆掉一样；审批绑定具体内容；验证的是「没有发生」。域 8，agent 集群：并行前先切边界；测试独立于实现；无人值守要最小权限、预算、停止条件；必须遵守的放强制层，不靠说明文件。

### 课堂提问 · check

**check-01 · 考考你**
一道和政策有关的题。想象你预约了一场考场考试，周六上午 10 点。周四晚上你才发现自己的证件姓名和报名时的拼写对不上。

> **Question.** A candidate booked an in-person test center exam for Saturday at 10:00. On Thursday evening, the candidate notices that the name on the government ID does not match the name on the exam registration. Which is the most important consideration?
> A. Bring the ID anyway, since the staff usually accepts small differences.
> B. Act immediately: the registration name must match the ID exactly, test center name changes sync only once a day and need at least 24 hours, and rescheduling a test center exam must be done at least 48 hours before the start, or the exam fee is forfeited.
> C. Wait until Saturday and ask the proctor to fix the name on the spot.
> D. Use a personal email to register a second booking under the correct name.

**check-02 · 揭晓**
答案是 B。姓名要和证件完全一致。考场预约的姓名改动，一天同步一次，至少提前 24 小时；而考场考试改期，最晚要在开考前 48 小时，周六 10 点的话，周四 10 点就是时限。这位考生已经在周四晚上了，时限可能已经过去。所以要马上行动，确认手上还有什么选项。

A 是赌运气，没对准「完全一致」这个约束。C 是事后补救，到了现场谁也改不了。D 是换个地方出问题，另开一个预约不是修姓名的办法，反而可能多出一笔考试费。

### 老师演示 · demo

**demo-01 · 倒计时 48 小时**
我们假设一场线上监考考试，周六上午 10 点开考。给你一条倒计时，你照着打钩。

周四上午：登录 Partner Academy，进 Go to my Pearson account，核对日期、时间、时区。看到的是你本地时间，还是别的时区？不确定就换算一遍，写在纸上。同时核对姓名和证件。这时候还有时间补救。

周四晚上：跑 Pearson 的系统检测，用周六要用的那台电脑、那个网络。如果监考程序起不来，周四就知道了，周六你就不会慌。清房间：桌面上除了电脑什么都不留，手机放到摄像头看不到、也够不着的地方。

周五：只看复盘表里「知道但判断错」的题，和八域速查。不做新题，不开新的话题。晚上早睡。

周六：提前登录办理入场，证件放手边。进考场之前，吃点东西，喝点水。

**demo-02 · 考场上的节奏**
考试当天，开考前要接受保密协议。考题、选项、场景，都是 Anthropic 的机密。考完以后，不要和任何人讨论具体题目，包括在群里回忆题目。这会导致成绩作废和禁考，不是小事。

做题的时候，就用你练过的节奏：先读最后一句，圈约束，找线索，排除。多选题看清选几个。不会的题，选一个，标记，走。70 题里有 10 题不计分，你不知道是哪 10 题，所以别在一道题上耗五分钟。最后留时间回看标记的题。有一条我再说一遍：没有新的理由，就别改答案。

**demo-03 · 考完之后**
考完之后，成绩单会给出通过或未通过，一个量表分，和各域答对的百分比。及格线是 720，注意这是 100 到 1,000 的量表分，不是百分比，720 不等于答对 72%。各域百分比只用来诊断，不参与判定通不通过，所以别写成「每个域都要过线」。

通过了：证书从授予当天起 12 个月有效。你去日历上，在 10 个月以后的日子，记一个提醒。到期之前，回到 Partner Academy，完成一次免费的续证评估，不收费。续证要用报名时的账号登录，所以那个邮箱别丢了。要是过期了，就要重新认证，重新考。

没通过：先给自己一点时间。成绩单上的各域百分比，就是你的补强清单。第一次没通过之后，要等 14 天才能重考，这段时间按第 29 天的办法复盘，重点补最弱的两个域。重考需要重新支付考试费，金额以结账页为准。再往后，官方的等待期是 14、30、90 天，滚动 12 个月内同一门最多 4 次。这不是惩罚，是给你把弱域补扎实的时间。

### 你来做 · practice

**practice-01 · 打完考前 48 小时清单**
你有一份真正的任务：把清单变成你自己的。

> **任务**：按你的预约时间，写一张倒计时清单，从考前 48 小时到考试开始。
> **交付**：一张清单，每一项写明具体时间、要做的事、做完的标准。
> **检查**：
> - [ ] 核对了考试日期、时间、时区，并写下了换算后的本地时间
> - [ ] 姓名和证件已核对一致，证件有效、未过期、带照片
> - [ ] 线上监考：已用考试当天的电脑和网络跑过系统检测；考场：已查好路线和到达时间
> - [ ] 写明了最后的改期时限，并确认自己不需要改期

**practice-02 · 第二场模考，然后决定**
清单打完，别马上进考场。如果你还没做第二场模考，先做。

> **任务**：隔至少两天后，做第二场全真模考，同样做域统计和逐题归因。
> **交付**：和第一场的对比：两个弱域的正确率，「知道但判断错」和「读题失误」的数量变化，以及你的决定：按期考，还是往后改几天。
> **检查**：
> - [ ] 两次模考的条件完全一样：70 题、120 分钟、不查资料
> - [ ] 对比了两个弱域有没有上来
> - [ ] 大权重的域，没有在一半上下徘徊；如果有，写了改期的计划和时限
> - [ ] 没有拿模考分数去换算官方分数

### 常见的坑 · verify

**verify-01 · 时区和姓名**
这里很多人会卡住，而且恰恰是和知识没关系的地方：时区看错，姓名对不上。这两个，是真实会让你白白损失考试费的原因。预约确认完，立刻核对，别指望考前一晚还有时间补救。

**verify-02 · 公司电脑和 VPN**
线上监考最常见的意外，是公司电脑上的安全软件、VPN、防火墙，让监考程序起不来。你周六早上才发现，来不及了。所以提前用同一台电脑跑系统检测，能换个人电脑，就换。

**verify-03 · 最后一晚的恐慌复习**
最后两天，看新东西不会让你多得几分，却很可能让你睡不好。你已经有了复盘表和速查表，用它们。睡够，比多看一页重要。

### 小结 · wrap

**wrap-01 · 今天就记住这几句**
第二场模考看三样：弱域有没有上来，「知道但判断错」和「读题失误」有没有降，时间有没有富余。考前 48 小时：预约、时区、姓名、证件、OnVUE 环境，各核对一遍；改期时限，线上监考最晚开考前 1 小时，考场最晚开考前 48 小时。最后两天只看错题和速查表。考场上不讨论题目，不会的标记走，没有新理由不改答案。通过后证书有效 12 个月，到期前免费续证评估；没通过，等 14 天，重新支付考试费，按各域百分比补最弱的两个域。

**wrap-02 · 三十天，谢谢你**
最后，说几句不是考点的话。三十天，每天抽出时间，你从一个会用 Claude 的人，走到了一个会为生产系统负责的人。这条路不容易，你能坚持到今天，本身就不简单。

我不能向你保证通过，没有人能。但我可以说：你每一天做的事，都是在真实的工作里用得上的。考试只是一个检验。不管这次结果怎样，那本运行手册是你的，你以后遇到半夜告警、账单翻倍、灰度出问题，它都会帮到你。

去考吧。深呼吸，先读最后一句。祝你顺利。

## 课后小测

**Q1.** A candidate booked an OnVUE online proctored exam. An hour before the start, the candidate realizes they cannot take the exam that day. According to the policy, what is the latest point at which an online proctored exam can still be rescheduled without losing the exam fee?
A. 48 hours before the start.
B. 24 hours before the start.
C. 1 hour before the start.
D. Any time before the exam is marked as a no-show.

- Answer: C
- Explanation: For online proctored exams, rescheduling or cancelling must be done at least 1 hour before the start; for test centers, at least 48 hours before. Changes after the deadline void the exam fee, and a no-show also voids it.
- 解析：线上监考最晚开考前 1 小时可以改期或取消；考场最晚开考前 48 小时。过了时限再改，考试费作废，缺考也一样作废。

**Q2.** A candidate does not pass on the first attempt. The score report shows a scaled score and the percentage of correct answers in each domain. What should the candidate do next? Select two.
A. Use the per-domain percentages as a list of weak domains to study, using the review method from the mock exam.
B. Expect to retake immediately, since the exam fee is carried over to the next attempt.
C. Plan to wait at least 14 days before the next attempt, and expect to pay the exam fee again.
D. Treat each domain percentage as a pass or fail line that must be reached individually.

- Answer: A, C
- Explanation: The per-domain percentages are for diagnosis and point to the weakest domains. After a first unsuccessful attempt there is a wait of 14 days, and a retake requires paying the exam fee again. Domain percentages do not decide pass or fail, since the result is based on the total scaled score.
- 解析：各域答对百分比只用来诊断，指出最弱的域。第一次没通过后要等 14 天，重考需要重新支付考试费。各域百分比不决定通不通过，判定只看总的量表分。

**Q3.** A candidate passed the exam. Which statement about the certification is correct?
A. It is valid for 12 months from the award date, and a free, non-proctored renewal assessment can be completed in Partner Academy before it expires.
B. It never expires once passed.
C. It is valid for 12 months, and renewal always requires retaking the proctored exam with a new fee.
D. It is valid for 24 months if the candidate passed on the first attempt.

- Answer: A
- Explanation: The credential is valid for 12 months from the award date. Before it expires, the holder can complete a free, non-proctored renewal assessment. If it lapses, the holder must certify again.
- 解析：证书从授予日起 12 个月有效，到期前可以在 Partner Academy 完成免费、非监考的续证评估。如果过期，就要重新认证。

---

## 今天配套的官方内容

1. **官方页面 · [Claude 认证考试页（Pearson VUE）](https://www.pearsonvue.com/us/en/anthropic.html)**（预留 5 分钟）
   - 看哪里：考试介绍、约考和改期几段
   - 为什么看：预约、时区、证件、线上环境，按官方页面最后核一遍。
   - 打开方式：点链接到官网看

2. **官方页面 · [认证常见问题（Anthropic Partner Academy）](https://anthropic-partners.skilljar.com/page/faq-certifications)**（预留 10 分钟）
   - 看哪里：常见问题列表里和今天有关的几条
   - 为什么看：考完以后续证还是重考，规则在这里。
   - 打开方式：点链接到官网看
