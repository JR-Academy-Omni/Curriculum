# Day 4 · stop_reason：HTTP 200 不等于答完了

- 域：2 Applications and Integration（20%）· Messages API Mechanics
- 学完能做到：说出 end_turn、tool_use、max_tokens、stop_sequence、pause_turn、refusal 各自该怎么处理
- 小练习：把 max_tokens 调到 50 问一个长问题，记录状态码和 stop_reason，写一段按 stop_reason 分流的代码
- 时长：约 15 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

昨天我们把一次请求拆开看了。今天看回来的那一头：响应。

响应里有很多字段，但有一个你每次都该读，很多人却从来不读。它就是 stop_reason。今天这十五分钟，我想让你养成一个肌肉记忆：拿到响应，先看它为什么停。

### 今天做完你手里会有什么

一段十几行的处理代码，按 stop_reason 分流。还有一条你亲手跑出来的记录：状态码 200，stop_reason 却是 max_tokens。

---

## 讲解 · 六种停法

### 先说最容易误会的一点

HTTP 200 只说明请求成功了。它不说明回答是完整的。

回答被截断，是 200。模型拒绝回答，也是 200。如果你的代码只看状态码，这两种情况你都会当成「好了」，然后把半截话、或者一句拒绝，原样交给用户。

### 这几个值，各怎么办

end_turn，模型自己说完了。正常结束。

tool_use，模型要调工具。你去执行工具，把结果带回去，再请求一次。

max_tokens，输出到了你设的上限，被截断了。这时候拿到的东西不能当完整回答。要么提高上限，要么让它接着写。如果你要的是 JSON，被截断的 JSON 一定解析不了。

stop_sequence，碰到了你自己设的停止序列。按你的设计处理。

pause_turn，服务端工具跑了一个很长的回合，被暂停了。把这次响应原样带回去，让它接着来。

refusal，模型拒绝了这个请求。别原样重试。给用户一个说明，转人工，或者按官方文档的做法，换一个事先安排好的备用模型。

官方文档里还有第七种，model_context_window_exceeded：写满了上下文窗口。处理办法和 max_tokens 一样，当作没写完。

### 为什么考试爱考它

因为它是「找根因」最典型的入口。题目给你一段现象：「摘要偶尔在中间断掉。」四个选项里，有人让你换模型，有人让你改 prompt，有人让你改成非流式。真正的第一步，是去看那几次的 stop_reason。如果是 max_tokens，答案就清楚了。

---

## 课堂提问

### 你先想一想

你们有个合同摘要服务，要求输出 JSON。最近每天有几十条解析失败，报错都是「JSON 意外结束」。状态码全是 200。

先别往下听。你第一步查什么？

### 讲一讲

查这几十条的 stop_reason。十有八九是 max_tokens：合同太长，摘要写到一半被截断了，JSON 没闭合。

这时候修法有两条路：给够 max_tokens，或者限定摘要的长度和结构。而「解析失败就原样重试」是没用的，同样的输入，同样的上限，大概率还是截断。

---

## 老师演示

### 我写一段分流代码给你看

我用伪代码念，你听逻辑就行。

拿到响应以后，先取 stop_reason。

如果是 end_turn，把文字交给用户，结束。

如果是 tool_use，遍历 content 里所有 tool_use 块，每个都执行，把结果按 id 放进下一条 user 消息，继续请求。

如果是 max_tokens，记一条日志，标记「不完整」，按业务决定：加大上限重试，或者告诉用户内容太长。

如果是 pause_turn，把这次的 assistant 消息原样追加到历史里，再请求一次。

如果是 refusal，不重试，返回一段说明，必要时转人工。

如果是 stop_sequence，按你设计停止序列时的用途处理。

最后加一个兜底：遇到没见过的值，记日志、报警，而不是默默当成成功。

你看，就这么十几行。可是有了它，前面那个「前端显示完成、其实断了」的 bug 就不会发生。

---

## 动手

### 亲手跑出一次截断

把 max_tokens 设成 50，让模型「详细解释一下 HTTP 的几种缓存头」。记下两样东西：HTTP 状态码，和 stop_reason。

然后把你项目里处理响应的那段代码找出来，对照今天的六个值，看看哪几种没处理。补上。

看到什么算做对？你亲眼看到了「200 加 max_tokens」；你的处理代码里，六种情况各有一条路，外加一个兜底。

---

## 常见错误

### 这里很多人会卡住

第一个，看到 200 就当成功。截断和拒绝都是 200。

第二个，refusal 也重试。拒绝不是网络抖动，重试没意义，还白花钱。

第三个，tool_use 只处理第一个工具调用。一次响应里可以有好几个 tool_use，每一个都要执行、都要交结果。

---

## 小结

### 今天带走三句话

HTTP 200 只说明请求成功，不说明回答完整。

六种停法：end_turn 收、tool_use 执行、max_tokens 别当完整、stop_sequence 按设计、pause_turn 带回去继续、refusal 别重试。

拿到响应，先看为什么停。这是很多诊断题的第一步。

明天我们把 tool_use 这一条展开，手写一个完整的工具调用循环。

---

## 小测

**Q1.** A contract-summary service asks for JSON output. Each day a few dozen responses fail to parse with "unexpected end of JSON input." All have HTTP status 200. What should the team check first?

- A. Whether the model version changed recently.
- B. Whether the network drops long responses.
- C. The `stop_reason` of the failed responses.
- D. Whether the JSON parser library is outdated.

答案：C。解析：200 加上 JSON 没闭合，最可能是 stop_reason 为 max_tokens，输出被截断。先看停止原因，再决定加上限还是限长度。

**Q2.** A response comes back with `stop_reason: "refusal"`. What should the application do?

- A. Retry the same request up to five times.
- B. Not resend the request as-is; explain to the user or route it to a human.
- C. Retry with a higher `max_tokens`.
- D. Treat it as a network error and back off exponentially.

答案：B。解析：refusal 表示模型拒绝了这个请求，原样重试不会改变结果。应该向用户说明，或者转人工处理。

**Q3.** A response has `stop_reason: "tool_use"` and two `tool_use` blocks. The application runs only the first tool and sends its result back. What is the likely outcome?

- A. The API accepts it and the model ignores the second call.
- B. The second tool runs on the server automatically.
- C. The request is rejected because a result is missing for one of the tool calls.
- D. The model merges both calls into one.

答案：C。解析：每个 tool_use 都要有对应 id 的 tool_result。漏掉一个，下一次请求会作为 invalid request 被拒。

---

## 今天配套的官方内容

1. **官方文档 · [Stop reasons and fallback](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Stop reason values」
   - 为什么看：今天六个值全在这里，每个都写了该怎么处理。
   - 打开方式：点链接到官网看，免费

2. **官方文档 · [Stop reasons and fallback](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Stop reasons versus errors」
   - 为什么看：HTTP 200 不等于答完了，官方专门用一节讲这件事。
   - 打开方式：点链接到官网看，免费
