# Day 3 · 一次请求长什么样

- 域：2 Applications and Integration（20%）· Messages API Mechanics
- 学完能做到：拆出 model、max_tokens、messages、system、tools；按 type 读 content 里的块；记住 API 不替你记历史，并说得出历史每轮重发的代价
- 小练习：给一次真实请求逐字段标注，找出「多轮对话却只发了最后一句」的 bug
- 时长：约 17 分钟 · 讲课：小飞老师

---

## 开场

### 一条投诉

客服群里弹出一条投诉：「我刚告诉机器人订单号是 A1024，它转头又问我订单号是多少。」

假如接到这条投诉的是工程师小林，他的第一反应多半是去查模型。答案其实藏在一次请求的样子里，今天讲到历史那一节再揭晓。

### 今天做完你手里会有什么

一份标注过的请求 JSON：每个字段旁边写一句它是干什么的，再加一个你亲手找出来的 bug。

---

## 讲解 · 请求的轮廓

### 最外层

你的程序往 `/v1/messages` POST 一份 JSON，回来另一份 JSON。

- `model`、`max_tokens`、`messages` 必填。`model` 写具体的模型 ID，例如 `claude-sonnet-5-5`。
- `system`、`tools` 可选：没有规矩要定就不写 `system`，没有工具就不写 `tools`。
- 回来的那份里，回答在 `content` 里，另有 `stop_reason` 和 `usage`（记着这次用了多少 `input_tokens`）。

### 四样东西，谁写的，变不变

- `system`：你写的规矩，管整段对话，每一轮几乎不变。
- `messages`：对话本身，user 和 assistant 轮流出现，每多聊一句就长一截。
- `tools`：你提前写好的工具清单，有名字、描述和输入的 schema，聊天时基本不动。
- `max_tokens`：这一次最多写多长，由你按场景定。

### 规矩放哪，资料放哪

- 整段对话都要守的规矩放顶上的 `system`。
- 聊到一半才想加规矩：部分模型支持在 user 轮之后插一条 `role` 为 `system` 的消息，权威和顶上的 `system` 相同，后面每次请求都要留在原位。
- 外面来的字不放 `system`：客户上传的合同做成 `document` 块放在 user 消息里，工具读回来的内容放在 `tool_result` 里。权限不同，第 22 天细讲。

### max_tokens：上限，不是目标

它是这一次输出的上限，写到这个数就停，`stop_reason` 变成 `max_tokens`。thinking 的 token 也算在里面，上限太小，content 里可能只有 thinking，没有正文。它不管输入多长，调大它也治不了「没看到前面的话」。

---

## 讲解 · content 是一串块

### 六种块

- `text`：一段文字。
- `image`：图片，放在 user 消息里。来源有 `base64`、`url`、`file` 三种，格式支持 jpeg、png、gif、webp。
- `document`：文档，别人给你的资料。
- `tool_use`：Claude 想调工具，带自己的 `id`、工具名和 `input`。它只是申请，不会自己执行。
- `tool_result`：你的代码跑完工具后交回去的结果，放在下一条 user 消息里，靠 `tool_use_id` 对上那一次调用。
- `thinking`：推理过程，常常排在最前面，所以第一块不一定是文字。

### 按 type 找，别按位置取

只读 `content[0]`，可能拿到 thinking，也可能漏掉后面的 `tool_use`。正确写法：遍历 `content`，`text` 块拼起来给用户，`tool_use` 块交给你的工具函数。

---

## 讲解 · API 不记事

### 无状态

Messages API 默认是无状态的：服务端不替你存对话，模型每次只看得到这一次请求里的字。claude.ai 里它「记得」，是应用每次把整段对话都带上再发。

测试版的 message threads 可以让 API 暂存对话，之后只发新消息。它短命、尽力而为，最后一次回复五分钟后就可能过期，你的程序自己还得留完整的历史。

### 越聊越长

历史每轮重发，所以 `input_tokens` 一轮比一轮大，费用和等待时间都跟着涨。Claude 的回答下一轮也成了输入。请求和回答加起来要装进上下文窗口，内容越长，表现越容易变差（官方叫 context rot）。办法不是删历史：第 15 天讲看 usage 和缓存断点，第 16 天讲长会话先裁再压。

### 回复要原样放回去

要接着聊，就把 Claude 回复里的 `content` 原样加进 `messages`（文档原话：Keep it unchanged）。里面的 thinking 和 tool_use 块都要原样带回：thinking 被改会得到 400；`tool_use` 后面没有紧跟着对应的 `tool_result`，也会得到 400。存历史时存完整的 `content`，不要自己按类型挑块。

---

## 课堂提问

### 你先想一想

一个用户跟你的机器人说：「我订单号是 A1024。」第二轮又说：「那它什么时候到？」机器人回：「请问您的订单号是多少？」先别往下听，你觉得最可能的原因是什么？

### 讲一讲

第二次请求的 `messages` 里只有「那它什么时候到」这一句，前一轮没带上。模型没见过 A1024。

换更强的模型没用，在 `system` 里写「请记住用户说过的话」也没用。修法：把前面每一轮 user 和 assistant 的消息按顺序带上。

---

## 老师演示

### 读一段完整的请求

最外层 `model` 是具体的模型 ID，`max_tokens` 是 1024；`system` 是一句客服说明；`tools` 里有 `lookup_order`，要一个必填的 `order_id`。

`messages` 第一条是用户的「我订单号是 A1024」。第二条是 assistant，两块：文字「我帮你查一下」和一块带 `id`（`toolu_01`）的 `tool_use`。第三条是 user，交回一块 `tool_result`，`tool_use_id` 也是 `toolu_01`。

