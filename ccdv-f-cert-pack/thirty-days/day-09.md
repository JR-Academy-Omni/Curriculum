# Day 9 · 流式响应：以终止事件为准

- 域：2 Applications and Integration（20%）· Messages API Mechanics、Integration Resilience
- 学完能做到：说出流式事件的顺序，知道 stop_reason 在 message_delta 里；区分“撞上 max_tokens”和“被中断”；处理断流、分片的工具输入、error 事件
- 小练习：打印一次流式调用的所有事件类型，标出 stop_reason 出现在哪一个；再主动断一次流，看代码怎么标
- 时长：约 22 分钟 · 讲课：小飞老师

---

## 开场

### 接上第 1 天

第 1 天那位客户又来投诉：客服机器人回复到“预计会在”就没了下文，前端却打了勾，写着已完成。今天把那一分钟的原始事件摆出来：收到了 message_start、一块文字的开始、几段文字增量，然后什么都没有了。少了 content_block_stop、message_delta 和 message_stop。

流停了，只说明连接没有了，说不出这条消息有没有说完。

### 今天做完你手里会有什么

一份你亲手打出来的事件清单，每个事件旁边标上它干什么；再加一段能讲给前端同事听的话：什么时候才可以打勾。

---

## 讲解 · 为什么流式，什么时候不用

流式让用户先读到，长输出的连接上一直有数据在送，不容易因为空等而超时。官方文档建议长请求使用流式。

不是每次都要边收边显示：夜里没人看的批量任务，可以不处理事件。但 max_tokens 很大时，SDK 要求走流式以避免 HTTP 超时。办法是 `get_final_message`（TypeScript 是 `finalMessage`）：SDK 内部走流式，收完所有事件，把完整的 Message 交给你，和 `create` 返回的一样。

## 讲解 · SSE 原文

每个事件两行：`event:` 后面是事件名，`data:` 后面是 JSON，事件之间空一行。data 里的 `type` 和事件名相同。屏幕上为了放得下把 JSON 折成了几行，真实的是一行。`ping` 里没有内容，可以夹在任何位置，认得它，放过去。

## 讲解 · 事件的顺序

1. `message_start`：带一个 content 为空的 Message 对象。
2. 一串内容块，每块有 `content_block_start`、任意多个 `content_block_delta`、`content_block_stop`。每块有 `index`，对应最终 content 数组里的位置。
3. 一个或多个 `message_delta`：在顶层修改这条消息，stop_reason 和用量都在这里。
4. `message_stop`：只有 type，表示消息结束。

`message_delta` 里 usage 的数字是**累计**的。来了 15 再来 40，用量是 40，不是 55。取最新的，不要相加。

## 讲解 · stop_reason 在哪

`message_start` 里有 stop_reason，值是 null；`message_delta` 里才给真正的值；`message_stop` 里没有这个字段。很多人去最后一个事件里找，找不到，变量一直是空的。

## 讲解 · 多个块，和不认识的事件

按 `index` 分开攒：index 0 是文字，index 1 是 tool_use。这一块的类型在它自己的 `content_block_start` 里。有的消息最前面是 thinking 块，delta 的类型是 `thinking_delta`，结束前有一个 `signature_delta`。

官方说以后可能增加事件类型。不认识的事件放过去，不抛异常。

## 讲解 · 工具输入是碎片

tool_use 块的 delta 是 `partial_json` 字符串碎片，最终的 `input` 一定是个对象。每片单独解析一定报错：攒起来，等这一块的 `content_block_stop`，再解析。工具没有参数时，拼出来的字符串可能是空的，解析前先判断，空的当成空对象。默认情况下 API 等一个键和值完整了才送出，所以中间可能停顿，这不是断了。Python 和 TypeScript 的 SDK helper 能替你攒，还能在流的过程中读到解析出的 input。

## 讲解 · 两种断法，和 SDK 的行为

1. 连接断了：没有 message_stop，也没有任何错误提示。
2. 流中间来一个 `error` 事件，比如 `overloaded_error`。这时 HTTP 状态已经是 200。

用 SDK 时，你的代码收不到这个 error 事件：SDK 结束流，读流的代码得到一个异常（Python 里是 `APIStatusError`；连接断了是 HTTP 库的传输错误）。SDK 不会替你重试流里的错误。PHP 里服务器半路关连接，流会安静地结束，要自己检查 message_stop 到没到。

## 讲解 · 撞上限，和被中断

|  | message_stop 到了 | message_stop 没到 |
|---|---|---|
| 原因是 max_tokens | 被截断：流完整，重发同样请求没用，改上限、接着写或拆任务 | 少见：先按没说完处理 |
| 别的原因，或没读到 | 完成：可以打勾，tool_use 就去跑工具 | 中断：标未完成，给重试 |

## 讲解 · 断了以后

已显示的半句留着，标“未完成”，给重试。两种办法：

- 整条重发：简单，已生成的部分要重新生成。
- 接着写（官方的恢复思路）：存下已收到的内容，发新请求让模型继续。Claude 4.5 及更早，把半截回答放进 assistant 消息；Claude 4.6 及以后，发一条 user 消息，带着半截回答并要求从断开处继续。tool_use 和 thinking 块不能恢复一半，只能从最近的 text 块继续。

重发之前想一想：有没有工具已经执行过了？第 10 天细讲。

---

## 课堂提问

### 你先想一想

一个流式聊天界面，用户偶尔看到回答停在半句话，界面却显示“已完成”。日志里那几次都没有收到 message_stop。

四个修法：A，把 HTTP 客户端的超时调长。B，前端看到最后一个字是句号才显示完成。C，只有收到 message_stop 才标记完成；没收到就按中断处理，提示或重试。D，在 prompt 里要求模型说完整。

