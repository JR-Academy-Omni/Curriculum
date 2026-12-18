# Day 18 · 结构化输出：用 `tool_use` 和 JSON schema 保证格式

| 项 | 内容 |
|---|---|
| 所属阶段 | 第 16–20 天 · Prompt 与结构化输出 |
| 考纲对应 | 4.3 用工具调用和 JSON schema 强制结构化输出（官方考纲 v1.2，Domain 4） |
| 学完能做到 | 知道要保证结构就用工具和 schema，不靠 prompt 叮嘱；分清语法错误和语义错误；会设计可空字段和枚举，避免逼模型编；说清 `tool_choice` 几个取值在这里各自的用法 |
| 今天的小练习 | 为发票抽取设计一份 schema：哪些字段必填、哪些可空、哪些用枚举加“其他” |
| 旁白 | 约 3,300 字，一个人讲 15 分钟左右 |
| 素材 | 本包 L09「Step 1」中“结构化输出：要保证结构，别求 prompt 保证”一节、「Step 3」前三条症状；`../SYLLABUS_OFFICIAL.md` 第五节 4.3 |

---

## 开场 · 开场

### welcome-01 · 欢迎回来

你好，我是小飞老师。欢迎来到第十八天。

昨天我们讲了 few-shot：输出的样子不一致，加三到五个覆盖边界的例子，比再写长指令有效。也讲了一个分界线：工具选错、编造信息、算错账，不是例子能治的。今天我们来碰碰其中一个“不是例子能治的”：输出偶尔不是合法的 JSON，下游的程序解析失败。

这种问题，很多人的第一反应是在 prompt 里加一句“你必须返回合法 JSON，没有例外”。听着很负责。可它在考场上，是一个典型的陷阱选项。

### welcome-02 · 今天怎么走

今天讲五件事。为什么要保证结构得靠工具和 schema，不靠措辞。`tool_choice` 几个取值怎么配合。tool_use 保证了什么，没保证什么。字段怎么设计，才不会逼着模型编。然后我演示一份发票抽取的 schema，你来设计自己的一份。

### welcome-03 · 今天下课你手里有什么

今天下课，你手里有一份自己设计的发票抽取 schema，哪些必填，哪些可空，哪些用枚举，都写明了理由。

好，我们开始。

## 讲解 · 保证结构，别求 prompt 保证

### idea-01 · 两条路线

先看场景。一个做华人电商客服的团队，要把每张工单自动分到四类里：退款、物流、产品咨询、投诉。有两条路。

第一条路，prompt-based JSON：在 system prompt 里写“返回 JSON，字段是 category”。大多数时候能用。可生产环境里，你会周期性地碰上解析不了的输出：多一个逗号，外面套了一层 markdown，或者前后加了一段解释。每四十张工单冒出一张，下游的解析器就崩一次。

第二条路，tool_use 加 input_schema。你把分类这件事定义成一个工具，input_schema 是一份 JSON Schema，category 这个字段用 enum 把四个取值锁死。模型要做的事，变成“调用这个工具，填这几个字段”。语法错误，从机制上被消除了。

这是这一域一贯的思路：要确定性，靠结构，不靠措辞。强硬的提示能把出错率往下压一点，可周期性的解析失败，需要的是一个机制，措辞不是机制。

### idea-02 · `tool_choice` 怎么配

这里要用上第十天讲过的 `tool_choice`，我快速过一遍四个取值，别记混。

`auto` 是有工具时的默认，模型可以调工具，也可以直接回文字。`any` 是必须调用某个工具，但调哪个由模型自己选。`tool` 是强制调用你指定的那一个。`none` 是禁止调工具。

结构化输出的场景，要保证每次都有结构化的结果，所以会用 `any` 或 `tool`。文档类型未知的时候，你给它几个抽取工具，用 `any`：必须调一个，调哪个它自己判断。你确定就是要这个工具，用 `tool` 指定。

有两个官方的补充，容易被出成题。第一，设成 `any` 或 `tool` 的时候，API 会预填助手的消息来强制调工具，所以模型不会在工具调用前输出自然语言解释，即使你叫它这样做也不会。你既要结构化结果，又要一段解释，就用 `auto`，再在用户消息里明确要求它调用那个工具。第二，想连入参都严格符合 schema，把 `any` 配上工具定义里的 `strict: true`，这才是“保证调用，加保证入参符合 schema”的组合。

顺带说一句现状：在 Claude Fable 5.2、Opus 5.5、Sonnet 5.5 上，强制调用会返回 400。这几个模型上，改用 `auto` 加 `strict: true`，或者用 structured outputs。考试按考纲写的四种模式出题，你按四种模式答，现状心里有数就行。

## 讲解 · 保证了什么，没保证什么

### read-01 · 语法错误和语义错误

