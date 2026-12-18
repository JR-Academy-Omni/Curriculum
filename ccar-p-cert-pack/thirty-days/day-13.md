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

为什么有意思？因为这两年「做 AI 应用就是做 RAG」几乎成了默认答案。很多团队不管三七二十一，先切块、建向量库。可 P 的考纲专门写了：要在预建 RAG、agentic search、全量放进上下文之间选。也就是说，RAG 不是默认答案，它是三个选项之一。

今天我们把三个选项摆出来，看看什么时候选哪个。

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

## 课堂提问

问你一个问题。一个法务团队有一份 80 页的标准合同模板，律师经常问「第 12 条和附件三有没有冲突」这类跨章节的问题。你选哪种检索架构？

全量放进上下文。语料不大，而且问题需要跨章节对照，切块检索很容易只拿到一边。配上 prompt caching，同一份模板反复问，成本也下来了。

## 老师演示 · 三套语料各选一次

一，一家电商平台的客服知识库，30 万篇文章，每周更新几百篇，用户实时提问，要求两秒内回答。选预建 RAG。加 contextual retrieval，因为很多文章的片段离开标题就看不出说的是哪个产品。兜底：语义加关键词混合检索；相关度低于阈值不硬答，转人工或者引导用户补充信息。

二，一个中型代码库，每天几十次提交，工程师问「这个接口为什么偶尔超时」。选 agentic search。代码变化快，索引追不上；问题要沿着调用链一步步查。兜底：限制最大搜索步数，到上限还没结论就把已查到的线索交给工程师。

三，一份 40 页的公司差旅政策，员工问报销问题。选全量放进上下文，加 prompt caching。不需要兜底到检索层面，但要在 system prompt 里写明：政策里没写的，不要猜，告诉员工去问财务。

## 你来做

课程里有 3 套语料。一，一家医院 10 年的药品说明书库，几万份，更新不频繁，医生要快速查用法用量。二，一个团队的事故复盘文档，200 份，工程师要问「过去有没有类似的事故，当时怎么解决的」。三，一个 15 页的产品 FAQ。

每套写：选哪种架构，为什么；如果选了 RAG，contextual retrieval 怎么加、兜底怎么做。

做对的标准：第三套没有去建索引；第一套有 contextual retrieval 和「查不到不硬答」的兜底。

## 常见坑

三个坑。

第一，默认 RAG。小语料、跨章节问题，全量放进上下文往往更好。

第二，建了索引不管切块丢上下文的问题。检索质量差，先看是不是该加 contextual retrieval。

第三，没有兜底。检索失败时模型硬答，就是幻觉的高发地。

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