### 讲一讲

C。没收到 message_stop，说明这条消息没有正常结束。A 也许让断得少一点，但断了照样被当成完成；B 靠猜，一句话可以停在句号上却没说完；D 和连接无关。收到 message_stop 以后，再去读 message_delta 里的 stop_reason。

---

## 老师演示

把规矩写成代码：done 默认为假；在 try 里循环；message_delta 里只记 stop_reason；收到 message_stop 才让 done 为真；except 当作中断；循环出来 done 为假就标未完成，done 为真且 stop_reason 是 max_tokens 标截断。

## 考试怎么考

题干给一段 SSE 原文：message_start（stop_reason 是 null）、一块文字、一个 ping、两片文字，最后是 error 事件，HTTP 状态 200，连接关闭。正确做法：留着文字，标未完成，给重试。常见的错误选项：看 200 就打勾；去 message_start 里读 stop_reason；以为 overloaded_error 只出现在不流式的请求里。

---

## 动手

发一个流式请求，把每个事件的 type 按顺序打印出来，找到 stop_reason 在哪一个事件里，圈出来。再做一个：收到几个 delta 以后主动关掉连接，看你的代码怎么标这次回答。

看到什么算做对？清单顺序和今天讲的一致；stop_reason 圈在 message_delta 上；断流以后你的代码不再打勾；你说得出 max_tokens 和断流的区别。

---

## 常见错误

1. 把“流结束了”当成“消息完成了”。只有 message_stop 才算。
2. 在 message_stop 里找 stop_reason。它在 message_delta 里。
3. 工具输入拿到一片就解析。要攒到这一块的 content_block_stop。
4. 把 message_delta 里的 usage 逐个累加。它是累计的，取最后一个。
5. 遇到不认识的事件就抛异常。放过去。
6. 把 max_tokens 的截断当成网络错误去重发。

---

## 小结

### 对前端同事说

收到 message_stop，才可以打勾；之前任何时候都不打勾。收到以后再看 stop_reason，是 max_tokens 就提示被截断。没收到，或中途来了 error，就是中断：已显示的字留着，标未完成，给重试。工具输入等这一块结束，拼完整再解析。

明天讲出错以后的事：哪些错误该重试，哪些重试一万次也没用。

---

## 小测

**Q1.** A client reads `stop_reason` from the first event of every streamed reply and always gets null. Where does the real value arrive?

- A. In `message_stop`, which closes the stream.
- B. In the last `content_block_delta` before a block stops.
- C. In `message_delta`, near the end of the stream.
- D. In the response headers of the streaming request.

答案：C。解析：message_start 里是 null，message_delta 里才有值，message_stop 里没有这个字段。

**Q2.** A report generator receives a full stream: `message_stop` arrived and `message_delta` shows `max_tokens`, but the report ends mid-sentence. What is the best response?

- A. Raise `max_tokens` or split the task, since resending would stop at the same place.
- B. Resend the identical request automatically, since the connection must have dropped.
- C. Treat the reply as interrupted and keep waiting for another `message_stop`.
- D. Mark it as finished with no warning, since `message_stop` arrived.

答案：A。解析：流是完整的，只是撞上输出上限。原样重发还会停在差不多的地方。

**Q3.** A stream holds a text block at index 0 and a tool_use block at index 1, plus an event whose type the client has never seen. What should the client do with that event?

- A. Raise an exception so that the problem is noticed as early as possible.
- B. Close the connection and start the request again.
- C. Treat it as the start of a third content block.
- D. Skip it and keep processing the rest of the stream.

答案：D。解析：官方说以后可能新增事件类型，代码要平稳处理不认识的事件。

**Q4.** A stream sends two `message_delta` events. The first reports `output_tokens` 15 and the second reports 40. How many output tokens did the reply use?

- A. 55, the sum of both events, since each one reports a separate batch.
- B. 40, because usage in `message_delta` is cumulative.
- C. 25, the difference between the second and the first event.
- D. 15, because only the first event counts and later ones repeat it.

答案：B。解析：用量是累计的，40 已经包含前面的 15。

**Q5.** An app reads a stream through the SDK. Halfway through a reply the API sends an `overloaded_error` event. What happens in the application code?

- A. The event arrives as ordinary data, and the SDK retries the whole stream for you.
- B. Nothing visible, because the SDK retries behind the scenes and finishes the reply.
- C. Reading the stream raises an exception, and the SDK does not retry it.
- D. The HTTP status changes to 529, so the usual status-code handling applies here.

答案：C。解析：用 SDK 时收不到这个事件，读流的代码得到异常，SDK 不重试流里的错误。

---

## 今天配套的官方内容

1. **官方文档 · [Streaming messages](https://platform.claude.com/docs/en/build-with-claude/streaming)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Event types」「Error events」「Error recovery」
   - 为什么看：事件顺序、累计用量、流里的 error 和断流恢复都在这几节。
   - 打开方式：点链接到官网看，免费

### 推荐观看（选看，不看也能完成今天的内容）

- **Streaming tool calls: No more frozen spinners**（Anthropic 官方 YouTube，全长 3:24）
  - 为什么值得看：工具输入是一片片来的，看它怎么攒齐了再解析。
  - 推荐片段：从 1:10「Buffering partial JSON fragments」
  - 原视频：<https://www.youtube.com/watch?v=S1LrVAQ96nU&t=70s>
  - 配套图文课：[Streaming tool calls: No more frozen spinners（Tool use with the Messages API）](https://academy.claude.com/courses/tool-use-with-the-messages-api/streaming-tool-calls)，官方标注 8 分钟
