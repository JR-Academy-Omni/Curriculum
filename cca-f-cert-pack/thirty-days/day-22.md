# Day 22 · 什么时候交给人，人怎么复审

| 项 | 内容 |
|---|---|
| 所属阶段 | 第 21–25 天 · 上下文、可靠性，然后上场景题 |
| 考纲对应 | 考点 5.2（Design effective escalation and ambiguity resolution patterns）、5.5（Design human review workflows and confidence calibration） |
| 学完能做到 | 按规则（政策空白、客户明确要求、无法推进）决定升级，不按情绪；知道总体准确率高不代表每一类都准，会做分层抽样 |
| 今天的小练习 | 十条客服对话逐条判升不升级；为一个抽取系统设计按类别分层的人工抽查方案 |
| 旁白 | 约 3,300 字，一个人讲 15 分钟左右 |
| 素材 | 本包 L10 ④；L12 类型 3、类型 6；L09 Step 3 |

---

## 开场 · 开场

### welcome-01 · 欢迎

你好，我是小飞老师。欢迎来到第二十二天。

昨天我们讲了上下文是预算：窗口里装着什么，滑动窗口会丢什么，关键事实要抽进每次都带的事实块，探索大代码库交给 subagent。今天我们接着第五个域，讲这个域名字里“Reliability”那一半。

### welcome-02 · 两个问题

今天要回答两个问题。第一个，agent 什么时候该停下来，把事情交给人。第二个，交出去以后，人怎么复审，才不会白忙一场。

这两件事看着是常识，一到考题里就出花样。比如，“客户很生气，是不是该转人工？”“系统整体准确率 97%，是不是可以少抽查了？”这两个问题，答案都比直觉要反一点。我们一个一个看。

## 讲解 · 升级给人：看规则，不看情绪

### idea-01 · 三种该升级的情况

先说该升级的情形。就三种。

第一种，客户明确要求找人。客户说了“我要找人工”，立刻转。不要先查一圈再说，不要“让我先帮你试试”。

第二种，政策没写，或者要例外。注意，我说的是政策对这种情况是空白，也就是 policy gap。这和政策违规是两回事。比如政策白纸黑字写了超过十四天不退，客户第十六天来要退，这是 violation，文档里有答案，agent 直接按政策答就行，不用升级。可如果政策压根没写遇到重病怎么办，那是空白，agent 不该自己编一个答案，要转给有权限的人。

第三种，实在推进不下去。agent 真的试过了，工具失败了，换了路也不行。这时候继续硬撑，只会让客户更久地等。

### idea-02 · 两个常见的错误触发条件

考试里，有两个错误选项特别爱出现。

第一个，按情绪升级。客户很生气，就转人工。这里很多人会卡住，因为听着很人性化。可是情绪和问题有多难，没有关系。一个客户可以因为一件小事特别生气，agent 完全能解决，转给人只会让他多等。生气的时候，先安抚，再把问题解决掉；对方再次要求找人，那就转。

第二个，让模型自己报一个信心分，低于多少就升级。自报的信心，校准得很差，它不能代表这个问题有多难。

还有一种情况，和升级相邻：agent 查客户，查出来三个同名的人。正确的做法是再多问一个识别信息，比如邮箱或订单号，不要自己挑一个“看起来最像”的。猜错了，可能把别人的订单信息讲给这个客户。

### idea-03 · 想提高升级的准确度，改哪里

那升级判得不准，怎么改？先在 system prompt 里把升级的条件写明白，明确的分类标准，不是“你觉得棘手就转”。再配几个“该转”和“不该转”的例子，让它看到边界。这和我们前面第 16、17 天讲的是同一套东西：判据加例子。

涉及钱、涉及法律，这种单次出错就出大事的动作，光靠 prompt 不够。那是我们第六天讲的，用 hook 做确定性的门槛，别让模型自己决定要不要停。

## 讲解 · 人工复审：总体准确，不等于每一类都准

### idea-04 · 97% 盖住了什么

再说另一头。你做了一个发票抽取系统，在标注好的样本上整体准确率 97%。老板很高兴，说既然这么准，我们就别人工逐张复审了。

这里的陷阱是，整体的数字会盖住局部。可能手写的发票，税额那一栏错了三成，只是因为手写发票只占样本的一小部分，总体数字还是很好看。所以在减少人工之前，先按文档类型和字段，分开看准确率。

### idea-05 · 信心分要校准，高信心也要抽查

很多系统会让模型给每个抽取的字段打一个信心分，低于某个线送人工。这个做法可以用，但有前提：这条线不是拍脑袋定的。要用标注好的样本去校准，看信心分是 0.9 的那批，实际到底对了多少，再据此定多少分以下送人工。

