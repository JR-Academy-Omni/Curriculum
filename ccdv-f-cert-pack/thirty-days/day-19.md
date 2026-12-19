# Day 19 · 只根据资料回答，找不到就说找不到

- 域：6 Prompt and Context Engineering（15%）· Grounding and Source Citation
- 学完能做到：写出让回答基于资料的三条要求（只用资料不用常识、标出处、给出口）；长文档先摘原话再回答；说清 citations 引用功能的用法和限制；按语料大小、每次用量、更新频率判断整份放进上下文还是先检索，并分开测检索和回答
- 小练习：一份 3 页文档问 5 个问题，其中 2 个资料里没有；去掉「找不到就说」再问一次对比
- 时长：约 21 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

域 6 最后一天。回答到底靠不靠谱，有没有出处，产品经理在乎，法务更在乎。

假如公司的差旅报销助手，被问到「出差的洗衣费能报吗」。它答得很具体：出差超过七天可以报，凭小票。同事放心地把三件大衣送去干洗，回来一交单，财务把制度翻了个遍，没有这一条。助手没出故障，它只是回答了一个它没有依据的问题。

### 今天做完你手里会有什么

一份自己的问答 prompt，和一组对比：同样五个问题，有出口和没有出口，回答差在哪。

---

## 讲解 · 它为什么敢答

你交给它的任务是回答问题，它拿到问题就想把这件事做好。问住宿标准，它翻到第四条照着答。问洗衣费，它把三页制度翻遍也找不到，可它的脑子里装着无数家公司的差旅规定，口气和你们的制度一模一样。它顺手拿来，拼成一句完整又肯定的话。这句话没有来源，叫幻觉（hallucination）。

换更强的模型会少编一些，同样不会归零。官方的说法是：这些办法能大幅降低幻觉，不能完全消除，要紧的结论还要核对。

## 讲解 · 三条要求

明确要求：只根据提供的资料回答，并且官方建议写明不要用你自己的常识。只写「只根据资料」，口气会收敛，常识仍可能从缝里漏进来。

要求标出处：每个结论对应哪一条。有出处才核对得了，指不回去的那句，就是它补的。

给出口：资料里没有，就说找不到。最容易漏的是这一条。没人告诉过它可以不答，它就一定要交出一个答案。

### 出口怎么写才好用

写成「尽量回答，实在不行再说找不到」，它会先尽量，把一般情况讲完才补一句制度没规定。写成「不确定就别回答」，管得太宽，有答案的也会犹豫。好用的写法有三件事：没有就只说固定的一句，不添别的；告诉人去问谁；固定的句子还方便你的代码统计它说了多少次找不到。

---

## 讲解 · 长文档先摘原话

资料很长（官方说的是超过 20k token）时，先让模型逐字抽出和问题相关的原句并编号，找不到就写 No relevant quotes found.；再让它只根据这些原句回答。长文档放在 prompt 上方，问题放在最后。

答完还可以反查：让它给每个说法找一句支持的原话，找不到的删掉，原处留一对空括号 []。

这两招降低编造，不保证零错。资料只有几页时直接要求标出处就够。

## 讲解 · API 的引用功能（citations）

在 document 块上设置 citations.enabled 为 true。同一个请求里，每份资料要么都开，要么都不开。

回答会拆成多个 text 块，每块带 citations。引用的位置由 API 从你给的文档里取出：纯文本给字符位置（从 0 数），PDF 给页码（从 1 数），自定义内容给内容块的序号（从 0 数）。比起让模型自己写「见第四条」，位置一定指得回你给的文档，cited_text 也不计入输出 token。

两个限制：引用不能和结构化输出（output_config.format）同开，同一个请求里带上两样，API 返回 400。要每个字段都有出处，就让模型每个字段一行，再由你的代码解析。另外，有引用不等于结论对，那句原话是否支持结论，还得有人看。

---

## 讲解 · 检索与整份放进去

### 检索是什么

先按问题找出几段，再连同来源交给模型。最短的路：切段，建索引，按问题取几段，交给模型。交的格式常用两种：search_result 块（必填 source、title、content，可放在工具结果或用户消息里），或把每一段放进一个纯文本 document。两种都要明确打开 citations，同一个请求里设置统一。

### 四个维度

语料大小：小的整份放得下，大的放不下或太贵，要检索。

每次用到多少：大部分都用得上，整份放；只用一小块，检索。

更新频率：不常变的整份放，配合缓存划算（第 15 天细讲）；天天变，检索更合适。

风险：整份放，成本和延迟随长度上升；检索，该找的段落可能没找到。

### 先走简单的路

整份放进去，没有切段、索引、取几段这些环节，出了问题只查 prompt。资料只有几页，先走这条路。资料大、每次只用一点，才值得检索。有一种混合做法：通用的、常用的整份放，长尾的细则去检索。它要维护两套机制，所以先试整份放，试出问题再挪。

### 检索新添的毛病

该找到的段落没找到，模型要么说找不到，要么答错，而且它的回答可能看起来很老实。所以要分开测：先看取回的段落对不对，再看拿着段落答得对不对（第 24、25 天细讲）。

