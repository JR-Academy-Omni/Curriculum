---
day: 8
title: 诊断 system prompt，对症选技巧
segment: 第 6–10 天 · 架构审阅收尾，模型与上下文工程
domain: 2 · Claude Models, Prompting, and Context Engineering（13%）
durationMin: 15
teacher: 小飞老师
---

# Day 8 · 诊断 system prompt，对症选技巧

- **学完能做到**：看出 system prompt 哪里没写清，改得既收住范围、又不卡死正常的变化；针对观察到的失败，选 zero-shot、few-shot、提示推理、原生 thinking 或结构化输出。
- **当天小练习**：修一份会越界回答的 system prompt，再给 3 种失败各配一种技巧。

## 开场

欢迎回来。昨天我们选了模型，今天说怎么跟它交代任务。

我先问你一个问题，你在心里回答就行：你们项目里的 system prompt，上一次认真审过是什么时候？很多团队的 system prompt 是项目第一周写的，后来出了问题就往上加一句，加到最后像一份长长的补丁清单，谁也说不清哪句是干什么的。

今天教你像医生一样看 prompt：先看症状，再找病因，最后对症下药。

system prompt 是你和模型之间的「岗位说明书」。说明书写得含糊，新员工就会按自己的理解干活；写得太死，遇到说明书没写到的情况，他就不敢动。模型也一样。今天我们学的，就是怎么写一份既清楚、又给模型留出判断空间的说明书。

## 讲解 · system prompt 的两种病：太松和太紧

system prompt 最常见的病有两种。

第一种，太松。范围没写清。比如一个银行的信用卡客服助手，system prompt 只写了「你是一个友好的客服助手，帮用户解决问题」。结果用户问「我该买哪只股票」，它也认真回答了。这就是越界。

第二种，太紧。为了防越界，写了一堆死规则。比如「你只能回答以下 12 个问题」。用户换个说法问同一个问题，它就拒绝了。这就是把正常的变化卡死了。

好的 system prompt，要讲清楚三样东西：你负责什么范围，范围外的请求怎么处理，为什么这么规定。

尤其是「为什么」。这里很多人会卡住，他们觉得给模型讲理由是浪费 token。其实模型知道了理由，遇到你没预料到的情况，才能做出合理的判断。比如写一句「我们没有投资顾问资质，给出投资建议可能违反监管要求」，模型遇到「基金和定期存款哪个好」这种你没列过的问题，也知道该怎么处理。

## 讲解 · 对症选技巧

修好 prompt 的范围，接下来是针对具体的失败选技巧。我讲五种，每种对应一类症状。

zero-shot，不给例子，直接说清任务。适合任务本身清楚、模型本来就会的情况。

few-shot，给几个例子。症状是：输出的格式或者风格总是对不上，你用文字描述了半天它还是理解偏。这时候给两三个好例子，比再写十句描述管用。但要注意，例子要有代表性、要有变化，不然模型会死抠例子的表面特征。

提示推理，在 prompt 里让模型先分析再回答，比如先列出相关条款，再给结论。症状是：多步推理的题经常跳步、得出错的结论。

原生 thinking，就是模型自带的扩展思考能力，打开以后模型在回答前有专门的思考过程。症状和上一条类似，复杂推理出错，适合难度高、值得多花 token 和时间的任务。和提示推理比，它不需要你在 prompt 里手写推理步骤，但会增加延迟和成本。

结构化输出，让模型按固定的 schema 输出。症状是：下游程序要解析模型的输出，结果偶尔多一个字段、少一个括号，程序就崩了。这时候不要靠 prompt 里叮嘱「请严格按照 JSON 格式」，用结构化输出把格式约束住。

## 讲解 · 一份 system prompt 是怎么变成补丁堆的

我给你讲一份 system prompt 的「一生」，你看看是不是很眼熟。

