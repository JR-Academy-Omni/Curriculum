# Day 20 · 模型靠描述选工具

- 域：8 Tools and MCP（10%）· Tool Design and Response Shaping
- 学完能做到：写清工具的名字、描述和参数；把返回结果裁到够用；把错误写成模型能照着改的话；分清工具在哪一侧执行；用 tool_choice 和并行调用控制行为；给有副作用的工具配审批
- 小练习：两个容易混的查询工具，先写一行描述测十个真实问题，补全描述后重测，各记一个数
- 时长：约 27 分钟 · 讲课：小飞老师

---

## 开场

### 同一句话，问三遍

假设你给公司做了个 CRM 助手，客户问：「我上周那单到哪了？」它把这位客户三年的订单全拉了回来。再问一遍，还是三年。第三遍，照旧。

打开它的工具列表：get_order 的描述是「查订单」，list_orders 的描述是「查订单列表」。模型选工具靠的就是这几个字。

今天做完，你手里有一份改好的 get_order：名字、描述、参数、报错，每一句都知道是写给谁的。

---

## 讲解 · 模型看得到什么

模型看不到你的函数代码、代码注释、数据库和日志。它看得到四样：名字、描述、输入 schema，以及可选的 input_examples（用法例子）。API 把这些定义拼成一段提示送给模型，它读到的只有这段文字。

所以写在函数注释里的规则（比如「金额超过五百的别用这个工具」），模型永远读不到，要搬进描述里。

---

## 讲解 · 描述该写什么

官方文档把描述列为影响工具表现最大的因素，建议每个工具至少三四句，复杂的更多。一份好描述回答五件事：

1. 这个工具做什么，返回什么。
2. 什么时候用。
3. 什么时候别用。相似的工具要靠这一句区分。官方说，要按「什么时候用」区分，不能只讲「做什么」。
4. 它不返回什么。名字看不出来的限制写在这里。
5. 每个参数是什么意思、什么格式、有没有取值范围。

改工具定义，比在 system prompt 里加一句「请正确使用工具」有效。问题出在模型拿到的工具信息上，要修那里。

---

## 讲解 · 名字、参数和 strict

### 名字

工具跨多个系统时，名字前加系统名，比如 crm_get_customer、billing_get_customer，避免重名。几乎一样的工具合成一个，用 action 参数区分，比如把 create_ticket、update_ticket、close_ticket 合成 ticket，action 取 create、update 或 close。

### 参数

能列出来的取值用 enum；日期这类用 format，并在参数描述里写一个样子；必填的放进 required。参数里套着对象这类复杂工具，再加 input_examples：每个例子要多占输入 token（简单的约 100，带嵌套的约 200），而且必须符合 schema，否则 API 通常返回 400。先写好描述，不够再加例子。

### strict

在工具定义里加 strict: true，保证模型给出的参数符合 schema（类型对、必填不漏、没有多余字段），工具名也一定有效。它保证的是格式，不是内容：单号存不存在，要你的代码去查。strict 只支持 JSON Schema 的一个子集。

---

## 讲解 · 返回、错误

### 返回裁到够用

工具返回的每个字都进上下文，之后每一轮都带着走，一轮一轮算钱。只返回下一步要用的字段；id 要稳定、看得懂（订单号，不要内部编号）。结果很多就分页，或者先返回摘要和订单号，要细节再查。Anthropic 工程博客建议把分页、范围选择、过滤、截断组合使用。

### 错误也是写给模型看的

执行失败，把错误放进 tool_result，标上 is_error: true。内容写三样：哪里错了、你收到的是什么、可以怎么改。「Invalid date format. Received 15/12/2026. Use YYYY-MM-DD, e.g. 2026-12-15.」模型能自己改；「Error 500」它只能原样再试。别让异常打断循环，也别返回空结果假装成功。模型改完可能再错，循环里要限制重试次数。

空列表要分清两种来历：查询写错了，和确实没有。确实没有时，写明范围，比如「客户 CUS004512 在 12 月 7 日到 13 日没有订单」。

