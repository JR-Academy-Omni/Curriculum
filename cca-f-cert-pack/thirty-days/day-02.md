# Day 02 · Agentic loop：一个循环，一个信号

| 项 | 内容 |
|---|---|
| 所属阶段 | 第 1–5 天 · 认清考试，搭好 agent 的骨架 |
| 考纲对应 | 1.1 Design and implement agentic loops for autonomous task execution（D1 Agentic Architecture & Orchestration，权重 27%） |
| 学完能做到 | 看着一段循环代码，判断它靠什么停、哪里会提前停或停不下来 |
| 今天的小练习 | 给一段有问题的循环伪代码挑错：它拿自然语言当终止条件、拿迭代上限当主要停止机制，改成按 `stop_reason` 判断 |
| 旁白 | 约 3,300 字，一个人讲 15 分钟左右 |
| 素材 | 本包 L06（Agentic loop 一节、可靠性设计中“别把迭代上限当终止机制”、自测第 1 题） |

---

## 开场 · 开场

### welcome-01 · 欢迎回来

你好，我是小飞老师。昨天我们把考试本身讲清楚了：六十题、一百二十分钟、七百二十量表分，六个场景抽四个，报名要走公司域名的邮箱。

从今天开始，进第一域。第一域是 Agentic Architecture & Orchestration，权重百分之二十七，全卷最重的一块。今天是它的第一天，也是整个第一域的地基。

### welcome-02 · 今天只讲一个问题

今天只讲一个问题：一个 agent 的循环，到底靠什么决定自己该停了？

听上去像个入门问题，可它在考场上是被反复挖坑的。很多人自己写过这种循环，也能跑，一到题目里，面对四个都有道理的选项，就容易挑错。平时的“能跑”和考试要的“判据对”，是两回事。今天把判据摆正。

### welcome-03 · 下课以后你能做到什么

下课以后，你拿到一段循环代码，能一眼说出三件事：它靠什么停，它会不会在不该停的时候停，它会不会停不下来。然后你做一个小练习，给一段有毛病的循环伪代码挑错，再改对。

好，开始。

## 讲解 · 一个循环，一个信号

### idea-01 · 循环长什么样

agent 的骨架，说穿了就是一个循环。每一轮做的事很固定：往 Messages API 发一次请求，请求里带着 system prompt、到目前为止的所有消息，还有上一轮工具返回的结果。拿到响应以后，读响应里的 `stop_reason` 这个字段。

如果 `stop_reason` 是 `tool_use`，意思是模型想调工具。你就去执行那个工具，把结果追加回对话里，再发下一轮。如果是 `end_turn`，意思是模型自然说完了，循环结束，把最终答复交出去。

就这么多。整个 agent 的运转，就是“发请求、读信号、该执行就执行、该结束就结束”。想一想退款客服：学员说“我想退课”，模型先调工具查订单，再调另一个工具查退款资格，再回一段话告诉学员结果。这一路上，前面几轮的 `stop_reason` 都是 `tool_use`，只有收尾那轮，模型给出完整答复，才是 `end_turn`。

### idea-02 · stop_reason 不止两个

考试喜欢在这里设坑，所以我把官方定义的取值给你记全。`stop_reason` 有七个。

`end_turn`，自然说完。`tool_use`，要调工具。这两个是真正驱动循环的。

另外五个都是异常分支。`max_tokens`，撞到了你设的 token 上限，回答被截断了。`stop_sequence`，命中了你自己设的停止串。`pause_turn`，服务端工具跑的循环到了迭代上限。`refusal`，模型拒绝回答。还有一个 `model_context_window_exceeded`，上下文窗口被填满了。

这五个的处理，要你单独写分支。比如 `max_tokens` 说明答案没写完，你不能把半截话当结果交出去；`refusal` 说明模型不肯答，你要走另外的路。考试不会要你背每个分支的处理流程，但会考你知道，除了“继续”和“结束”，还有这几种情况。

