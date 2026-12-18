# Day 18 · 认出过度委托

- **所属段**：第 16–20 天 · 把 Claude 放进工作流
- **对应考点**：Domain 4 · Workflow Design and Integration（18%）· Delegation and Workflow Redesign
- **学完能做到**：发现“整件事都扔给 AI”埋下的风险，把关键一步收回给人
- **今天的小练习**：改 3 个过度委托的流程，每个写出收回哪一步、谁来做。材料：下面讲解里的三个场景，或你自己工作里见过的“全自动”做法；每个流程写清“原来怎么做、收回哪一步、谁来做、Claude 还保留哪些活”，三个都写完算完成
- **时长**：约 15 分钟

## 旁白剧本

> 讲者：小飞老师

### 1. 开场 · welcome

第 18 天，坚持到这里很不容易。昨天你拿到了 Delegation 的四条标准，还填了自己的分工表。今天我们换个角度：不讲怎么分，讲怎么找出分错了的。

你想想，工作里最常见的出事方式是什么？很少是 Claude 乱写了几个字。更多是一个流程设计出来的时候，就把本该由人把关的那一步，悄悄省掉了。省的人往往觉得自己是在提高效率。

今天做完，你会学到三个识别信号，还会改出三个流程。考场上这类题，有了信号，基本一眼就能认出来。

### 2. 讲解 · idea

#### 过度委托长什么样

过度委托，就是把该由人判断的事，整件交给了 AI。注意这里的“整件”。不是说 AI 不能参与，而是参与到了最后一步，中间没有任何人停下来看一眼。

我给你三个很常见的场景。

场景一。一家公司招人，简历特别多。有人想了个办法：让 Claude 读每份简历，直接给出“录用”或“不录用”，不合格的自动发拒信。听起来很省事。问题在哪？录用与否关系到一个人的工作机会，这是风险高，也要有人负责。更麻烦的是，如果 Claude 的判断里带着偏见，比如对某类经历、某些学校有倾向，这个流程会把偏见批量复制，还没人发现。

场景二。客服部门让 Claude 自动回复所有投诉邮件，包括情绪激动的。其中有一封，客户的家人刚住院，他是因为订单延误很崩溃。Claude 回得很礼貌，但是模板味很重，客户看了更生气。这类场景需要的是理解对方的处境，也就是同理心，而且回复发出去就撤不回来了。

场景三。法务同事让 Claude 起草一份合作条款，然后不经复核直接放进合同发给对方。条款里有一句看着很普通的话，其实把我们的责任范围放大了。合同签了，责任就是公司的。Claude 不会为这份合同负责，签字的人才会。

#### 三个识别信号

你发现了吗？三个场景有共同点。我归成三个信号。

第一，高风险加上“全自动”。涉及人的去留、钱、法律责任、安全，同时流程里写着“自动”“无需人工”。看见这个组合，先警惕。

第二，最后一步没有人。流程跑完，结果直接发出去、录进系统、写进合同，中间或最后没有一个具体的人看过。

第三，没有明确的负责人。问一句“出了问题谁来负责”，答案是“系统”或者“AI 判断的”。这就是红灯。

#### 怎么改：收回关键一步，别全拿回来

识别出来之后，怎么改？很多人的第一反应是：那就别用 AI 了。这又走到了另一个极端。

好的改法，是只把关键一步收回给人，其他的继续让 Claude 做。

招聘那个场景：Claude 可以把简历按岗位要求整理成摘要，列出每位候选人和要求的对应情况。但“谁进面试、谁录用”由招聘经理决定。

客服那个场景：Claude 给每封邮件起草回复，同时把涉及大额退款、情绪激动的挑出来，这些由客服主管亲自处理。

合同那个场景：Claude 起草，法务逐条审，改完才对外发。

你看，这三个改法有个共同点：Claude 的活没少多少，人只多了一个很具体的动作。

#### 还有一种更隐蔽的：悄悄长出来的过度委托

