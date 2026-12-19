# Day 17 · Few-shot：用例子教一致

| 项 | 内容 |
|---|---|
| 所属阶段 | 第 16–20 天 · Prompt 与结构化输出 |
| 考纲对应 | 4.2 用 few-shot 提示提高输出的一致性和质量（官方考纲 v1.2，Domain 4） |
| 学完能做到 | 知道格式不一致、文档结构多样时，几个例子比更长的指令有效；知道例子要覆盖哪些边界情况；分清什么时候该加例子、什么时候加例子只是治标 |
| 今天的小练习 | 为“模糊的退款请求怎么分类”写三条覆盖不同边界的例子 |
| 旁白 | 约 3,300 字，一个人讲 15 分钟左右 |
| 素材 | 本包 L09「Step 1」中“XML 结构化 + Few-shot + 思维链”一节、「Step 3」前三条症状；L12 类型 2（工具选择调试）；`../SYLLABUS_OFFICIAL.md` 第五节 4.2 |

---

## 开场 · 开场

### welcome-01 · 欢迎回来

你好，我是小飞老师。欢迎来到第十七天。

昨天我们讲了判据：把“仔细一点”“只报重要的”这种态度词，换成报什么、跳过什么、什么条件下才触发。判据解决的是“标准是什么”。今天遇到的是另一种毛病：标准你已经写清楚了，可输出的样子还是不一致。同样一类输入，这次它给你一个列表，下次给你一段散文；这份文档它抽得整整齐齐，那份文档它抽成了一团。

这种时候，再写十行指令，往往没用。今天讲的就是考纲 4.2：用几个例子，直接示范你要的样子。

### welcome-02 · 今天怎么走

今天讲四件事。什么时候例子比指令有效。例子该怎么挑，才不会教歪。什么时候加例子其实是在治标。还有一个顺手的工具：用标签把 prompt 里的几段东西切开。然后我演示怎么给一个工单分类器配一组例子，你自己写一组。

### welcome-03 · 今天下课你手里有什么

今天下课，你手里有三条写好的例子，覆盖三种不同的边界，还有一条自己的判断：遇到一个不稳定的输出，我先加例子，还是先去查别的地方。

好，我们开始。

## 讲解 · 例子为什么比指令管用

### idea-01 · 示范，胜过描述

先看一个场景。你做一个简历解析器，要从简历里抽出“工作经历”这一块。指令你写得很详细了：每一段经历包含公司、职位、时间、主要成绩。可跑出来的结果五花八门：有的是一句句成绩，有的是一整段话，有的把好几个职位并成了一行，还有的干脆什么都没抽出来。

很多人的第一反应是把指令再写长一点，把每种简历的样子都描述一遍。这样做通常没用。散文描述不了所有版式，而且你越描述，指令越长，模型越容易漏掉其中一条。

考场上，这个问题的出法是：“格式还是不一致，加更详细的指令，还是加几个例子？”答案几乎总是后者。例子直接示范目标的样子：这样的输入，出来是这样的输出。它比再写三段说明有效得多。官方建议放三到五个例子，考试指南讲含糊场景，说的是两到四个，意思一样：少而准，不靠堆数量。例子用 `<example>` 标签包起来，多个例子再用 `<examples>` 包在一起。

### idea-02 · 例子要相关，还要多样

三到五个，数量不多，所以每一个都得有用。有两个要求：相关，多样。

相关，是说例子要贴你的真实用例。你的输入是一份中英混排的简历，例子就别用英文新闻稿。多样，是说要覆盖不同的情况，尤其是边界。简历的例子，应该包括按时间倒序的列表式、成绩写成一句一句的、整段话的概述这几种典型版式，每个都配上你期待的结构化输出。

还有一个坑，叫学到了你没想教的规律。设想你给分类器配了四个例子，四个全是退款。模型会从中悟出“这类输入多半是退款”，它学到的不是分类标准，是你例子的分布。所以多样是为了让它学到你想教的，不学到你没想教的。

## 讲解 · 什么时候加例子是治标

### read-01 · 例子不是万能药

好，例子这么管用，是不是一出问题就加例子？不是。这里很多人会卡住，因为“加例子”太顺手了，什么问题都想往上套。

我给你一条判断：先问，这个问题的根在哪里。

如果根在“输出的样子不一致”，比如格式飘，版式多样，那加例子对症。

如果根在别的地方，加例子就是治标。比如工具选错了。考试里有个场景：客服 agent 挂了三个工具，用户给了一个订单号问“冲刺班开通了没”，它却去调了会员资料那个工具。有人说，加几个 few-shot 吧。可你去看那个工具的描述，只有一句话，“查订单信息”。描述都没写清，就先堆例子，是治标。正确的第一步是把工具描述写完整，写清什么时候用、什么时候别用、和相邻工具的边界。描述是工具选择的首要机制。这个我们第八天讲过。