### idea-03 · 最经典的 bug

现在讲最经典的一个 bug。有一种很常见的写法：有人拿响应内容里的第一个块来判断，如果第一个块的类型是 `text`，就认为任务做完了，直接返回。

错在哪？官方文档明确写了，一个 assistant 响应里，可以同时有一个 `text` 块和一个 `tool_use` 块。举个例子，模型先说一句“我来帮你查一下当前的订单状态”，紧跟着就是一个调工具的块。你只看第零个块，看到是 `text`，就收工了。可它后面还有一个工具调用没执行呢。你把一个还要继续的轮次，当成了结束。这叫提前终止。

所以记住：判断是否完成，永远看 `stop_reason`，不看内容里某个位置是什么类型。

## 讲解 · 三种看起来合理的停法

### read-01 · 拿自然语言当终止条件

接下来讲三种我最常看到的、看起来合理、其实不对的停法。

第一种，拿自然语言当终止条件。比如在 system prompt 里写一句“全部做完以后，请在答复末尾写上 TASK_COMPLETE”，然后循环里搜这个标记，搜到就停。听着挺聪明，对吧？可问题在于，它依赖模型记得写，而且依赖这个字符串不会被别的东西碰巧写出来。API 已经通过 `stop_reason` 把同一件事可靠地告诉你了，你又去文本里找一遍，等于放着现成的信号不用，自己造一个更脆的。

### read-02 · 拿迭代上限当主要停止机制

第二种，拿迭代上限当主要的停止机制。很多人在代码里写一个 `MAX_ITERATIONS = 20`，觉得有了它就能“控制”agent。

官方的定位很清楚：迭代上限是安全网，防的是失控的 agent 无限跑下去，是最远的那条边界线。它不是正常的终止信号。正常的查询，应该远早于上限，靠 `end_turn` 自然结束。

这里很多人会卡住：如果你发现 agent 老是提前退出，你以为是轮数不够，就把上限从十调到三十。这治不了。提前退出的病因，在你判断“结束”的逻辑上，而上限防的是另一个方向的毛病，就是停不下来。方向反了，调多大都没用。要去修的是读 `stop_reason` 的那段判断。

### read-03 · 把 tool_choice 长期设成 any

第三种，是个自毁操作。有人嫌模型总在调完工具以后说一堆闲话，想逼它别说，就把 `tool_choice` 长期设成 `any`。

`any` 的意思，是强制模型每一轮必须调一个工具。注意是每一轮。那么本该收尾的那一轮，它也被逼着再调一次工具，永远没法用一段普通答复收尾。结果就是一个停不下来的循环。你本来想修一个小毛病，却把终点给堵死了。`tool_choice` 后面会有专门一天来讲，今天你只要记住一件事：别拿它当控制循环结束的开关。

## 课堂提问 · 考考你

### check-01 · 两道快问

停一下，考你两句。

第一句：一个响应里，既有一段文字，又有一个工具调用，这是不是 bug？

想好了吗？不是 bug，官方允许这样。这正是“只看第一个块”会出错的原因。

第二句：agent 经常提前退出，你把迭代上限从十调到三十，能不能解决？

不能。上限防的是停不下来，提前退出的原因在终止判断，要去修 `stop_reason` 的判断逻辑。这两句你如果答对了，今天最关键的部分你就拿到了。

## 老师演示 · 客服 agent 的循环，哪里有毛病

### demo-01 · 先看一段有毛病的

我来演示一下，拿一段我会在考场里碰到的那种循环。想象你在给一个客服 agent 写主循环，它能查订单、能发起退款。

有人写的循环是这样的：每一轮发请求，拿到响应以后，看响应内容的第一个块。如果是文字，就把文字当最终答复返回；如果是工具调用，就执行，再下一轮。外面再套一层，轮数超过十五就强制退出。