工具结果放在 user 消息里。同一条 user 消息里如果还有文字，`tool_result` 块要排在最前面，文字放后面；反过来排会得到 400。

---

## 讲解 · 老教程里的两样旧东西

- 采样参数 `temperature`、`top_p`、`top_k`：Claude 4.7 及以后的模型不接受，设成非默认值返回 400；从 API 版本 2026-10-21 起，设任何值都是 400。想让回答更稳，把要求写进 prompt。
- prefill（把最后一条写成 assistant 让 Claude 接着写）：Claude 4.5 及更早的模型还收，更新的模型一律返回 400，说对话必须以 user 消息结尾。要固定格式用 structured outputs，要直接给答案就在 `system` 里写明，再在代码里检查一遍结果。

考试可能拿旧代码给你看，问为什么返回 400。

---

## 考试怎么考

场景：诊所多语言客服。客户先用中文约了周四 10:30，切到英文再问预约几点，机器人答不上来。日志显示应用在切换语言时新建了 `messages`。

两份请求并排比：`system` 里语言变了（故意改的），`messages` 里前面几条都没了（根因）。正确做法：保留之前的 `messages`，只改 `system` 里的语言那一行。常见的错选：调大 `max_tokens`（它只管输出）、在新的 `system` 里写「记住预约」（模型没见过）、换上下文更大的模型（窗口再大也装不进请求里没有的字）。

---

## 动手

### 标注一次你自己的请求

从你的项目里，或者从官方文档里，拿一次多轮对话的请求 JSON。每个字段旁边写一句话：它是什么、谁写的、每次请求变不变。

然后做一个小实验：把 `messages` 里除了最后一条以外的都删掉，再发一次，看回答变成什么样。写下你看到的差别。

看到什么算做对？四样都标了；`content` 是多块的地方，每一块都标了类型；删历史以后的回答，你能说清它为什么变了。

---

## 常见错误

### 这里很多人会卡住

- 以为服务端会记住会话。不会，历史是你带的。
- 只读 `content` 的第一块。可能是 thinking，也可能后面还跟着 `tool_use`。
- 把用户输入、检索来的文档拼进 `system`。`system` 是你写的指令，外来的东西是数据。第 22 天细讲。
- 在新模型上还设 `temperature`，或把最后一条写成 assistant 起头。都是 400。

---

## 小结

### 今天带走什么

回到开头那条投诉，先自己讲一遍原因，再对：第二次请求的 `messages` 里只有最后一句，API 无状态，模型只看得到这次请求里的字。

`model`、`max_tokens`、`messages` 必填，`system`、`tools` 可选。`content` 是一串块，按 type 找；assistant 的回复原样放回去。历史每轮重发，所以越聊越长。

明天讲一个你天天见、但可能从没认真读过的字段：`stop_reason`。

---

## 小测

**Q1.** A request turns on thinking and sets `max_tokens` to 300. The response ends with `stop_reason` "max_tokens", and `content` holds only a thinking block with no text block. What is the most likely cause and fix?

- A. The system prompt is too long, so cut part of it to leave room for the text.
- B. The API dropped the text block, so send the same request again until it shows up.
- C. Thinking counts toward `max_tokens` and used it all, so raise the limit.
- D. The model refused to answer, so switch to a different model.

答案：C。解析：thinking 的 token 也算在 `max_tokens` 里。上限太小，thinking 先把它用光，正文还没开始写就被截断了。把 `max_tokens` 调大，再重发。

**Q2.** A response's `content` array is [thinking, text, tool_use]. The app shows `content[0]` to the user as the reply. What goes wrong?

- A. It shows the reasoning instead of the reply, and never runs the tool.
- B. Nothing goes wrong, because the API always puts the user-facing text first in `content`.
- C. The API rejects the request because the array holds three different block types at once.
- D. The tool runs on the server, but the user sees no text because `content[0]` was empty.

答案：A。解析：第一块是 thinking，不是给用户的回答，后面的 `tool_use` 也没有人去执行。读 `content` 要按 type 找，不要按位置取。

**Q3.** A support bot lets customers upload a contract. Where should the contract text go in the request?

- A. At the end of the system prompt, so the bot follows it closely.
- B. In the tools array, as part of a tool description.
- C. In `stop_sequences`, so the bot stops when it reaches the contract.
- D. In `messages`, inside a user turn, not in `system`.

答案：D。解析：`system` 放你自己写的规矩。合同是外面来的资料，放进 `messages` 里的 user 消息（比如 document 块）；拼进 `system`，等于把指令权交给写合同的人。

**Q4.** Your code ran the tool that Claude called. How should the next user message be arranged?

- A. Text first and the tool_result after it, so Claude reads the question before the data.
- B. The tool_result block first, with its `tool_use_id`, and any text after it.
- C. Put the tool_result in a new system message and leave the user message out.
- D. Put the tool_result in the assistant message that held the tool_use block.

答案：B。解析：`tool_result` 要放在 user 消息里，而且排在所有文字之前，用 `tool_use_id` 对上那一次调用。文字排在前面，会得到 400。

**Q5.** A team moves old code to a current model. The code sets `temperature=0.2` and ends `messages` with an assistant message that starts a JSON object. The API returns 400. What should they do?

- A. Lower temperature to 0 and keep the assistant message, since 0 is the safe value.
- B. Add a larger `max_tokens`, because the 400 comes from a missing output limit.
- C. Drop temperature, end with a user message, and use structured outputs for the JSON.
- D. Switch the request to streaming, which skips the checks behind the 400.

答案：C。解析：现在的模型不接受采样参数，也不接受以 assistant 结尾的 prefill。去掉它们，格式要求写进 prompt，或用 structured outputs。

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
