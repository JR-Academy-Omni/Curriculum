# Day 4 · stop_reason：HTTP 200 不等于答完了

- 域：2 Applications and Integration（20%）· Messages API Mechanics
- 学完能做到：说出 end_turn、tool_use、max_tokens、stop_sequence、pause_turn、refusal、model_context_window_exceeded 各自该怎么处理
- 小练习：把 max_tokens 调到 50 问一个长问题，记录状态码和 stop_reason，写一段按 stop_reason 分流的代码
- 时长：约 17 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

昨天我们把一次请求拆开看了。今天看回来的那一头：响应。

响应里有很多字段，但有一个你每次都该读，很多人却从来不读。它就是 stop_reason。今天这十七分钟，我想让你养成一个肌肉记忆：拿到响应，先看它为什么停。

### 今天做完你手里会有什么

一段十几行的处理代码，按 stop_reason 分流。还有一条你亲手跑出来的记录：状态码 200，stop_reason 却是 max_tokens。

---

## 讲解 · 七种停法

### 先说最容易误会的一点

HTTP 200 只说明请求成功了。它不说明回答是完整的。

回答被截断，是 200。模型拒绝回答，也是 200。如果你的代码只看状态码，这两种情况你都会当成「好了」，然后把半截话、或者一句拒绝，原样交给用户。

API 有两套消息，各管一件事。4xx 和 5xx 是请求没处理成，比如 key 不对、请求太频繁、服务过载，代码走重试和报警。stop_reason 出现在处理成功的响应里，说明它为什么停，代码走分流。两套要分开处理。

stop_reason 在响应的顶层，和 content 并排，旁边还有 stop_sequence、stop_details 和 usage。stop_sequence 只在停止词触发时才有值；stop_details 只在 refusal 时有内容。流式输出时，message_start 里 stop_reason 是 null，要到 message_delta 事件才出现。

### 这几个值，各怎么办

end_turn，模型自己说完了。正常结束。

tool_use，模型要调工具。你去执行工具，把每一块 tool_use 的结果都放进下一条 user 消息（哪怕工具失败了也要交一个），再请求一次。

max_tokens，输出到了你设的上限，被截断了。这时候拿到的东西不能当完整回答。如果你要的是 JSON，被截断的 JSON 一定解析不了。开着思考的话，思考用掉的 token 也算在 max_tokens 里。

修法有几种：提高上限重发；把已写的部分当 assistant 消息放回去，再加一条 user 消息请它接着写（官方文档 Ensuring complete responses）；或者限定输出的长度和结构。原样重试没用，上限还在那里。JSON 是整体，拼接容易出错，更适合提高上限重发或限长。

如果被截断的恰好是最后一块 tool_use，参数不完整，不能执行，要提高 max_tokens 重发。

stop_sequence，碰到了你自己设的停止序列。响应里的 stop_sequence 字段会写出是哪一个。按你的设计处理。

end_turn 偶尔会是空回复：内容为空，只有两三个 token。常见原因是在 tool_result 后面紧跟了一段文字。修法是只交 tool_result；原样重发没有用。

pause_turn，服务端工具（比如网页搜索）在 Anthropic 那边循环，默认一次请求最多 10 轮，到顶还没做完就暂停。把这次响应的 content 原样放进 assistant 消息，带同样的 tools 再请求一次，后面不加 user 消息。你自己的工具不会触发它，那种情况是 tool_use。

refusal，模型拒绝了这个请求。它是 200，不是错误，stop_details 会写出触发的类别。别原样重试，也不是网络抖动。文档的做法是换另一个 Claude 模型重试；或者给用户一个说明，转人工。

第七种，model_context_window_exceeded：写满了上下文窗口。官方文档的说法是当作被截断处理。它和 max_tokens 不同：窗口已经满了，调高 max_tokens 没有用，要减少输入。Claude 4.5 及以后的模型会直接返回它。

### 为什么考试爱考它

因为它是「找根因」最典型的入口。题目给你一段现象：「摘要偶尔在中间断掉。」四个选项里，有人让你换模型，有人让你改 prompt，有人让你改成非流式。真正的第一步，是去看那几次的 stop_reason。如果是 max_tokens，答案就清楚了。

---

## 课堂提问

### 你先想一想

你们有个合同摘要服务，要求输出 JSON。最近每天有几十条解析失败，报错都是「JSON 意外结束」。状态码全是 200。

先别往下听。你第一步查什么？

### 讲一讲

查这几十条的 stop_reason。十有八九是 max_tokens：合同太长，摘要写到一半被截断了，JSON 没闭合。

这时候修法有两条路：给够 max_tokens，或者限定摘要的长度和结构。要 JSON 的场景，别靠补括号或拼接硬救。而「解析失败就原样重试」是没用的，同样的输入，同样的上限，大概率还是截断。

---

## 老师演示

### 我写一段分流代码给你看

