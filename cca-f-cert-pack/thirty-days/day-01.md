# Day 01 · 这张证考什么、怎么报上名

| 项 | 内容 |
|---|---|
| 所属阶段 | 第 1–5 天 · 认清考试，搭好 agent 的骨架 |
| 考纲对应 | 考试形式与报名链路（官方考纲 v1.2 Exam Details、报名一节）；五个域的权重 |
| 学完能做到 | 说清 60 题 / 120 分钟 / 720 量表分 / 6 个场景抽 4 个 / 五域权重；知道报名卡在哪一步、考试费谁付、证书管多久 |
| 今天的小练习 | 写一份自己的 30 天备考日历，标出两次模考和预计考试日；对照报名链路，写下自己还差哪一步 |
| 旁白 | 约 3,300 字，一个人讲 15 分钟左右 |
| 素材 | `../../CLAUDE_CERT_FAMILY.md` 第一、二、三节；`../SYLLABUS_OFFICIAL.md` 第二、三、四、七节；本包 L01、L02、L03、L05 |

---

## 开场 · 开场

### welcome-01 · 欢迎

你好，我是小飞老师。欢迎来到「30 天突破 CCAR-F」的第一天。

CCAR-F，全名 Claude Certified Architect – Foundations，是 Anthropic 官方的架构师认证。来上这门课的，多半已经在用 Claude 干活了：可能写过一个带工具调用的 agent，可能每天开着 Claude Code，也可能给公司接过一两个 MCP server。你会用，这一点我不怀疑。可考试考的不是“会不会用”，考的是“遇到一个真实系统，你能不能做对那个架构决定”。这两件事，中间差着一段路。接下来三十天，我们就把这段路走完。

### welcome-02 · 三十天怎么走

先交个底，三十天是这么排的。今天讲考试本身和怎么报上名。第二天到第二十三天，把官方考纲的五个域、三十条考点，一条一条过。权重高的域多讲几天，权重低的少讲几天，时间花在分数上。第二十四、二十五天，专门练场景题。最后五天，两次限时模考，加考前冲刺。

每天大概十五分钟听我讲，然后做一个小练习。练习不长，但请你真的动手写。这门考试最怕的就是“听懂了”，一到题目里就选错。

### welcome-03 · 今天下课你手里有什么

今天下课，你手里会有两样东西。一份你自己的三十天备考日历，上面标好两次模考和你打算考试的日子。还有一张小清单：报名这条路上，你现在走到哪一步了，还差什么。

好，我们开始。

## 讲解 · 先把考试的几个数记住

### idea-01 · 题量、时间、及格线

这几个数，全部来自官方考纲 1.2 版，你可以放心记。

六十道题，一百二十分钟。摊下来一题两分钟。题型是场景选择题：给你一段真实系统的背景，问你这里最合适的做法是什么。

及格线是七百二十分。这里很多人会卡住，我得多说一句。七百二十是量表分，范围是一百到一千。它不是百分比，不等于你要答对百分之七十二。量表分是怎么换算的，官方没公开，你也不用去猜。你只要知道：通不通过，看的是总的量表分。

成绩单上会给你每个域的答对百分比。但那个只是给你诊断用的，不参与判定。网上有人说“每个域都要过线”，这是错的。别被吓到。

### idea-02 · 6 个场景抽 4 个

CCAR-F 有个特别的地方，另外几门 Claude 认证都没有：考试从一个六个场景的题库里，随机抽四个出题。

这六个场景是：客服工单处理 agent，用 Claude Code 写代码，多 agent 研究系统，开发者生产力工具，Claude Code 接进 CI/CD，还有结构化数据抽取。

你考试那天碰上哪四个，没人知道。所以别押题。六个都得熟。好消息是，这六个场景都是你工作里真会碰到的东西。你越是平时真干过，越占便宜。

### idea-03 · 五个域和权重

再看五个域。第一域，Agentic Architecture & Orchestration，权重百分之二十七，最高。第二域，Tool Design & MCP Integration，百分之十八。第三域，Claude Code Configuration & Workflows，百分之二十。第四域，Prompt Engineering & Structured Output，也是百分之二十。第五域，Context Management & Reliability，百分之十五。

你看，第一域一个就占了四分之一还多。所以我们第二天到第七天，整整六天都给它。第五域权重最低，也给了三天。它名字里那个 Reliability 很容易被忽略：什么时候转人工、出错了怎么往上报、人工怎么复审，都在这一域里。

## 讲解 · 报名这条路，卡在哪

