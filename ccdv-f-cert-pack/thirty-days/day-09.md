# Day 9 · 流式响应：以终止事件为准

- 域：2 Applications and Integration（20%）· Messages API Mechanics、Integration Resilience
- 学完能做到：说出流式事件的顺序，知道 stop_reason 在 message_delta 里；处理断流、分片的工具输入、error 事件
- 小练习：打印一次流式调用的所有事件类型，标出 stop_reason 出现在哪一个
- 时长：约 15 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

还记得第 1 天那个场景吗？客服机器人回答到一半断了，前端显示已完成。今天我们把它彻底解决掉。

流式这块，说实话是很多工程师的盲区。因为它「大部分时候都能用」。一个字一个字地往外冒，看着挺好。可一旦出问题，往往出在你最不在意的那几个事件上。

### 今天做完你手里会有什么

一份你亲手打出来的事件清单，从第一个事件到最后一个，每个旁边标上它干什么。

---

## 讲解 · 事件的顺序

### 固定的六步

流式响应的事件顺序是固定的。我慢慢念。

message_start，一条消息开始了。

然后对每一个内容块：content_block_start，开始一个块；若干个 content_block_delta，一点一点往外送内容；content_block_stop，这个块结束。一条消息可能有好几个块，比如一段文字，再一个工具调用。

再往后，message_delta。这里带着 stop_reason，还有最终的用量。

最后，message_stop。消息真正结束。

### 三个容易写错的地方

第一，stop_reason 在 message_delta 里，不在最后一个事件里。很多人去 message_stop 里找它，找不到，就不读了。

第二，连接断了，但没收到 message_stop，这次响应就是不完整的。不能标记成完成。前端那个「显示完成」的 bug，十有八九是代码把「流结束了」当成了「消息完成了」。网络断开也会让流结束。

第三，工具调用的输入，是分片到达的 JSON 片段。你要把所有片段拼完整，再解析。拿到一片就解析，一定报错。

还有一个：流的中间也可能出现 error 事件，比如服务过载。你的代码要接得住。

---

## 课堂提问

### 你先想一想

一个流式聊天界面，用户偶尔看到回答停在半句话，界面却显示「已完成」。日志里那几次都没有收到 message_stop。

四个修法：A，把 HTTP 客户端的超时调长。B，前端看到最后一个字是句号才显示完成。C，只有收到 message_stop 才标记完成，并按 message_delta 里的 stop_reason 处理；没收到就按中断处理，提示或重试。D，在 prompt 里要求模型说完整。

### 讲一讲

C。没收到 message_stop，说明这条消息没有正常结束，可能是网络断了，也可能中间来了 error。A 也许让断得少一点，但断了照样被当成完成；B 是靠猜，一句话可以停在句号上却没说完；D 和模型没关系。

如果收到了 message_stop，stop_reason 却是 max_tokens，那才是上限的问题。两种情况要分开处理，这正是读 stop_reason 的意义。

---

## 老师演示

### 我把事件打印出来给你看

我发一个流式请求，问一个需要先调工具的问题。每收到一个事件，就把它的 type 打出来。

屏幕上出来是这样的：message_start。content_block_start，类型 text。一串 content_block_delta，文字一点点出来：「我帮你查一下」。content_block_stop。又一个 content_block_start，这次类型是 tool_use。一串 content_block_delta，里面是 JSON 的碎片，「{"ci」「ty": "Bri」「sbane"}」这样。content_block_stop。然后 message_delta，里面 stop_reason 是 tool_use。最后 message_stop。

你看那几片 JSON。单独拿哪一片都解析不了。要等这个块的 content_block_stop 到了，拼起来，才是一份完整的输入。

---

## 动手

### 打印你自己的事件清单

发一个流式请求，把每个事件的 type 按顺序打印出来。找到 stop_reason 在哪一个事件里，用笔圈出来。

再做一个：模拟一次断流。比如收到几个 delta 以后主动关掉连接。看看你的代码会怎么标记这次响应。如果它标成了「完成」，那你找到了一个真 bug，改掉它。

看到什么算做对？你的清单顺序和今天讲的一致；stop_reason 圈在 message_delta 上；断流以后，你的代码不再把它当成完成。

---

## 常见错误

### 这里很多人会卡住

第一个，把「流结束了」当成「消息完成了」。只有 message_stop 才算。

第二个，在 message_stop 里找 stop_reason。它在 message_delta 里。

第三个，工具输入拿到一片就解析。要拼完整。

---

## 小结

### 今天带走三句话

事件顺序：message_start，每个块的 start、delta、stop，message_delta，message_stop。

stop_reason 在 message_delta 里；没收到 message_stop，就是不完整。

工具输入是分片 JSON，拼完再解析；流里的 error 事件要接住。

明天讲出错以后的事：哪些错误该重试，哪些重试一万次也没用。

---

## 小测

**Q1.** In a streaming integration, where does the application find the `stop_reason`?

- A. In the `message_start` event.
- B. In the `message_delta` event.
- C. In every `content_block_delta` event.
- D. It is not available in streaming mode.

答案：B。解析：stop_reason 和最终用量放在 message_delta 事件里，之后才是 message_stop。

**Q2.** A streaming chat UI marks replies as complete when the connection closes. Users sometimes see half-finished replies marked "done," and logs show no `message_stop` for those replies. Which fix addresses the cause?

- A. Mark a reply complete only after `message_stop`, read `stop_reason` from `message_delta`, and treat a missing `message_stop` as an interrupted reply.
- B. Increase the HTTP client timeout.
- C. Mark a reply complete when its last character is a period.
- D. Ask the model to keep replies short.

答案：A。解析：连接关闭不等于消息完成。没收到 message_stop 就是中断，要按中断处理。B 也许减少断流，但断了仍会被当成完成；C 靠标点猜，不可靠；D 和断流无关。

**Q3.** A developer parses each `content_block_delta` of a `tool_use` block as JSON the moment it arrives, and gets frequent parse errors. What should they do?

- A. Ask the model to produce shorter tool inputs.
- B. Accumulate the partial JSON fragments and parse once the block's `content_block_stop` arrives.
- C. Disable tools in streaming mode.
- D. Retry the request until the JSON arrives in one piece.

答案：B。解析：工具输入是分片送达的 JSON 片段，要等这个内容块结束后拼成完整字符串再解析。

---

## 今天配套的官方内容

1. **官方文档 · [Streaming messages](https://platform.claude.com/docs/en/build-with-claude/streaming)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Event types」
   - 为什么看：事件顺序和 `message_delta` 都在这一节，边看边画一遍顺序。
   - 打开方式：点链接到官网看，免费

2. **视频 · Streaming tool calls: No more frozen spinners**（Anthropic 官方 YouTube，全长 3:24）
   - 看哪段：从 1:10「Buffering partial JSON fragments」
   - 为什么看：工具输入是一片片来的，看它怎么攒齐了再解析。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/S1LrVAQ96nU?start=70>，原视频：<https://www.youtube.com/watch?v=S1LrVAQ96nU&t=70s>
   - 配套图文课：[Streaming tool calls: No more frozen spinners（Tool use with the Messages API）](https://academy.claude.com/courses/tool-use-with-the-messages-api/streaming-tool-calls)，官方标注 8 分钟