这里是一个关键的边界，很多人会卡住。tool_use 加 schema，消除的是语法错误，不是语义错误。

schema 能保证：这里有个 total 字段，它的类型是数字。可它保证不了：这个数字是对的。没放错字段，没在源文档缺信息的时候被硬编出来，行项目加起来等于总额。这些是语义错误，schema 管不了，得靠明天讲的校验和重试。

所以别把 schema 当成万能的。它解决的是“拿到的东西能不能被程序读”，不是“拿到的东西对不对”。

### read-02 · 别用字段设计逼模型编

那 schema 里还有一个设计问题，直接影响语义：必填字段。

设想一张发票抽取的 schema，里面把“采购单号”设成必填。可有的发票压根没有采购单号。必填的意思是“必须有一个值”，模型夹在两难里：源文档没写，schema 又不让空。它最常见的反应，是编一个看着像样的单号。

所以要把可能缺的信息，设成可空的：类型写成字符串或者空，同时从 required 里拿掉。这样模型就可以诚实地返回空。诚实的空，永远好过看着合理的假数据。你在 prompt 里再加一句“不许编造”，基本没用，因为结构上还在逼它给一个值。结构的压力，比一句话的叮嘱大得多。

还有一类字段，是分类。比如发票的币种，用 enum 锁死几个取值，模型就不会自己发明写法。但现实里总有你没想到的情况，所以枚举里要留一个“其他”，再配一个文字字段，让它写清楚具体是什么。这样既不乱，也不逼模型把一个不在名单上的东西硬塞进某个已有的值。

## 课堂提问 · 考考你

### check-01 · 三句快问

停一下，考你三句。

第一句：分类器偶尔输出不合法的 JSON，有人建议在 prompt 里加“必须返回合法 JSON”。对吗？不对。要用工具加 schema，把结构交给机制。

第二句：schema 里 total 是数字类型，所以 total 一定是对的。对吗？不对。类型对，不等于数值对；这是语义错误，schema 管不了。

第三句：有些发票没有采购单号，字段设成必填，模型每次编一个。怎么改？设成可空，从 required 里拿掉。

## 老师演示 · 设计一份发票抽取 schema

### demo-01 · 先分字段，再下手

我来演示一下，一份发票抽取的 schema，我怎么设计。场景是考试里的一个：结构化数据抽取。

我拿到需求，不是先写 schema，是先把字段分成三堆。第一堆，每张发票必然有的：发票号，供应商名称，开票日期，总额。这些设成必填，没有它们这张发票就谈不上是发票。第二堆，可能有、可能没有的：采购单号，付款期限，送货日期。这些设成可空，从 required 里拿掉。第三堆，取值有限的：币种，发票类型。这些用 enum。

### demo-02 · 枚举留个出口

发票类型，我设成 enum：普通发票，贷项通知单，形式发票，再加一个“其他”。选“其他”的时候，还有一个文字字段，写这到底是什么。这样它不会把一张没见过的单据，硬塞进三个类型里的某一个。

然后是调用方式。文档类型不确定，我给它几个抽取工具，`tool_choice` 用 `any`，保证每次都有结构化结果。想要严格的入参，工具定义里加 `strict: true`。

还有一件事我会提醒自己：这份 schema 只保证了“字段在，类型对”。总额和行项目加不加得上，放错字段没有，要靠校验。那是明天要讲的。

## 你来做 · 你来做

### practice-01 · 第一件：设计发票 schema

现在轮到你。第一件事，为发票抽取设计一份 schema。列出你要抽的字段，分三堆写：必填的，可空的，用枚举的。枚举的字段，写清楚取值，并说明有没有“其他”。每一堆，写一句理由。

### practice-02 · 第二件：判断选哪种 tool_choice

第二件事，下面三种情况，`tool_choice` 各选哪个，写一句理由。一，你有三个抽取工具，收到的文档类型不确定，必须保证每次都有结构化结果。二，你只有一个抽取工具，每次都必须调它。三，你既要结构化结果，又要它在调用前先说一段解释。

写完这两件事，今天就做完了。

## 常见错误 · 这里很多人会卡住

### verify-01 · 四个常见的坑

说四个常见的坑。

第一个，用措辞保证格式。“必须返回合法 JSON”不是机制，周期性的解析失败要靠工具和 schema。

第二个，以为 schema 能保证值是对的。它保证语法，不保证语义。

第三个，把可能缺的字段设成必填。必填在逼模型编。要设成可空。

第四个，枚举没有出口。取值之外的情况，模型只能硬塞，要留一个“其他”，配文字说明。

## 小结与小测 · 小结与小测

### wrap-01 · 今天就记三句

