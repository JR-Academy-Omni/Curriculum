# Day 12 · 检索先找得对，再谈生成

| 项 | 内容 |
|---|---|
| 阶段 | 第 11–15 天 · 变更、检索和看得见 |
| 考纲 | 域 2 Production Integration, Reliability, and Knowledge Grounding（20%）· 考点 2.4 Retrieval and Knowledge Grounding at Scale |
| 学完能做到 | 管住检索质量、新鲜度、权限过滤、引用和拒答；资料不足时说出不确定；RAG 和 agent 式搜索怎么选；坏回答按阶段定位 |
| 今天的小练习 | 五个坏回答，每个归到召回、排序、生成、新鲜度、权限中的一段，写出怎么确认 |
| 讲课时长 | 约 15 分钟 |
| 老师 | 小飞老师 |
| 底稿 | public/outline.json L09（2.4 部分） |

## 旁白剧本

### 开场 · welcome

**welcome-01 · 接上昨天**
昨天讲变更管理，我说行为由四样东西决定：提示词、模型、工具定义、检索内容。前三样你能在仓库里看到、在评审里过一遍。第四样不一样，它是活的。文档每天在更新，政策在改，有人上传了新版本，也有人删了旧文件。所以今天专门讲这一样，也就是检索。

**welcome-02 · 今天做完手里有什么**
今天结束的时候，你手里会有一张自己填好的「坏回答定位表」。五个坏回答，每个都要你判断：问题出在哪一段，召回、排序、生成、新鲜度还是权限，再写出你怎么确认。这张表是排查检索问题的基本功，考试里也经常考。放心，我们先把四个管理点和一张对照表讲清楚，再动手。

### 讲解 · idea — 先保证找得对，再谈生成

**idea-01 · 知识溯源要解决什么**
先说一个词：知识溯源，英文是 grounding。意思是让回答建立在你提供的资料上，并且能指回出处。说白了，就是模型说的每一句话，都能让人问一句「这话哪儿来的」，然后你能指给他看。

规模上去之后，问题集中在四个地方：检索质量、新鲜度、权限、引用和拒答。咱们逐个看。

**idea-02 · 检索质量：单独评估**
检索质量是第一关。生成得再漂亮，喂进去的片段不对，答案就不对。所以检索要单独评估，不能只看最后的回答。怎么评？准备一批问题，每个问题标好哪几份文档是相关的，然后测召回率和排序质量。常用的改进手段有三样：混合检索，也就是关键词加向量一起用；重排序；还有合理的切分。

切分这里有个坑。假设知识库里有一句话：「该比例自 2025 年起上调。」你把它单独切成一个片段，脱离原文，谁都看不懂，哪个比例？所以可以在索引时，给每个片段补一句它在原文里的位置和主题，再做嵌入。比如补成「这是退款政策第 3 节，讲手续费比例」，这样检索的时候，这个片段才找得到。

你可能会想，检索评估听上去很重，是不是得搭一整套平台？不用。先从二三十个真实问题开始就行：每个问题旁边写上，答案应该在哪一两份文档里。跑一遍检索，看这些文档有没有出现在前几条里。就这么一张小表，已经能告诉你，换了切分方式、加了重排序以后，到底是变好了还是变差了。没有这张表，每次改动都只能凭感觉，改完谁也说不清。

**idea-03 · 新鲜度和权限**
第二个是新鲜度。文档更新了，索引没跟上，模型就会底气十足地引用旧政策。你们的工单助手如果引用了上个季度的退款期限，客户按它去操作，出了问题是你们负责。所以索引要有更新管线和监控：每个文档记录最后同步时间，同步失败要告警，被删除的文档要清理。片段还要带版本或生效日期，两份资料冲突的时候，让模型知道哪个新。

第三个是权限，这是考试最爱出题的地方。规矩只有一条：检索必须在查询时按提问者的权限过滤。不能先把所有文档都检索出来，再在提示词里写一句「不要提到用户无权看的内容」。那不是访问控制，模型看到了，就有可能说出来。多租户的情况下，索引或命名空间按租户隔离。想象一下，你们的内部 HR 知识库助手，工程师问了一句话，结果回答里出现了薪酬调整的内容，那就是权限过滤没做在检索这一步。

多说一句：权限过滤做在检索这一步，还有个好处，出了问题好查。你只要看那次检索请求带没带权限条件、返回的文档里有没有不该出现的 ID，两分钟就能定位。要是把权限寄托在提示词上，你连「模型到底是看到了还是没看到」都说不清，事故复盘的时候只能写「模型没听话」，这种结论没法改进任何东西。

