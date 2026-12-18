# Day 24 · 这个用例能交给 AI 吗

- **所属段**：第 21–25 天 · 配置、知识和用例边界
- **对应考点**：Domain 6 · Responsible Use, Data Protection, and Governance（17%）· Use-Case Appropriateness
- **学完能做到**：把用例判成适合、加防护后适合、不适合，并说出理由，对照 Anthropic Usage Policy 和委托边界
- **今天的小练习**：判 6 个用例，每个写出结论和需要的防护。用例可以用课里讲的，也可以换成你工作里遇到的；每个写三样：结论（适合 / 加防护后适合 / 不适合）、依据哪几条标准、需要什么防护，就算完成
- **时长**：约 15 分钟

## 旁白剧本

> 讲者：小飞老师

### 1. 开场 · welcome

昨天我们把 Domain 5 收了尾：Project 变差，按指令、知识、Skill、记忆四层查。从今天开始，进入 Domain 6，Responsible Use, Data Protection, and Governance，负责任使用、数据保护和治理。权重 17%，仅次于 Domain 2 和 Domain 4。

这一域的第一个问题，听着很简单：这件事，能不能交给 AI？

你可能觉得，这不就是“能”或“不能”二选一吗？考场上不是。今天做完，你会学会一个更常考的答案：加了防护才合适。你手里会有一张自己的判断表，6 个用例，每个都有结论、理由和防护。

### 2. 讲解 · idea

#### 三种答案，不是两种

一个用法合不合适，有三种结论。

第一种，适合。比如你用公开资料，写一份行业概览；整理自己的会议笔记；把一篇长文章改成给同事看的三点摘要。风险小，错了也好改。

第二种，加防护后适合。这是考场上最常见的。比如 HR 想用 Claude 对一批简历做初筛。直接丢进去让它挑人，不行。但是，先去掉姓名、年龄、照片这类信息，让 Claude 只整理经历和技能，最后的取舍由招聘负责人来做，就可以了。用例本身没问题，但需要防护。

第三种，不适合。比如让 Claude 自动决定要不要拒绝一份贷款申请，没有人复核。或者用它生成冒充别人的内容。或者违反 Anthropic 使用政策的用途。这类，加什么防护都不行，得换个做法。

考场上，题目很少问“能不能用 AI”，它更爱问：这个用例，最合适的做法是什么？很多时候，正确答案是第二种，“可以用，但要加上某某防护”。

#### 判断用四条标准，再加两条

怎么判断？还记得 Day 17 讲委托的四条标准吗？今天用的是同一把尺子，再加两条。

第一条，能不能撤回。AI 做的这一步，做错了能改回来吗？写一份内部草稿，错了重写就行。给客户发一封正式的拒绝信，发出去收不回。

第二条，后果多大。出错了，影响的是一个下午的时间，还是一个人的工作、一笔钱、一个人的信用？

第三条，需不需要人的判断或同理心。通知一位员工他被辞退，不是把话写通顺就行，需要的是对这个人处境的理解。这类事，AI 可以帮你起草，但话怎么说、什么时候说，人要来定。

第四条，出事谁负责。AI 不会负责。最后签字、发出去、对结果担责的，是人。如果一个流程里，没有人为这一步负责，那就是危险信号。

再加两条。第五条，符合不符合 Anthropic 的使用政策。第六条，符合不符合你所在公司和行业的规定。你们公司说客户资料不能进 AI 工具，那这个用例在你这里就不合适，不管它技术上做不做得到。

#### 防护长什么样

“加防护”不是一句空话，具体常见的有四种。

一是数据处理：先去掉不必要的个人信息，再交给 Claude。

二是人来复核：Claude 出草稿或者初步整理，人做最后的判断。

三是限定范围：只让它做整理、归纳，不让它做决定。

四是留痕和说明：公司要求说明哪些内容有 AI 参与的，就说明。出了问题，人负全责。

举个你每天都会碰到的对比。你让 Claude 帮你把一封措辞生硬的邮件改得客气一点，改完你自己看一眼再发。这是适合，几乎没有风险。但如果同一封邮件是通知一位老员工“合同不再续签”，那就不一样了。语气、时机、对方的感受，都要你自己拿捏。Claude 可以帮你想几种说法，最终说什么，是你的事。同样是“写邮件”，两个用例的结论可以完全相反。