再比如，源文档里本来没有某个信息，模型却给必填字段编了一个值。这根本不是例子的事，是字段设计的事：把字段设成可空，让它能诚实地返回空。这个明天就讲。还有行项目加起来对不上总额，那是语义错误，要靠校验和带着错误信息的重试，也是第十九天的内容。

所以判断是：不一致，加例子。选错工具，先看描述；描述清楚后只剩含糊请求选错，再加例子。编造，要分清：原文没有就改字段，原文有只是写法或位置特别才抽空，加例子。算错账，要校验。

读考题的时候，你可以把这条判断当成筛子。题干里写的是“格式不一致”“不同文档结构不同”“原文有却抽成空”“描述已经清楚、含糊请求仍选错”，例子这个选项就很可能是对的。题干里写的是“描述只有一句话”“原文里根本没有”“金额对不上”，例子这个选项多半是诱饵，因为它听着像在认真解决，实际没碰到根因。

### read-02 · 顺手一个工具：用标签切开

再讲一个小工具。当 prompt 里同时混着指令、背景、例子、要处理的输入，模型容易把背景当指令来读。用 XML 标签把它们切开：`<instructions>` 包指令，`<context>` 包背景，`<input>` 包要处理的内容。多篇文档，每篇用 `<document>` 包起来，里面再分内容和来源。标签名保持一致，要有描述性。

这不是什么玄学，只是让它读的时候不会混。和 few-shot 配合起来很自然：例子放进 `<examples>`，里面一个个 `<example>`，每个例子里分清哪是输入，哪是期待的输出。

## 课堂提问 · 考考你

### check-01 · 三句快问

停一下，考你三句。

第一句：同一类输入，输出一会儿列表一会儿散文，你想让它稳定。加三段更详细的说明，还是加三到五个覆盖不同版式的例子？例子。

第二句：你给分类器配了四个例子，四个全是同一类。有什么问题？它会学到你没想教的规律，把那一类当成默认答案。例子要多样，要覆盖边界。

第三句：客服 agent 总是选错工具，工具描述只有一句话。第一步该加例子吗？不该。先把描述写完整。例子在这里是治标。

## 老师演示 · 给工单分类器配例子

### demo-01 · 先定边界，再挑例子

我来演示一下，我怎么给一个工单分类器配例子。分类有四种：退款、物流、产品咨询、投诉。最难的不是“我要退款”这种一眼能看出来的，是那些模糊的。

比如这一句：“我等了两周，货还没到，我想要回我的钱，你们这样做生意太不负责了。”它里面有物流，有退款，有投诉，三种味道都有。分到哪一类？这不是模型的问题，是你的规则的问题。你得先自己定好，主要诉求是什么，就归哪一类。这一句，明确说了“我想要回我的钱”，那就归退款。

规则定好，我再挑例子。我不会挑三个全是“我要退款”的，我挑覆盖边界的。

### demo-02 · 三个例子，三种边界

第一个，就是刚才那句：物流延迟加退款诉求加情绪，归退款，理由是有明确的退款要求。第二个，用户只是吐槽，“你们客服态度太差了”，没有提任何具体诉求，归投诉。第三个，用户问“这个款式有没有大一号”，看着像在抱怨缺货，其实是在问商品信息，归产品咨询。

三个例子，三种容易混的边界：诉求叠加情绪，纯情绪没诉求，表面像抱怨实际是询问。每个例子都配好输入和预期输出，用 `<example>` 包起来。

挑完以后，我会拿一批新的、没出现在例子里的工单去测。要是某种边界还是总错，我再补一个那种边界的例子，而不是把已有的三个改长。

## 你来做 · 你来做

### practice-01 · 第一件：写三条例子

现在轮到你。第一件事，为“模糊的退款请求怎么分类”写三条例子。分类沿用刚才四种：退款、物流、产品咨询、投诉。每条例子写输入，写预期分类，再用一句话写这条例子在教什么边界。三条要覆盖不同的边界，不要三条都是同一种。

### practice-02 · 第二件：判断先加例子还是先查别的

第二件事，下面四个症状，各判一次：加例子，还是先查别的。一，抽发票时，有的结果是表格，有的是一段话。二，客服 agent 总在该查订单的时候去查会员。三，源文档没写供应商税号，模型却给了一个看着像样的号码。四，同一份简历，这次抽出来的职位叫“工程师”，下次叫“软件工程师”。每个写一行理由。

写完这两件事，今天就做完了。

## 常见错误 · 这里很多人会卡住

### verify-01 · 四个常见的坑

说四个常见的坑。

第一个，格式不一致，却把指令越写越长。例子才是示范目标的样子，长指令往往让它漏条目。

第二个，例子全是一类。四个例子全是退款，它就偏向退款。要覆盖不同的边界。

第三个，例子不贴真实用例。你的输入是中英混排的简历，例子却是英文新闻稿，学不到你想要的东西。

