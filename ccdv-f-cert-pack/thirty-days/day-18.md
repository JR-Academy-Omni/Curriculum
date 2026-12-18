# Day 18 · 结构化输出，为什么还要防御式解析

- 域：6 Prompt and Context Engineering（15%）· Structured Output and Defensive Parsing
- 学完能做到：用 schema 约束形状，再看 stop_reason、做业务校验、准备降级路径；重试时把具体错误告诉模型
- 小练习：写一个校验函数，schema 通过后再查两条业务规则，失败时把错误拼进重试消息
- 时长：约 15 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

昨天留了 3 条格式问题没修，今天来收拾。

结构化输出这个东西，很多人第一次用都很兴奋：终于不用写正则去抠 JSON 了。但我要先泼一盆冷水：形状对了，不代表内容对了。今天这十五分钟，就讲这中间的差距。

### 今天做完你手里会有什么

一个两层的校验函数：先查形状，再查业务。还有一条能让模型自己改对的重试消息。

---

## 讲解 · 形状和内容

### 结构化输出管形状

给一个 JSON schema，让响应严格符合：字段齐全，类型正确，可以直接解析。工具也可以开严格模式，保证模型传进来的参数符合 schema。

这解决了一大类问题：多一句解释、少一个括号、字段名拼错。

### 但它不是万无一失

拿到响应以后，还要做三件事。

先看 stop_reason。被 max_tokens 截断的 JSON 是不完整的；被拒绝的响应，也不是你要的结构。这个第 4 天讲过，今天它又回来了。

做业务校验。schema 只管形状。金额是不是负数，日期是不是未来，ID 存不存在，这些要你自己查。

准备降级路径。总有路径没用上结构化输出，比如老代码、自由文本的兜底回答。解析要能容错：找不到 JSON，就走人工或者重试，而不是让整个程序崩掉。

### 重试要说清楚错在哪

校验失败了要重试，别原样重发。把具体的错误告诉模型：「amount 字段应为正数，你给的是 -50。」这比原样再来一次有效得多。

这里很多人会卡住。他们的重试就是一个 for 循环，同样的请求发三遍。模型不知道自己错在哪，三次可能错得一模一样。

---

## 课堂提问

### 你先想一想

一个发票抽取服务用了结构化输出，schema 校验从来没失败过。可财务发现，有几张发票的金额被录成了负数，还有一张的开票日期是明年。

问题在哪？

### 讲一讲

schema 只管形状。金额是数字，日期是日期，形状都对。但「金额必须为正」「开票日期不能在未来」是业务规则，schema 管不到，得你自己校验。

修法：schema 通过以后，再跑一道业务校验。不通过的，带着具体错误让模型重新抽取，或者转人工。

---

## 老师演示

### 我写一个两层校验

我用一个订单抽取的例子。schema 里有 order_id、amount、currency、delivery_date 四个字段。

拿到响应，第一步看 stop_reason。如果是 max_tokens，直接判为不完整，不解析。如果是 refusal，转人工。

第二步，解析 JSON，用 schema 校验形状。

第三步，业务校验，我写两条：amount 必须大于零；delivery_date 不能早于今天。

如果第三步失败，我拼一条重试消息：「你上次的输出里，amount 是 -50。订单金额应为正数，请对照原文重新提取，只修改这个字段。」带着原来的对话发回去。

我跑一下。第一次抽出来 -50，因为原文里写的是「退款 50 元」，它理解成了负数。重试一次，它改成 50，还在备注里写了「原文为退款金额」。

最后一层：重试两次还不过，就进人工队列。程序不崩，数据也不会错着入库。

---

## 动手

### 写你的两层校验

拿一个你需要结构化输出的场景，定义一个 schema，用结构化输出跑一次。

然后把 max_tokens 调得很小，再跑一次，看你拿到什么、stop_reason 是什么。

最后写一个校验函数：schema 通过以后，再查两条业务规则；失败时，把具体的错误拼进重试消息。

看到什么算做对？截断的那次你的代码没有去解析半截 JSON；业务规则失败时，重试消息里有字段名、错误的值、正确的要求。

---

## 常见错误

### 这里很多人会卡住

第一个，以为结构化输出等于数据正确。它只保证形状。

第二个，不看 stop_reason 就解析。截断和拒绝都会让你拿到不是你想要的东西。

第三个，重试不说原因。模型不知道错在哪，就会再错一次。

---

## 小结

### 今天带走三句话

结构化输出管形状，业务校验管内容，两样都要。

解析前先看 stop_reason；没有结构化输出的路径要能容错，找不到就走人工或重试。

重试时把具体错误告诉模型，比原样重发有效得多。

明天讲 grounding：怎么让回答只根据你给的资料，找不到就老实说找不到。

---

## 小测

**Q1.** An invoice extractor uses structured output, and schema validation never fails. Finance still finds negative amounts and invoice dates in the future. What is missing?

- A. Business-rule validation after schema validation, such as positive amounts and non-future dates.
- B. A stricter JSON schema with more fields.
- C. A larger model.
- D. Streaming output.

答案：A。解析：schema 只保证字段和类型。金额为正、日期不在未来属于业务规则，要在 schema 校验之后另外检查。

**Q2.** A structured-output response is returned with `stop_reason: "max_tokens"`. What should the parser do?

- A. Parse whatever JSON is present and save it.
- B. Treat the output as incomplete and not save it as a valid result; raise the limit or handle it as a failure.
- C. Assume missing fields are null.
- D. Retry the identical request until it succeeds.

答案：B。解析：被截断的输出不完整，不能当成有效结果入库。应提高上限或限制输出长度，按失败路径处理。

**Q3.** Validation finds that `amount` is -50. Which retry message is most likely to produce a correct result?

- A. "In your last output, amount was -50. Order amounts must be positive. Re-extract this field from the source text."
- B. Resend the same request unchanged.
- C. "Try again."
- D. "Be more careful this time."

答案：A。解析：把具体字段、错误的值和正确要求告诉模型，它才知道改什么。原样重发或笼统催促，模型很可能再犯同样的错。

---

## 今天配套的官方内容

1. **官方文档 · [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Invalid outputs」
   - 为什么看：用了 schema 为什么还要防，官方列了会出问题的情况。
   - 打开方式：点链接到官网看，免费

2. **官方 Notebook · Extracting Structured JSON using Claude and Tool Use**（anthropics/claude-cookbooks，MIT 许可，预留 20 分钟）
   - 看哪里：整份
   - 为什么看：五种抽取任务的代码，挑一个加上你自己的业务校验。
   - 放在哪：[`official/claude-cookbooks/tool_use/extracting_structured_json.ipynb`](../official/claude-cookbooks/tool_use/extracting_structured_json.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/tool_use/extracting_structured_json.ipynb>
