# Day 27 · 失败模式诊断，把整个应用串起来

- 域：4 Eval, Testing, and Debugging（10%）· Failure-Mode Diagnosis（并串联八个域）
- 学完能做到：给失败归类；先排除请求、工具、响应处理三层集成问题，再动 prompt 或模型
- 小练习：把前面做的循环串成一个小应用（工具、结构化输出、缓存、评估、护栏），故意制造一个集成层 bug 再定位
- 时长：约 15 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

最后一节新课。明天开始就是模考和冲刺了。

今天有点特别。前半段讲诊断，后半段我们把这二十多天做的零件拼起来。官方备考建议里分量最重的一条，就是自己搭并上线至少一个会用工具的 Claude agent 或工作流，带上自定义工具或 MCP server、结构化输出、prompt caching、一次 golden set 评估、确定性护栏。你回头看看，这些零件你都亲手做过了。

### 今天做完你手里会有什么

一个完整的小应用，五样东西都在。还有一次你亲手制造、亲手定位的「假幻觉」。

---

## 讲解 · 先归类

### 六种失败

幻觉：说了资料里没有的东西。

拒答：该答的不答。

该做不做：该调工具时没调，或者提前结束了。

上下文丢失：忘了前面的要求或信息。

格式漂移：输出结构时对时错。

不一致：同样的输入，结果差别很大。

---

## 讲解 · 再分层

### 问题在集成层，还是模型输出

这是今天最重要的一句：先排除集成层。

请求：发出去的请求是不是你以为的那样？历史没带全、system 被覆盖、文档根本没放进去。

工具：工具结果有没有正确带回去？结果为空、id 对不上、报错被吞掉了。

响应处理：你的代码有没有读对响应？没看 stop_reason、只取了第一个内容块。

模型：上面三层都对，输出还是不对，这时候才改 prompt 或者换模型。

### 打印完整请求

很多「模型幻觉」，其实是文档没放进请求，模型没有资料可依据，只好自己补。

最有效的第一步：把实际发出去的完整请求打印出来，看一眼。这里很多人会卡住，他们盯着模型的输出看半天，从来没看过自己到底发了什么过去。

你回头想想，这一路讲的很多 bug 都在这三层：第 3 天的历史没带，第 4 天的不看 stop_reason，第 5 天的只读第一块，第 8 天的错误被吞。它们看起来都像模型的问题。

---

## 课堂提问

### 你先想一想

一个合同问答机器人，上线后被投诉「胡编条款」。团队打算换一个更强的模型。你先做什么？

### 讲一讲

先把出问题那几次的完整请求打印出来，看合同原文到底有没有进到请求里。

如果检索返回了空结果，或者文档被截掉了一半，模型没有依据，就会补。这是集成层的 bug，换模型修不好。确认请求里有文档、工具结果正确带回、响应处理也对，这时才轮到 prompt：加上「只根据资料、标出处、找不到就说找不到」。

---

## 老师演示

### 我把应用串起来

我做一个「报销问答助手」，五样东西一样一样加。

工具：一个 lookup_claim，按报销单号查状态，描述写清楚什么时候用，错误写成能照着改的话。第 20 天。

结构化输出：最终回答是 JSON，有 answer、sources、needs_human 三个字段，schema 校验之后再查业务规则。第 18 天。

缓存：报销制度原文放在 system 后面，末尾一个断点。第 15 天。

护栏：一个工具调用前的 hook，如果模型要调 approve_claim，金额超过上限就拦下，转人工。第 8 天。

评估：20 条 golden set，8 条代码断言，12 条用校准过的评审。第 26 天。

跑一遍评估，18 条过。

然后我故意制造一个集成层 bug：把放制度原文的那一行注释掉。再跑。好几条回答开始「编」：说某类费用可以报，其实制度里没提。看起来就是幻觉。

我打印完整请求。一眼看到，system 后面空空的，制度原文不在。恢复那一行，再跑，回到 18 条。

你看，如果我没打印请求，我可能会去改 prompt、换模型，折腾一下午。

---

## 动手

### 串你的应用

用你这一路做的零件，串一个小应用。五样东西：至少一个自定义工具或 MCP server，结构化输出，prompt caching，一次 golden set 评估，一个确定性护栏。

跑一遍评估，记下通过数。再故意制造一个集成层 bug，比如不把资料放进请求、把工具结果的 id 写错、或者只读第一个内容块。跑评估，看失败长什么样。用打印完整请求的办法定位，修好，再跑。

看到什么算做对？五样东西都在；你制造的 bug 被你在请求或响应里找到了，而不是靠改 prompt 碰运气碰好的。

---

## 常见错误

### 这里很多人会卡住

第一个，一看到「编」就怪模型。先查文档有没有进请求。

第二个，修症状。在 prompt 里加一句「不要编造」，文档还是没进去。

第三个，修完不重跑评估。修好一处、弄坏一处，你不会知道。

---

## 小结

### 今天带走三句话

失败先归类：幻觉、拒答、该做不做、上下文丢失、格式漂移、不一致。

再分层：请求、工具、响应处理，三层集成都排除了，才动 prompt 和模型。

第一步永远是打印实际发出的完整请求。

八个域全部讲完了。明天，模考 A。拿出第 1 天的自评表，我们看看你走了多远。

---

## 小测

**Q1.** A contract Q&A bot is accused of inventing clauses. The team plans to switch to a larger model. What should they do first?

- A. Switch to the larger model and compare results.
- B. Add "Do not invent clauses" to the prompt.
- C. Lower the temperature.
- D. Log the full request sent to the API for the failing cases and check whether the contract text was actually included.

答案：D。解析：很多「幻觉」其实是资料没进请求，模型没有依据只好补。先排除集成层，打印实际发出的完整请求是最有效的第一步。A、B、C 都在模型层面动手，可能掩盖真正的 bug。

**Q2.** An agent's tool returns an error, but the application catches the exception and returns an empty successful result. The agent then states that no matching record exists. Which layer is at fault?

- A. The model's reasoning.
- B. The prompt wording.
- C. The tool layer, because the error was swallowed and passed back as an empty success.
- D. The model tier.

答案：C。解析：工具出错却被当成空的成功结果交回，模型自然得出「没有记录」的结论。问题在工具层的错误处理，不在模型。

**Q3.** After ruling out the request, the tool results, and the response handling, the outputs still drift in format between runs. What is a reasonable next step?

- A. Check the network connection.
- B. Remove the evaluation set.
- C. Address it at the model-output level, for example with structured output, clearer instructions, or examples, then rerun the evaluation.
- D. Increase the number of retries.

答案：C。解析：三层集成都排除后，才轮到 prompt 和模型层面：用结构化输出、更清楚的指令或范例约束格式，再重跑评估确认。

---

## 今天配套的官方内容

1. **官方文档 · [Claude API errors](https://platform.claude.com/docs/en/api/errors)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Common validation errors」
   - 为什么看：先排除请求本身写错，这里列了最常见的几种。
   - 打开方式：点链接到官网看，免费

2. **视频 · Building more effective AI agents**（Anthropic 官方 YouTube，全长 18:58）
   - 看哪段：从 14:15「Common agent failure modes」
   - 为什么看：官方讲 agent 常怎么坏，不到一分钟，拿来对你的失败分类表。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/uhJJgc-0iTQ?start=855>，原视频：<https://www.youtube.com/watch?v=uhJJgc-0iTQ&t=855s>