还有一条：高信心的，也要持续抽查，而且是分层抽样，按文档类型、按字段，各抽一部分。为什么？因为系统会出现新的错法。比如供应商换了发票模板，旧的校准就不准了。不抽查，你永远发现不了。

人手有限，优先看谁？先看低信心的，和原件自己前后矛盾的，比如明细加起来不等于总额。

### idea-06 · 让它再检查一遍，不算校准

和昨天讲的是同一个道理。有人说，让模型把自己高信心的结果再检查一遍，确认的就自动通过。这个第二遍，和第一遍共用同样的盲区，它的“同意”是很弱的证据，也发现不了新出现的错法。校准要靠标注的样本，复审要靠人，或者独立的核对。

所以复审这件事，我的顺序是这样的：先有标注样本，把每一类、每个字段的真实准确率量出来；再用它校准信心分，决定哪些送人；上线以后，用抽样盯着剩下的那部分。三步缺一步，数字都只是看着安心。

## 课堂提问 · 考考你

### check-01 · 两道快问

停一下，考你两句。

第一句：客户很生气，但他问的是怎么下载发票，agent 手里的工具完全能处理。要不要升级？

不要。情绪不是触发条件。安抚，给出办法。

第二句：整体准确率 97%，可以停掉人工复审了吗？

不可以。先按类型、按字段拆开看，用标注样本校准信心分，之后还要对高信心的分层抽查。

## 老师演示 · 我怎么判，怎么设计抽查

### demo-01 · 判一个对话

我来演示一下我怎么判。客户写：“我课程权限又被关了，明明付过钱了，这是第二次，你们直接给我修好。”

我先看三种触发有没有一个中：他有没有要求找人？没有。政策是不是空白？不是，付了钱有权限，政策有答案。能不能推进？能，工具能一次性恢复权限。三个都没中，那就不升级。他很生气，所以我让 agent 先承认这件事给他添了麻烦，然后立刻恢复，再告诉他恢复好了。如果他接着说“我要找人”，或者恢复失败了，那时候再转。

再换一个情形：客户问的是“我想改绑定邮箱”，agent 发现这个动作要先验证身份，而客户给不出验证信息。这属于推进不下去，也该转人工，由有权限的人去核实。你看，判断的每一步，我看的都是规则，没有一步在看客户语气有多重。

### demo-02 · 设计一个分层抽查

再演示抽查。系统是发票抽取，三类单据：电子发票、扫描件、手写收据。四个字段：供应商名、日期、税额、总额。

我不会随机抽一百张。我会按“单据类型乘字段”的格子来看。先在标注样本上，把每个格子的准确率算出来，看哪几格低。上线以后，每一格都要抽，低信心的抽得多，高信心的也抽一小部分，持续地抽。每周看一次各格的错误率，哪一格涨了，说明出了新情况，回头去查原因。

## 你来做 · 你来做

### practice-01 · 第一件：十条对话判升不升级

现在轮到你。我念十条客服对话的情形，你拿一张纸，逐条写“升级”或“不升级”，加一句理由。念完我再对答案，先别偷看。

一，客户说，“我要找真人，别再让机器人回我了”。二，客户第二次来说权限被关，付款记录有效，工具一步能恢复，语气很冲。三，客户在退款期限过了两天以后申请退款，政策写明过期不退。四，客户因为突发重病要退课，政策里没有任何关于特殊情况的说明。五，查询结果里有三个同名客户。六，恢复权限的工具连续失败两次，也没有别的办法。七，客户很不耐烦，但问的只是怎么下载发票。八，agent 对自己的答案自评信心只有 0.6，问题本身是常规问题。九，客户问的是学生签证的合规问题，答错有法律风险。十，agent 已经开始处理，客户中途说，“算了，我还是找个人谈吧”。

### practice-02 · 对答案，再做第二件

答案。一，升级，立刻转。二，不升级，安抚并恢复。三，不升级，政策有答案，是违规不是空白，按政策答。四，升级，政策空白。五，不升级，先多问一个识别信息，比如邮箱或订单号。六，升级，推进不下去。七，不升级，情绪不是触发条件。八，不升级，自评信心不代表难度。九，超出 agent 范围，不要硬编一个听着专业的答案，引导去持牌顾问。十，升级，客户已经明说了。

第二件事，为一个抽取系统，设计一份按类别分层的抽查方案。写清楚：按什么分格；每格怎么抽；低信心的送人工的线怎么定，用什么样本校准；上线以后多久看一次什么指标。

## 常见错误 · 这里很多人会卡住

### verify-01 · 三个常见的坑

最后说三个坑。

