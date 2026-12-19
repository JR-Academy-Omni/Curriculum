# Day 18 · 结构化输出，为什么还要防御式解析

- 域：6 Prompt and Context Engineering（15%）· Structured Output and Defensive Parsing
- 学完能做到：用 schema 约束形状；先看 stop_reason，再过形状和业务规则两道校验；没用结构化输出的路径也能容错；原文没有的字段允许为 null；重试时把具体错误告诉模型
- 小练习：写一个校验函数，schema 通过后再查两条业务规则，失败时把错误拼进重试消息
- 时长：约 23 分钟 · 讲课：小飞老师

---

## 开场

### 一张订单

假如有一天，财务小周拿着一张订单来找你：金额负五十，送货日期是 2019 年，已经在数据库里躺了好几天。你回去翻日志，结构化输出开着，校验一次都没失败过。

要弄明白它是从哪溜进去的，得先知道结构化输出保证了什么，又没保证什么。

### 今天做完你手里会有什么

一个订单抽取服务的三道门：先看写完没有，再查形状，再查业务规则。还有一条能让模型自己改对的重试消息。

---

## 讲解 · 结构化输出管什么

### 三张单子，schema 都点了头

订单抽取服务：邮件进来，Claude 抽成 order_id、amount、currency、delivery_date 四个字段再入库。三张抽好的单子，schema 全部通过：第一张金额 -50（原文是“退款 50 元”），第二张送货日期是 2019 年，第三张订单号 A-0000 在库里不存在。schema 只核对形状：字段在不在、类型对不对。内容对不对，要靠你自己的代码。

### 没有它的时候

在 prompt 里写“只输出 JSON”，会出三类事：多了一句“好的，这是抽取结果”，json.loads 当场报错；JSON 写到一半少了括号；能解析，但字段名从 order_id 变成 orderId。结构化输出解决的就是这一类形状问题：JSON 合法，字段名和类型对得上，必填字段齐全。

### 怎么打开

在请求里加 `output_config`，`format` 的 `type` 写 `json_schema`，再给一份 schema：

- `properties` 列出每个字段和类型；
- `enum` 限定只能取列出的值；
- `required` 列出必填字段，没列的就是可选，可选字段越多编译越复杂，官方建议能必填就必填；
- `additionalProperties` 必须是 `false`，除了列出的字段不许多出别的。

JSON 出现在回答的文本块里。Python 里用 Pydantic、TypeScript 里用 Zod 时，`messages.parse` 会替你生成 schema，并把校验过的结果放进 `parsed_output`。

### 另一半：工具参数

结构化输出只管 Claude 的直接回答，不管它调工具时填的参数。工具定义里写 `strict: true`，工具名有效，参数照 `input_schema` 来，类型不会错，必填的不会漏。没有 strict，整数可能被传成字符串 "2"。两个功能可以单独用，也可以放进同一个请求。strict 保证的同样只是形状，读工具参数前也要先看 stop_reason 是 tool_use。

### 开了以后要知道的事

- 同一个 schema 第一次用，要编译成语法，会慢一点；编译结果缓存 24 小时（从最后一次使用算起）。
- 改 schema 的结构，语法缓存失效；只改 name 或 description 不算。对话中途改 `output_config.format`，这段对话的 prompt 缓存也失效。
- Claude 会自动多收到一段解释输出格式的 system prompt，按普通 system prompt 计 token。
- 不能和 citations 同时开（返回 400），也不能 prefill。
- 不支持递归 schema、`oneOf`、`not`，也不支持数值约束（minimum、maximum）和字符串长度约束，写了会 400。官方说多数 SDK 能转换这样的 schema，但没说转换后仍是硬约束，所以这类规则放在你的代码里查。
- 一个请求里可选字段最多 24 个、联合类型字段最多 16 个，复杂过头会报 Schema is too complex for compilation。

---

## 讲解 · 三道门

### 第一道：stop_reason

只有 stop_reason 是 `end_turn` 才解析。`max_tokens` 会把 JSON 截断（开着 thinking 时，thinking 也占这个额度），要调大上限重试或按失败处理。`refusal` 是正常的 200 响应，照样计费，内容是拒绝说明，不保证符合 schema。strict 工具的参数，要在 stop_reason 是 `tool_use` 时才读。end_turn 只说明写完了，没说明写得对。

