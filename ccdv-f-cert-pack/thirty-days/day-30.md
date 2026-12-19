# Day 30 · 考前清单，和明天的模考 B

- 域：全部八个域（考前清单）
- 学完能做到：核对预约、时区、证件姓名和改期时限；用八域的核心判断过一遍“题目会怎么问”；用时间分配和三步排除进考场；知道考后规矩和两条路；知道明天的模考 B 看什么
- 小练习：走一遍考前清单，写下给考试那天自己的一句话
- 时长：约 17 分钟 · 讲课：小飞老师

> 本课旁白以 `narration/script.json` 为准，这份课文与它同步。考试政策来自 `CLAUDE_CERT_FAMILY.md`，技术内容对照 Claude 官方文档。今天不是考试前一天：明天是第 31 天的模考 B，考试日期按第 2 天写的清单走。

---

## 开场

### 找出第 1 天那张表

第 1 天你填过一张自评表：八个域一行一行写下做过的事，还圈出了最没把握的三个。今天先把那张表找出来，放在手边。

那时候你大概还在琢磨 stop_reason 有几种取值。三十天走下来，你写过工具循环，打印过流式事件，算过缓存命中，建了自己的 golden set。

今天不学新东西，考试也还在后面，明天先做模考 B。我们做三件事：把考试的桌子收拾好，把八个域再捋一遍，再把进考场的打法走一遍。

### 对一对

八个域摆在屏幕上，每个点一下换一种标记：第 1 天圈过、现在还虚；圈过、现在稳了；第 1 天没圈、现在才觉得虚。圈过又稳了的，是这三十天的收获；还虚的，明天模考 B 之后优先补。这张表只有你自己能填。

---

## 讲解 · 考前清单

### 收拾考试的桌子

这是闭卷考试，桌上能留的只有电脑和证件。手机放到别的房间；便签、笔记、书都不能在，贴在显示器边上的小纸条也算；第二块屏幕请走，线一起拔掉。房间里只有你一个人，门关上，桌面清空。证件要政府签发、没过期、带照片。

### 时区

预约单上的时间带着时区。Sydney 夏天用 AEDT，比 UTC 快 11 小时；你手机上的上海比 UTC 快 8 小时，差 3 小时。预约在 Sydney 上午 10 点，上海是早上 7 点；预约在 Sydney 凌晨 2 点，上海是前一天晚上 11 点。

最容易栽的，是看到 10 点就按手机上的 10 点去登录，那对 Sydney 来说是迟到了三个小时。悉尼的夏令时大约从十月初用到四月初，过了四月初改回 AEST，比 UTC 快 10 小时，和上海只差 2 小时。所以别心算，每次读预约单上时间旁边的时区，拿不准就回 Go to my Pearson account 再对一次。

### 证件、姓名和改期

证件上的姓名要和考试资料里的完全一致，顺序也算。考试资料里的姓名，你自己只能改一次，确认后锁定，再改要写信给官方支持；考场考试的改名一天同步一次，至少提前 24 小时改好。

改期和取消：线上监考最晚考前 1 小时，考场最晚考前 48 小时，晚了考试费作废。这两个数字第 2 天讲过，不用背，读清楚自己预约的是哪一种就行。

---

## 讲解 · 八域一句话

每个域一句核心判断，再配一个题目会怎么问的小场景，和最容易选错的那一项。