我用伪代码念，你听逻辑就行。

拿到响应以后，先取 stop_reason。

如果是 end_turn，把文字交给用户，结束。

如果是 tool_use，遍历 content 里所有 tool_use 块，每个都执行，把结果按 id 放进下一条 user 消息，继续请求。

如果是 max_tokens 或 model_context_window_exceeded，记一条日志，标记「不完整」，按业务决定：加大上限重试、限长，或者减少输入。

如果是 pause_turn，把这次的 assistant 消息原样追加到历史里，带同样的 tools 再请求一次，不加 user 消息。

如果是 refusal，不原样重试：换备用 Claude 模型，或者返回一段说明，必要时转人工。

如果是 stop_sequence，按你设计停止序列时的用途处理。

最后加一个兜底：遇到没见过的值，记日志、报警，而不是默默当成成功。（官方示例的默认分支只是顺手取文字，这里多加报警是更保守的做法。）

你看，就这么十几行。可是有了它，前面那个「前端显示完成、其实断了」的 bug 就不会发生。

---

## 动手

### 亲手跑出一次截断

把 max_tokens 设成 50，让模型「详细解释一下 HTTP 的几种缓存头」。记下两样东西：HTTP 状态码，和 stop_reason。

然后把你项目里处理响应的那段代码找出来，对照今天的七个值，看看哪几种没处理。补上。

看到什么算做对？你亲眼看到了「200 加 max_tokens」；你的处理代码里，每种情况各有一条路，外加一个兜底。

---

## 常见错误

### 这里很多人会卡住

第一个，看到 200 就当成功。截断和拒绝都是 200。

第二个，refusal 也重试。拒绝不是网络抖动，重试没意义，还白花钱。

第三个，tool_use 只处理第一个工具调用。一次响应里可以有好几个 tool_use，每一个都要执行、都要交结果。

第四个，空回复原样重发，或者 pause_turn 之后多加一条 user 消息，或者 tool_result 后面跟一句文字。这三种都会让它继续停在原地。

---

## 小结

### 今天带走三句话

HTTP 200 只说明请求成功，不说明回答完整。

七种停法：end_turn 收、tool_use 执行、max_tokens 和窗口写满别当完整、stop_sequence 按设计、pause_turn 带回去继续、refusal 别原样重试。

拿到响应，先看为什么停。这是很多诊断题的第一步。

明天我们把 tool_use 这一条展开，手写一个完整的工具调用循环。

---

## 小测

**Q1.** A dashboard counts only 4xx and 5xx responses as failures. Which problem does it miss?

- A. An overloaded_error returned with status 529 during a traffic spike.
- B. An authentication_error returned because the API key was revoked.
- C. A 200 reply that ends mid-sentence with stop_reason max_tokens.
- D. A 400 invalid_request_error caused by a malformed request body.

答案：C。解析：4xx 和 5xx 是请求没处理成。200 加 max_tokens 是处理成了、只是写到上限才停，只看状态码的面板发现不了。

**Q2.** A reply arrives with status 200 and stop_reason "refusal". Which handling matches the official guidance?

- A. Resend the identical request after a short wait, because refusals usually come from temporary load on the service.
- B. Retry on a fallback Claude model, or explain to the user or hand over to a person.
- C. Raise max_tokens and send the same request again.
- D. Show the empty reply as the final answer.

答案：B。解析：refusal 是 200，不是错误，也不是网络抖动。原样重发多半还是被拒；文档给的路是换备用 Claude 模型重试，或者说明、转人工。

**Q3.** A reply has two tool_use blocks. The code runs both tools but sends back a tool_result for only one of them. What happens on the next request?

- A. The API rejects it with a 400 invalid_request_error.
- B. The API runs the missing tool on the server.
- C. Claude ignores the missing call and answers anyway.
- D. The missing result is filled in with an empty string.

答案：A。解析：每一块 tool_use 都要有自己的 tool_result，哪怕工具失败了也要交一个。少了一个，请求会被当成无效请求退回。

**Q4.** Right after the code sends a tool_result, Claude returns end_turn with empty content and about 3 output tokens. That user message also had a text block after the tool_result. What is the best fix?

- A. Resend the same request a few times until some text comes back.
- B. Raise max_tokens so that the reply has room to start.
- C. Add a system prompt that forbids empty replies.
- D. Send only the tool_result block, with no text after it.

答案：D。解析：文档说 tool_result 后面紧跟文字是空回复的常见原因。只交 tool_result；原样重发和调高上限都没用。

**Q5.** A handler covers every stop_reason you know. After an update, a new value shows up. What should the default branch do?

- A. Treat it as end_turn and show the text.
- B. Log it, raise an alert, and do not mark the answer complete.
- C. Delete the conversation and start over.
- D. Retry the request until the value goes away.

答案：B。解析：默默当成功，就是「显示已完成、其实断了」的来源。没见过的值要让人知道，先别放行。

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