### 第二道：形状

开了结构化输出，这一道多半已经替你把好：JSON 能解析，必填字段在，类型对。但官方提醒，字符串 enum 的取值大小写不一定和 schema 一样（如 “Standard delivery” 回来是 “Standard Delivery”），没有报错。比较前先统一大小写，enum 里也别放只差大小写的两个值。

### 第三道：业务规则

schema 管得了：amount 是数字，currency 只能是几个值之一。schema 管不了：金额大于零（不支持数值约束）、送货日期不早于今天、订单号在库里存在、字段之间是否矛盾（邮件写“退款”却抽成了正常订单）。这些放在你自己的代码里，先抓最容易出事的几条。

### 重试要说清楚错在哪

校验失败了要重试，别原样重发。把具体的错误告诉模型：「amount 是 -50，订单金额应为正数，请对照原文，只改这个字段。」重试要封顶，比如最多再试两次，不过就转人工；第一次失败的原文和输出都记进日志。

### 没用结构化输出的路径

老代码、别的供应商的模型、自由文本兜底都没有 schema 护着。解析代码要：先找出 JSON（代码块里的，或第一个左大括号到最后一个右大括号）；找不到就返回失败，不把异常抛到最外层；解析失败就记下原文再转人工；字段缺了用 None，不替它编默认值。反例：解析失败就把 amount 填成 0，程序不崩、日志没报错，坏单子却看着正常，比崩溃更糟。

### 给“没有”留个位置

邮件里没写送货日期，而 schema 要求 delivery_date 必须是字符串，Claude 只能填一个字符串，也就是编一个。把类型写成字符串或 null（仍留在 required 里），原文没有时它就返回 null，你的代码可以追问或转人工。明天的 grounding 是同一个思路。

---

## 课堂提问

### 你先想一想

一个发票抽取服务用了结构化输出，schema 校验从来没失败过。可财务发现，有几张发票的金额被录成了负数，还有一张的开票日期是明年。缺了什么？

### 讲一讲

schema 只管形状。金额是数字、日期是日期，形状都对。“金额必须为正”“开票日期不能在未来”是业务规则，得在 schema 之后另加一道校验。

---

## 老师演示

### 我写一个两层校验

服务收到订单邮件。第一步看 stop_reason，不是 end_turn 就不解析，直接转人工。第二步读 JSON，形状交给 schema，再自己加两条规则：amount 大于零，delivery_date 不早于今天。

这次邮件写的是“退款 50 元”，抽成了 -50，规则不通过。把错误拼成一句话接在对话后面再发一次：amount 是 -50，应为正数，请对照原文。第二次改成了 50。

但这是一笔退款，不是销售订单。只改正负号就入库，账上就凭空多出一笔收入。所以 schema 里再加一个 is_refund 字段：抽出来是真，就走退款流程；没有这套流程，就转人工。

试了两次还不过，放进人工队列。程序不崩，错的数据也进不了库。

---

## 考试怎么考

### 读材料，找出事的地方

一个服务读航班改签邮件，直接 json.loads 后存 new_flight；Claude 返回的 stop_reason 是 max_tokens，文本在字段名写到一半处停了。问：怎样改才能可靠地解决？

- 对 json.loads 包 try，用同一个请求重试到成功：是在碰运气，同样的上限同样被截断。
- 把 max_tokens 调到 8192、其余不动：方向对，但只是让截断变少，拒绝回答仍会来，依然没人看 stop_reason。
- 在 prompt 里要求 JSON 写短一点：是在拜托，不是在检查。
- 解析前先确认 stop_reason 是 end_turn，其他情况走失败路径（调大上限重试或转人工）：每次都成立，选它。

---

## 动手

### 写你的两层校验

拿一个你需要结构化输出的场景（简历、航班邮件、发票都行），定义 schema 跑一次。把 max_tokens 调得很小再跑一次，看 stop_reason 是什么。再写一个校验函数：schema 通过以后查两条业务规则，失败时把具体错误拼进重试消息。

看到什么算做对？截断的那次你的代码没有去解析半截 JSON；业务规则失败时，重试消息里有字段名、错的值、正确的要求。

---

## 常见错误

### 这里很多人会卡住