今天就记三句话。一，要保证结构，用工具加 schema，不靠 prompt 叮嘱；`any` 配 `strict: true` 是保证调用加入参合规。二，schema 消除语法错误，不消除语义错误。三，可能缺的字段设成可空，分类字段用枚举并留“其他”，别用字段设计逼模型编。

明天第十九天，我们接着讲 schema 管不了的那一半：怎么设计“校验不过，带着错误再试”的循环，什么错误重试也没用，以及什么任务适合 Message Batches。明天见。

### 小测（5 题）

> 匠人自己出的题，不是官方题。题干和选项是英文，解析是中文。

**1.** A product-review analyser sometimes returns text wrapped in a markdown code fence, which breaks the downstream JSON parser. Which fix removes the problem at its root?

- A. Add "Return raw JSON only, no markdown" to the system prompt in capital letters.
- B. Define the analysis as a tool with an input_schema and have the model call it.
- C. Lower the temperature to zero.
- D. Add a regular expression that strips code fences before parsing.

答案：B。用工具加 input_schema，结构由机制保证，语法错误从源头消除。A 是措辞，不是机制；C 管随机性，不管语法；D 只修一种已知的破损，下一种变化还会漏过去。

**2.** A shipping-document extractor receives bills of lading, packing lists and customs forms, and the type is not known in advance. It has one extraction tool per document type. Every response must contain a structured tool call, and the model should pick the right tool. Which tool_choice setting fits?

- A. auto
- B. none
- C. any
- D. a specific tool by name

答案：C。`any` 要求必须调用某个工具，由模型自选调哪个，文档类型未知时正合适。A 的 `auto` 允许模型直接回文字；B 的 `none` 禁止调工具；D 指定某一个工具，会让不属于这类的文档也被强行套进去。

**3.** A schema defines the field `total` as a number. A teammate says: "Since the schema is enforced, the totals we extract are guaranteed to be correct." What is the best response?

- A. Incorrect: the schema guarantees the field exists and is numeric, but not that the number is right.
- B. Correct, but only if strict mode is enabled.
- C. Correct, because the schema validates every value.
- D. Incorrect: schemas only work for string fields.

答案：A。schema 保证语法层面的结构，字段在、类型对；数值对不对是语义问题，要靠校验。B、C 都高估了 schema；D 事实错误。

**4.** Many delivery notes do not show a delivery date, yet the schema marks `delivery_date` as required. The model keeps producing plausible dates. What is the right change?

- A. Add "do not invent dates" to the system prompt.
- B. Add five examples of delivery notes with dates.
- C. Run a second model call to double-check every date.
- D. Make the field nullable and remove it from the required list.

答案：D。必填字段在逼模型给出一个值，要改字段设计，让它能返回 null。A 的结构压力仍在；B 的例子教的是格式，不是“没有就留空”；C 的二次检查拿到的是同一份文档，没有的日期同样变不出来。

**5.** An invoice schema has a `document_type` field with an enum of "invoice", "credit_note" and "proforma". The model labels a delivery receipt as "invoice". Which design change is most appropriate?

- A. Add an "other" value to the enum, together with a free-text field describing the document.
- B. Make `document_type` a free-text string.
- C. Remove `document_type` from the schema.
- D. Add "never mislabel documents" to the prompt.

答案：A。枚举加“其他”，再配文字说明，既保持取值受控，又不逼模型把名单之外的东西硬塞进已有取值。B 放弃了受控取值；C 丢掉了有用的信息；D 是措辞，改变不了结构。

---

## 今天配套的官方内容

1. **官方 Notebook · Extracting Structured JSON using Claude and Tool Use**（anthropics/claude-cookbooks，MIT 许可，预留 15 分钟）
   - 看哪里：「Example 5: Working with unknown keys」
   - 为什么看：从摘要到分类都用工具调用拿 JSON。最后一节讲字段事先不知道怎么办，场景六很可能用得上。
   - 放在哪：[`official/claude-cookbooks/tool_use/extracting_structured_json.ipynb`](../official/claude-cookbooks/tool_use/extracting_structured_json.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/tool_use/extracting_structured_json.ipynb>

2. **视频 · Strict tool use: Stop rejecting your own calls**（Anthropic 官方 YouTube，全长 4:33）
   - 看哪段：全片
   - 为什么看：`strict` 开和不开各跑一遍，再讲上线前要查什么。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/iX5OdlZnmec>，原视频：<https://www.youtube.com/watch?v=iX5OdlZnmec>
   - 配套图文课：[Strict tool use: Stop rejecting your own calls（Tool use with the Messages API）](https://academy.claude.com/courses/tool-use-with-the-messages-api/strict-tool-use)，官方标注 10 分钟

3. **官方文档 · [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Invalid outputs」
   - 为什么看：用了 schema 也不是万事大吉，哪些情况仍会出错看这里。
   - 打开方式：点链接到官网看，免费
