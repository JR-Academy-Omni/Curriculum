# Day 3 · 一次请求长什么样

- 域：2 Applications and Integration（20%）· Messages API Mechanics
- 学完能做到：拆出 system、messages、content 块、tools、max_tokens；记住 API 不替你记历史
- 小练习：给一次真实请求逐字段标注，找出「多轮对话却只发了最后一句」的 bug
- 时长：约 15 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

报名的事办上了吧？账号在路上，我们就安心学。

今天是第一节技术课。我知道你天天在调 Claude，可能会觉得「一次请求有什么好讲的」。但我跟你打个赌：后面三十天里，你会发现至少一半的诊断题，最后都绕回到今天这张图上。地基打牢，后面省事。

### 今天做完你手里会有什么

一份标注过的请求 JSON。每个字段旁边写一句它是干什么的。再加一个你亲手找出来的 bug。

---

## 讲解 · 请求的骨架

### 四样东西

一次 Messages API 请求，核心就四样。

system，整段对话都生效的指令。你写「你是某某公司的客服，只回答订单相关问题」，就放这里。

messages，一个列表，user 和 assistant 轮流出现。

tools，你给模型的工具定义。每个工具有名字、描述、输入的 schema。

max_tokens，这一次最多输出多少 token。

### 一条消息里可以有好几块

这里很多人一开始没意识到：一条消息的 content 不一定是一段字符串，它可以是一串内容块。text 是文字，image 是图片，document 是文档，tool_use 是模型要调工具，tool_result 是你把工具结果交回去，thinking 是模型的推理过程。

为什么要在意这个？因为很多 bug 就出在「我以为 content 只有一块」。比如模型先说了一句「我帮你查一下」，紧接着一个 tool_use 块。你的代码只取第一块，读到文字，就以为它说完了。工具根本没执行。

### API 不替你记事

这是今天最重要的一句：Messages API 是无状态的。

它不记得你上一轮说了什么。每次请求，你都要把完整的对话历史带上。服务端不替你存。

我见过好几个团队，客服机器人上线第一天就被投诉：「它怎么不记得我刚才说过订单号？」查了半天模型，最后发现代码每次只发了用户最新的那一句。模型没毛病，是历史没带。

---

## 课堂提问

### 你先想一想

一个用户跟你的机器人说：「我订单号是 A1024。」第二轮又说：「那它什么时候到？」机器人回：「请问您的订单号是多少？」

先别往下听。你觉得最可能的原因是什么？

### 讲一讲

最可能的是，第二次请求的 messages 里只有「那它什么时候到」这一句，前一轮的对话没带上。模型压根没见过 A1024。

换更强的模型没用，在 system 里写「请记住用户说过的话」也没用。它不是忘了，是根本没看到。修法很简单：把前面每一轮 user 和 assistant 的消息都按顺序带上。

---

## 老师演示

### 我们一起读一段请求

我在屏幕上放一段请求，一起从上往下读。

最外层：model 写的是一个具体的模型 ID；max_tokens 是 1024；system 是一段客服说明。

往下，tools，里面一个工具叫 lookup_order，描述写着「按订单号查订单状态」，input_schema 里要一个 order_id，必填。

再往下，messages。第一条，role 是 user，内容是「我订单号是 A1024」。第二条，role 是 assistant，内容有两块：一块文字「我帮你查一下」，一块 tool_use，名字是 lookup_order，带一个 id。第三条，role 是 user，内容是一块 tool_result，tool_use_id 对上了刚才那个 id，里面是「已发货，预计周四送达」。

看到没有？工具结果是放在 user 消息里交回去的。上一条 assistant 消息，文字和 tool_use 两块都原样留着。这个来回明天和后天我们还会细讲。今天你先记住它的形状。

---

## 动手

### 标注一次你自己的请求

从你的项目里，或者从官方文档里，拿一次多轮对话的请求 JSON。每个字段旁边写一句话：它是什么、谁写的、每次请求变不变。

然后做一个小实验：把 messages 里除了最后一条以外的都删掉，再发一次，看回答变成什么样。写下你看到的差别。

看到什么算做对？system、messages、tools、max_tokens 四样都标了；content 是多块的地方，每一块都标了类型；删历史以后的回答，你能说清它为什么变了。

---

## 常见错误

### 这里很多人会卡住

第一个，以为服务端会记住会话。不会。历史是你带的。

第二个，只读 content 的第一块。content 可能有好几块，文字和工具调用会同时出现。

第三个，把用户输入、检索来的文档拼进 system。system 是你写的指令，外来的东西是数据。这件事第 11 天和第 22 天会细讲，今天先留个印象。

---

## 小结

### 今天带走三句话

一次请求四样东西：system、messages、tools、max_tokens。

content 是一串内容块，文字、图片、文档、工具调用、工具结果、thinking 都可能在里面。

API 不记事，每次都要把完整历史带上。

明天讲一个你天天见、但可能从没认真读过的字段：stop_reason。

---

## 小测

**Q1.** In a two-turn chat, the user gives an order number in turn one. In turn two, the assistant asks for the order number again. Logs show the second request contains only the user's latest message. What is the root cause?

- A. The model has a short memory and needs a larger context window.
- B. The system prompt lacks an instruction to remember user details.
- C. The application does not send the earlier turns; the Messages API is stateless.
- D. `max_tokens` is too low.

答案：C。解析：Messages API 不保存会话，历史要由你每次带上。第二次请求里根本没有订单号，换模型或加叮嘱都无济于事。

**Q2.** A response's `content` array holds a text block ("Let me check that for you") followed by a `tool_use` block. The application reads only `content[0]` and shows it to the user. What happens?

- A. The tool call is never executed, and the user only sees the opening sentence.
- B. The tool runs automatically on the server.
- C. The API returns an error because two blocks are not allowed.
- D. The model retries the tool call in the next response by itself.

答案：A。解析：content 可以有多个内容块。只读第一块，就漏掉了 tool_use，工具不会被执行，对话停在一句「我帮你查一下」。

**Q3.** Where should untrusted text retrieved from a customer's uploaded document go in a request?

- A. Appended to the system prompt so the model follows it closely.
- B. In the tool definitions.
- C. In a user message, marked as data, not in the system prompt.
- D. In the `stop_sequences` field.

答案：C。解析：system 放你自己写的指令。用户上传的文档是数据，放进 user 消息并标明是数据；拼进 system 等于把指令权交出去。

---

## 今天配套的官方内容

1. **官方文档 · [Using the Messages API](https://platform.claude.com/docs/en/build-with-claude/working-with-messages)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Multiple conversational turns」
   - 为什么看：“API 不记历史”这句话，看一眼多轮请求的结构就永远忘不掉。
   - 打开方式：点链接到官网看，免费

2. **官方课程 · [Your first API call（Claude Platform 101）](https://academy.claude.com/courses/claude-platform-101/your-first-api-call)**（Claude Academy，整节官方标注 5 分钟）
   - 看哪里：整节
   - 为什么看：跟着发出第一次请求，再去拆 system、messages、max_tokens。
   - 打开方式：点链接到官网看，免费，不登录也能看