上面三个场景，都是一开始就设计成全自动的。还有一种更隐蔽，是慢慢变出来的。

比如你部门原来的流程是：Claude 起草，主管看过再发。头一个月，主管认真看。三个月后，Claude 一直没出过错，主管开始只看开头，再后来直接点“同意”。这个流程在纸面上还写着“人复核”，实际上最后一棒已经没人了。

这种情况，考试里会用另一种说法描述：“团队逐渐不再核对输出。”对应的纠正动作是恢复真实的检查，比如固定抽查比例，或者让复核人必须在清单上逐项确认，而不是再加一道 AI。这也是 AI Fluency 里 Diligence 的意思：Diligence 就是对 AI 参与的结果，你一直负责到底。

### 3. 课堂提问 · check

我来考你。一位学校行政说：“我让 Claude 自动给全体家长发送学生违纪通知，已经设定好模板，Claude 会根据记录填入学生的情况。”你听出了哪个信号？怎么改最合适？

（停 3 秒）

信号是：高风险加自动，而且最后一步没有人。违纪通知涉及学生和家庭，要有分寸，发出去撤不回来。合适的改法是：Claude 生成每份通知的草稿，班主任核对事实和措辞，再发出。选项里如果有“让 Claude 在发之前再检查一遍”，别选，那还是没有人。

### 4. 老师演示 · demo

我在 claude.ai 里演示一个很实用的技巧：让 Claude 帮你审查一个流程。我发：

> 下面是我们部门的一个流程，请从“是否过度委托”的角度审查。流程：员工提交请假申请，Claude 根据请假规则自动判断批准或拒绝，并直接通知员工。请指出哪些步骤风险较高，哪一步应该由人来做，并给出修改后的流程。

Claude 回得不错。它指出：批准请假涉及员工权益，拒绝请假可能引起纠纷，应由直属主管最终决定。它建议改成：Claude 对照规则给出“符合/不符合/需要主管判断”的预判，主管确认后再通知。

我再追问：“如果主管很忙，不看就批怎么办？”它提了个办法：只把“不符合”和“需要判断”的推给主管，“符合”的由主管批量确认。我觉得有道理，这样既减少了主管的负担，又保留了人的最后一棒。

注意，这是它给我的建议，最后用不用，是我对着自己部门的实际情况来决定的。

最后我做一个小检验，让 Claude 站在反方：

> 假设这个流程出了严重事故，请你推测最可能是哪一步出的问题，以及事故发生后追责会落到谁头上。

它的回答很有启发：它说最可能出问题的是“拒绝”决定被直接发出，没有人看过；追责时，找不到一个明确的签字人，会变成部门的管理责任。这句话我觉得点到了要害。你也可以拿它检查自己的流程，问一句“出事了谁担”，答不上来就是红灯。

### 5. 你来做 · practice

现在你来改三个流程。可以用我讲的那三个，也可以用你工作里见过的。

每个流程，写四样东西：原来怎么做；收回哪一步；谁来做；Claude 还保留哪些活。

特别注意“谁来做”。要写具体的角色，比如“招聘经理”“客服主管”“法务”，不能写“人工”“相关人员”。写不出具体的人，说明你还没想清楚这一步该谁负责。

做对的样子：每一个改完的流程里，Claude 仍然干着大部分活，人只在一个地方停下来。

### 6. 这里很多人会卡住 · pitfalls

第一个卡点：把“人工审核”理解成“再让 Claude 审一遍”。很多选项里会写“添加第二轮 AI 审核”。两轮 AI 审核还是没有人。看见这种选项，别被“双重”这两个字骗了。

第二个卡点：一提过度委托，就选“完全不用 AI”。题目里这个选项通常也是错的，因为它放弃了低风险、能节省时间的那一部分。正确答案往往是“拆开”：低风险的继续用，关键一步留给人。

第三个卡点：以为在指令里加一句“请谨慎”就行了。这是改指令，不是改流程。指令能让 Claude 说话更小心，但改不了“最后没有人看”这个结构。