- 域 1，Agent 与工作流：步骤固定用 workflow，每次必须发生的事用 hook。场景：退款前必须留审批记录。容易选错：在 system prompt 里写“务必先记录”，叮嘱不是锁。
- 域 2，应用与集成（20%）：以真正的终止事件为准，读 stop_reason。场景：回答只出半句，状态码 200。容易选错：原样重试，停在 max_tokens 的话再发一遍还是截断。
- 域 3，Claude Code：权限模式选够用里最小的，CI 里用 dontAsk 加允许清单。场景：CI 里审 PR，没人点确认。容易选错：bypassPermissions，它几乎跳过所有检查，只该放在隔离的容器里。
- 域 4，评估与调试：LLM 评审先和人工标注对齐。场景：评审分数涨了，同事觉得变差。容易选错：换更大的评审模型，没有人工标注当尺子，只是错得更自信。
- 域 5，模型选型与优化：缓存断点放在最后一块不变的内容后面，会变的放后面；升级先跑回归。场景：cache_read 是 0，system 开头刚加了请求追踪 ID。容易选错：再加断点，前缀从第一个字起就对不上。
- 域 6，Prompt 与上下文：先裁、再清、后压，硬性要求放 system，没有就说没有。场景：二十轮之后不听要求。容易选错：马上压成摘要，摘要可能把要紧的要求写丢。
- 域 7，安全：外来内容当数据，破坏性动作用 hook 拦，key 放服务端。场景：网页里藏着让助理发邮件的话。容易选错：只在 system prompt 里叮嘱别听网页，这只是降低概率。
- 域 8，工具与 MCP：选错工具先改描述；远程多人共用走 HTTP 加认证。场景一：两个查订单的工具总被调混，容易选错的是补一大段分流规则。场景二：几个团队共用远程 server，容易选错的是把收到的 token 原样转给后面的 API，官方要求后面每个系统各拿各的 token。

---

## 讲解 · 考场上

### 120 分钟和三步排除

七十题，一百二十分钟。第一遍一百分钟左右，留二十分钟回看标记的题。先读题干：现象、线索、约束，最后一句问什么。

第一步划掉没回答问题的，第二步划掉违反约束的，剩下两个选修在根因上的。拿一道 HR 助理语气突然变随便的长题走一遍：A 是季度培训计划，没回答“先做什么”；B 把员工的问题发到公开工具，违反“不能离开公司云账号”；C 重写 prompt，可没人改过 prompt，是改症状；D 查模型别名是不是指向了新版本再锁定 ID，是查根因。

### 多选和回看

有的题会标明要选几个，先看清数字再按这个数选。回看标记的题时，没有新理由就别改答案。新理由是你读到了前面漏掉的限定词，或后面一道题让你想起一个事实。

### 考后不谈题

开考前要先接受保密协议，不接受考试终止、不退费。考题、选项、场景都是 Anthropic 的机密，考完不对任何人说，包括在群里“回忆一下”。违反的后果是成绩作废、吊销证书、禁考。可以聊备考方法和时间安排。

能直接用的一句：
- English: I can't talk about the exam questions; I accepted a confidentiality agreement before the test. Happy to share how I prepared, though.
- 中文：考题我不能聊，开考前签了保密协议。备考的方法，我很乐意分享。

---

## 课堂提问

### 你先想一想

第 40 题，你已经花了四分钟，还在两个选项之间犹豫。平均一题一分四十来秒，怎么办？

### 讲一讲

选更像修根因的那个，标记，往下走。这一道不值得赔上后面好几道的时间，最后二十分钟再回来看。

---

## 老师演示

### 考试前一天晚上，打勾

预约：登录，进 Go to my Pearson account，日期、时间、时区都对。姓名：护照对着考试资料，一个字母一个字母比。电脑：考试那台电脑、那个网络，再跑一遍系统检测。房间：桌面清空，手机放别的房间，第二块屏幕的线拔掉。最后只看复盘表里知道但判断错的题，关电脑，睡觉。

---

## 动手

### 走你的考前清单

选你预约的方式（线上监考或考场）；勾出要核对的几样；选考前最后几天做什么；写下考完同事问起时怎么回；最后给考试那天的自己写一句话，复制带走。

看到什么算做对？清单每一项都打了勾，没有“应该没问题吧”。

---

## 考完之后

成绩单上有通过或不通过、量表分和各域答对百分比。

### 通过了

证书 12 个月有效，通过后可以在 Credly 领取认证的数字徽章。在日历里给自己设一个续证提醒；到期前回 Partner Academy，复习变更的内容，做一次免费、不监考的评估即可续期。一旦过期，只能全价重考。

### 没通过

成绩单上各域的百分比是补强清单，只用于诊断，通过与否只看总的量表分。第一次没过等 14 天，第二次等 30 天，第三次等 90 天，12 个月内同一门最多 4 次，每次都要重新付费。这 14 天照第 28、29 天的办法补最弱的两个域。

---

## 明天的模考 B