### read-01 · 个人自己注册不了

讲完考什么，讲怎么报上名。这一段特别重要，因为很多人不是倒在考场上，是倒在报名门口。

CCAR-F 的报名只走一个地方：Anthropic Partner Academy。这个平台不对个人开放自助注册。官方的说法很直接：报名要用挂在 Claude Partner Network 某个伙伴组织名下的公司邮箱，个人邮箱不行。Gmail、QQ、163、Outlook，都注册不了。

如果你自己公司已经是这个伙伴网络的成员，那很简单，用公司邮箱就能进。不是的话，就需要一个已经加入的伙伴给你开通。匠人是 Claude Certified Services Partner，走我们的通道，我们给你开一个匠人域名的邮箱，你用它在 Partner Academy 注册。

### read-02 · 哪些事只能你本人做

账号开通以后，后面的事都是你本人做，谁也代替不了。

你在 Partner Academy 的认证页，读完考试指南和考试政策，点 Register，确认考的是 Claude Certified Architect – Foundations，别报成另一门。然后点 Continue to Pearson。到了 Pearson 那边，你选线上监考还是去考场，选日期时间，然后自己结账，付官方考试费。

我说清楚两件事。第一，匠人不能替你买考试，也不能代发考试名额，没有这回事。第二，考试费不在课程包价里。它在 Pearson 结账时由你直接付，具体多少，以结账页面为准。

### read-03 · 姓名和证书管多久

报名时最容易出事的，是姓名。考试那天要出示政府签发、没过期、带照片的证件，上面的名字要和你报名时的完全一致。拼音、顺序、中间名，一个字母一个字母对。考试资料里的姓名你自己只能改一次，确认以后就锁定了。

最后说证书。拿到以后有效期十二个月。到期前，你回到 Partner Academy 做一次免费、不监考的续证评估，就能续上。可一旦过期了，就得全价重考。所以报名用的那个邮箱，考完别弃掉，一年后你还要用它登录。

## 课堂提问 · 考考你

### check-01 · 两道快问

停一下，考你两句。

第一句：你的朋友说，“七百二十分及格，就是要答对百分之七十二。”他说得对吗？

想好了吗？不对。七百二十是一百到一千的量表分，不是百分比。

第二句：你用自己的 Gmail 去 Partner Academy 注册，能成吗？

不能。要已经登记在伙伴组织名下的公司邮箱。答对这两句，今天最重要的两件事你就拿到了。

## 老师演示 · 我怎么排三十天

### demo-01 · 先倒着排

我来演示一下，我会怎么给自己排这三十天。

我不从第一天往后排，我从考试那天往前倒。先定一个考试日，比如三十五天以后，留几天余地。往前推：考试前两三天，是考前冲刺。再往前，是模考 B。模考 A 和模考 B 之间，至少隔两天。为什么？隔天就做第二套，你会记得一部分题，分数虚高，看不出真实水平。

### demo-02 · 再把五个域填进去

然后把中间那几周，按五个域填进去。我自己的习惯是：每天固定一个时间听课，比如通勤路上，或者午饭后。练习放在晚上，写在一个文档里，三十天都写在同一个文档里。考前你翻这一个文档就够了。

还有一件事，我会在日历最前面写一行：“报名链路走到哪了”。因为开通账号这一步，不一定当天就好。别等到第二十五天，才发现自己还没能登录 Partner Academy。

## 你来做 · 你来做

### practice-01 · 第一件：三十天日历

现在轮到你。第一件事，打开你常用的日历或者一个文档，写下三样东西：你打算哪天考试；模考 A 和模考 B 放在哪两天，中间至少隔两天；每天听课的固定时间。写好了，这就是你的承诺。

### practice-02 · 第二件：报名还差哪一步

第二件事，对照我刚才讲的链路，写一张小清单：有没有能用的公司邮箱，或者匠人开的邮箱；能不能登录 Partner Academy；有没有读过考试指南和考试政策；证件上的名字是什么，拼写记下来。哪一步还没走到，就在旁边打个问号。

这两样写完，今天就算做完了。

## 常见错误 · 这里很多人会卡住

### verify-01 · 三个常见的坑

最后说三个最常见的坑。

第一个，押题。听说某个场景简单，就只准备那几个。四个场景是随机抽的，押错一个，四分之一的题就没底了。

第二个，以为考过就一劳永逸。证书十二个月有效。到期前续证是免费的，过期了就要全价重考。

