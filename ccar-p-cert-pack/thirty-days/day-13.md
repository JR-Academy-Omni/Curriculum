---
day: 13
title: 选检索架构
segment: 第 11–15 天 · Integration 上半场（21%，权重最高）
domain: 3 · Integration（21%）
durationMin: 15
teacher: 小飞老师
---

# Day 13 · 选检索架构

- **学完能做到**：按语料特点、查询模式、延迟和成本，在预建 RAG、带工具的 agentic search、全量放进上下文三种检索架构之间选；选了建索引，就配好 contextual retrieval 和兜底。
- **当天小练习**：给 3 套语料各选一种检索架构，并写清兜底。

## 开场

欢迎回来。今天这一课，是我觉得 Integration 里最有意思的一块：检索。

为什么有意思？因为这两年「做 AI 应用就是做 RAG」几乎成了默认答案。有的团队不管三七二十一，先切块、建向量库。可 P 的考纲专门写了：要在预建 RAG、agentic search、全量放进上下文之间选。也就是说，RAG 不是默认答案，它是三个选项之一。

今天我们把三个选项摆出来，看看什么时候选哪个。

检索这件事，几乎每个做 Claude 应用的团队都会碰到。员工问政策、客户问产品、工程师查代码，背后都是「怎么把正确的资料送到模型面前」。送错了，模型再聪明也答不对；送多了，又慢又贵。今天我们就来看看，资料该怎么送。

## 讲解 · 三种检索架构

第一种，全量放进上下文。语料不大，直接全部塞进去，让模型自己读。比如一份 50 页的员工手册。不用切块，不用建索引，模型能看到全貌，跨章节的问题也能答。配合 Day 9 讲的 prompt caching，反复问同一份资料，成本也可控。它的边界是：语料大到放不下，或者每次都放全量成本太高。

第二种，预建 RAG。事先把语料切块、建索引，查询时检索出最相关的几块交给模型。适合语料大、查询模式比较固定、对延迟要求高的场景，比如几十万篇客服知识文章，用户问一个问题，要在一两秒内答。代价是要维护索引，切块会切断上下文，检索不到的东西模型就答不了。

第三种，agentic search。不预建索引，或者不只靠索引，而是给 agent 搜索工具，比如关键词搜索、按目录浏览、读文件，让它像人一样一步步找。适合问题需要多步探索、语料经常变、或者结构化程度高的场景，比如在代码库里找一个 bug 的原因。代价是慢、调用多、成本高。

## 讲解 · 怎么选：看三件事

选哪个，看三件事。

语料：多大？变化多快？结构怎样？小而稳定，全量放进上下文；大而稳定，预建 RAG；变化快、结构强，比如代码库，agentic search 往往更好，因为索引追不上变化。

查询模式：用户问的是「某个事实在哪」，还是「需要综合多处信息推理」？单点事实，RAG 擅长。需要跨文档追线索，agentic search 更合适。需要看全貌，全量上下文。

延迟和成本：实时问答一两秒内要响应，agentic search 多轮调用通常太慢。批量任务对延迟不敏感，可以接受 agentic search 的成本。

这里很多人会卡住：语料大就一定要 RAG 吗？不一定。如果查询需要多步探索，比如「这次线上故障的根因是什么」，切块检索给你几个片段，往往拼不出完整的因果链，这时候让 agent 去日志和代码里一步步查更靠谱。

## 讲解 · 选了建索引，要配好两样东西

如果你选了预建 RAG，考纲点名了两样东西：contextual retrieval 和兜底。

先说 contextual retrieval。切块最大的问题是，一块文字被切出来以后，丢了它原本的上下文。比如一块写着「该季度收入增长 3%」，可哪家公司、哪个季度，在别的块里。检索的时候，用户问「某公司第二季度收入」，这一块很可能匹配不上。

contextual retrieval 的做法是：在建索引的时候，给每一块加上一段简短的上下文说明，比如「这段来自某公司某年第二季度财报的收入部分」，再去做嵌入和关键词索引。这样检索就能找到它了。

再说兜底。检索不是百分百靠谱的。要想好检索失败的时候怎么办：相关度太低的时候，不要硬答，告诉用户没找到，或者转人工；可以结合关键词检索和语义检索，一个漏了另一个补；关键场景可以在检索结果不够时，让 agent 再用搜索工具补查一次。