---

## 课堂提问

### 你先想一想

一个产品问答机器人，资料是一份二十页的产品手册，每季度更新一次，几乎每个问题都可能涉及手册的不同部分。团队打算先搭一个向量检索。你会怎么建议？

### 讲一讲

二十页、几乎每次都用得到、一季度才更新一次，三个维度都指向整份放进上下文，再加缓存。检索在这里只会多一个「检索漏了」的风险。

---

## 老师演示

### 我问五个问题

三页的差旅报销制度。prompt：只根据下面的制度回答，不要用别处的常识；每个结论标出条款号；制度里没有的，回答「制度里找不到这一条，请咨询财务」。

五个问题，三个有答案：住宿标准、报销时限、发票要求。两个没有：能不能带家属、能不能报销洗衣费。有出口的版本，三个标了条款，两个说找不到。把出口那一条删掉再问，洗衣费那个会答成「一般情况下可以报」，听着合理，制度里一个字都没有。它没有恶意，只是太想帮忙。

---

## 动手

准备一份三页左右的文档，最好是你工作里的真资料。写一个问答 prompt：只根据资料、不用常识、标出处、找不到就说固定的一句并告诉人去问谁。问五个问题，其中两个文档里没有答案。再去掉出口那一条，问那两个，把两次的回答并排放着。

做对的标准：有出口的版本，两个问题都老实说了找不到；没有出口的版本，你能指出哪句话是它补出来的。

---

## 常见错误

只写「只根据资料」，不给出口，也不禁止用常识。

不要求标出处，或者看到有条款号就放心。条款号要翻回去看，那一条写的是不是这个意思。

资料不多也先搭检索，多了一个会出错的环节。

换成检索以后，只看回答对不对，不看取回的段落对不对。

---

## 小结

要它只根据资料、不用常识，每个结论标出处，找不到就说固定的一句话。

长文档先摘原话再回答；引用功能给出指得回文档的位置，原句是否支持结论仍要看。

资料少、常用、少变，整份放进去加缓存；资料多、每次只用一点，才去检索，并把检索和回答分开测。

域 6 讲完了。明天进入域 8，工具。模型怎么选工具，全看你怎么描述它。

---

## 小测

**Q1.** A policy assistant is asked about an allowance its policy never mentions. It answers confidently with a rule that sounds official. What best explains this?

- A. The policy was too long to read, so it guessed at the part it could not see.
- B. The model misleads users on purpose whenever a question is hard to answer.
- C. It tries to be helpful and fills the gap with plausible rules from its general knowledge.
- D. Hallucinations only appear when the temperature is set too high, so lowering it removes them.

答案：C。解析：它的任务是回答，制度里缺的那块，就拿别家常见的规定补上。听着像真的，其实是它的常识，不是你的制度。

**Q2.** A 200-page handbook is pasted into a prompt and staff ask detailed questions about it. Which instruction best reduces invented answers?

- A. First copy out the relevant sentences word for word, then answer from those only.
- B. Summarize the whole handbook first, then answer the question from that summary alone.
- C. Answer as briefly as possible, because a shorter answer leaves less room for errors.
- D. Answer from what you recall, then look at the handbook only if the answer seems doubtful.

答案：A。解析：先抄原句，逼它先在手册里真的找到东西，再下结论。找不到原句的问题，在第一步就露馅了。

**Q3.** A developer enables citations on a plain text document. What does each citation in the response point to?

- A. A page number range, counted from 1.
- B. The index of a content block in the list the developer supplied.
- C. A URL from which the document can be downloaded again.
- D. A range of character positions in the text, counted from 0.

答案：D。解析：纯文本给字符位置，从 0 数起。页码是 PDF 的做法，块序号是自定义内容的做法。

**Q4.** A team moves from full-document context to retrieval. Which new failure should they test for?

- A. The manual no longer fits in the context window.
- B. The needed passage is never retrieved.
- C. The cache expires after a few minutes.
- D. The answer uses too many sections of the full manual at once.

答案：B。解析：检索漏了关键的一段，模型就答不出，或者答错。所以要先单独看取回的段落对不对。

**Q5.** A developer turns on API citations and structured outputs in the same request. What happens?

- A. The API returns a 400 error.
- B. Citations are added to the JSON as extra fields automatically.
- C. The schema is ignored.
- D. The request costs half as much.

答案：A。解析：这两个功能不能一起用，会返回 400。要每个字段都有出处，就让它一个字段写一行，再由你的代码解析。

---

## 今天配套的官方内容

1. **官方 Notebook · Citations**（anthropics/claude-cookbooks，MIT 许可，预留 15 分钟）
   - 看哪里：「Document Types」
   - 为什么看：看返回里的出处怎么标，「只根据资料回答」才有据可查。
   - 放在哪：[`official/claude-cookbooks/misc/using_citations.ipynb`](../official/claude-cookbooks/misc/using_citations.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/misc/using_citations.ipynb>

2. **官方文档 · [Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Basic hallucination minimization strategies」
   - 为什么看：允许它说「不知道」、先引原文再回答，都在这几条里。
   - 打开方式：点链接到官网看，免费
