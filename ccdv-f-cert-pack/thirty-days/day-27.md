# Day 27 · 失败模式诊断，把整个应用串起来

- 域：4 Eval, Testing, and Debugging（10%）· Failure-Mode Diagnosis（并串联八个域）
- 学完能做到：给失败归类；先排除请求、工具、响应处理三层集成问题，再动 prompt 或模型；把失败缩成能复现的用例；把工具、缓存、hook、结构化输出、评估拼成一个应用
- 小练习：拿一条新的失败，写出按什么顺序查、每一步看哪个字段；把前面做的零件串成一个小应用，故意弄坏一处再定位
- 时长：约 23 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

最后一节新课。明天开始就是模考和冲刺了。

今天分两半。前半讲诊断：一封投诉来了，团队群里五条猜测全指向模型，可没有一条问过请求里放了什么。后半我们把这二十多天做的零件拼起来。官方备考建议里分量最重的一条，就是自己搭并上线至少一个会用工具的 Claude agent 或工作流，带上自定义工具或 MCP server、结构化输出、prompt caching、一次 golden set 评估、确定性护栏。你回头看看，这些零件你都亲手做过了。

### 今天做完你手里会有什么

一份排查顺序：拿到任何一条新的失败，知道先看哪里、每一步盯着哪个字段。还有一个五样零件都在的报销问答助手。

---

## 讲解 · 先归类

### 六种毛病，每种常见的两个原因

下面都用报销问答助手的对话来认。

幻觉：说了资料里没有的东西。比如员工问住宿上限，助手答每晚 500 元，制度里写的是 220 元。常见原因：制度没放进请求；prompt 没给它留一句“找不到”的退路。

拒答：该答的不答。要分两种。真正的 refusal：stop_reason 是 refusal，HTTP 状态仍是 200，由安全分类器触发，官方建议换一个模型重试。过度谨慎的回答：stop_reason 是 end_turn，只是一段“无法协助”的普通回答，要去 prompt 里查规矩是不是写得太宽。

该做不做：该调工具时没调。常见原因：工具描述含糊，没写清什么时候该用；工具名重复，或参数写得太笼统。

上下文丢失：忘了前面的要求。常见原因：历史没带，只发了最新一句；对话太长，要求被后面的内容淹没。

格式漂移：输出结构时对时错。常见原因：只在 prompt 里要求 JSON，没开结构化输出；回答被 max_tokens 截断，JSON 断在半截，这时 stop_reason 是 max_tokens。

不一致：同样的输入，结果差别很大（第 13 天）。常见原因：请求其实变了，比如检索片段顺序、当天日期；输出本身有随机，新一代模型不让调 temperature，要靠结构化输出、范例和代码校验把它钉住。

### 症状和原因不是一对一

同一句胡编，可能是四件事之一：制度没进请求（看 system 的长度和 messages）；检索没找到（看检索那一步返回了什么）；prompt 没留出口（看有没有“找不到就说找不到”）；对话太长，制度被淹没（看 input_tokens，以及制度出现在请求的哪个位置）。一个个试像抽签，先看请求里实际有什么，一眼能砍掉两三枝。

---

## 讲解 · 先看请求，再分层

### 怎么打印才有用

很多“模型幻觉”，其实是资料没放进请求，模型没有依据，只好自己补。最有效的第一步，是把实际发出去的完整请求打印出来看一眼。

打印之前先打码，员工姓名、银行卡号、API key 不进日志。请求这边记：model、max_tokens、tools 的名字、system 的长度、messages 有几条。响应这边记：stop_reason、usage、request id。

看的时候先数 messages 条数：聊了六轮却只有一条，就是历史没带。再看 input_tokens：放了一整份制度却只有几十，多半是东西没进去。开了缓存的话，input_tokens 只是断点后面那一截，要和 cache_creation_input_tokens、cache_read_input_tokens 加起来才是总输入。request id 在响应头 request-id 里，请官方帮忙查某一次请求时要用。

### 四层，从上往下查

请求、工具、响应处理、模型。前三层的毛病都出在你自己的代码里，查起来最便宜，所以排在前面。

请求层最常见的三种坏法：资料没进去（看 system 长度和 input_tokens）；历史没带全（看 messages 条数，每轮带上完整历史，助手回复原样放回）；system 被后面的代码覆盖（打印出来和你写的对一对，system 只在一个地方拼）。