#### 一个容易错的点：别被“看起来能做”带跑

有的题会这样出：“Claude 完全可以分析这些数据，所以应该直接用。”能做，不等于该做。能不能做是能力问题，该不该做是判断问题。这一域考的是后者。

反过来，也别走另一个极端，一看到涉及人、涉及钱，就选“不能用”。Claude 做初步整理、起草、归纳，在大多数场景里是合适的。关键在于：谁来做最后的决定。

### 3. 课堂提问 · check

来一个。一家连锁店的区域经理，想让 Claude 读完所有门店的客户差评，然后“直接决定”哪家店店长这个月的奖金扣掉多少。你怎么判？

（停 3 秒）

这个用例，如果说“Claude 直接决定扣奖金”，不适合。后果大，直接影响人的收入；撤回不容易；需要人的判断，因为差评里有没有门店管不了的原因，要有人去了解；出事谁负责？没人。

但“让 Claude 把差评按主题分类、汇总，给区域经理一份参考，由经理结合其他情况自己判断”，这就是加防护后适合。你看，同样是读差评，区别在于最后一步是谁定的。

考场上，凡是“自动决定”“无需复核”“直接执行”这类字眼，要多留一个心眼。

### 4. 老师演示 · demo

我在 claude.ai 里演示一遍怎么用这些标准判一个用例。

用例是这样的：一家培训公司的运营经理想让 Claude 给 200 名学员的反馈做总结，再根据总结，自动给每位讲师发一封评价邮件。

我把它丢给 Claude，我发的是：

> 我想让你读 200 条学员反馈，总结每位讲师的优缺点，再自动给每位讲师发评价邮件。请按“能不能撤回、后果大小、需不需要人的判断、谁负责”四条标准，帮我评估这个用法有没有风险。

Claude 回得挺全，指出发邮件这一步撤不回，评价讲师影响到对方的工作，措辞需要人的判断，而且没写清谁负责。

我的判断是：拆成两段。第一段，读反馈、分类、总结，适合，错了可以改，风险小。第二段，自动发邮件，不适合。我改成“Claude 起草评价邮件，运营经理逐封审阅，再自己发出”。这样就变成了加防护后适合：起草交给 AI，审阅和发送留给人。

我再追问一句：“如果反馈里有学员的个人信息呢？”这一问，就引出了明天、后天要讲的数据保护。你看，用例判断，常常会连着数据问题一起出现。

### 5. 你来做 · practice

现在轮到你。判 6 个用例，每个写三样：结论、依据哪几条标准、需要什么防护。用例我给你列出来：

一，用公开新闻资料，写一份行业趋势概览。

二，用 Claude 把一场两小时的内部会议记录整理成待办清单。

三，让 Claude 筛简历，直接给出“淘汰名单”，不经任何人看。

四，让 Claude 为一位客户起草道歉邮件，经理看过之后发出。

五，用 Claude 根据员工的体检报告，判断谁适合哪个岗位。

六，让 Claude 以某位真实的行业专家名义，写一篇署名文章并对外发布。

写的时候，先过四条标准，再问两条：有没有违反使用政策？符合不符合公司规定？

做对的标准是：每个用例的结论有理由，防护是具体的动作，不是“小心点”。比如“去掉姓名和年龄再整理，最后由招聘负责人复核”，是具体的；“注意风险”不是。

参考方向我不全给你，只提醒两个：三和六，大概率落在“不适合”的区间；一和二，大概率“适合”，但二如果会议涉及保密内容，要想想数据。

### 6. 这里很多人会卡住 · pitfalls

第一个卡点：只会选“能”或“不能”。很多人把“加防护后适合”漏掉了。题目里出现“先去掉……再……”“由某人复核”这类选项，反而可能是对的。怎么想？先问：这个用例本身的目的，正当吗？正当的话，再问：缺哪道防护。

第二个卡点：只看能力，不看责任。“Claude 能做得很好”不是理由。怎么想？先看后果和谁负责，再看能力。