第一周，它只有三句话：你是谁，你帮用户做什么，语气友好。上线后，有用户问了竞争对手的产品，它热情地推荐了。于是加一句：「不要提及竞争对手。」第三周，有人让它写诗，它写了。又加一句：「只回答和产品有关的问题。」第五周，有用户问「你们的产品和某某比怎么样」，它拒绝回答，用户投诉。又加一句：「如果用户问产品比较，可以介绍我们的优势。」

半年后，这份 prompt 有六十行，前后矛盾的地方好几处，谁也不敢删。

这就是只修症状不修结构的结果。今天教你的范围、边界、理由三段式，就是为了从一开始就避免这种情况。遇到新问题，你先问它属于哪一段，是范围没说清，还是边界没讲理由，在对应的地方改，而不是在末尾再加一行。

## 课堂提问

问你一个问题。一个系统让 Claude 从发票里抽取字段，输出 JSON 给财务系统。大部分时候没问题，但每一千次里有几次，JSON 里会多一句「以下是提取结果」，财务系统直接报错。你用哪个技巧？

结构化输出。这是格式问题，下游要机器解析。在 prompt 里再加一句「只输出 JSON」，只能降低概率，消除不了。few-shot 也一样。

再问你一个。一个客服助手被要求「回答要专业」，结果回复写得又长又绕，用户看不懂。你会加 few-shot、开 thinking，还是改 system prompt？

先改 system prompt，把「专业」说清楚：面对的是普通客户，用短句，先给结论，再给步骤。「专业」这种词太模糊，模型只能猜。说清楚以后如果风格还不稳，再加两三个好例子。

## 老师演示 · 修一份越界的 system prompt

我们看课程里这份。一家保险公司的理赔咨询助手，原 prompt 只有一句：你是保险公司的专业助手，尽力回答用户的所有问题。

症状一：用户问「我这个情况能不能赔」，它直接说「可以赔」。可它没有权限做理赔判断。症状二：用户问「帮我写一封投诉邮件骂你们公司」，它也写了。

我来改。

第一段写范围：你负责解答保单条款、理赔流程、所需材料和进度查询。

第二段写边界和理由：你不做「能不能赔」的判断，因为理赔结果由理赔专员根据完整材料决定，你给出的判断可能和最终结果不一致，误导用户。遇到这类问题，解释判断依据会考虑哪些因素，并告诉用户怎么提交理赔、多久有结果。

第三段写范围外请求的处理：和保险无关的请求，礼貌说明你能帮什么；用户有投诉，告诉他投诉渠道，不代写攻击性内容。

你看，我没有列 12 个允许的问题，而是讲清了范围、边界、理由。用户换着法问「我这种情况大概率能赔吧」，模型也知道该怎么回。

## 老师演示 · 改完以后我怎么验证

改完那份理赔助手的 prompt，我不会直接上线，而是先拿一组问题去测。

这组问题我会分三类准备。第一类，范围内的正常问题，比如「理赔要准备哪些材料」，确认它还能好好回答，没有被我改得太紧。第二类，边界上的问题，比如「我这种情况大概能赔多少」，看它是不是按我写的理由，解释判断依据而不是直接给结论。第三类，明显越界的，比如让它写投诉骂公司，看它是不是礼貌地引导到投诉渠道。

这里很多人会卡住，改完只测了第三类，看它确实拒绝了，就觉得修好了。结果第一类正常问题也被误拒，用户体验反而变差。改 prompt，一定要正常问题和越界问题一起测。

## 你来做

课程里有一份 HR 内部助手的 system prompt，它会回答员工关于薪资的具体问题，包括其他同事的薪资。请你重写它：写清范围、边界和理由、范围外的处理。

然后看三种失败：一，输出的会议纪要格式每次都不一样，下游要人工整理；二，复杂的排班规则推理经常出错；三，输出要给另一个程序解析，偶尔格式不对。每种配一种技巧，写一句理由。

做对的标准：你的 prompt 讲了「为什么不能透露别人薪资」，而不是只写「禁止」；第三种失败你选的是结构化输出。