**idea-04 · 引用、拒答和说出不确定**
第四个是引用和拒答。要求回答带出处，并且允许模型在资料里没有答案的时候，直接说没有。Claude 的引用功能，可以让回答里的每个说法指回文档的具体位置。用户能核对，你也能做自动检查。提示词里明确写：只根据提供的资料回答，资料没提到的，就说没提到。

还有一种情况更微妙：把握不大。资料只覆盖了问题的一部分，几份资料互相矛盾，检索分数都很低。这些时候，回答要带上不确定的说明，系统也可以据此转人工或者追问。一个永远语气笃定的助手，用户没法分辨哪句该去核对，那反而更危险。

### 讲解 · steps — RAG 还是 agent 式搜索，以及怎么定位

**steps-01 · 两种检索方式怎么选**
先说选型。传统检索增强，也叫 RAG，是先检索一次，把结果塞进上下文，再生成。延迟和成本都低，也可预测。适合问题明确、一次检索就能找到答案的场景。主要风险是：第一次没检索到，就没有补救了。

agent 式搜索不一样，模型自己决定搜什么，看了结果再决定要不要接着搜。适合要跨多个来源拼答案，或者第一次搜的词不一定对的任务。代价是延迟高、成本高、不固定，而且轮数可能失控，所以需要预算上限。多数客服和知识库问答，用前者就够了。研究类、排查类的任务，才值得用后者。

**steps-02 · 坏回答怎么定位**
回答错了，别一上来就改提示词。先分清是哪一段的问题。底稿里有一张五行的对照表，我给你讲一遍。

文档根本没被检索到，是召回的问题，看检索结果的前 N 条里有没有它。检索到了但排在很后面，没进上下文，是排序或者截取数量的问题，看它的排名和你取了前几条。进了上下文但模型没用，或者用错了，是生成的问题，看提示词，看片段是不是自相矛盾，看上下文是不是太长。答案引用的是旧内容，是新鲜度的问题，查这个片段的同步时间。答案里出现了提问者不该看到的内容，是权限过滤的问题，查检索请求带没带权限条件。

**steps-03 · 追踪里要记什么**
这张表有个前提：你得有数据可查。追踪里要把检索这一步完整记下来：查询词、返回的文档 ID 和分数、最终放进上下文的是哪几条。没有这些，上面这张表一行也查不了。这一点连着明天的内容，我们明天就讲埋点，今天先记住，检索这一步，必须进 trace。

### 课堂提问 · check

**check-01 · 考考你**
来一道题。你们的内部 HR 知识库助手，一位普通工程师问了一个关于休假的问题。结果回答里夹着一段，是某位高管的薪酬调整细节。团队一查，那份薪酬文档确实在被检索的结果里。现在要定位责任在哪一段，并修掉。你来选。

> **Question.** An internal HR assistant retrieves documents for every question from one shared index, then the prompt tells the model: "Do not mention anything the user is not allowed to see." An engineer asks about leave policy and the answer includes compensation details from a restricted document. What is the best fix?
> A. Apply the asker's permissions as a filter at query time, so restricted documents are never retrieved for that user
> B. Make the instruction in the prompt longer and more emphatic
> C. Add an audit log entry after each answer so that leaks can be found later
> D. Lower the number of retrieved chunks so that fewer documents reach the model

**check-02 · 揭晓**
答案是 A。问题出在权限过滤没做在检索这一步。受限文档本来就不该出现在这个人的检索结果里，只要它进了上下文，就不能指望模型守口如瓶。

B 是加大力度，提示词写得再强硬，它也不是访问控制，模型照样看得到那份文档。C 是事后补救，你确实能在事后发现泄露了，可泄露已经发生了。D 是没对准约束，少取几条只是降低了碰到的概率，受限文档依然可能排在前面进来。对准约束的做法，就是 A：查询时按提问者的权限过滤，必要的话多租户按租户隔离索引。

### 老师演示 · demo

**demo-01 · 看一条检索记录，把五段排查走一遍**
我拿一条记录给你演示怎么走这张表。场景：工单助手被客户问「企业版退款期限是多少天」，回答说 14 天。可是客服发现，政策里写的是 30 天。下面的数字是我设定的假设。

先翻 trace 里的检索那一步。查询词是「企业版退款期限」。返回的前 5 条里，有一条文档 ID 叫 refund-policy-v2，分数 0.81，排第二。再往下看，这条片段的最后同步时间，是半年前。

