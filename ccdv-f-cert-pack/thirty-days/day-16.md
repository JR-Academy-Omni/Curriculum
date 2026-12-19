# Day 16 · 长会话：先裁，再压

- 域：6 Prompt and Context Engineering（15%）· Context Management for Long-Running Sessions
- 学完能做到：说清长会话为什么又贵又会漂；在裁工具返回、清旧结果、压缩、放到外面、subagent、开新会话之间按顺序选；写出压缩时必须保留的清单
- 小练习：给一个购物 agent 排一张处理顺序单，并把返回整页网页的工具改成只返回四样，对比 input_tokens
- 时长：约 22 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

后半程开始了。今天进入域 6，Prompt 和上下文，今天讲其中管长会话的一块。

先看一句话。朋友拿你做的购物助手挑咖啡机，它突然说：「推荐这台二手的，八百块。」往上翻聊天记录，第一条还写着：预算不超过五百，不要二手。这句话没有被删掉，只是中间隔了二十次搜索，每次都带回整整一页网页，它被埋到了最底下。

### 今天做完你手里会有什么

一张处理顺序单：先做什么，后做什么，各自会丢什么。

---

## 讲解 · 上下文为什么会坏

### 两个后果

每一轮请求，之前所有的内容都要重新发给模型一遍，内容越多，每一轮越贵。这是第一个后果，第 3 天讲过历史每轮重发。

第二个后果是跑偏。官方文档管它叫 context rot：上下文里的内容越多，准确度和记忆越容易下降。所以不是窗口满了才出问题，多数模型的窗口有一百万 token，装得下，不等于看得清。

### 到底是什么在涨

每一轮请求的上下文包括 system 提示、工具定义和之前所有的消息，其中有每一次的工具结果。以购物助手为例，一次搜索返回整页，约一万五千 token，二十次就是三十万。用户最初那句要求只有几十 token，占不到万分之几。

另外，较新的模型会把以前每一轮的思考块默认也留在上下文里：Opus 4.5 以后、Sonnet 4.6 以后、Haiku 5.5，还有 Fable 和 Mythos。更早的模型会自动去掉旧的思考块。所以先弄清大头在哪儿，再选办法。

### 四个办法

裁。让工具少返回；用过的旧工具结果清掉。工具结果又大又只用一次时，最先考虑它。

压缩（compaction）。把较早的对话换成一段摘要。适合会话必须继续、但历史太长的时候。

交给 subagent。要读大量内容的子任务交出去，只带回结论。第 7 天讲过。

开新会话。带着一份交接摘要重新开始。适合任务换了阶段，或者已经跑偏的时候。

另外还有一招放到外面：要紧的事存进文件或数据库，需要时再读，或者放在每次请求都带着的位置。

---

## 讲解 · 先裁

### 给工具瘦身

抓网页的工具原来整页都返回，约一万五千 token。去掉脚本、样式、导航、广告和评论，只留标题、日期、网址和相关的几段，约四百 token。二十次搜索，从三十万变成八千。

后面要逐字引用原文的内容不能这么裁。做法是把整页存到外面，工具只返回要点，再附一个页面编号，需要时按编号再取。

### 清旧的工具结果

平台自带 context editing，处理工具结果的策略叫 clear_tool_uses_20250919，目前是 beta，请求头是 context-management-2025-06-27。API 会把最旧的工具结果换成占位文字，你自己手里的历史不变。

四个参数：trigger，输入超过多少 token 才开始清，默认十万；keep，清完留最近几次，默认 3 次；clear_at_least，每次至少清多少，清不够就不清，默认没设；exclude_tools，名单里的工具结果永远不清。还有 clear_tool_inputs，默认关，只清结果，工具当时怎么调用的还留着。

### 清得太勤，反而更贵

清理会让缓存前缀失效，后面的内容要重新写进缓存，写缓存比普通输入还贵一点（第 15 天）。所以别每次清一点，用 clear_at_least 攒够一批再清。tool_choice、思考设置、effort 在请求之间变化，以及中途往工具列表里加工具，也会让缓存落空。