## 讲解 · 一个 RAG 项目是怎么做着做着变复杂的

我讲一个很常见的项目轨迹。

一个团队要给内部员工做政策问答。政策文档一共二十份，合起来约 100 页，按官方「二十万 token 约五百页」的比例折算，大约四万 token。团队第一反应是做 RAG：切块、嵌入、建向量库、调检索参数。两个月过去，检索准确率卡在七成上不去，因为很多问题要同时看两三份政策才能答对，切块检索每次只能拿到一部分。

后来有人提议：这些文档加起来没那么大，能不能直接全放进上下文，配合缓存？试了一下，准确率一下子上去了，因为模型能看到全部政策，跨文档的问题也能答。成本因为缓存命中率高，也在接受范围内。

这个故事不是说 RAG 不好。几十万篇知识文章、实时问答，RAG 依然是正确的选择。它想说的是：选检索架构之前，先看语料多大、问题长什么样。有的问题花两个月解决，其实一开始选对架构就不存在。

## 课堂提问

问你一个问题。一个法务团队有一份 80 页的标准合同模板，律师经常问「第 12 条和附件三有没有冲突」这类跨章节的问题。你选哪种检索架构？

全量放进上下文。语料不大，而且问题需要跨章节对照，切块检索很容易只拿到一边。配上 prompt caching，同一份模板反复问，成本也下来了。

再问你一个。一个客服知识库用 RAG，发现用户问「Pro 版怎么退款」，检索回来的经常是基础版的退款说明。两个版本的退款段落写得几乎一样，只是标题不同。怎么改？

这正是切块丢了上下文：段落里没写是哪个版本，版本信息在标题里。加 contextual retrieval，给每个块补上「这段来自 Pro 版退款政策」，再结合关键词检索，版本名这种精确词就能匹配上。

## 老师演示 · 三套语料各选一次

一，一家电商平台的客服知识库，30 万篇文章，每周更新几百篇，用户实时提问，要求两秒内回答。选预建 RAG。加 contextual retrieval，因为很多文章的片段离开标题就看不出说的是哪个产品。兜底：语义加关键词混合检索；相关度低于阈值不硬答，转人工或者引导用户补充信息。

二，一个中型代码库，每天几十次提交，工程师问「这个接口为什么偶尔超时」。选 agentic search。代码变化快，索引追不上；问题要沿着调用链一步步查。兜底：限制最大搜索步数，到上限还没结论就把已查到的线索交给工程师。

三，一份 40 页的公司差旅政策，员工问报销问题。选全量放进上下文，加 prompt caching。不需要兜底到检索层面，但要在 system prompt 里写明：政策里没写的，不要猜，告诉员工去问财务。

## 老师演示 · 为什么代码库那个我没选 RAG

演示里第二个，代码库排查超时问题，我没选 RAG，我展开讲讲我的思路。

我先想象一个工程师自己怎么查这个问题。他会先找到这个接口的入口，看它调用了哪些服务，再一个个点进去看，可能还要看最近的提交记录，看是不是哪次改动引入了问题。这是一条一步步往下追的路，下一步看什么，取决于上一步看到了什么。

RAG 是一次性检索出几个相关片段。它可以帮你找到入口文件，但它不知道接下来该追到哪里。而且代码每天在变，索引一旦落后，检索回来的可能是三天前的版本。

所以我选了 agentic search，让 agent 像工程师一样一步步查。代价是慢、贵，但这个场景对延迟不敏感，查清根因的价值远高于这点成本。这里很多人会卡住，觉得「语料大就用 RAG」。决定架构的不只是语料大小，还有查询是不是需要多步探索。

## 你来做

课程里有 3 套语料。一，一家医院 10 年的药品说明书库，几万份，更新不频繁，医生要快速查用法用量。二，一个团队的事故复盘文档，200 份，工程师要问「过去有没有类似的事故，当时怎么解决的」。三，一个 15 页的产品 FAQ。

每套写：选哪种架构，为什么；如果选了 RAG，contextual retrieval 怎么加、兜底怎么做。

做对的标准：第三套没有去建索引；第一套有 contextual retrieval 和「查不到不硬答」的兜底。

做练习时，三套语料各回答三个问题：多大，多久变一次，用户的问题需要一步找到还是多步追查。三个答案一出来，架构基本就定了。

