# Day 30 · 考前 48 小时

- 域：全部八个域（考前冲刺）
- 学完能做到：核对预约、证件、OnVUE 环境；用时间分配和三步排除法进考场；知道考完以后怎么办
- 小练习：走一遍考前清单，背熟八域一页速查
- 时长：约 15 分钟 · 讲课：小飞老师

---

## 开场

### 最后一天

第 30 天。我们走到头了。

先停一下，回头看看。第 1 天你填自评表的时候，可能还在想「stop_reason 有几种来着」。现在你写过工具循环，打印过流式事件，算过缓存命中，做过注入实验，建过 golden set，还亲手串了一个应用。这些不是为了考试才做的，它们是你以后上班真会用到的本事。考试只是给它盖个章。

今天不学新东西。今天只做一件事：让你安安稳稳地走进考场。

### 今天做完你手里会有什么

一份打满勾的考前清单，和一张八个域的一页速查。

---

## 讲解 · 考前清单

### 账号和预约

登录 Partner Academy，点 Go to my Pearson account，确认考试日期、时间和时区。时区这一项，很多人在这里栽过跟头，尤其是人在海外、账号设置又是别的时区的。

确认考试资料里的姓名，和你要出示的证件完全一致。

要改期？线上监考最晚考前 1 小时，考场最晚考前 48 小时。过了时限，考试费作废。

### 证件

有效、未过期、政府签发、带照片。姓名和报名时一致。

### 线上监考

用考试当天那台电脑、那个网络，再跑一遍系统检测。

房间：只有你一个人，关门，桌面清空。不能有笔记、书、手机、第二块屏幕。

按确认邮件里的时间提前登录办理入场。迟到超过允许时间，按缺考处理。

### 考场

查好路线，按确认邮件要求的时间提前到。带证件。

### 脑子

最后两天不学新东西。只看复盘表里「知道但判断错」的题，和下面这张速查。睡够。120 分钟读 70 段英文场景，拼的是注意力。

---

## 讲解 · 八域一页速查

### 每个域一句话

域 1，Agent 与工作流：步骤固定用 workflow，路径要模型自己定才用 agent；必须执行的放 hook，不靠 prompt。

域 2，应用与集成：以真正的终止事件为准，读 stop_reason；按错误类型决定重试还是改请求；配置改哪一层，就影响哪一层的人。

域 3，Claude Code：CLAUDE.md 分层叠加；权限模式选够用里最小的；重复流程按用途选 Skill、hook、subagent、plugin。

域 4，评估与调试：LLM 评审先和人工标注对齐再用；先排除集成层，再动 prompt 和模型。

域 5，模型选型与优化：先看用量找大头；缓存断点按变化频率分层，会变的放后面；升级模型先跑回归。

域 6，Prompt 与上下文：上下文膨胀先裁工具输出再压缩；改 prompt 用回归集守住；资料里没有就答找不到。

域 7，安全：不可信内容不当指令；破坏性动作用 hook 确定拦住；key 放服务端，不进客户端。

域 8，工具与 MCP：调错工具先改描述和错误格式；返回裁到够用；本机用 stdio，远程多客户端用 HTTP 加认证。

---

## 讲解 · 考场上

### 120 分钟

第一遍一百分钟左右，平均每题一分四十几秒。不会的，选一个，标记，走。最后二十分钟回看标记的题。没有新的理由，别改答案。

### 三步排除

划掉没回答题目问的那件事的选项：题目问第一步，它给的是长期方案。

划掉违反题干约束的选项：题干说数据不能离开公司网络，它偏要托管。

剩下两个里，选修在根因上的那个。

### 当天的规矩

开考前要接受保密协议。考完以后，不要和任何人讨论具体题目，包括在群里「回忆一下」。这会导致成绩作废、吊销证书、禁考。这一条，请你一定当回事。

多选题，看清选几个。

---

## 课堂提问

### 你先想一想

考试进行到第 40 题，你发现自己在一道题上已经花了四分钟，还是在两个选项之间犹豫。怎么办？

### 讲一讲

