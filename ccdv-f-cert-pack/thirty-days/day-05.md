# Day 5 · 手写一个工具调用循环

- 域：1 Agents and Workflows（17%）· Agent Pattern Diagnosis
- 学完能做到：写出以 stop_reason 判断是否继续、带最大轮数的循环；把 tool_use 和 tool_result 配对；工具失败时交回 is_error；说出循环的三个出口；读一段 trace 找出从哪一轮开始不对
- 小练习：一个查天气假工具的最小循环，故意把终止条件写错，看它怎么提前退出
- 时长：约 22 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

想象你做了个出差小助手。同事问它：明天去布里斯班出差，要不要带伞？它回了一句：我查一下。然后就没有然后了。它到底查了没有？这个谜底，我们讲到中间会揭晓。

昨天讲了六种停法，其中 tool_use 那一条只有一句话：执行工具，把结果带回去，再请求一次。今天把这句话写成代码。说白了，所谓 agent，核心就是这个循环，后面的 Agent SDK、subagent、hook，都是在它外面加东西。

### 今天做完你手里会有什么

一个停得下来的循环、一个假的查天气工具，和一次你故意弄坏它、亲眼看它出错的记录。

---

## 讲解 · 循环长什么样

### 模型自己不跑任何东西

Tool use 是你的应用和模型之间的一份契约。你规定有哪些操作，Claude 决定什么时候调、怎么调。模型不会自己运行任何东西，它只写出一个结构化的请求，由你的代码去执行，结果再交回对话里。

有一类例外：server tool，比如 web_search、web_fetch、code_execution、tool_search，由 Anthropic 的服务器执行，你启用就行，不用构造 tool_result。bash、文本编辑、memory 这类 Anthropic 给了写法的工具，仍然是你的代码执行。

不是什么事都要上工具。翻译、总结、凭常识回答，没有东西可跑，多一轮往返只会更慢。查新数据、产生副作用、碰你自己的系统，才需要工具。

### 一个来回，历史里多了什么

模型返回 stop_reason 为 tool_use，content 里有一个或几个 tool_use 块。每个块带三样东西：id、name、input。

你的代码按 name 找到函数，用 input 执行，把结果放进 tool_result 块，tool_use_id 填原来的 id。然后在新请求里：保留之前的消息，把上一次响应的 content 原样作为 assistant 消息加进去，再加一条 user 消息，装着 tool_result。工具失败了也要交结果。

以天气助手为例，历史依次是：user 的问题；assistant 的「我查一下」加 tool_use；user 的 tool_result；最后一次请求，得到 end_turn 的回答。

### 结果要对上号

Claude 可能一次发来几个 tool_use，例如同事又问「顺便看看悉尼」，就有两个调用，各有 id。官方的规矩：每个 tool_use 对应一个 tool_result，全部放进同一条 user 消息；tool_result 要紧跟在对应的 tool_use 消息后面，中间不能有别的消息；在这条 user 消息里，tool_result 块必须排在最前，文字只能放后面。

出错时看到什么：漏交了某个调用的结果，或者把 assistant 消息里的 tool_use 删掉，API 会退回请求，常见报错是「tool_use ids were found without tool_result blocks immediately after」。把文字放在 tool_result 前面，同样是 400。写了一个不存在的 id，找不到对应的调用，也会报错。

两个都存在的 id 互换，格式上没毛病，请求能通过，只是悉尼的数据安到了布里斯班头上。这种不报错的错，最难查。

### 工具失败，也要交结果

工具抛了异常，或者调用本身不合法（比如缺必填参数），也要交回一个 tool_result，把 is_error 设成 true，content 里写清楚哪里错、可以怎么改。Claude 读到以后，可能换参数重试，也可能向用户说明。例子：同事把悉尼打成 Sidny，工具查不到，交回「No city named Sidny. Did you mean Sydney?」，它就能改成 Sydney 再请求。

别把异常吞掉，也别交回空字符串：那样 Claude 不知道是网络问题、城市不存在，还是参数传错了。官方建议写有指导性的错误信息，比如「Rate limit exceeded. Retry after 60 seconds.」，比一个「failed」有用得多。因为它可能再调一次，重试次数要由你的循环封顶。

### 十几行的循环

```python
messages = [{"role": "user", "content": ask}]
for turn in range(MAX_TURNS):
    res = client.messages.create(
        model=MODEL, max_tokens=1024,
        tools=TOOLS, messages=messages)
    messages.append({"role": "assistant",
                     "content": res.content})
    if res.stop_reason != "tool_use":
        break
    calls = [b for b in res.content
             if b.type == "tool_use"]
    results = [run_tool(b) for b in calls]
    messages.append({"role": "user",
                     "content": results})
else:
    tell_user_not_finished()
```