工具层最常见的三种坏法：错误被吞（tool_result 为空又没有 is_error，修法是带回真实错误并标上 is_error）；tool_result 对不上号（每个 tool_use 配一个 tool_result，放在 user 消息最前面，文字放后面，否则报 tool_use ids were found without tool_result blocks immediately after）；描述含糊（该调的工具没调，写清什么时候该用，名字别重复，补 input_examples）。

响应处理层最常见的三种坏法：只读第一个内容块（按 type 处理每一块）；不看 stop_reason（max_tokens 截断的 JSON 照样去解析）；空回复（content 为空、output_tokens 只有两三个、stop_reason 是 end_turn，常见原因是 tool_result 后面又跟了文字，修法是 tool_result 单独发，别把空回复原样重试）。

你回头想想，这一路讲的很多 bug 都在这三层：第 3 天的历史没带，第 4 天的不看 stop_reason，第 5 天的只读第一块，第 8 天的错误被吞。它们看起来都像模型的问题。

### 最后才轮到模型

前三层都对，答案还是不对，再动模型。第一步，把同一个请求原样重发十次：十次都错而且错得一样，说明请求本身在引着它错，改 prompt，补规则和范例；十次里只错几次，说明输出不稳，加范例、用结构化输出、让代码校验。改完把评估集整套跑一遍看通过率，仍不行才换模型，换的时候新旧用同一套评估各跑一遍。

### 把失败做成能复现的用例

同样的输入、同样的参数、完整的模型 ID（模型 ID 对应一个固定的版本，今天和明天跑的才是同一个模型）。再缩小：去掉历史、工具、语气要求，看还错不错，只留下刚好还会错的最小请求。加一句期望，比如“不出现制度里没有的数字，找不到就说找不到”，放进评估集，以后每次改动都跑。

---

## 课堂提问

### 你先想一想

客服 agent 总回复“查无此单”。日志显示订单工具其实超时了，但代码把异常吞掉，交回去一个空列表。你怎么修？

### 讲一讲

让工具把错误如实带回去，标上 is_error，写清是超时。模型这才知道，这单不是不存在，是这次没查成，它可以告诉用户稍后再试，或者让代码重试。换更强的模型、在 prompt 里写“请仔细查找”、让模型多试几次，看到的仍然是那个空列表。

---

## 老师演示

### 把应用串起来，再故意弄坏一次

我做一个“报销问答助手”，五样东西一样一样加。

工具：lookup_policy 和 lookup_claim 放在 tools 数组里，制度和单据状态靠查，不靠记忆。第 20 天。

缓存：报销制度原文放在 system 后面，末尾一个断点，会变的员工问题放在断点之后。第 15 天。

护栏：一个工具调用前的 PreToolUse hook，如果模型要调 approve_claim，金额超过上限就拦下，转人工。第 8 天。

结构化输出：最终回答是 JSON，有 answer、sources、found 三个字段，schema 校验之后再查业务规则。第 18 天。引用功能和结构化输出不能同时开（同开返回 400），所以 sources 让模型填条款号，代码再去制度里核对这个号是否真有。第 19 天。

评估：20 条 golden set，8 条代码断言，12 条用校准过的评审。第 26 天。

跑一遍评估，18 条过。

然后我故意制造一个集成层 bug：把放制度原文的那一行注释掉。再跑，只过了 11 条。有条回答说住宿每晚最多 500 元，制度里没有这个数。看起来就是幻觉。

我打印完整请求。一眼看到，system 后面空空的，制度原文不在。恢复那一行，再跑，回到 18 条。如果我没打印请求，可能会去改 prompt、换模型，折腾一下午。

---

## 动手

### 拿一条新的失败，写出你的排查顺序

先拿一条新的失败：员工问报销单批到哪一步，助手答“已经批了”，可审批系统里那张单还是待审，日志里没有任何查单的调用。给它起名字（该做不做），说先看请求里的哪个字段（tools 的 name 和 description），把四层排成顺序，最后写下你的顺序和每一步看的字段。

### 串你的应用

用你这一路做的零件，串一个小应用。五样东西：至少一个自定义工具或 MCP server，结构化输出，prompt caching，一次 golden set 评估，一个确定性护栏。

跑一遍评估，记下通过数。再故意制造一个集成层 bug，比如不把资料放进请求、把工具结果的 id 写错、或者只读第一个内容块。跑评估，看失败长什么样。用打印完整请求的办法定位，修好，再跑。