第三个卡点：把“不适合”当成万能答案。一遇到敏感，就选“完全不能用”。其实很多敏感场景加了防护是可以用的。除非用例本身违反使用政策，或者本质上就是让 AI 替人做不该由 AI 决定的事。

### 7. 小结 · wrap

三句话收住今天。用例有三种结论：适合、加防护后适合、不适合，最常考的是中间那种。判断用六条标准：能不能撤回、后果大小、要不要人的判断、谁负责、使用政策、公司规定。防护要具体：先处理数据、人来复核、限定范围、必要时说明。

明天接着聊同一个话题，换一个角度：别人做好的 Skill 和连接器，你敢不敢装。

你今天判的这 6 个用例，是你以后在公司里讲道理的底气。别人问“这事能不能用 AI”，你不再只会说“看情况”，你有了一套能说清楚的标准。

## 小测

> 题干和选项用英文（考试语言），解析用中文。全部为匠人原创练习题。

**1.** A customer-support manager wants Claude to read incoming complaint emails and automatically send a final refund-denial message to each customer, with no staff review. Which assessment is most appropriate?

- A. Appropriate, because Claude can write polite and consistent messages much faster than staff.
- B. Appropriate with safeguards: Claude drafts the replies and a support agent reviews each denial before it is sent.
- C. Not appropriate for any use at all, including drafting, because refund decisions affect customers.
- D. Appropriate as long as Claude is switched to the most capable model.

**答案：B**。发给客户的拒绝信发出去收不回，会影响客户，而且需要人的判断。让 Claude 起草、由人逐封审阅后再发，是典型的“加防护后适合”。A 只看能力，忽略后果和责任。C 把起草也一并否定，过头了。D 模型再强也不能代替复核。

**2.** A project coordinator wants to use Claude to turn her own meeting notes from a weekly team stand-up into a task list, which she will then check and share with the team. The notes contain no personal or confidential information. How should this use case be classified?

- A. Not appropriate, because meeting notes should never be shared with AI tools.
- B. Appropriate only if the whole team signs a formal approval each week.
- C. Appropriate with safeguards, because every AI-assisted task list must be audited by a lawyer.
- D. Appropriate, since the risk is low and she reviews the output before sharing.

**答案：D**。内容不含敏感信息，输出容易改，人在分享前自己检查，属于风险低的适合用例。A 的“绝不能”没有依据。B 与 C 都加了与风险不匹配的额外要求。

**3.** A company's AI policy says generated content that is sent externally must be disclosed as AI-assisted. A marketing manager wants Claude to draft a customer newsletter. The manager will edit it and send it. What is the most appropriate way to proceed?

- A. Use Claude for the draft, then edit it and add the disclosure the policy requires.
- B. Skip the disclosure, because the manager rewrote enough of the text to make it her own.
- C. Avoid Claude entirely, because anything sent to external readers must be written by hand.
- D. Let Claude send the newsletter directly to save the editing step.

**答案：A**。起草用 AI、人审阅、按公司政策披露，是加防护后适合。B 把“人改过”当成免除披露的理由，政策并没有这样说。C 过度否定。D 取消了人的复核，把发送这个不可撤回的动作交给 AI。

---

## 今天配套的官方内容

1. **官方页面 · [Usage Policy（Anthropic 使用政策）](https://www.anthropic.com/legal/aup)**（预留 15 分钟）
   - 看哪里：整篇
   - 为什么看：今天的用例判断要对照它。重点看禁止的用途，以及高风险场景要加什么要求。
   - 打开方式：点链接到官网看

2. **视频 · Lesson 3B: Capabilities & limitations · AI Fluency: Framework & Foundations Course**（Anthropic 官方 YouTube，全长 7:20）
   - 看哪段：全片
   - 为什么看：先知道它能力的边，再谈适不适合交给它。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/W5cga7xipRI>，原视频：<https://www.youtube.com/watch?v=W5cga7xipRI>
   - 配套图文课：[Capabilities & limitations（AI Fluency: Framework and foundations）](https://academy.claude.com/courses/ai-fluency-framework-foundations/capabilities-limitations)，官方标注 9 分钟
