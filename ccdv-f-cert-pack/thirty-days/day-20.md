# Day 20 · 模型靠描述选工具

- 域：8 Tools and MCP（10%）· Tool Design and Response Shaping
- 学完能做到：写清工具描述和 schema；把返回结果裁到够用；把错误写成模型能照着改的话；给有副作用的工具配审批
- 小练习：两个容易混的查询工具，先写一行描述测 10 次，补全描述后重测
- 时长：约 15 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

今天进入域 8，工具和 MCP，10%。

先问你一个问题：你给模型定义一个工具，它能看到你写的函数代码吗？看不到。它只看得到三样东西：名字、描述、输入 schema。它选不选这个工具、参数怎么填，全靠这三样。

明白了这一点，今天的课就懂了一半。

### 今天做完你手里会有什么

两个容易混的工具，描述改前改后各测十次的记录。

---

## 讲解 · 描述是写给模型看的

### 好描述回答四个问题

这个工具做什么。

什么时候该用，什么时候不该用，尤其是有相似工具的时候。

每个参数是什么意思、什么格式、有没有取值范围。

返回什么。

### 现象和原因

该用的时候不用：描述没说清适用场景。在描述里写明什么情况下用。

两个相似的工具总选错：描述区分不开。写清各自的边界，或者干脆合成一个。

参数格式老出错：schema 太松，参数描述含糊。用枚举、格式约束，在参数描述里给例子，开严格模式。

出错以后原样再调一遍：报错信息没说怎么改。返回具体的错误和修正方法。

改工具定义，比在 system prompt 里加一句「请正确使用工具」有效。因为问题出在模型拿到的工具信息上，你得修那里。

---

## 讲解 · 返回、错误、审批

### 返回结果裁到够用

工具返回的每个字都进上下文，之后每一轮都要重新付钱。只返回模型下一步需要的字段，不要把数据库整行、API 的完整响应原样丢回去。结果很多的时候分页，或者先返回摘要和 ID，要细节再查。

### 错误也是给模型看的

工具执行失败，把错误作为工具结果返回，标明这是错误。内容要让模型知道接下来怎么办。

「日期格式应为 YYYY-MM-DD，收到的是 15/12/2026」，模型能自己改。「Error 500」，模型只能再试一次或者放弃。

别让异常直接把循环打断，也别返回一个空结果假装成功。

### 谁执行，要不要批

客户端工具，你的代码执行：模型给出调用请求，你执行后把结果带回去。比如查你的数据库。

服务端工具，Anthropic 平台执行，你声明就行。比如网页搜索、代码执行。

有副作用的工具，发邮件、付款、删数据，要想清楚审批。只读的自动执行，写入的先让人确认，或者限制金额和范围。审批放在执行工具的那一层，不靠模型自觉。

---

## 课堂提问

### 你先想一想

一个 CRM 助手有两个工具：get_order 和 list_orders。用户问「我上周那单到哪了」，模型总是调 list_orders，把这个客户三年的订单全拉回来。两个工具的描述分别是「查订单」和「查订单列表」。

最该先改哪里？

### 讲一讲

改工具描述。get_order 写清楚：「按订单号查一张订单的状态和物流，用户提到具体某一单时用；没有订单号时，先用 list_orders 按时间找到订单号。」list_orders 写清楚：「按客户和时间范围列出订单摘要，只返回订单号、日期、金额，最多 20 条。」

两个工具的边界清楚了，返回也裁了。

---

## 老师演示

### 我测两次

我先只写一行描述：get_order「查订单」，list_orders「查订单列表」。准备十个提问，有的带订单号，有的只说「上周那单」，有的说「我所有订单」。跑一遍。十次里选错四次。

然后我把描述补全，像刚才那样，写清楚什么时候用、什么时候不用、参数格式、返回什么。order_id 参数加一句：「格式为 ORD 加 8 位数字，比如 ORD20261203。」

再跑十次。选错一次，是那个「上周那单」，它先调了 get_order 却没有订单号。我在 get_order 的错误返回里写：「缺少订单号。如果用户没提供，请先调用 list_orders，按日期找到订单号。」