条件和模考 A 一样：120 分钟，70 题，不查资料。做完别只比总分，看四样：总分、上次补的两个域、错题的归因（知道但判断错、读题失误）、剩余时间。总分涨而补的两个域没动，说明补法没起作用，要再补一轮；两个域涨了、别的域没塌、时间有富余，可以往下走。平台模考不是官方题库，分数换算不成真考的量表分，用来复盘看趋势。两次都不稳，就把考试往后挪几天，先看改期的时限。

---

## 小结

考前核对预约、时区、证件姓名、电脑和房间，改期时限只记自己预约的那一种。进考场第一遍走完，不会的标记，三步排除选修根因的；考完不说题目。

三十天，你每天做的都是同一件事：读材料，找根因，选最直接的修法。我不替你保证什么，你是一天一天认真走过来的。明天模考 B，考试那天好好吃饭，好好睡觉，考完要是愿意，回来告诉我们结果。我是小飞老师，谢谢你。

---

## 小测

**Q1.** Two days before an online-proctored exam, which task is the best use of your evening?

- A. Cram a topic you have never studied, so that no gap is left before the exam day.
- B. Take two full mock exams back to back to build up stamina for the long session.
- C. Run the system check on the exam computer and match your ID to the booking.
- D. Edit the name in your booking to a nickname, so that it is easier to read out.

答案：C。解析：该核对的是会让你进不了考场的事：系统检测、时区、证件姓名。最后两天不学新东西，也别刷模考把自己耗空。名字要和证件完全一致。

**Q2.** After the exam, a colleague who is also preparing asks you to describe the questions you saw. What is the right answer?

- A. Decline; the agreement covers the questions, options and scenarios.
- B. Paraphrase the questions so that the wording is different from what you saw.
- C. Share only the questions you got wrong, so that your colleague can avoid them.
- D. Share them once your colleague promises not to pass them on to anyone else.

答案：A。解析：开考前接受的保密协议，题目、选项、场景都不能说，群里“回忆一下”也算。后果是成绩作废、吊销证书、禁考。

**Q3.** A certified developer's 12-month certificate is two months from expiry. What is the right step?

- A. Wait until it has expired, then renew it with a free assessment on the same day.
- B. Pay the full exam fee now, so that the 12-month period starts again from today.
- C. Do nothing at all, because certificates in good standing renew themselves each year.
- D. Do the free, unproctored renewal assessment in Partner Academy before expiry.

答案：D。解析：到期之前做一次免费、不监考的评估就能续。一旦过期，就要全价重考。

**Q4.** Your exam at a test centre starts the day after tomorrow at 9 a.m. It is 9 p.m. tonight and you want to move it. What is the situation?

- A. It is still fine, because rescheduling is allowed until one hour before the start.
- B. It is too late, because a test centre booking must be changed 48 hours ahead.
- C. It is fine if you email support tonight and explain why you need to move it.
- D. It is fine as long as you agree to pay a small extra fee for a late change.

答案：B。解析：考场最晚考前 48 小时，今晚到后天上午只剩 36 小时，过了就作废。“考前 1 小时”是线上监考的时限。

**Q5.** Mock exam B shows a total four points higher than mock A, but the two domains you reviewed after A have not moved. How should you read this?

- A. The total went up, so the review worked; leave those two domains alone.
- B. Two different mock exams cannot be compared, so ignore both results.
- C. That review has not worked yet; plan another round on both domains.
- D. Drop those two domains and spend the time on ones you already know well.

答案：C。解析：总分涨，可能是别的域在涨。补的两个域没动，说明补法没起作用，要换个办法再补一轮。

---

## 今天配套的官方内容

1. **官方页面 · [Claude 认证考试页（Pearson VUE）](https://www.pearsonvue.com/us/en/anthropic.html)**（预留 5 分钟）
   - 看哪里：考试介绍、约考和改期几段
   - 为什么看：预约、证件、线上环境，考前再按官方页面核一遍。
   - 打开方式：点链接到官网看

2. **官方页面 · [认证常见问题（Anthropic Partner Academy）](https://anthropic-partners.skilljar.com/page/faq-certifications)**（预留 10 分钟）
   - 看哪里：常见问题列表里和今天有关的几条
   - 为什么看：万一要改期或重考，规则在这里，先看再决定。
   - 打开方式：点链接到官网看