第三个，拖着不报名。很多人想等学完再报。可开通账号要时间，到时候急，就会乱。今天把报名链路理清楚，心里就踏实了。

## 小结与小测 · 小结与小测

### wrap-01 · 今天就记三句

今天就记三句话。一，六十题、一百二十分钟、七百二十量表分、六个场景抽四个。二，个人邮箱报不了名，考试费在 Pearson 由你本人付。三，证书管十二个月，按时续证免费。

明天，我们正式进第一域，从最基础的东西讲起：agent 的那个循环，到底靠什么停下来。这个问题看着简单，其实很多人写错了。明天见。

### 小测（5 题）

> 匠人自己出的题，不是官方题。题干和选项是英文，解析是中文。

**1.** A colleague says: "The CCAR-F pass mark is 720, so I need to get 72% of the questions right." What is the most accurate response?

- A. Correct, 720 out of 1000 is 72%.
- B. Not quite: 720 is a scaled score on a 100–1000 scale, not a percentage of correct answers.
- C. Correct, but only for the highest-weighted domain.
- D. Not quite: you need 720 in every domain separately.

答案：B。720 是 100–1000 的量表分，不能直接换算成答对的百分比。成绩单上的各域百分比只做诊断，不单独判过线，所以 C、D 也不对。

**2.** How is the CCAR-F exam structured?

- A. 60 items in 120 minutes, with 4 scenarios drawn from a bank of 6
- B. 70 items in 120 minutes, with all 6 scenarios on every exam
- C. 60 items in 90 minutes, with no scenarios
- D. 50 items in 120 minutes, with 3 scenarios drawn from a bank of 5

答案：A。官方考纲 v1.2：60 题、120 分钟，从 6 个场景的题库里抽 4 个。70 题是另外几门 Claude 认证的题量，别记混。

**3.** Which domain carries the highest weight on the CCAR-F blueprint?

- A. Tool Design & MCP Integration
- B. Claude Code Configuration & Workflows
- C. Agentic Architecture & Orchestration
- D. Context Management & Reliability

答案：C。第一域 Agentic Architecture & Orchestration 占 27%，最高。Claude Code 是 20%，不是最高的，这是旧资料里常见的错误。

**4.** A candidate tries to register for the exam on Anthropic Partner Academy using a personal Gmail address. What happens?

- A. Registration works, but the exam fee is higher.
- B. Registration works only for the online proctored option.
- C. Registration does not work; it needs an email on a company domain recognized by a Claude Partner Network organization.
- D. Registration works after a 14-day waiting period.

答案：C。Partner Academy 不接受个人邮箱，报名要用登记在伙伴组织名下的公司域名邮箱。14 天是第一次没通过后的重考等待期，和报名无关。

**5.** Your certificate was granted 13 months ago and you never renewed it. What do you need to do now?

- A. Complete the free, unproctored renewal assessment.
- B. Retake the exam and pay the full fee again.
- C. Nothing; the certificate never expires.
- D. Email support to extend it by another 12 months.

答案：B。证书有效期 12 个月。到期前完成一次免费、非监考的续证评估就能续上；已经过期的，要全价重考。

---

## 今天配套的官方内容

1. **官方页面 · [认证常见问题（Anthropic Partner Academy）](https://anthropic-partners.skilljar.com/page/faq-certifications)**（预留 10 分钟）
   - 看哪里：常见问题列表里和今天有关的几条
   - 为什么看：今天讲的报名资格、公司域名邮箱、续证，都能在这一页对到官方原话。报名前自己核一遍，别只信二手截图。
   - 打开方式：点链接到官网看

2. **官方页面 · [Claude 认证考试页（Pearson VUE）](https://www.pearsonvue.com/us/en/anthropic.html)**（预留 5 分钟）
   - 看哪里：考试介绍、约考和改期几段
   - 为什么看：考试在 Pearson VUE 考，线上监考和考场的入口都从这里看。先认个门，不急着约。
   - 打开方式：点链接到官网看

3. **视频 · How Claude Code Works**（Anthropic 官方 YouTube，全长 2:50）
   - 看哪段：全片
   - 为什么看：还没开始学 agent 就先看这三分钟：收集上下文、动手、验证，后面 29 天都围着这个循环转。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/6bs5b4FltCU>，原视频：<https://www.youtube.com/watch?v=6bs5b4FltCU>
   - 配套图文课：[How Claude Code works（Claude Code 101）](https://academy.claude.com/courses/claude-code-101/how-claude-code-works)，官方标注 5 分钟