我们一起挑。第一个毛病，只看第一个块。刚才讲过了，模型可能先说一句话再调工具，这一轮会被当成结束，工具没调，学员那边就看到一句“我来帮你查一下”，然后什么都没发生。第二个毛病，十五轮的上限，只有它在兜底，说明这段代码没有正经的终止依据，全靠这个上限在撑着。上限本身不算错，错在它成了唯一的出口。

### demo-02 · 再改成对的

改法很短。每一轮拿到响应以后，只读 `stop_reason`。是 `tool_use`，就把响应里所有的工具调用都执行了，把结果追加回对话，继续下一轮。是 `end_turn`，就把答复交出去，结束。

其余的值，要写单独的分支。撞了 `max_tokens`，你要处理被截断的答复，不能直接交出去；是 `refusal`，走拒答的路径。十五轮的上限留着，但它的身份变了：它是安全网，真跑到十五轮，你要把它当异常记下来，去查为什么会这么久，而不是当成正常结束。

改完以后，这个循环的出口只有一个信号，就是 `stop_reason`。一个循环，一个信号，这就是今天题目的意思。

## 你来做 · 你来做

### practice-01 · 挑错

现在轮到你。我给你一段伪代码的描述，你拿出一张纸或者一个文档，照着挑。

这段伪代码是这样的：循环里每一轮发请求；拿到响应以后，在文本里搜字符串“DONE”，搜到就退出；没搜到，就看有没有工具调用，有就执行；整个循环最多跑二十五轮，到了就停。

请你写下三件事。一，它拿什么当终止条件，为什么不好。二，二十五轮的上限放在这里扮演什么角色，合不合适。三，改写成按 `stop_reason` 判断的版本，用中文一句一句写出来就行，不用写真代码。

### practice-02 · 自检

写完对照一下：有没有写到 `tool_use` 继续、`end_turn` 结束；有没有提到其余取值要单独处理；有没有说清迭代上限只是安全网。都有了，今天的判据就立住了。

## 常见错误 · 这里很多人会卡住

### verify-01 · 三个常见的坑

再说三个坑，都是很多人踩过的。

第一个，把“看到文字就结束”当成常识。这个习惯来自只调用一次模型的场景，那时候回一段文字，确实就完了。到了 agent 里，一个响应里文字和工具调用并存，是常态。

第二个，遇到提前退出，第一反应是加上限。刚才讲了，方向是反的。看到“提前”两个字，就去查终止判断。看到“停不下来”，才去看上限和 `tool_choice`。

第三个，把 `tool_choice` 当循环控制用。它决定的是这一轮模型要不要、怎么调工具，不是决定整个 agent 什么时候收工。

## 小结与小测 · 小结与小测

### wrap-01 · 今天就记三句

今天就记三句话。一，循环的出口只看 `stop_reason`：`tool_use` 继续，`end_turn` 结束。二，不拿自然语言标记当终止条件，不拿迭代上限当主要出口，它只是防失控的安全网。三，提前退出去修判断逻辑，不去调上限。

明天，我们讨论一个更大的问题：任务来了，到底该用一个 agent，还是上多个 agent？coordinator 和 subagent 的边界在哪里？明天见。

### 小测（5 题）

> 匠人自己出的题，不是官方题。题干和选项是英文，解析是中文。

**1.** A study-abroad support agent sometimes sends a half-finished reply such as "Let me check your enrolment record" and then stops, with no tool call executed. The loop contains `if response.content[0].type == "text": return response`. What is the best fix?

- A. Raise the loop's maximum iteration count from 10 to 20.
- B. Branch on `stop_reason`: keep looping while it is `tool_use`, and return the reply when it is `end_turn`.
- C. Set `tool_choice` to `any` so every turn must call a tool.
- D. Add an instruction asking the model to write "FINISHED" at the end of its final answer, and stop when that word appears.