---

## 讲解 · 谁执行、tool_choice、并行、审批

### 在哪一侧执行

你自己写的函数，在你这边跑，你交 tool_result。Anthropic 定好格式的工具（bash、text editor、computer use），也在你这边跑，你交结果。web_search、web_fetch、code_execution 在 Anthropic 那边跑，打开即可，不用交 tool_result，出错也不用你标 is_error。

### tool_choice

auto：自己决定（给了工具时的默认值）。any：必须调某一个。tool：必须调你指名的，回答直接从 tool_use 开始，没有思考块。none：不许调（没传工具时的默认值）。

Claude Opus 5.5、Sonnet 5.5、Fable 5.1 和 5.2 等较新的模型，对 any 和 tool 返回 400。留在 auto：想让它调某个工具，在用户消息里写明，再检查返回里有没有 tool_use；要参数合格，用 strict；要固定格式的回答，用结构化输出。tool_choice 在请求之间变化，会让缓存的消息失效。

### 并行

互不依赖的只读查询，让模型一次发多个，同时跑，延迟更低。所有 tool_result 放进同一条 user 消息，各用 tool_use_id 对上自己的调用；分开交，会让模型以后不再并行。有先后依赖或有副作用的，按顺序跑；没跑的调用也要补一个 is_error 的 tool_result。要关掉并行，在 tool_choice 里加 disable_parallel_tool_use: true。几次小调用能合成一个工具，就合成一个；工具太多时，官方有 tool search 按需加载。

### 审批三档

只读的自动跑；写入类（发邮件、删客户）先让人确认；中间地带（小额退款）限金额、限范围。这些检查放在执行工具的那一层，用代码写，不靠模型自觉。

---

## 课堂提问

### 你先想一想

一个 CRM 助手有两个工具：get_order 和 list_orders，描述分别是「查订单」和「查订单列表」。客户问「我上周那单到哪了」，它总是把三年的订单全拉回来。最该先改哪里？

### 讲一讲

改工具描述，并让列表少返回一点。get_order 写清楚什么时候用、没有单号时别用、单号格式；list_orders 写清楚按日期范围列摘要，只返回订单号、日期、金额。两个工具的边界清楚了，返回也裁了。

---

## 老师演示

### 同一句话，跑三遍

第一遍，描述只有三个字。模型随手调了 get_order，参数填成「上周」，函数查不到，返回 Error 500，它不知道下一步该做什么。

第二遍，描述写清楚。模型先调 list_orders，按上周日期找到单号，再调 get_order，拿到状态。

第三遍，描述只写了一半，模型又调了 get_order，单号为空。这次报错写着：「没有单号，先用 list_orders 找」。它转身去了列表，找到单号，再回来查。

描述是第一道保险，报错是第二道。全程没有改 system prompt。

---

## 动手

### 测你的两个工具

挑两个容易混的工具（比如按订单号查订单、按客户列订单）。先各写一行描述，拿十个真实的问题测，记下选错几次。补全描述（做什么、什么时候用、什么时候别用、不返回什么、参数格式和例子），再测同样的十个，记下选错几次。

再让其中一个工具在参数不合法时返回「哪里错、收到什么、怎么改」，看模型下一轮怎么做。

看到什么算做对：补全后选错的次数下降；模型收到错误后，能按提示改正。

---

## 常见错误

第一个，描述只写「做什么」，不写「什么时候不该用」，相似的工具一多就混。

第二个，返回整条原始记录，上下文胀得飞快。

第三个，错误只返回状态码，或者返回空结果；模型不知道怎么改，甚至当成「确实没有」。

第四个，三个结果分三条 user 消息交回，模型以后不再并行。

第五个，在较新的模型上设置 tool_choice 为 any 或 tool，请求直接返回 400。

---

## 小结

### 今天带走

模型只看得到名字、描述、输入 schema 和用法例子。选错工具，先改这里，不是在 system prompt 里叮嘱。

返回裁到够用；错误写成模型能照着改的话；空结果和「确实没有」要分开。