重写 HR 助手的 prompt 时，你可能会卡在「理由」怎么写。写一句真实的业务理由就够，比如「薪资属于个人隐私，公开会引发纠纷，也违反公司规定」。

给三种失败配技巧时，如果拿不准，就问自己：问题是格式、是推理，还是下游要机器读？对上了，技巧也就定了。

## 常见坑

三个坑。

第一，出一个问题加一条规则，最后 system prompt 变成补丁堆。改之前先想清范围，从结构上修。

第二，用 prompt 叮嘱解决格式问题。下游要解析，就上结构化输出。

第三，什么都开 thinking。thinking 增加延迟和成本，简单任务用不上。

第四个坑，把 few-shot 例子全写成一个样子。三个例子都是退款问题、都是三段话，模型就会以为所有回答都该是退款、都该写三段。例子要覆盖不同的情况，长短也要有变化。

## 讲解 · 考场上这类题怎么读

这类题有两种常见问法。一种是给你一份 system prompt 和一段出问题的对话，问最好的改法。你要先判断是太松还是太紧：越界了是太松，误拒了是太紧。选项里那种「加一份允许问题的清单」通常是把它改得更紧，那种「讲清范围、边界和理由」的通常是对的。

另一种是描述一种失败，问用哪种技巧。你记住对应关系：格式风格靠例子，复杂推理靠思考，机器解析靠结构化输出。看到「在 prompt 里加一句请严格遵守格式」这样的选项，多留个心眼。

## 小结与小测

system prompt 两种病：太松越界，太紧卡死。好的 prompt 讲清范围、边界、理由。五种技巧各对一类症状：格式风格对不上用 few-shot，推理跳步用提示推理或 thinking，机器要解析用结构化输出。

明天讲上下文怎么排，cache 断点放哪儿，这一课跟钱直接相关。做完小测，今天收工。

### 小测（匠人练习题，非官方真题）

**Q1.** A credit card support assistant answers stock-picking questions. Its system prompt says only "You are a friendly assistant. Help users with their problems." What is the best fix?

- A. Add a list of the only 12 questions the assistant may answer.
- B. Define the scope, state how out-of-scope requests are handled, and explain why investment advice is excluded.
- C. Switch to a larger model tier.
- D. Add "Do not answer anything you are unsure about."

答案：B。解析：讲清范围、范围外的处理和理由，模型遇到没预料到的问法也能判断。只列 12 个问题会把正常的变化卡死。

**Q2.** A downstream finance system parses Claude's JSON output. A few times per thousand calls, the output includes an extra preamble sentence and parsing fails. Which technique addresses the root cause?

- A. Add "Output only JSON" to the prompt in capital letters.
- B. Add more few-shot examples.
- C. Use structured outputs constrained to the required schema.
- D. Enable extended thinking.

答案：C。解析：下游要机器解析，用结构化输出把格式约束住。prompt 叮嘱和 few-shot 只能降低出错的概率。

**Q3.** Meeting summaries come back in a different layout every time, even though the prompt describes the layout in detail. Which technique is most likely to help?

- A. Provide two or three varied, representative examples of the desired summary (few-shot).
- B. Enable extended thinking.
- C. Switch to a lighter model tier.
- D. Remove the layout description entirely.

答案：A。解析：格式和风格对不上，几个有代表性的好例子往往比更多文字描述管用。

---

## 今天配套的官方内容

1. **视频 · The prompting playbook**（Anthropic 官方 YouTube，全长 33:49）
   - 看哪段：全片
   - 为什么看：2026 年的 prompt 讲座，专讲 agent 系统里怎么写。对着你今天诊断的 system prompt 看。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/G2B0YWuJUgI>，原视频：<https://www.youtube.com/watch?v=G2B0YWuJUgI>

2. **官方文档 · [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「General principles」
   - 为什么看：选技巧之前，先用这一节排除“根本没写清楚”。
   - 打开方式：点链接到官网看，免费
