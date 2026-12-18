# Day 19 · 只根据资料回答，找不到就说找不到

- 域：6 Prompt and Context Engineering（15%）· Grounding and Source Citation
- 学完能做到：写出 grounding 三件事（只用资料、标出处、给出口）；按语料大小、使用比例、更新频率判断整份放进上下文还是先检索
- 小练习：一份 3 页文档问 5 个问题，其中 2 个资料里没有；去掉「找不到就说」再问一次对比
- 时长：约 15 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

域 6 最后一天。今天讲的东西，你的产品经理一定在乎，法务更在乎：回答到底靠不靠谱，有没有出处。

想象一下：公司内部的 HR 问答机器人，员工问「试用期能不能请年假」。它回答得头头是道，可是你们公司的制度里根本没写这一条。员工信了，去请了，被打回来。这种事，一次就够让一个项目失去信任。

### 今天做完你手里会有什么

一组对比：同样五个问题，有「找不到就说找不到」和没有这句话，回答差在哪。

---

## 讲解 · grounding 三件事

### 一半在 prompt，一半在结构

要让回答可靠地基于文档，prompt 和结构各做一半。三件事。

明确要求：只根据提供的文档回答。

要求标出来源：每个结论对应哪份文档的哪一段。可以用 API 的引用功能，让模型返回能核对的原文位置。

给一个出口：文档里没有答案的时候，回答「资料里找不到」。

### 最容易漏的是第三件

不给出口，模型会倾向于补一个听起来合理的答案。

这不是模型故意骗你。你让它回答，它就尽力回答。你没告诉它「可以不回答」，它就不知道这是一个选项。

这里很多人会卡住：他们写了「只根据文档回答」，觉得够了。可只要没写「找不到就说找不到」，遇到文档里没有的问题，它还是可能用常识补上。

---

## 讲解 · 整份放进去，还是先检索

### 四个维度

语料大小：小的，整份放得下；大的，放不下或者太贵，要检索。

每次用到多少：大部分都可能用到，整份放；只用到一小部分，检索。

更新频率：不常变的，整份放，配合缓存很划算；经常变的，检索更合适。

风险：整份放，成本和延迟随长度上升；检索，检索漏了关键段落，模型就答不出或者答错。

### 先走简单的路

资料少、每次都用得上，整份放进去加缓存，是最简单也最不容易错的做法。资料多、每次只用一小部分，才值得建检索。

别一上来就搭检索。一份三十页的员工手册，整份放进去加缓存，可能比你花两周搭的检索系统还准。

---

## 课堂提问

### 你先想一想

一个产品问答机器人，资料是一份二十页的产品手册，每季度更新一次，几乎每个问题都可能涉及手册的不同部分。团队打算先搭一个向量检索。

你会怎么建议？

### 讲一讲

二十页、几乎每次都可能用到、一季度才更新一次。三个维度都指向整份放进上下文，再加缓存。检索在这里是增加复杂度，还多了一个「检索漏了」的风险。

等哪天资料变成几千页、每个问题只用到其中一两段，再考虑检索。

---

## 老师演示

### 我问五个问题

我准备一份三页的差旅报销制度。写一个 prompt：只根据下面的制度回答；每个回答后面标出依据的条款编号；制度里没有的，回答「制度里找不到这一条，请咨询财务」。

问五个问题。三个制度里有：住宿标准、报销时限、发票要求。两个没有：出差能不能带家属、能不能报销洗衣费。

结果：三个有答案的，都标了条款。两个没有的，都说「制度里找不到」。

然后我把最后那句出口删掉，再问那两个。「能不能报销洗衣费」，它回答：「一般情况下，连续出差超过一定天数的洗衣费可以报销，具体以公司规定为准。」听着很合理，对吧？可我们的制度里一个字都没有。

这就是没有出口的样子。它没有恶意，它只是在尽力帮忙。

---

## 动手

### 做你的对比

准备一份三页左右的文档，最好是你工作里的真资料。写一个问答 prompt：只根据文档、标出处、找不到就说找不到。问五个问题，其中两个文档里没有答案。

然后去掉「找不到就说」这一句，再问那两个。把两次的回答并排放着。

看到什么算做对？有出口的版本，两个问题都老实说了找不到；没有出口的版本，你能指出哪句话是它补出来的。

---

## 常见错误

### 这里很多人会卡住

第一个，只写「只根据文档回答」，不给出口。

第二个，不要求标出处。没有出处，你没法核对它到底是不是从文档里来的。

第三个，资料不多也先搭检索。多了一个会出错的环节，还不一定更准。

---

## 小结

### 今天带走三句话

grounding 三件事：只根据资料、标出处、找不到就说找不到。

不给出口，模型会补一个听着合理的答案。

资料少、常用、少变，整份放进去加缓存；资料多、只用一小部分、常变，才建检索。

域 6 讲完了。明天进入域 8，工具。模型怎么选工具，全看你怎么描述它。

---

## 小测

**Q1.** An internal HR assistant is told to "answer only from the policy documents." When asked about something the policies do not cover, it gives a plausible answer based on general practice. What change addresses this most directly?

- A. Use a larger model.
- B. Lower the temperature.
- C. Tell the assistant that if the documents do not contain the answer, it should say so, and require a citation for each claim.
- D. Add more policy documents.

答案：C。解析：没有「找不到就说找不到」的出口，模型倾向于补一个合理的答案。加上出口并要求标出处，回答才可核对。

**Q2.** A product Q&A bot uses a 20-page manual that is updated quarterly, and almost any part of it may be relevant to a question. What is the simplest reliable approach?

- A. Build a vector retrieval pipeline.
- B. Fine-tune a model on the manual.
- C. Put the whole manual in the context and cache it.
- D. Ask users to quote the relevant section.

答案：C。解析：资料少、常用、少变，整份放进上下文加缓存最简单也最不容易错。检索会多一个「漏掉关键段落」的风险。

**Q3.** When is retrieving relevant passages a better choice than placing the full corpus in context?

- A. When the corpus is small and rarely changes.
- B. When every question needs most of the corpus.
- C. When the corpus is large and each question uses only a small part of it.
- D. When the cache hit rate is high.

答案：C。解析：语料大、每次只用到一小部分时，检索才划算。小而常用的语料整份放进上下文更简单。

---

## 今天配套的官方内容

1. **官方 Notebook · Citations**（anthropics/claude-cookbooks，MIT 许可，预留 15 分钟）
   - 看哪里：「Document Types」
   - 为什么看：看返回里的出处怎么标，“只根据资料回答”才有据可查。
   - 放在哪：[`official/claude-cookbooks/misc/using_citations.ipynb`](../official/claude-cookbooks/misc/using_citations.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/misc/using_citations.ipynb>

2. **官方文档 · [Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Basic hallucination minimization strategies」
   - 为什么看：允许它说“不知道”、先引原文再回答，都在这几条里。
   - 打开方式：点链接到官网看，免费