看到什么算做对？五样东西都在；你制造的 bug 被你在请求或响应里找到了，而不是靠改 prompt 碰运气碰好的。

---

## 常见错误

### 容易卡在这里

第一个，一看到“编”就怪模型。先查资料有没有进请求。

第二个，修症状。在 prompt 里加一句“不要编造”，资料还是没进去。

第三个，修完不重跑评估。修好一处、弄坏一处，你不会知道。

第四个，失败没有缩成最小用例，也没放进评估集，下次改动又悄悄坏回去。

---

## 小结

### 今天要带走的

同一个症状背后有好几个原因，第一步永远是打印实际发出的完整请求。

顺序是请求、工具、响应处理，三层都排除了，才动 prompt 和模型；动之前先原样重发十次。

失败缩成最小用例放进评估集；工具、缓存、hook、结构化输出、评估各有位置，拼在一起，出了毛病才有地图可查。

八个域全部讲完了。明天，模考 A：70 题，120 分钟，加上前后的讲解和复盘，留出两个半小时。拿出第 1 天的自评表，我们看看你走了多远。

---

## 小测

**Q1.** An expense assistant returns an HTTP 200 response whose stop_reason is refusal. A second response ends with end_turn and the text "Sorry, I can't help with that request." Which statement is accurate?

- A. Both are refusals, so both responses should be retried on another model.
- B. Only the first is a refusal; the second is a normal, cautious answer.
- C. Neither is a refusal, because refusals always come back as HTTP errors.
- D. Only the second is a refusal, because the text contains an apology.

答案：B。解析：refusal 是 stop_reason 的一个值，由安全分类器触发，HTTP 状态还是 200。end_turn 加一句“无法协助”只是普通回答，要去 prompt 里找它为什么这么谨慎。

**Q2.** Users say the assistant forgot the first five turns of a chat. After logging the request that was actually sent, what should you check first?

- A. Whether temperature is set to zero for this call.
- B. Whether the model ID is the newest one available.
- C. Whether max_tokens is above four thousand tokens.
- D. How many entries the messages array holds.

答案：D。解析：助手没有记忆，历史靠请求带过去。聊了六轮，messages 却只有一条，就说明历史没发，这时换模型或调参数都没用。

**Q3.** A failing request carries twelve history messages, three tool definitions and a long style guide. What is the best way to turn it into a reusable test case?

- A. Remove parts until the failure just remains, and pin the model ID.
- B. Keep every part exactly as it was, so that nothing at all is lost.
- C. Retell the question in your own words and test only that version.
- D. Run it once on a newer model and keep that answer as the expected one.

答案：A。解析：越小越容易看清是哪一块在起作用。模型 ID 钉住，今天和明天跑的才是同一个模型。

**Q4.** The same verified request is sent ten times: seven answers are correct and three are not. The request, the tools and the response handling were all checked. What does this point to?

- A. A bug in how the request is built, which would fail on every run.
- B. A tool result that is dropped on some runs.
- C. Unstable output: add examples or structured outputs.
- D. A max_tokens value that is far too small.

答案：C。解析：请求有问题的话，十次都会错。时对时错，是输出本身不稳，用范例、结构化输出和代码校验去钉，再看通过率有没有升。

**Q5.** A team needs a verifiable source clause with every answer. Citations and structured outputs cannot be enabled together. How should they get the clause?

- A. Turn both features on and let the API merge them.
- B. Have the model fill a clause number, then verify it in code.
- C. Add the sentence "cite your sources" to the system prompt and trust it.
- D. Skip sources and rely on the model's memory of the policy.

答案：B。解析：两个功能同开，API 会返回 400。让模型填条款号，代码拿号码回制度里查，查不到就当没找到，这样出处才能核对。

---

## 今天配套的官方内容

1. **官方文档 · [Claude API errors](https://platform.claude.com/docs/en/api/errors)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Common validation errors」
   - 为什么看：先排除请求本身写错，这里列了最常见的几种。
   - 打开方式：点链接到官网看，免费

### 推荐观看（选看，不看也能完成今天的内容）

- **Building more effective AI agents**（Anthropic 官方 YouTube，全长 18:58）
  - 为什么值得看：官方聊 agent 常怎么坏，不到一分钟。可以看看和你的失败分类表有没有撞上。
  - 推荐片段：从 14:15「Common agent failure modes」
  - 原视频：<https://www.youtube.com/watch?v=uhJJgc-0iTQ&t=855s>