问题一，正确的文档有没有被检索到？有，在前 5 条。所以不是召回问题。问题二，有没有排得太靠后？排第二，也进了上下文，不是排序问题。问题三，片段进了上下文，模型有没有用错？模型引用的就是这条，说明它用了，但引用的内容是 14 天。再查这个片段的同步时间，半年前。而政策最近一次改版，是上个月，新政策把期限改成了 30 天。所以问题落在新鲜度：索引里还是旧版本。

怎么修？不是改提示词。是修更新管线：让文档改版后能触发重新同步，同步失败要告警，旧版本要清理，片段要带生效日期。你看，如果没有那条检索记录，你很可能去给模型加一句「请仔细核对期限」，结果一点用都没有。

再往下想一步：这次修好了，下次怎么不再犯？可以把「退款期限」这个问题连同正确答案 30 天，加进检索评估的那张小表里。以后任何人动了索引、动了切分、动了更新管线，这条都会跑一遍。一次坏回答，变成一条永久的检查，这就是今天这张定位表最值钱的用法。我们第 17 天讲事故复盘时，还会回到这个思路。

```text
trace 检索步骤：
  query: "企业版退款期限"
  returned: [doc-A 0.84, refund-policy-v2 0.81, doc-C 0.70, doc-D 0.66, doc-E 0.61]
  placed_in_context: [doc-A, refund-policy-v2, doc-C]
  refund-policy-v2.last_synced: 约 6 个月前
  线上政策最近改版: 上个月（期限 14 天 → 30 天）
→ 召回没问题，排序没问题，生成用了它；错在新鲜度
```

### 你来做 · practice

**practice-01 · 五个坏回答，各归一段**
轮到你了。下面五个坏回答，每个都要归到召回、排序、生成、新鲜度、权限中的一段，然后写出你怎么确认。别只写结论，「怎么确认」才是考试里要你选的东西。

> **任务**：把下面五个坏回答各归到一段，并写出确认方法。
> 1. 客户问的是产品 X 的保修条款，回答完全没提 X，检索结果前 10 条里都没有保修文档。
> 2. 保修文档在检索结果第 14 位，系统只取前 5 条放进上下文，回答漏了保修条款。
> 3. 保修条款和售后条款都进了上下文，两个片段说法不同，模型只引用了不适用的那条。
> 4. 回答引用了去年的保修期限，政策今年已经改了。
> 5. 一位租户 A 的客服，在回答里看到了租户 B 的内部流程说明。
> **交付**：一张五行的表：现象、归属的一段、怎么确认、第一步修什么。
> **检查**：
> - [ ] 五个现象各自只归一段，没有写「都有可能」
> - [ ] 「怎么确认」写的是具体能查的东西，比如排名、同步时间、权限条件，而不是「看看提示词」
> - [ ] 第 3 条里写了片段是不是自相矛盾、是否带了版本或生效日期
> - [ ] 第 5 条里写了检索请求带不带权限条件，以及索引是不是按租户隔离

**practice-02 · 给检索这一步列 trace 字段**
接着花五分钟，给工单助手检索这一步列 trace 字段。至少要能支撑上面五行表里的每一次确认：查询词、返回的文档 ID 和分数、放进上下文的是哪几条、每个片段的同步时间、权限条件。列完检查一遍：如果少了某个字段，上表里哪一行就没法查了？

> **任务**：列出检索步骤必须记录的字段，并标出每个字段对应上表的哪一种确认。
> **交付**：一张字段表，每行：字段、用来确认哪一段。
> **检查**：
> - [ ] 能区分「没检索到」和「检索到但没放进上下文」
> - [ ] 能确认片段同步时间
> - [ ] 能确认检索请求是否带了权限条件

### 常见的坑 · verify

**verify-01 · 一出问题就改提示词**
这里很多人会卡住。回答错了，直觉是在提示词里加一句「请务必准确」。可如果问题出在召回，文档根本没进来，模型再努力也没有材料可用。先查检索记录，再决定改哪里。

**verify-02 · 把权限交给模型**
「请不要提到用户无权看的内容」，这句话看着挺像回事，其实一点保障都没有。权限要在查询时过滤，受限文档不进上下文，才算访问控制。考试里碰到这种选项，基本是干扰项。