第一个，以为结构化输出等于数据正确。它只保证形状。

第二个，不看 stop_reason 就解析。截断和拒绝都会让你拿到不是你想要的东西。

第三个，enum 用等号直接比，大小写一变就认不出来。

第四个，解析失败就填个默认值，坏数据就看着正常了。

第五个，原文没有的字段也要求必填字符串，逼模型编一个。

第六个，重试不说原因，也不封顶。

---

## 小结

### 今天带走

schema 管形状，业务规则管内容，两样都要。

先看 stop_reason，只有 end_turn 才解析；解析不了就记原文、转人工，别替它填默认值。

原文没有的，让字段能是 null；重试要说清哪个字段、错成什么、该怎样，次数封顶。

明天讲 grounding：怎么让回答只根据你给的资料，找不到就老实说找不到。

---

## 小测

**Q1.** A booking agent calls a tool whose passengers parameter is an integer. Sometimes Claude sends the string "2" and the tool crashes. Which change targets this directly?

- A. Raise max_tokens on the request.
- B. Rename the parameter to something clearer.
- C. Add strict: true to the tool definition.
- D. Ask for JSON with output_config.format on the request.

答案：C。解析：strict: true 管的是工具的名字和参数，会照 input_schema 来。output_config.format 管的是 Claude 直接回答的格式，管不到它调工具时填的参数。

**Q2.** An order schema lists the enum values "Standard delivery" and "Express delivery". The code tests method == "Express delivery", and some valid orders are treated as unknown. What is the likely cause and the fix?

- A. Compare the values case-insensitively, because capitalization is not guaranteed.
- B. Set additionalProperties to true so that slightly different values are accepted by the schema.
- C. Raise max_tokens, because a longer response would have kept the original capitalization of the value.
- D. Replace the enum with a plain string field, since enum values are not supported in structured outputs.

答案：A。解析：官方提醒过，enum 和 const 的取值大小写不一定和 schema 一样，还不会报错。比较前先统一大小写。

**Q3.** A team wants every extracted order to have amount greater than zero. Structured outputs do not support minimum or maximum on numbers. Where should this rule live?

- A. In the schema, as minimum: 0.01 on the amount field.
- B. In the system prompt alone, with the sentence "amount must be positive".
- C. In the description of a strict tool, where it becomes a hard limit.
- D. In your own code, after parsing and before saving.

答案：D。解析：数值大小 schema 管不了，写进去 API 会返回 400。prompt 和描述只是请求，不是保证，所以在你的代码里查。

**Q4.** A legacy code path returns free text, and json.loads fails on it. Which handling is the safest?

- A. Fill the fields with defaults such as amount 0 so the pipeline can keep going.
- B. Log the raw reply, set the fields to None, and send it to a person.
- C. Let the exception reach the top and restart the service.
- D. Guess the missing brackets and parse again until it works.

答案：B。解析：留下原文，字段写 None，再交给人。填 0 会让坏数据看起来很正常，比崩溃更糟。

**Q5.** An email says "Please ship order A-2150 as soon as possible" and gives no date. The schema requires delivery_date to be a string. What is the risk and the fix?

- A. The API will return a 400 error, so delete the field from the schema.
- B. The response will skip the field, so remove it from the required list.
- C. The model has to make up a date, so let the field be a string or null.
- D. Nothing is at risk, because structured outputs fill in the right date from context.

答案：C。解析：字段必须是字符串，它就只能填一个字符串，哪怕原文没写。把类型写成字符串或 null，“没有”才有地方放。

---

## 今天配套的官方内容

1. **官方文档 · [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：Considerations 里的 Invalid output，以及 Troubleshooting 页
   - 为什么看：用了 schema 为什么还要防，官方列了会出问题的情况。
   - 打开方式：点链接到官网看，免费

2. **官方 Notebook · Extracting Structured JSON using Claude and Tool Use**（anthropics/claude-cookbooks，MIT 许可，预留 20 分钟）
   - 看哪里：整份
   - 为什么看：五种抽取任务的代码，挑一个加上你自己的业务校验。
   - 放在哪：[`official/claude-cookbooks/tool_use/extracting_structured_json.ipynb`](../official/claude-cookbooks/tool_use/extracting_structured_json.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/tool_use/extracting_structured_json.ipynb>