### 7. 小结 · wrap

三句话。认过度委托，看三个信号：高风险加全自动、最后一步没人、没有明确负责人。改法是收回关键一步，不是整个放弃 AI。选项里“再让 AI 检查一遍”“在指令里加一句谨慎”，都不是在补人这一环。

明天我们换个方向：低风险的重复任务，怎么做成同事也能接手的流程。

你今天改出的三个流程，已经是很扎实的功课了。下次听到“我们全自动了”，你会先问一句：最后一步，是谁看的？

## 小测

> 题干和选项用英文（考试语言），解析用中文。全部为匠人原创练习题。

**1.** A property management company uses Claude to read tenant maintenance requests and automatically send formal eviction warnings to tenants it judges to be repeat offenders. Which redesign best addresses the main weakness?

- A. Add a line to the instructions asking Claude to be fair and careful.
- B. Run a second Claude pass to double-check each warning before it is sent.
- C. Have Claude summarize each tenant's history and draft the warning, and let the property manager decide and send.
- D. Remove Claude from the process because warnings are too sensitive.

**答案：C**。发出警告涉及租户的居住权，后果大且难撤回，需要人的判断和责任人，所以决定和发送收回给物业经理，Claude 保留汇总和起草。A 只改说话方式，结构不变。B 仍然没有人。D 放弃了可以委托的汇总和起草。

**2.** An operations manager designs a workflow: Claude reads supplier invoices, flags any mismatch with purchase orders, and the accounts team reviews only the flagged ones before payment. Which statement is most accurate?

- A. This is over-delegation because Claude touches financial documents.
- B. This is reasonable: Claude does the checking at scale, and a person decides before money moves.
- C. This is under-delegation because the accounts team should not review anything.
- D. This is over-delegation unless Claude also approves the payments.

**答案：B**。Claude 做大批量比对，付款前有会计把关，人的最后一棒还在。A 把“涉及财务文件”等同于过度委托，判断依据错了。C 的说法与流程相反。D 让 Claude 批准付款才是过度委托，说法倒过来了。

**3.** A school counselor receives an automated report from Claude that labels three students as "at risk" and recommends sending each family a standard warning letter immediately. The counselor wants to follow the report as written. What is the most appropriate response?

- A. Treat the report as input, review each student's situation personally, and decide on contact and wording herself.
- B. Send the letters as recommended, since the report is based on data.
- C. Ask Claude to explain its labels, then send the letters the same day.
- D. Let Claude rewrite the letters so they sound warmer.

**答案：A**。给学生贴标签、联系家庭需要理解每个孩子的处境，也要有人负责，报告只是输入。B 把数据当成判断。C 让 Claude 解释不替代人的判断。D 只改语气，没有补上人这一环。

---

## 今天配套的官方内容

1. **官方教程 · [Anthropic Education Report: How people check Claude's work](https://academy.claude.com/tutorials/discernment-toolkit)**（Claude Academy，整节官方标注 10 分钟）
   - 看哪里：「Expertise was the biggest barrier to discernment」
   - 为什么看：官方研究发现，不懂行的时候最难看出 AI 的错。这正是过度委托的风险所在。
   - 打开方式：点链接到官网看，免费，不登录也能看

2. **视频 · Lesson 10: A closer look at Diligence · AI Fluency: Framework & Foundations Course**（Anthropic 官方 YouTube，全长 6:51）
   - 看哪段：全片
   - 为什么看：换个角度再看一遍：把关键一步收回来，就是在尽自己那份责任。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/QbLf2zb3oPc>，原视频：<https://www.youtube.com/watch?v=QbLf2zb3oPc>
   - 配套图文课：[A closer look at Diligence（AI Fluency: Framework and foundations）](https://academy.claude.com/courses/ai-fluency-framework-foundations/a-closer-look-at-diligence)，官方标注 20 分钟