**verify-03 · 永远笃定的助手**
为了让回答「看起来专业」，提示词写成无论如何都给出明确答案。资料不够的时候，它就会编。允许模型说「资料里没提到」，是在保护用户，也是在保护你。

### 小结 · wrap

**wrap-01 · 今天就记住这几句**
检索要单独评估，召回率和排序质量都要测。索引要有更新管线，片段带版本或生效日期，冲突时让模型知道哪个新。权限在查询时按提问者过滤，不是靠提示词。回答带出处，资料里没有就说没有，把握不大要说出来。RAG 适合问题明确的场景，agent 式搜索适合要跨来源拼答案的任务，但它要有预算上限。坏回答先定位到哪一段，再动手修，而定位靠的是 trace 里完整的检索记录。

**wrap-02 · 明天见**
明天我们进入新的一块：可观测性。第一个问题是，请求返回 200，就代表答对了吗？当然不是。明天讲每次模型调用、每次工具调用要记哪些字段，一条 trace 怎么把整个任务串起来，还有日志里什么能记、什么不能记。你今天列的那张检索字段表，明天会直接用上。

## 课后小测

**Q1.** A support assistant answers from a knowledge base. When the knowledge base has no information about a customer's question, the assistant keeps giving a confident answer. Which change best addresses this?
A. Instruct the model to answer only from the provided material and to say clearly when the material does not cover the question, and ask for citations
B. Tell the model to always sound confident so that customers trust the reply
C. Increase the number of retrieved chunks to the maximum
D. Remove citations to make the answer shorter

- Answer: A
- Explanation: Grounding means answers rest on provided material and can point back to it, and the model must be allowed to say there is no answer. Sounding confident encourages invention, retrieving more does not create missing information, and removing citations makes answers harder to verify.
- 解析：知识溯源要求回答建立在提供的资料上并能指回出处，同时允许模型在资料没有答案时直接说没有。要求永远笃定会鼓励编造；多取片段补不出不存在的信息；去掉引用让回答更难核对。

**Q2.** A user asks about the warranty for a product. The correct warranty document ranks 14th in retrieval, and the system places only the top 5 chunks into the context. The answer misses the warranty terms. Which stage is most likely at fault?
A. Generation, because the model ignored the document
B. Recall, because the document was never retrieved
C. Ranking or the number of chunks taken, because the document was retrieved but did not reach the context
D. Permission filtering, because the user may not see the document

- Answer: C
- Explanation: The document appears in the retrieval results, so recall worked. It sits at rank 14 and only the top 5 are used, so the problem is ranking or the cut-off. The model never saw the document, which rules out generation, and nothing indicates a permission issue.
- 解析：文档出现在检索结果里，说明召回没问题；它排第 14 而只取前 5 条，问题在排序或截取数量。模型根本没看到这份文档，不是生成问题，也没有任何权限问题的迹象。

**Q3.** Which task is the best fit for agent-style search rather than a single retrieval step?
A. Answering "How many days do I have to request a refund?" from one policy page
B. Investigating a customer complaint by combining information from several systems, where the first search term may not be the right one
C. Looking up a product price from a single catalogue entry
D. Returning a fixed opening-hours message

- Answer: B
- Explanation: Agent-style search lets the model decide what to search and search again after reading results, which suits tasks that span several sources. The other tasks have clear questions answered by one retrieval, where single-step retrieval is cheaper and more predictable.
- 解析：agent 式搜索让模型自己决定搜什么、看完结果再搜，适合要跨多个来源拼答案的任务。其他三个问题明确，一次检索就能回答，单次检索更便宜、更可预测。

---

## 今天配套的官方内容

1. **官方 Notebook · Enhancing RAG with Contextual Retrieval**（anthropics/claude-cookbooks，MIT 许可，预留 20 分钟）
   - 看哪里：「Contextual BM25: Hybrid Search」「Reranking」
   - 为什么看：召回一步步变好，每一步都有评测数字。先看结果，再决定值不值得加。
   - 放在哪：[`official/claude-cookbooks/capabilities/contextual-embeddings/guide.ipynb`](../official/claude-cookbooks/capabilities/contextual-embeddings/guide.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/capabilities/contextual-embeddings/guide.ipynb>

2. **官方文章 · [Introducing Contextual Retrieval](https://www.anthropic.com/engineering/contextual-retrieval)**（Anthropic 工程博客，预留 10 分钟）
   - 看哪里：「Performance improvements」
   - 为什么看：没时间跑代码，就看这一节的对比。
   - 打开方式：点链接到官网看，免费