选你现在觉得更像修根因的那个，标记，往下走。这道题可能是那 10 道不计分的之一，就算不是，它也不值得赔上后面三十道题的时间。最后二十分钟有空再回来看。

---

## 老师演示

### 我过一遍考前清单

考前两天，晚上，我打开清单。

预约：登录，进 Pearson 账户，日期对，时间对，时区，我特意看了一眼，对。打勾。

姓名：护照拿出来，一个字母一个字母比对考试资料。打勾。

电脑：用明天那台电脑跑系统检测，摄像头、麦克风、网络都过了。打勾。顺手把自动更新关了，免得考到一半重启。

房间：书桌清空，第二块屏幕的线拔了，手机放到客厅。打勾。

然后我只做一件事：把复盘表里「知道但判断错」的那几道题再读一遍，读完速查，关电脑，睡觉。

---

## 动手

### 走你的考前清单

逐项打勾：预约日期、时间、时区；证件和姓名；考试电脑的系统检测；房间；入场时间。

把八域速查读三遍，读到能自己说出每个域那一句。

看到什么算做对？清单每一项都打了勾，没有「应该没问题吧」；速查你能闭着眼睛说出来。

---

## 考完之后

### 通过了

成绩单会给你通过、量表分和各域百分比。证书从授予当天起 12 个月有效。在日历上记一个 10 个月后的提醒，到期前回 Partner Academy 做一次免费的续证评估。过期了就要全价重考，所以这个提醒一定要设。

### 没通过

也没关系，真的。成绩单上的各域百分比，就是你的补强清单。第一次之后要等 14 天才能重考，重考要重新付考试费。这 14 天，按第 28 天和第 29 天的办法复盘，盯住最弱的两个域。

---

## 小结

### 最后三句话

考前核对：预约、时区、证件姓名、电脑和房间。

考场上：一百分钟第一遍，二十分钟回看；三步排除，选修根因的那个。

考完不讨论题目；通过了设好续证提醒，没通过就照着分域百分比补。

三十天，辛苦了。我是小飞老师，祝你考场顺利。

---

## 小测

**Q1.** Two days before an online-proctored exam, which check is most worth doing?

- A. Running the system test on the exact computer and network you will use, and confirming the appointment time zone and ID name.
- B. Learning a topic you have never studied.
- C. Taking three full mock exams in a row.
- D. Changing the name on your exam profile to a nickname.

答案：A。解析：考前要核对的是会让你进不了考场的事：系统检测、时区、证件姓名。最后两天不学新东西，也不要连续刷模考把自己耗空。

**Q2.** After the exam, a colleague asks you to share the questions you saw. What should you do?

- A. Decline; exam content is confidential under the NDA, and sharing it can void your score, revoke the certification, and bar you from testing.
- B. Share them in a private group only.
- C. Share paraphrased versions.
- D. Share only the questions you got wrong.

答案：A。解析：开考前接受的保密协议覆盖题目、选项和场景。泄题的后果是成绩作废、吊销证书和禁考，改写或私下分享都不行。

**Q3.** A certified developer's credential is approaching its 12-month expiry. What should they do?

- A. Nothing; it renews automatically.
- B. Wait until it expires and then renew for free.
- C. Pay the full exam fee before expiry.
- D. Complete the free, unproctored renewal assessment in Partner Academy before it expires.

答案：D。解析：证书有效期 12 个月，到期前在 Partner Academy 完成一次免费、不监考的续证评估即可续期。一旦过期，就要全价重考。

---

## 今天配套的官方内容

1. **官方页面 · [Claude 认证考试页（Pearson VUE）](https://www.pearsonvue.com/us/en/anthropic.html)**（预留 5 分钟）
   - 看哪里：考试介绍、约考和改期几段
   - 为什么看：预约、证件、线上环境，考前 48 小时按官方页面再核一遍。
   - 打开方式：点链接到官网看

2. **官方页面 · [认证常见问题（Anthropic Partner Academy）](https://anthropic-partners.skilljar.com/page/faq-certifications)**（预留 10 分钟）
   - 看哪里：常见问题列表里和今天有关的几条
   - 为什么看：万一要改期或重考，规则在这里，先看再决定。
   - 打开方式：点链接到官网看