每一行为什么在这儿：messages 装着整场对话，每一轮请求都整个带上，因为 API 不记事；用 for 而不是 while True，上限就写在结构里；assistant 消息先原样存下，下一轮要用；看 stop_reason，不是 tool_use 就 break；content 里可能混着文字块，文字块没有 name，所以先按 type 筛出 tool_use；每个调用一个结果，放进同一条 user 消息；for 的 else 只在循环跑满、没被 break 打断时才执行，这时候留日志，老实告诉用户没处理完。

run_tool 负责执行并返回 tool_result 块：成功就交结果，抛异常就交 is_error。TOOLS、MODEL、run_tool 要自己准备，再补一行创建 client。

### 什么时候停

要看 stop_reason，不看有没有文字。模型很常见的一种行为是先说一句话，再调工具，文字和 tool_use 在同一条消息里。用「有文字就结束」，工具就永远不会被执行，用户只会收到那句「我查一下」。这就是开场的谜底：它没查，它只是说了要去查。在 system prompt 里叮嘱它别先说话，只能降低概率，保证不了。

### 循环的三个出口

跳出循环不等于成功。出口一：end_turn，Claude 说答完了。出口二：其它 stop_reason。max_tokens 是被截断，调高上限或接着续写，如果截在 tool_use 块中间，要调高 max_tokens 重新请求；refusal 是拒绝，HTTP 200，读 stop_details，必要时换模型重试；pause_turn 只出现在用了 server tool、Anthropic 那边的循环到了迭代上限（默认 10 次）的时候，把响应内容原样当 assistant 消息再发一遍，让它继续。出口三：你自己的计数，轮数跑满或预算用完，走 for 的 else。

### 停不下来

没有上限的循环，遇到一直出错的工具，会一直转。常见原因有两种：错误信息太空洞，Claude 不知道改什么，只好用差不多的参数再试；或者工具查不到数据时返回了空结果，却没说「没有这条记录」，Claude 分不清是真没有还是没查到。

最大轮数管一个任务转几圈，预算管它最多花多少钱，两个都要有。到顶的时候留日志，写清跑了几轮、最后一次调用、最后一个错误，再告诉用户这个问题没处理完。光加上限只是止血，还要看 trace，找它从第几轮开始重复，那一轮的工具结果多半就是原因。

### SDK 里有现成的循环

官方 SDK 有 tool runner，替你执行工具、整理 tool_result、接上历史、发下一轮。大多数应用优先用它；需要自己管审批、日志、终止这些环节时，用手写的循环。考试给的是 trace，所以原理仍然要会。

---

## 课堂提问

### 你先想一想

一个 agent 的 trace 里，工具调用一轮接一轮，第十五轮了还在调同一个查询工具，每次参数几乎一样。哪个改动最直接地止住它？

### 讲一讲

给循环加最大轮数和预算，到点就停。换更大的模型、请它省着点、删掉工具，都不是确定能止住的办法，或者把能力一起砍了。止住以后再往下查：工具是不是返回了一个空结果，却没说清「没有这条记录」。

---

## 老师演示

### 我把循环跑三遍

准备一个叫 get_weather 的假工具，输入一个 city，直接返回「晴，24 度」。问题：明天去布里斯班出差，要不要带伞？

第一遍是好的版本：第一轮 stop_reason 是 tool_use，执行工具，交回结果；第二轮 stop_reason 是 end_turn，回答「明天晴，不用带伞」。

第二遍把终止条件改成「有文字就结束」。模型先写「我查一下」，紧跟一个 tool_use，循环看到文字就停了，工具一次没跑。

第三遍把 tool_result 的 id 写错一位，toolu_01 写成 toolu_10。API 直接退回请求，说有 tool_use 的 id 没找到 tool_result。这种报错很响，反而好改。

---

## 考试怎么考

### 读 trace，找第几轮开始不对

材料：库存查询 agent，用户问 B-200 还有没有货。第 1 轮 lookup_stock(sku="B-200") 返回 []；第 2 轮加上 warehouse="all"，还是 []；从第 3 轮起参数和第 2 轮一模一样，结果也一样，一直到第 12 轮。

第一次重复出现在第 3 轮。再往回看，第 1 轮的空列表没说「没有这条记录」，这就是病根。题目问处理原因的改动时：加五轮上限只是止血；在 system prompt 里叮嘱别重复，是拜托不是控制；再加一个读同一份数据的工具，一样返回空；让工具明确返回「没有 B-200 这条库存记录」，才碰到病根。

---

## 动手

### 写你的最小循环

用 Python 或者 TypeScript，写今天这个循环，配一个假工具，最大 5 轮，工具出错交 is_error。

跑通以后做两件事：把终止条件改成「有文字就结束」，找一个会先说话再调工具的提问，看它怎么提前退出；再把 tool_result 的 id 写错一位，读报错怎么说。

