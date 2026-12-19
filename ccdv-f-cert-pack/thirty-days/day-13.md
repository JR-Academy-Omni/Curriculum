# Day 13 · 生成机制：token、窗口、非确定性、thinking、effort

- 域：5 Model Selection and Optimization（12%）· Generation Mechanics and Model Options
- 学完能做到：用这几条机制解释「时过时不过」「越聊越慢」「简单题也要等」，并说出该动哪个旋钮
- 小练习：同一个用例跑 10 次记录通过率，写一句为什么不能靠「关掉随机性」解决
- 时长：约 21 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

今天进入域 5，模型选型和优化，12%。这个域的题有一个特点：它会给你一个奇怪的现象，问你用哪条机制解释。

假如你负责一个退款工单助手，上线第一周收到三条抱怨：同一个用例周一过、周二不过；一张工单聊到后面越来越慢，账单也涨；只问一句能不能退，要等好几秒。这是同一个毛病吗？今天一条一条拆。

### 今天做完你手里会有什么

一个用例跑十次的通过率记录。还有一张「现象 → 机制 → 旋钮」的对照，三条抱怨你自己能讲出原因和修法。

---

## 讲解 · 生成机制

### Token 和「抽」出来的答案

Claude 一小块一小块往后写，每一块叫 token。token 不一定是一个字或一个词，换一代分词器，同一段话切出的块数也会不同，所以用官方的 token 计数接口去量，别靠心算。文档给的参考：现在的分词器下，一百万 token 大约五十五万个英文单词。

每写一块，都有一排候选，可能性有高有低，从里面抽一个。所以同样的输入，两次写出来的话可能不一样。

### 输出不是确定的

新一代模型已经不接受 temperature、top_p、top_k：Claude 4.7 及以后的模型，传非默认值返回 400；用 2026-10-21 版本的 API，传什么值都是 400。官方的说法是别传这几个参数，想引导行为靠提示词。所以没有「关掉随机」的开关。

要稳，靠四样：结构化输出把形状定死、给范例、代码校验结果、不对就重试。评估时一个用例要多跑几次看通过率。结构化输出只在 stop_reason 是 end_turn 时才可放心解析，refusal 或 max_tokens 截断都可能让输出不符合 schema。

### 窗口：整份请求加整个回答

窗口里装：system prompt、工具定义、messages 里的每一条（含 tool_result、图片、文档），以及这一轮的输出（含 thinking）。响应里的 usage 字段会报告用了多少。

Messages API 默认不记事，每轮都要把完整历史重发，所以聊得越久，输入越长、越慢、越贵。工具定义每次请求也都带着，没调用也占位；提示缓存只改价钱，缓存的前缀仍占窗口。工具多时怎么办，第 20、21 天再讲。

窗口满了怎么办：输入本身比窗口大，所有模型都返回 400（prompt is too long）；输入装得下、写到一半窗口满了，Claude 4.5 及以后的模型以 stop_reason 为 model_context_window_exceeded 结束，更早的模型报错。大多数模型窗口是 1M token，但大不等于该塞满：内容太长以后准确度和找信息的能力会下降（context rot）。长对话首选服务端 compaction。

### max_tokens 和窗口是两条线

max_tokens 是你给这一次回答划的硬上限，到了就停，stop_reason 是 max_tokens。窗口到顶是另一回事。看到回答断了，先读 stop_reason：max_tokens 调高上限，窗口的两种情况要缩短输入。最新这几个模型同步接口单次最多写 128K token。

### Thinking：推理也要钱

Thinking 是模型回答之前的推理。它按输出 token 计费，算进 max_tokens，也计入限流。max_tokens 要给推理和回答都留空间，按不带推理的回答来定的上限，遇到难题常常不够。

现在是 adaptive thinking：模型逐请求判断想不想、想多少，简单问题可能没有 thinking 块，不要假设每条回复都以 thinking 块开头。Opus 5.5 和 Fable 5.2 的 adaptive thinking 一直开着，Opus 5.5 传 disabled 返回 400；其他模型按各自文档。