---

## 讲解 · 再压

### 压缩：用摘要换历史

摘要由模型在服务器上写。官方有两种做法：按需（on demand），由你的代码决定什么时候压，发一个带 compaction 参数的请求，回来的是一个 compaction 块，你把历史换成它，原样传回，这是首选；到阈值自动，输入 token 到了你设的线，API 在这次请求里先压缩再回答，时机由 API 定。也可以自己调模型写摘要，自己改写历史。

按需压缩可以让最近几轮逐字保留，摘要只管更早的。图片和文档在压缩后会消失，后面还要用就得重新给。

### 压缩会丢什么

摘要是模型写的，它挑它觉得重要的，不一定是你要的。压缩请求里可以写 instructions（最长 16,384 个字符），写了它，默认的摘要要求就被整个换掉，所以要自己写明保留什么，还要写不许调用工具。

### 要紧的，放到外面

压缩再小心，也是在赌摘要不丢东西。已经定下的结论、排除的选项，写进文件或数据库，需要时再读。用户的硬性要求，由你的代码每次请求都放进 system，压缩和清理都碰不到它。在每个工具结果后面重复一遍要求不是好办法：每搜一次多贴一遍，上下文更胖，旧结果一清，它也跟着清掉。

---

## 讲解 · 交出去，或者重新开始

### subagent

要读很多、只要一句结论的活，交给 subagent。它有自己的上下文窗口，原文留在那边，主会话只收到结论。子任务要和主线来回商量时不合适，每次都得重新交代背景。

### 开新会话

任务换了阶段，或者已经越纠越乱，带着交接摘要开新会话。交接摘要写五项：目标、硬性要求（原话）、已完成、下一步、文件放在哪里。

### 先后顺序

先做什么都不丢的，再做会丢东西的：先裁，再清，后压，换阶段就带交接开新会话。已经跑偏的，裁完直接开新会话。

---

## 课堂提问

### 你先想一想

购物助手的搜索工具每次返回整页网页，约一万五千 token。搜了二十次以后，它推荐了二手机，可用户写的是「不要二手」。

四个修法：A，在每个工具结果末尾重复用户的限制。B，让工具只返回相关文字，并清掉旧的工具结果。C，换一个更听指令的模型。D，调大 max_tokens。

### 讲一讲

B。上下文被大块网页塞满，最初的要求被埋住了。少返回、清旧结果，治的是原因。

A 往已经撑满的上下文里继续加东西，旧结果一清，那句重复也跟着没了。C 不减少膨胀。D 调的是输出上限，和输入越来越多没关系。

---

## 老师演示

### 三步写进代码

第一步，工具里先抽正文，只返回标题、日期、网址、相关几段。

第二步，请求里带 context_management：clear_tool_uses_20250919，trigger 十万，keep 3，clear_at_least 四万五。

第三步，压缩用单独的请求，带 compaction 参数和 instructions，写明预算、排除的机型、已定的候选要保留，不许调用工具。注意：清理和压缩是两个不同的 beta 功能，请求头不一样；同一个请求里不能同时带 compaction 和 context_management。

---

## 动手

### 排一张处理单

拿购物助手，或者你自己项目里返回内容很大的工具。写下它最占地方的是什么；把「让工具少返回、清旧结果、点名压缩、带交接开新会话」排成先后；写下压缩时绝不能丢的三样；选出用户的硬性要求放在哪里最稳。

看到什么算做对？顺序里什么都不丢的排最前，开新会话在最后；保留清单是具体的东西，比如预算上限、排除的机型、已定的候选，而不是「重要信息」；硬性要求放进 system。改工具之前记一个 input_tokens，改之后再记一个。

---

## 常见错误

### 这里很多人会卡住

第一个，太长了就加总结。先问这些东西该不该进来。

第二个，压缩时让模型自己挑重点。它挑的和你要的常常不是一回事，要点名。