第四个，什么问题都加例子。工具选错，先查描述；描述清楚后含糊请求仍选错，才加例子。编造信息，先查原文有没有，没有就改字段；原文有只是写法特别，加例子。算错账，先加校验。例子管的是怎么写、怎么判。

## 小结与小测 · 小结与小测

### wrap-01 · 今天就记三句

今天就记三句话。一，输出格式不一致、文档结构多样，加三到五个例子，比再写更详细的指令有效。二，例子要相关，也要多样，覆盖边界，别让模型学到你没想教的规律。三，工具选错先看描述，描述清楚后只剩含糊请求才加例子；原文没有的值改字段，原文有却抽空才加例子；算错账靠校验。

明天第十八天，我们讲结构化输出：要保证格式，为什么用 `tool_use` 加 JSON schema，而不是在 prompt 里叮嘱；还有可空字段怎么设计，才不会逼着模型编。明天见。

### 小测（5 题）

> 匠人自己出的题，不是官方题。题干和选项是英文，解析是中文。

**1.** An invoice extractor returns line items as a table for some PDFs and as a paragraph for others. The prompt already contains detailed written instructions. What is the most effective next step?

- A. Add three to five examples that cover the different layouts, each paired with the expected structured output.
- B. Rewrite the instructions to be twice as long.
- C. Lower the temperature to zero.
- D. Add a second call that rewrites the output into a single format.

答案：A。格式不一致、版式多样，正是 few-shot 对症的情形：例子直接示范目标形态。B 重复已经失败的做法；C 管随机性，不管不同输入之间的差别；D 多一次生成，多一份波动和成本。

**2.** A team gives a ticket classifier five examples, all of which are refund requests. After release, the model labels most ambiguous tickets as refunds. What is the most likely cause?

- A. The examples were wrapped in XML tags instead of plain text.
- B. The model ignored the examples entirely.
- C. The model learned that most tickets are refunds, because the examples were not diverse.
- D. Five examples are too many; one would have been enough.

答案：C。例子要多样，覆盖边界，否则模型会学到你没想教的规律，把例子的分布当成分类标准。A 的标签不会造成这种偏差；B 与现象不符；D 数量不是问题。

**3.** A support agent has three tools. Users who give an order number are often routed to the member-profile tool instead of the order tool. The order tool's description reads "Look up order information." What should be done first?

- A. Add ten few-shot examples of correct routing to the system prompt.
- B. Add a routing classifier in front of the agent.
- C. Set tool_choice to any permanently.
- D. Rewrite the tool descriptions to say when each tool should and should not be used, and where it differs from neighbouring tools.

答案：D。工具选择的首要机制是工具描述。描述只有一句话，就先把它写完整。描述清楚后，如果只剩某类含糊请求仍选错，再加两到四个带理由的例子。A 在描述不清时堆例子是治标；B 属于过度工程；C 会逼模型每轮都调工具，包括该收尾的那一轮。

**4.** Which set of few-shot examples best prepares a classifier for the tickets "refund", "shipping", "product question" and "complaint"?

- A. Four clear refund requests with slightly different wording.
- B. One example per category, each showing the clearest and most typical ticket.
- C. A mix that includes an ambiguous ticket combining a delay, a refund demand and anger; a pure complaint with no request; and a question that sounds like a complaint.
- D. Twenty examples copied from the most recent tickets.

答案：C。好的例子要多样，并覆盖容易混的边界。A 全是同一类；B 只给了最典型的情形，学不到边界；D 数量多但未必多样，而且 few-shot 一般三到五个就够。

**5.** A model fills a required field "supplier_tax_id" with a plausible number whenever the source invoice does not show one. A teammate proposes adding more few-shot examples. What is the better view?

- A. Few-shot examples will fix this, because they show the correct format of a tax ID.
- B. The root cause is the field design: a required field pushes the model to supply a value, so the field should allow a null.
- C. The root cause is the temperature setting.
- D. The root cause is that the examples were not wrapped in tags.

答案：B。编造值的根因是必填字段在逼模型给出一个值，要改字段设计，让它能返回 null。A 在原文没有这个值时帮不上忙，例子教的是怎么写，不是“没有就留空”；如果原文有税号，只是写在页脚或写法特别才抽成空，加例子才用得上；C、D 与问题无关。

---

## 今天配套的官方内容

1. **官方文档 · [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Use examples effectively」
   - 为什么看：例子要几条、怎么挑、怎么包起来，写今天那三条之前先看。
   - 打开方式：点链接到官网看，免费

2. **官方课程 · [Providing examples（Building with the Claude API）](https://academy.claude.com/courses/building-with-the-claude-api/providing-examples)**（Claude Academy，整节官方标注 5 分钟）
   - 看哪里：整节
   - 为什么看：五分钟图文课，看加例子前后差在哪。
   - 打开方式：点链接到官网看，免费，不登录也能看