互不依赖的调用一次发多个；有副作用的工具配审批，审批放在执行那一层。

明天讲 MCP，以及内建工具、自定义工具、Skills、MCP 这几样怎么选。

---

## 小测

**Q1.** A team writes its refund rules as comments inside the Python function behind an `issue_refund` tool. The model keeps attempting refunds that the rules forbid. What is the most direct fix?

- A. Ask the model, in the system prompt, to read the function body before every refund.
- B. Move the rules into the tool description.
- C. Keep the rules as comments, but put them in the schema file instead.
- D. Raise `max_tokens` so that the long comments fit in the reply.

答案：B。解析：模型看不到函数里的代码和注释，只读名字、描述和输入 schema。规则写进描述，它才读得到。

**Q2.** A tool that checks clinic appointment slots times out. Which tool result best lets the model recover?

- A. An empty list of slots, returned as a normal result.
- B. "Something went wrong while checking the calendar. Please contact the support team." with `is_error` true.
- C. A raised exception that ends the agent loop.
- D. "Calendar service timed out. No slot was held. Retry once, then tell the user." with `is_error` true.

答案：D。解析：说清出了什么事、有没有留下副作用、下一步做什么，再标成错误。空列表会被当成「没有空位」，异常连改的机会都不给。

**Q3.** A booking tool is defined with `strict: true` and a `flight_id` string parameter. The model calls it with `flight_id` FL9999, which is not in the database. What does strict mode guarantee here?

- A. The call matches the schema, but checking that the flight exists is still your code's job.
- B. Strict mode checks the ID against your database and rejects unknown flights before the call.
- C. The model is blocked from calling the tool until the user has confirmed the ID.
- D. The tool result is converted into valid JSON before it is returned.

答案：A。解析：strict 保证的是参数的格式。航班存不存在是内容，要你的代码去查，再把错误返回给模型。

**Q4.** A clinic assistant needs a patient's profile, next visit and unpaid balance. The model returns three `tool_use` blocks in one turn. How should the results go back?

- A. As three separate user messages, one per result.
- B. Only the first result, then ask the model to repeat the other two calls.
- C. All three `tool_result` blocks in one user message, each with its own `tool_use_id`.
- D. As a single `tool_result` under the first call's ID, with the three outputs joined together as text.

答案：C。解析：每个 tool_use 都要有自己的 tool_result，全放在同一条 user 消息里。分开交，模型会学到以后不再并行。

**Q5.** A team on Claude Sonnet 5.5 wants every response in a fixed JSON shape, so it sets `tool_choice` to type `tool` with the name `extract_fields`. What is the problem, and what is the better route?

- A. Nothing is wrong; forced tool use is the recommended way to get JSON on this model.
- B. This model rejects forced tool use with a 400; use structured outputs for a fixed shape.
- C. The request works, but the reply will contain no `tool_use` block.
- D. The request works only if parallel tool use is also disabled.

答案：B。解析：Sonnet 5.5 对 any 和 tool 都返回 400。要固定格式的回答，用结构化输出。

---

## 今天配套的官方内容

1. **官方文章 · [Writing effective tools for agents — with agents](https://www.anthropic.com/engineering/writing-tools-for-agents)**（Anthropic 工程博客，预留 15 分钟）
   - 看哪里：「Returning meaningful context from your tools」「Optimizing tool responses for token efficiency」
   - 为什么看：返回什么、返回多少，两节讲完。
   - 打开方式：点链接到官网看，免费

### 推荐观看（选看，不看也能完成今天的内容）

- **Creating tools that Claude picks**（Anthropic 官方 YouTube，全长 3:17）
  - 为什么值得看：官方把单薄的描述改完再测一遍，看选对率怎么变。
  - 原视频：<https://www.youtube.com/watch?v=GqHhQGou3sE>
  - 配套图文课：[Creating tools that Claude picks（Tool use with the Messages API）](https://academy.claude.com/courses/tool-use-with-the-messages-api/creating-tools-that-claude-picks)，官方标注 9 分钟