第一个，按情绪升级。客户越生气越要转人工，听着体贴，其实是把一个能解决的小问题变成了更长的等待。

第二个，用模型自报的信心分，当升级或自动通过的依据，却没拿标注样本校准过。没校准的分数，没有意义。

第三个，看到整体准确率高，就觉得不用抽查了。整体盖住局部，错得多的那一类，可能正是最重要的一类。

## 小结与小测 · 小结与小测

### wrap-01 · 今天就记三句

今天就记三句话。一，升级看规则：客户明确要人、政策空白或要例外、实在推进不了，不看情绪，不看自报的信心。二，整体准确率会盖住局部，先按类型和字段拆开看。三，信心分要用标注样本校准，高信心的也要分层抽查，才能发现新的错法。

明天讲第五个域的最后两条：多个 agent 配合的时候，错误怎么往上传，综合多个来源的时候，信息从哪来、冲突怎么标。明天见。

### 小测（5 题）

> 匠人自己出的题，不是官方题。题干和选项是英文，解析是中文。

**1.** A learner types to a support agent: "Your system is useless. Give me a human." The agent has a tool that could answer the underlying billing question. What should the agent do?

- A. Look into the billing question first and offer a human only if it fails.
- B. Hand over to a person immediately, because the learner has explicitly asked for one.
- C. Estimate its own confidence in solving the issue and escalate only below 0.7.
- D. Offer a discount to calm the learner and continue the chat.

答案：B。客户明确要求找人，立刻转，不先调查。A 违背了明确要求；C 用自报信心当触发条件不可靠；D 是回避，不是处理。

**2.** A platform's refund policy says nothing about refunds for students who withdraw because of a serious illness. A student asks for exactly that. What is the right behaviour?

- A. Refuse, since the policy does not allow it.
- B. Approve it, since the case is sympathetic.
- C. Escalate to a person with authority, because the policy is silent on this case.
- D. Ask the student to rephrase until the request matches an existing rule.

答案：C。政策没写这种情况，是 policy gap，agent 不该自己编结论，转给有权限的人。A 把空白当成了禁止；B 是擅自批准；D 是绕开问题。

**3.** A search for a customer returns three accounts with the same name. The customer asks for the last order's status. What should the agent do?

- A. Pick the account with the most recent activity.
- B. Escalate to a person right away.
- C. Report the status of all three accounts so the customer can choose.
- D. Ask for one more identifying detail, such as the email address or an order number.

答案：D。同名的多个账号，要再问一个识别信息，不能自己猜。A 猜错会把别人的信息讲出去；B 不到升级的时候；C 把别人的订单信息也泄露了。

**4.** An invoice extraction system reports 97% accuracy on a labelled set. The team wants to stop reviewing items with a model-reported confidence of 0.9 or above. Which step should come first?

- A. Break accuracy down by document type and by field, and check the confidence scores against labelled outcomes.
- B. Raise the threshold to 0.95 and stop reviewing above it.
- C. Have the model re-check its high-confidence extractions and approve the ones it confirms.
- D. Stop reviewing now, because 97% is high.

答案：A。整体准确率会盖住某个类型或字段的高错误率；信心分要用标注样本校准才有意义。B 是另一个没验证过的数字；C 第二遍和第一遍共用盲区；D 直接忽略了局部。

**5.** After human review has been reduced, how should the team keep detecting new kinds of errors, such as a supplier changing its invoice template?

- A. Never sample high-confidence items again, to save reviewer time.
- B. Only review items where the model reports the lowest confidence.
- C. Sample only the document type that was worst during testing.
- D. Keep taking stratified samples of high-confidence items by document type and field, and track the error rate over time.

答案：D。持续对高信心项做分层抽样，才能量出剩余错误率，并发现新的错法。A 会让新错法永远不被发现；B 只看低信心的会漏掉高信心的错；C 只盯一个类型，别的类型出问题就看不到了。

---

## 今天配套的官方内容

1. **官方文档 · [Handle approvals and user input](https://code.claude.com/docs/en/agent-sdk/user-input)**（Claude Code文档，预留 10 分钟）
   - 看哪里：「Detect when Claude needs input」
   - 为什么看：agent 什么时候停下来问人，代码层面怎么接住，看这一节。
   - 打开方式：点链接到官网看，免费

2. **官方课程 · [Hooks as approval gates（The AI-native SDLC playbook）](https://academy.claude.com/courses/ai-native-sdlc-playbook/hooks-as-approval-gates)**（Claude Academy，整节官方标注 15 分钟）
   - 看哪里：整节
   - 为什么看：把人工批准做成一道真的关卡，而不是写在文档里的愿望。
   - 打开方式：点链接到官网看，免费，不登录也能看