第三个，在每个工具结果后面重复要求。上下文更胖，旧结果一清，重复也跟着没了。

---

## 小结

### 今天记住的

长会话又贵又会漂，要求还在，只是被埋住了。

顺序是先裁，再清，后压；要紧的放到外面，换阶段就带交接开新会话。

压缩要点名保留，硬性要求放在 system，不靠摘要碰运气。

明天讲改 prompt，对着失败的用例改。

---

## 小测

**Q1.** An agent clears old tool results automatically. One tool, get_requirements, returns the user's hard constraints, and they must stay visible on every turn. Which setting protects them?

- A. Raise keep to 20 tool uses.
- B. Set clear_tool_inputs to true.
- C. List get_requirements in exclude_tools.
- D. Lower the trigger so that clearing starts earlier.

答案：C。解析：exclude_tools 是一份名单，写进去的工具，结果永远不清。把 keep 调大只是多留几条，它迟早还是会被挤出去。

**Q2.** A team clears one old tool result on every turn. The context stays smaller, but the bill goes up. Which setting helps most?

- A. Set clear_at_least so that it clears in larger batches.
- B. Lower keep to 1 so that each clearing removes more results.
- C. Turn on clear_tool_inputs.
- D. Clear thinking blocks at the same time.

答案：A。解析：每次清理都会让缓存前缀失效，要重写一遍。clear_at_least 让它攒够了再清，重写的次数就少了。

**Q3.** A support tool must compact a conversation only when a ticket is resolved, and never in the middle of a customer's question. Which approach fits?

- A. Compaction at a token threshold, with a low trigger.
- B. Clearing tool results with a high trigger.
- C. A system prompt that asks the model to summarize whenever the chat feels long.
- D. On-demand compaction, requested by your code when the ticket closes.

答案：D。解析：按需压缩由你的代码决定什么时候压。到阈值自动，时机是 API 定的，你没法保证它不落在提问中途。

**Q4.** A team gives compaction the instructions “Summarize the chat.” Afterwards the agent forgets the budget cap the user set. What explains this?

- A. Compaction drops numbers from a conversation, whatever the instructions say.
- B. The instructions replace the default summary prompt, so they must name what to keep.
- C. The instructions field is ignored unless a token threshold is also set.
- D. The system prompt is summarized together with the older messages.

答案：B。解析：非空的 instructions 会替换掉默认的摘要提示，不写保留什么，就只剩你那一句。要把预算、编号这些点名写进去。

**Q5.** An agent must read 40 long design documents and report only which one mentions a deprecated API. Which approach keeps the main context cleanest?

- A. Read all 40 in the main session first, then compact the history.
- B. Raise the trigger so that tool results are cleared later.
- C. Give the reading to a subagent and return only the file name.
- D. Paste all 40 documents into the system prompt.

答案：C。解析：读得多、要得少，交给 subagent。它在自己的上下文里读，主会话只收到那个文件名。

---

## 今天配套的官方内容

1. **官方 Notebook · Automatic Context Compaction**（anthropics/claude-cookbooks，MIT 许可，预留 20 分钟）
   - 看哪里：「Customizing Compaction Configuration」「Limitations and Considerations」
   - 为什么看：看阈值怎么定、摘要里要强制保留什么。
   - 读的时候留意：里面用的 `compaction_control` 是 SDK 端的旧做法，Python SDK 1.0 起已经去掉。思路照学，真写代码时用今天讲的服务端压缩。
   - 放在哪：[`official/claude-cookbooks/tool_use/automatic-context-compaction.ipynb`](../official/claude-cookbooks/tool_use/automatic-context-compaction.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/tool_use/automatic-context-compaction.ipynb>

2. **官方文档 · [Context editing](https://platform.claude.com/docs/en/build-with-claude/context-editing)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Tool result clearing」
   - 为什么看：“先裁再压”的“裁”，指的就是它。
   - 打开方式：点链接到官网看，免费