药品说明书那套，兜底要写得具体：比如检索相关度低于某个水平时，回答「没有找到这个药的说明」，而不是让模型凭印象说剂量。

## 常见坑

三个坑。

第一，默认 RAG。小语料、跨章节问题，全量放进上下文往往更好。

第二，建了索引不管切块丢上下文的问题。检索质量差，先看是不是该加 contextual retrieval。

第三，没有兜底。检索失败时模型硬答，就是幻觉的高发地。

第四个坑，只看检索准确率，不看最终回答。检索回来的东西对了，模型也可能没用好；检索回来的东西不全，模型可能拿常识补上看似合理的答案。评估检索架构，要同时看检索到了什么和最后答了什么。

## 讲解 · 考场上这类题怎么读

检索架构的题，题干一般会交代语料的规模、更新频率和典型问题。你把这三样圈出来就好。

小而稳定、问题跨章节，选全量上下文；大而稳定、问题是单点查询、要快，选预建 RAG；变化快、问题要多步追查，选 agentic search。如果题目问的是已经建好的 RAG 检索质量差，先看是不是切块丢了上下文，答案常常是 contextual retrieval；如果问的是检索失败时怎么办，答案是兜底，不是让模型硬答。

## 小结与小测

三种检索架构：全量上下文、预建 RAG、agentic search。按语料、查询模式、延迟成本来选。选 RAG 就配 contextual retrieval 和兜底。

明天讲连接方式：MCP、直接 API 或 CLI、agent 之间交接，什么时候用哪种。做完小测，今天就到这。

### 小测（匠人练习题，非官方真题）

**Q1.** Lawyers frequently ask cross-section questions about a single 80-page contract template, such as whether clause 12 conflicts with Appendix C. Which retrieval approach fits best?

- A. Chunked RAG with top-3 retrieval.
- B. Place the full template in context, with prompt caching for repeated queries.
- C. Agentic search over the internet.
- D. Fine-tune a model on the template.

答案：B。解析：语料不大、问题跨章节，全量放进上下文让模型看到全貌；配合缓存控制成本。切块检索容易只拿到一边。

**Q2.** A RAG system often fails to retrieve chunks such as "Revenue grew 3% this quarter," because the company name and period appear only in other chunks. What is the most targeted improvement?

- A. Increase the number of retrieved chunks to 50.
- B. Add contextual retrieval: prepend a brief chunk-specific context before embedding and indexing.
- C. Switch to a larger model tier.
- D. Remove keyword search.

答案：B。解析：切块丢失了原本的上下文。contextual retrieval 在建索引时给每块补上来源说明，检索才能匹配上。

**Q3.** Engineers ask why an API in a fast-changing codebase times out intermittently; answering requires following call chains across files. Which approach fits best?

- A. A prebuilt vector index rebuilt monthly.
- B. Agentic search with tools to search, browse, and read files, with a step limit and handoff of findings.
- C. Placing the entire codebase in every prompt.
- D. A static FAQ.

答案：B。解析：代码变化快、问题需要多步探索，用带工具的 agentic search；设步数上限，到上限就交出已有线索。

---

## 今天配套的官方内容

1. **官方 Notebook · Enhancing RAG with Contextual Retrieval**（anthropics/claude-cookbooks，MIT 许可，预留 25 分钟）
   - 看哪里：「Contextual Embeddings」「Contextual BM25: Hybrid Search」「Reranking」
   - 为什么看：一层层加上去，每层都量了效果。选架构时你也该这么问。
   - 放在哪：[`official/claude-cookbooks/capabilities/contextual-embeddings/guide.ipynb`](../official/claude-cookbooks/capabilities/contextual-embeddings/guide.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/capabilities/contextual-embeddings/guide.ipynb>

2. **官方文章 · [Introducing Contextual Retrieval](https://www.anthropic.com/engineering/contextual-retrieval)**（Anthropic 工程博客，预留 10 分钟）
   - 看哪里：「A note on simply using a longer prompt」
   - 为什么看：资料不多时干脆全放进去，官方也支持，这一节讲边界。
   - 打开方式：点链接到官网看，免费

3. **官方文章 · [Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)**（Anthropic 工程博客，预留 10 分钟）
   - 看哪里：「Context retrieval and agentic search」
   - 为什么看：让 agent 自己去找资料，什么时候比建索引划算。
   - 打开方式：点链接到官网看，免费