再跑。这次它拿到错误后，转身调了 list_orders，找到订单号，再调 get_order。十次全对。

你看，我一句 system prompt 都没改。全是在改工具本身。

---

## 动手

### 测你的两个工具

定义两个容易混的工具，比如「按订单号查订单」和「按客户查订单列表」。先各写一行描述，测十个提问，记下选错几次。补全描述，加参数格式和例子，再测十次。

再让其中一个工具在参数不合法时，返回一条说明怎么改的错误，看模型下一轮怎么做。

看到什么算做对？补全后选错的次数明显下降；模型收到错误后，能按错误里的提示改正。

---

## 常见错误

### 这里很多人会卡住

第一个，描述只写「做什么」，不写「什么时候不该用」。相似工具一多就混。

第二个，返回整条原始记录。上下文胀得飞快。

第三个，错误只返回一个状态码。模型不知道怎么改。

---

## 小结

### 今天带走三句话

模型只看得到名字、描述、schema。选错工具，先改工具定义，不是在 system prompt 里叮嘱。

返回裁到够用；错误写成模型能照着改的话。

有副作用的工具配审批，审批放在执行那一层。

明天讲 MCP，以及内建工具、自定义工具、Skills、MCP 这四样到底怎么选。

---

## 小测

**Q1.** A CRM assistant has `get_order` ("Get order") and `list_orders` ("List orders"). It often calls `list_orders` and pulls years of history when the user asks about one specific order. What should be changed first?

- A. Rewrite both tool descriptions to state when each should and should not be used, and limit what `list_orders` returns.
- B. Lower the sampling temperature so tool choice is more consistent.
- C. Remove `list_orders`.
- D. Switch to a more capable model.

答案：A。解析：模型靠描述选工具。描述区分不开，就会选错。写清各自的适用场景并裁剪返回结果，修的是模型拿到的工具信息。B 不会让模型分清两个工具；C 删掉了真正需要的能力；D 不解决描述含糊的问题。

**Q2.** A tool fails because a date argument is in the wrong format. Which tool result helps the model recover?

- A. "Error 500"
- B. "Invalid date format. Expected YYYY-MM-DD, received 15/12/2026."
- C. An empty successful result.
- D. Stop the loop with an exception.

答案：B。解析：具体说明期望格式和收到的值，模型就能自己改参数重试。空结果会让模型以为成功；只给状态码它不知道怎么改。

**Q3.** An agent has a `send_payment` tool. Which design best limits the risk without making the agent useless?

- A. Let the model decide when approval is needed.
- B. Disable all tools.
- C. Ask the model in the prompt to be careful with payments.
- D. Require human confirmation or enforce amount limits in the layer that executes the tool, while read-only tools run automatically.

答案：D。解析：有副作用的工具要在执行层做审批或限额；只读工具照常自动执行。靠模型自觉或 prompt 叮嘱不可靠，全部禁用则让 agent 失去作用。

---

## 今天配套的官方内容

1. **视频 · Creating tools that Claude picks**（Anthropic 官方 YouTube，全长 3:17）
   - 看哪段：全片
   - 为什么看：官方把单薄的描述改完再测一遍，看选对率怎么变。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/GqHhQGou3sE>，原视频：<https://www.youtube.com/watch?v=GqHhQGou3sE>
   - 配套图文课：[Creating tools that Claude picks（Tool use with the Messages API）](https://academy.claude.com/courses/tool-use-with-the-messages-api/creating-tools-that-claude-picks)，官方标注 9 分钟

2. **官方文章 · [Writing effective tools for agents — with agents](https://www.anthropic.com/engineering/writing-tools-for-agents)**（Anthropic 工程博客，预留 15 分钟）
   - 看哪里：「Returning meaningful context from your tools」「Optimizing tool responses for token efficiency」
   - 为什么看：返回什么、返回多少，两节讲完。
   - 打开方式：点链接到官网看，免费