很多模型默认不返回推理原文，thinking 字段是空的或只有摘要，但计费按模型内部真正生成的完整推理，display 怎么设都一样。想知道想了多少，读 usage.output_tokens_details.thinking_tokens。用工具时，要把完整、未修改、带 signature 的 thinking 块随 tool_result 一起送回去。

### Effort

Effort（output_config.effort）调的是这一次请求总体花多少功夫，影响所有输出 token：文字、工具调用参数、thinking。五档：low 最省，适合简单任务和子任务；medium 折中；high 给复杂推理；xhigh 为超过半小时的长任务；max 不设限，通常只多一点点提升。它是信号，不是硬上限。

默认值看模型：Opus 5.5 和 Haiku 5.5 默认 medium，其他支持 effort 的模型默认 high。Sonnet 5.5 的档位校准和 Sonnet 5 不同，换模型要重新跑评测。想让回答更短不能指望 effort，靠提示词。

### 三个旋钮各管什么

effort 管功夫，max_tokens 管最多写多少，换模型管整体能力和价格。又慢又贵先降 effort；回答被截断先看是需要推理（调高上限）还是想多了（降 effort）；难任务答得草率先升 effort，更高仍不够再考虑更强的模型；任务简单、量大，换 Haiku 5.5 这类更快更便宜的模型。

---

## 讲解 · 现象对机制

### 一张表

同一个用例时过时不过：每个 token 抽出来的，输出会变。

长会话越来越慢、越来越贵：每轮重发全部历史，工具说明也每次都带。

简单的判断也要等很久：effort 或模型配高了。

复杂的计算答得很草率：effort 或模型配低了。

回答在中间断掉：读 stop_reason，是 max_tokens 还是 model_context_window_exceeded。

账单比看得见的回答贵很多：推理 token 按输出计费，看 thinking_tokens。

---

## 课堂提问

### 你先想一想

退款助手只负责判断订单能不能退，用的是能力最强的模型，effort 也开得很高，运营说每次要等好几秒。

怎么改？

### 讲一讲

把 effort 调低，或者换一个更快的模型，然后用测试用例确认准确率没掉。简单任务配了高档位、高 effort，就是在为用不上的「想」付时间和钱。

注意后半句：换完要跑用例。不跑就降，是在赌。

---

## 老师演示

### 一个用例跑十次（假如）

用例：从一段客户留言里提取退款金额和订单号，要求输出 JSON。先跑一次，过了，你会觉得稳了。

假如跑十次：有两次 JSON 外面多了一句「以下是结果」，解析失败，十次里八次通过。一次通过看不出来，十次才露馅。

加结构化输出把形状定死，再跑十次，假如只剩一次翻车，是金额抽错；再加一个范例，十次全过。整个过程没有去「关掉随机」，是把输出约束住，再让代码校验。

---

## 动手

### 跑你自己的十次

从你的应用里挑一个用例，写好期望结果，跑十次，记通过率。

如果不是十次全过，试着加一样约束：结构化输出、范例、或者更具体的格式要求，再让代码校验一遍。再跑十次，对比。

最后写一句话：为什么不能只靠「关掉随机性」来保证一致。

看到什么算做对？你有两组十次的记录；那句话里提到了约束输出和校验。

---

## 常见错误

### 这里很多人会卡住

第一个，把 temperature 设成 0 当作稳定方案。新一代模型直接 400，改用结构化输出、范例和校验，再多跑几次看通过率。

第二个，把 max_tokens 当成窗口大小。窗口多大模型说了算，max_tokens 只管这一次最多写多少。

第三个，以为 thinking 设成 omitted 就不用付钱。看不到只是不显示，推理的 token 照样按输出计费。

---

## 小结

### 今天的重点

三条抱怨，各配一个机制：时过时不过，是每个 token 都抽出来的；越聊越慢，是整份请求每轮重发；简单题要等，是 effort 配高了。