答案：B。一个响应可以先有文字块、再有 `tool_use` 块，只看第一个块会把还要调工具的一轮当成结束。A 防的是停不下来，这里是提前停，调上限没用。C 会让模型永远无法用普通答复收尾。D 依赖模型记得写标记，而 API 已经用 `stop_reason` 可靠地给了同样的信息。

**2.** A developer's agent loop works as designed, but occasionally a request is stuck calling tools for dozens of rounds. The developer added `MAX_ITERATIONS = 25`. How should this limit be described?

- A. It is the main way the loop ends in normal operation.
- B. It replaces the need to check `stop_reason`.
- C. It is only needed when `stop_reason` is `end_turn`.
- D. It is a safety net against a runaway loop; normal runs should end earlier through `end_turn`.

答案：D。迭代上限是防失控的安全网，正常的运行应该远早于上限、靠 `end_turn` 自然结束。A 把安全网当成了主出口，B 取消了真正的判据，C 说反了：`end_turn` 本身就是正常结束，不需要上限来触发。

**3.** In an agent loop, a response arrives with `stop_reason` equal to `max_tokens`. What does this value tell you?

- A. The reply was cut off because it reached the token limit, so it may be incomplete and needs its own handling.
- B. The model finished naturally and the loop can return the reply as final.
- C. The model wants to call another tool.
- D. The model refused to answer the request.

答案：A。`max_tokens` 表示回答撞上了 token 上限被截断，不能把半截内容当最终结果，需要单独处理。B 是 `end_turn`，C 是 `tool_use`，D 是 `refusal`。

**4.** A team wants the agent to stop generating small talk after tool calls, so they set `tool_choice` to `any` for the entire session. What is the likely result?

- A. The agent finishes sooner because it can no longer chat.
- B. The agent keeps its normal behaviour and only the output format changes.
- C. The agent can never end a turn with a plain answer, so the loop may never finish on its own.
- D. The agent stops using tools altogether.

答案：C。`any` 强制每一轮都调用工具，本该收尾的一轮也被迫再调一次，循环没法用普通答复结束。A 看反了结果，B 与事实不符，D 与 `any` 的含义相反。

**5.** Which of these statements about `stop_reason` is correct?

- A. `end_turn` and `tool_use` are the only two values the API can return.
- B. The text of the reply is the most reliable place to tell whether the task is done.
- C. `pause_turn` means the user paused the conversation manually.
- D. Besides `end_turn` and `tool_use`, there are other values such as `refusal` and `model_context_window_exceeded` that need separate handling.

答案：D。`stop_reason` 有七个官方取值，除了驱动循环的 `end_turn` 和 `tool_use`，其余都是要单独处理的异常分支。A 记少了，B 是自然语言终止条件的老毛病，C 错在 `pause_turn` 指的是服务端工具循环到达迭代上限，不是用户手动暂停。

---

## 今天配套的官方内容

1. **官方文档 · [How tool use works](https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「The agentic loop (client tools)」
   - 为什么看：今天的核心就是这一节：循环靠 `stop_reason` 往下走，不靠模型嘴上说“我做完了”。
   - 打开方式：点链接到官网看，免费

2. **官方 Notebook · Creating a Customer Service Agent with Client-Side Tools**（anthropics/claude-cookbooks，MIT 许可，预留 15 分钟）
   - 看哪里：「Step 4: Process tool calls and return results」
   - 为什么看：一个完整的客服工具循环。对着代码找出哪一行决定继续、哪一行决定停，正好也是考试场景之一。
   - 放在哪：[`official/claude-cookbooks/tool_use/customer_service_agent.ipynb`](../official/claude-cookbooks/tool_use/customer_service_agent.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/tool_use/customer_service_agent.ipynb>

3. **官方文档 · [Stop reasons and fallback](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Quick reference」
   - 为什么看：各个 `stop_reason` 一张表看完，做小练习时放在旁边查。
   - 打开方式：点链接到官网看，免费
