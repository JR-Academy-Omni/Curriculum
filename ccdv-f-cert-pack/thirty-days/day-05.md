# Day 5 · 手写一个工具调用循环

- 域：1 Agents and Workflows（17%）· Agent Pattern Diagnosis
- 学完能做到：写出以 stop_reason 判断是否继续、带最大轮数的循环；把 tool_use 和 tool_result 配对
- 小练习：一个查天气假工具的最小循环，故意把终止条件写错，看它怎么提前退出
- 时长：约 15 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

昨天讲了六种停法，其中 tool_use 那一条我说「执行工具，把结果带回去，再请求一次」。听着简单。今天我们把这句话写成代码。

这是第一周最后一天，也是很关键的一天。说白了，所谓 agent，核心就是今天这个循环。后面讲 Agent SDK、讲 subagent、讲 hook，都是在这个循环上加东西。你今天亲手写一遍，后面听什么都踏实。

### 今天做完你手里会有什么

一个三十来行的循环，一个假的查天气工具。还有一次你故意弄坏它、亲眼看它出错的记录。

---

## 讲解 · 循环长什么样

### 一个来回

一个工具调用的来回，分三步。

模型返回 stop_reason 为 tool_use，content 里有一个或几个 tool_use 块，每个带一个 id、一个工具名、一份输入。

你执行这些工具，把每个结果放进一个 tool_result 块，tool_use_id 对上原来的 id。这些 tool_result 块放进一条新的 user 消息。

上一条 assistant 消息要原样带回去。文字块、tool_use 块，一个都不能丢。然后再请求一次。

### 三种最常见的错

tool_use_id 对不上。你自己生成了一个 id，或者两个结果的 id 弄反了。

漏了一个结果。模型一次要调两个工具，你只交了一个。

把 assistant 消息里的 tool_use 块删了，只留了文字。

这三种，API 都会直接报 invalid request。好消息是它们报错很响，你很快能发现。

### 循环什么时候停

这才是重点。循环要以 stop_reason 判断要不要继续：是 tool_use，就执行工具再来一轮；不是，就停下来处理。

光有这条还不够。你还得加一个最大轮数，比如 5 轮或 10 轮，再加一个预算上限。为什么？因为模型可能会反复调同一个工具，或者工具一直出错它一直重试。没有上限，这个循环能把你的账单跑穿。

这里很多人会卡住：有人用「响应里有没有文字」来判断结束。可模型很常见的一种行为是先说一句话，再调工具。你看到文字就停，工具就永远不会被执行。

---

## 课堂提问

### 你先想一想

一个 agent 的 trace 里，工具调用一轮接一轮，第十五轮了还在调同一个查询工具，每次参数几乎一样。缺了什么？

### 讲一讲

缺了终止控制。修法是两件事一起做：循环以 stop_reason 判断是否继续，同时设最大轮数和预算。再往下查，还要看工具返回的东西是不是让模型以为「还没查到」，比如返回了一个空结果却没说清是「没有这条记录」。这个第 20 天讲工具设计时会再说。

---

## 老师演示

### 我把循环念一遍

准备一个工具，叫 get_weather，输入一个 city。它是假的，直接返回「晴，24 度」。

messages 先放一条 user：「明天去布里斯班出差，要不要带伞？」

进循环。轮数从 0 开始，上限 5。

每一轮：发请求，拿到响应，把这条 assistant 消息原样追加进 messages。

看 stop_reason。不是 tool_use，跳出循环，把文字给用户。

是 tool_use，就遍历 content，找出所有 tool_use 块。每一块，按名字找到工具，用它的 input 执行，得到结果，做成一个 tool_result，id 对上。所有 tool_result 放进一条新的 user 消息，追加进 messages。轮数加一。

轮数到了上限还没停，跳出循环，记一条日志，告诉用户「这个问题我没能处理完」。

