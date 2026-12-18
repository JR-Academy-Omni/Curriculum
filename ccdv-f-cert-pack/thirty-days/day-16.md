# Day 16 · 长会话：先裁再压

- 域：6 Prompt and Context Engineering（15%）· Context Management for Long-Running Sessions
- 学完能做到：在裁剪工具输出、compaction、subagent 隔离、开新会话之间选；说清压缩时必须保留什么
- 小练习：把一个返回整页 HTML 的工具改成只返回需要的字段，对比 input_tokens
- 时长：约 15 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

后半程开始了。今天进入域 6，Prompt 和上下文，15%，分量仅次于域 2 和域 1。我们用四天讲完它。

先讲一个你一定见过的现象。一个 agent，刚开始的时候特别听话。跑了二十几轮以后，它开始「不听话」了：用户一开始说过「只看 2024 年以后的数据」，它却开始引用 2019 年的报告。是模型变笨了吗？不是。今天讲为什么，怎么办。

### 今天做完你手里会有什么

一个瘦身后的工具，和一组瘦身前后的 input_tokens 对比。

---

## 讲解 · 上下文为什么会坏

### 两个后果

agent 跑久了，上下文里会堆满旧的工具结果、中间的讨论。后果有两个。

贵。每一轮都把这些重发一遍。

漂移。最初的要求被一大堆后来的东西冲淡，模型开始偏离。

### 四个办法

裁剪工具输出。让工具只返回需要的字段；旧的工具结果，用过一次就从历史里清掉。工具结果又大又只用一次时，最先考虑它。

Compaction，压缩。把较早的历史总结成一段摘要，替换掉原文。适合会话必须继续、但历史太长的时候。

Subagent 隔离。要读大量内容的子任务交出去，只带回结论。第 7 天讲过。

开新会话。带着一份交接摘要重新开始。适合任务换了阶段，或者上下文已经乱了的时候。

### 先裁再压

顺序很重要：先裁，再压。

一个工具每次返回两万 token 的原始 JSON，你去做压缩，那是事后补救。让工具少返回，才是修在根因上。这里很多人会卡住，一看到上下文太长，第一反应就是「加个总结」。先问一句：这些东西本来就该进来吗？

### 压缩有代价

摘要会丢细节。

必须保留的东西要明确写进摘要的要求里：用户的硬性要求、已经做出的决定、ID 和数字。或者干脆存到上下文之外，需要时再读。

---

## 课堂提问

### 你先想一想

一个研究 agent，调一个搜索工具，每次返回整页 HTML，经常超过一万五千 token。大约二十次调用以后，它开始无视用户最初的限制条件。

四个修法：A，在每个工具结果末尾重复一遍用户的限制。B，让搜索工具只返回抽取出来的相关文字，并从上下文里清掉旧的工具结果。C，换一个更听话的模型。D，调大 max_tokens，给它更多空间回答。

### 讲一讲

B。上下文里塞满了原始 HTML，最初的限制被冲淡了。只返回相关文字、清掉旧结果，修的是原因。

A 往一个已经撑爆的上下文里继续加东西。C 不减少膨胀。D 调的是输出上限，跟输入越来越多没关系。

---

## 老师演示

### 我给一个工具瘦身

工具叫 fetch_page，原来直接把整页 HTML 返回去。我调一次，看 usage：这一轮 input_tokens 一下子涨了一万多。

我改它。抓到页面以后，在代码里先抽正文，再只留四样：标题、发布日期、来源网址、和问题相关的三段原文。返回一个小小的 JSON。

再调一次，input_tokens 只涨了几百。

然后我在循环里加一条规则：每个 fetch_page 的结果，模型用过以后，下一轮就把它替换成一行「已读：标题、网址」。

最后我写压缩要求。如果会话真的长到要压缩，摘要必须保留：用户的三条硬性限制原文、已经确认的结论、所有引用过的网址。写进要求里，不靠运气。

---

## 动手

### 给你的工具瘦身

找一个你项目里返回内容很大的工具。记下它一次调用让 input_tokens 涨了多少。改成只返回模型下一步需要的字段，再记一次。

再写三行：如果这个会话要压缩，摘要里必须保留哪三样东西。

看到什么算做对？前后两个数字差距明显；保留清单里有具体的东西，比如「用户的预算上限」「已确认的订单号」，而不是「重要信息」。

---

## 常见错误

### 这里很多人会卡住

第一个，上下文太长就加总结。先裁工具输出。

第二个，压缩时不说要保留什么。关键的 ID、数字、决定就这么被总结没了。

第三个，在每个工具结果后面重复要求。上下文更胖了。

---

## 小结

### 今天带走三句话

长会话会贵，也会漂移。

四个办法：裁剪工具输出、压缩、subagent 隔离、开新会话。先裁再压。

压缩会丢细节，必须保留的要明确写进要求，或者存到上下文外面。

明天讲改 prompt。不是凭感觉改，是对着失败的用例改。

---

## 小测

**Q1.** A research agent's search tool returns full page HTML, often over 15,000 tokens per call. After about twenty calls, the agent ignores the user's original constraints. Which change addresses the cause most directly?

- A. Repeat the user's constraints at the end of every tool result.
- B. Have the tool return only the relevant extracted text, and clear older tool results from the context.
- C. Switch to a model with stronger instruction following.
- D. Increase `max_tokens`.

答案：B。解析：上下文被大块原始 HTML 塞满，原始要求被冲淡。少返回、清旧结果修的是原因。A 让上下文更胖；C 不减少膨胀；D 是输出上限，和输入增长无关。

**Q2.** A long support session must continue, so the team adds compaction. Afterward, the agent forgets the order ID and the refund amount the customer gave earlier. What should they change?

- A. State in the compaction instructions that IDs, amounts, and confirmed decisions must be kept, or store them outside the context.
- B. Disable compaction entirely.
- C. Compact more often.
- D. Use a model with a larger context window.

答案：A。解析：摘要会丢细节。必须保留的内容要写进压缩要求，或者存到上下文之外再按需读回。

**Q3.** An agent finishes a data-gathering phase and moves on to writing a report. The context is full of raw search results that the report step does not need. What is a reasonable approach?

- A. Keep everything in case it is needed later.
- B. Ask the model to ignore older messages.
- C. Start a new session with a handoff summary of the findings and requirements.
- D. Raise `max_tokens` for the report.

答案：C。解析：任务换了阶段、旧内容已经用不上时，带着交接摘要开新会话最干净。让模型「忽略」旧消息并不会把它们移出上下文。

---

## 今天配套的官方内容

1. **官方 Notebook · Automatic Context Compaction**（anthropics/claude-cookbooks，MIT 许可，预留 20 分钟）
   - 看哪里：「Customizing Compaction Configuration」「Limitations and Considerations」
   - 为什么看：看阈值怎么定、摘要里要强制保留什么。
   - 放在哪：[`official/claude-cookbooks/tool_use/automatic-context-compaction.ipynb`](../official/claude-cookbooks/tool_use/automatic-context-compaction.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/tool_use/automatic-context-compaction.ipynb>

2. **官方文档 · [Context editing](https://platform.claude.com/docs/en/build-with-claude/context-editing)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Tool result clearing」
   - 为什么看：“先裁再压”的“裁”，指的就是它。
   - 打开方式：点链接到官网看，免费