窗口和 max_tokens 是两条线，断了先读 stop_reason；推理在 max_tokens 里，看不到也收费；换模型要重新测 effort。

明天讲怎么选档位，以及模型升级为什么要当成一次发布。

---

## 小测

**Q1.** A team moves its refund assistant to Claude Opus 5.5 and keeps temperature set to 0 so that results repeat exactly. What happens?

- A. The request runs, and results now repeat exactly on every run.
- B. The API rejects it with a 400 error.
- C. The request runs, but the model quietly ignores the value.
- D. The model stops thinking, so replies come back much faster.

答案：B。解析：Claude 4.7 以后的模型不收 temperature、top_p、top_k，传非默认值直接 400。想稳，靠结构化输出、范例和代码校验。

**Q2.** A support chat with a refund assistant shows input_tokens of 1,800, 2,500, 3,300 and 4,200 on four turns. Each user message is short. Why does the input keep growing?

- A. The model keeps its own memory of the chat, and that memory is billed as input.
- B. The tokenizer assigns more tokens to messages that arrive later in a conversation.
- C. Each answer is padded to match the length of the previous one, so the total grows.
- D. The API is stateless, so every request carries the whole history again.

答案：D。解析：Messages API 默认是无状态的，每一轮都要把完整历史重发，所以输入逐轮变长。

**Q3.** A team sets thinking display to omitted so that the reasoning text is not returned, hoping this lowers the bill. What is the effect on cost?

- A. It drops, because tokens that are not shown are not generated at all.
- B. It drops, because only the visible tokens are billed as output.
- C. No change. The model still thinks, and those tokens are billed as output.
- D. It doubles, because the reasoning is regenerated and billed again on the next turn.

答案：C。解析：display 只决定你能看到什么，计费看模型内部真正想了多少。

**Q4.** An application sends 2.4 million tokens of documents to a model whose context window is 1M tokens. What does the API do?

- A. It returns a 400 error: the prompt is too long.
- B. It reads the first million tokens and silently drops the rest.
- C. It answers, then stops early with stop_reason max_tokens.
- D. It summarizes the oldest messages for you and carries on.

答案：A。解析：输入本身就比窗口大，所有模型都直接回 400。输入装得下、写到一半窗口满了，才是 model_context_window_exceeded。

**Q5.** A team switches from Claude Sonnet 5 to Claude Sonnet 5.5 and keeps its old effort setting. What should it do before shipping?

- A. Nothing. A given effort level means the same amount of thinking on every model.
- B. Rerun its evals at several levels, because levels are calibrated per model.
- C. Raise max_tokens to the maximum, because effort now sets the output length.
- D. Lower effort one step on every request, because the new model always thinks more.

答案：B。解析：文档说 Sonnet 5.5 的档位校准和 Sonnet 5 不同，同一档的思考量不一样。换模型要重新跑评测，别照抄旧设置。

---

## 今天配套的官方内容

1. **官方教程 · [Tokens: why some inputs cost more than others](https://academy.claude.com/tutorials/tokens-and-embeddings)**（Claude Academy，整节官方标注 15 分钟）
   - 看哪里：「Tokens」
   - 为什么看：先把 token 弄明白，窗口和费用才算得清。
   - 打开方式：点链接到官网看，免费，不登录也能看

2. **官方教程 · [What happens when you talk to AI?](https://academy.claude.com/tutorials/what-happens-when-you-talk-to-ai)**（Claude Academy，整节官方标注 5 分钟）
   - 看哪里：整段短片
   - 为什么看：五分钟短片。它讲明白一件事：模型是在生成，不是去查一个存好的答案，所以“时过时不过”就不奇怪了。
   - 打开方式：点链接到官网看，免费，不登录也能看

3. **官方文档 · [Effort](https://platform.claude.com/docs/en/build-with-claude/effort)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「How effort works」
   - 为什么看：“简单题也要等”就和它有关。
   - 打开方式：点链接到官网看，免费