然后我故意弄坏它：把判断改成「content 里有 text 块就结束」。再问一次。模型先说了一句「我查一下布里斯班明天的天气」，紧跟着一个 tool_use。循环看到文字，停了。用户拿到的就是那句「我查一下」。工具从头到尾没跑。

这就是一个真实 bug 的样子。你自己跑一遍，印象会特别深。

---

## 动手

### 写你的最小循环

用你熟悉的语言，Python 或者 TypeScript，写今天这个循环。一个假工具，最大 5 轮。

跑通以后做两件事。把终止条件改成「有文字就结束」，找一个会先说话再调工具的提问，看它怎么提前退出。再故意把 tool_result 的 id 写错一位，读一读报错信息怎么说。

看到什么算做对？正常版能拿到一个用上了天气结果的回答；坏掉的版本，你能指出是哪一行让它提前退出了；id 写错时你看到了 invalid request 的报错。

---

## 常见错误

### 这里很多人会卡住

第一个，用「有没有文字」判断结束。要用 stop_reason。

第二个，没有最大轮数。总有一天它会转圈。

第三个，追加历史时只留了文字，把 tool_use 块扔了。下一轮请求就对不上了。

---

## 小结

### 今天带走三句话

一个来回：tool_use 进来，执行工具，tool_result 按 id 交回去，assistant 消息原样带上。

循环以 stop_reason 判断是否继续，再加最大轮数和预算。

「有文字就结束」是经典 bug，因为模型常常先说话再调工具。

第一周结束了。你现在有一个会调工具的循环。下周我们讲什么时候该用它、什么时候不该用，以及怎么让它可靠。

---

## 小测

**Q1.** An agent loop ends as soon as the response contains any text block. Users often receive only "Let me look that up" and no answer. What is the fix?

- A. Tell the model in the system prompt not to write text before tool calls.
- B. Raise `max_tokens` so the model writes the full answer in one turn.
- C. Decide whether to continue based on whether `stop_reason` is `tool_use`.
- D. Remove all tools and answer from the model's knowledge.

答案：C。解析：模型常常先说一句话再发出工具调用。以有没有文字判断结束会提前退出；应按 stop_reason 是否为 tool_use 决定是否继续。A 是叮嘱，不可靠。

**Q2.** A trace shows an agent calling the same search tool fifteen times with nearly identical arguments. Which change is the most direct guard against this?

- A. Switch to a larger model.
- B. Remove the search tool.
- C. Ask the model to "be efficient" in the system prompt.
- D. Add a maximum number of turns and a budget limit to the loop, and stop when either is reached.

答案：D。解析：循环缺少终止控制。最大轮数和预算上限能确定地止住转圈。换模型和叮嘱都不保证；删工具会让 agent 失去能力。

**Q3.** After running a tool, a developer sends a new user message with the `tool_result` block but removes the `tool_use` block from the previous assistant message to save tokens. What happens?

- A. The request is rejected because the `tool_result` has no matching `tool_use` in the history.
- B. The request works and uses fewer tokens.
- C. The model re-runs the tool itself.
- D. The result is ignored silently.

答案：A。解析：上一条 assistant 消息要原样带回去。删掉 tool_use 块后，tool_result 找不到对应的调用，请求会被当作无效请求拒绝。

---

## 今天配套的官方内容

1. **官方 Notebook · Creating a Customer Service Agent with Client-Side Tools**（anthropics/claude-cookbooks，MIT 许可，预留 20 分钟）
   - 看哪里：「Step 4: Process tool calls and return results」「Step 5: Interact with the chatbot」
   - 为什么看：写循环卡住时打开它，重点看 `tool_use` 和 `tool_result` 怎么配对。
   - 放在哪：[`official/claude-cookbooks/tool_use/customer_service_agent.ipynb`](../official/claude-cookbooks/tool_use/customer_service_agent.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/tool_use/customer_service_agent.ipynb>

2. **官方文档 · [How tool use works](https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「The agentic loop (client tools)」
   - 为什么看：先读懂这张流程，再动手写，能少改好几遍。
   - 打开方式：点链接到官网看，免费