看到什么算做对：正常版拿到一个用上了天气结果的回答；坏掉的版本，你能指出是哪一行让它提前退出；id 写错时你看到了 400。

---

## 常见错误

### 现象对到哪一行

用户只收到一句「我查一下」：终止条件看了有没有文字。API 报 tool_use 的 id 没找到 tool_result：两个调用只交了一个结果。账单报警、同一个工具被调了几十次：循环没有最大轮数和预算。没有任何报错，答案却张冠李戴：结果和调用配错了，两个 id 都存在，API 看不出来。

---

## 小结

### 今天带走

模型只写请求单，你的代码来跑；tool_use 进来，tool_result 按 id 放进同一条 user 消息交回去，assistant 消息原样带上。

工具失败也要交结果，is_error 设成 true，写清哪里错、可以怎么改。

看 stop_reason 决定继续，出口有三个：end_turn、其它 stop_reason、轮数和预算到顶。「有文字就结束」是经典 bug。

第一周结束了。下周先讲什么时候该用 agent、什么时候一个固定的流程就够了。

---

## 小测

**Q1.** An agent loop ends as soon as the response contains any text block. Users often receive only "Let me look that up." What is the fix?

- A. Raise `max_tokens` so the answer fits in one turn.
- B. Add a sentence to the system prompt asking Claude to skip any preamble.
- C. Decide on `stop_reason`, and continue while it is `tool_use`.
- D. Remove the tools and answer from the model alone.

答案：C。解析：先说一句再调工具很常见，所以有没有文字不能当终止条件。stop_reason 是模型自己报的。叮嘱只能让它少说，保证不了。

**Q2.** Claude calls `get_weather` for Brisbane (`toolu_01`) and for Sydney (`toolu_02`). The developer sends both results in one user message, but attaches Brisbane's result to `toolu_02` and Sydney's to `toolu_01`. What happens?

- A. The API accepts it, and each answer is attached to the wrong city.
- B. The API returns a 400 error because the results are not in the same order as the calls.
- C. Claude notices the mismatch and silently fixes the ids.
- D. The request is accepted, but both results are ignored.

答案：A。解析：两个 id 都真实存在，格式没毛病，API 看不出错。模型照着 id 读数据，就把悉尼的雨安给了布里斯班。这种错不响，最难查。

**Q3.** To save tokens, a developer sends the `tool_result` but deletes the `tool_use` block from the previous assistant message. What happens?

- A. The request works and costs fewer input tokens, which was the goal.
- B. Claude re-runs the tool itself, because the call is missing.
- C. The result is accepted but silently ignored by the model.
- D. The API rejects it: the result has no matching call.

答案：D。解析：assistant 消息要原样带回去。tool_use 一删，tool_result 回答的是谁就说不清了，请求会被当成无效请求退回来。

**Q4.** A weather tool throws an exception because the city name is misspelled. What should the loop send back to Claude?

- A. An empty tool_result, so the loop does not crash and the conversation keeps going.
- B. A tool_result with `is_error` set to true and a message naming the problem.
- C. Nothing at all, so that Claude can decide by itself what to do about the tool call.
- D. A plain user message that explains the exception and asks Claude to apologize.

答案：B。解析：失败的调用也要有回执。is_error 告诉模型这是出错，原因告诉它下一步怎么办。空字符串和不交，都让它无从判断。

**Q5.** A request enables only the `web_search` server tool, and Claude uses it while answering. What must your code do for that call?

- A. Run the search yourself, then send the pages back in a tool_result block that carries the matching id.
- B. Return a tool_result block with `is_error` set to false so the loop can safely continue.
- C. Nothing for that call: Anthropic runs the search, so there is no tool_result to send.
- D. Copy the search query into a fresh request and run it again from your own server.

答案：C。解析：web_search、web_fetch、code_execution 这类 server tool 由 Anthropic 的服务器执行，结果在响应里已经带回，你不用交 tool_result。

---

## 今天配套的官方内容

1. **官方 Notebook · Creating a Customer Service Agent with Client-Side Tools**（anthropics/claude-cookbooks，MIT 许可，预留 20 分钟）
   - 看哪里：「Step 4: Process tool calls and return results」「Step 5: Interact with the chatbot」
   - 为什么看：写循环卡住时打开它，重点看 `tool_use` 和 `tool_result` 怎么配对。
   - 放在哪：[`official/claude-cookbooks/tool_use/customer_service_agent.ipynb`](../official/claude-cookbooks/tool_use/customer_service_agent.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/tool_use/customer_service_agent.ipynb>

2. **官方文档 · [How tool use works](https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「The tool-use contract」「The agentic loop (client tools)」
   - 为什么看：先读懂这张流程，再动手写，能少改好几遍。
   - 打开方式：点链接到官网看，免费
