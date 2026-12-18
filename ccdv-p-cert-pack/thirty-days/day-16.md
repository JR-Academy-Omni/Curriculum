# Day 16 · 一切返回 200，结果悄悄变差

| 项 | 内容 |
|---|---|
| 阶段 | 第 16–20 天 · 出事怎么查，质量怎么量 |
| 考纲 | 域 4 Advanced Debugging and Incident Response（10%）· 考点 4.1 Complex Failure Diagnosis |
| 学完能做到 | 在输入、提示词、上下文、检索、工具、模型、平台、下游八层里定位；诊断五步；把拒绝当一类故障查；认出五种经典复合故障 |
| 今天的小练习 | 三段故障描述，各写出根因在哪一层、第一步做哪个对照实验 |
| 讲课时长 | 约 15 分钟 |
| 老师 | 小飞老师 |
| 底稿 | public/outline.json L11（4.1 Complex Failure Diagnosis） |

## 旁白剧本

### 开场 · welcome

**welcome-01 · 接上昨天**
前几天我们一直在讲怎么把东西装进生产：埋点、trace、聚合。昨天看的是几百万条 trace 怎么读，核心就一句话，先聚合，再下钻。今天换一个角度，不看数据长什么样，看数据出了问题怎么办。欢迎来到域 4 Advanced Debugging and Incident Response，官方权重 10%，一共两个考点，今天讲第一个，明天讲第二个。

**welcome-02 · 今天做完手里有什么**
今天结束的时候，你手里会有一张八层的定位表，一套五步的诊断顺序，还有五种复合故障的脸谱。最后的小练习，我会给你三段故障描述，你要写下每一段的根因在哪一层，第一步做哪个对照实验。别紧张，这类题考的不是你记得多少名词，是你顺着线索往上游找的那个习惯。

### 讲解 · idea — LLM 系统是怎么坏的

**idea-01 · 传统服务会喊，LLM 系统会装没事**
传统服务坏了，通常会喊。五百错误，超时，进程退出，告警一响你就知道了。LLM 系统更常见的坏法是另一种：所有请求都返回 200，日志干干净净，可是结果悄悄变差了。回复少了一截，引用的政策是旧版，客户觉得答非所问。没有一个红色的指标告诉你出事了。

这就是为什么这个考点叫 Complex Failure Diagnosis。复杂不在于技术多难，在于线索很散，而且原因常常不止一个，叠在一起。

**idea-02 · 八层，先有地图再找人**
底稿里把可能出问题的地方分成八层。我一层一层讲，你边听边想一想自己手上的系统。

第一层是输入。用户输入的分布变了：新开了一个市场，来了一批别的语言的工单，文档比以前长很多。典型线索是问题集中在某一类请求。

第二层是提示词。最近改过，或者多条指令互相矛盾，或者里面有每次都会变的内容。典型线索是问题的开始时间和一次发布吻合。

第三层是上下文。太长了，带着过期的内容，或者被压缩的时候丢了关键信息。线索是问题集中在长会话里。

第四层是检索。没召回，排序差，索引过期。线索是 trace 里检索回来的结果根本不含正确文档。

第五层是工具。报错、超时、返回格式变了、返回空。线索是工具的失败率，或者返回内容的大小变了。

第六层是模型。版本变了，输出被截断，或者模型拒绝了。线索是 stop_reason 的分布变了。

第七层是平台。限流，过载，区域故障。线索是状态码的分布变了。

第八层是下游。你自己的解析代码，你的业务规则。线索很特别：模型输出是对的，最终结果却不对。

**idea-03 · 诊断五步**
地图有了，怎么走？底稿给了五步，顺序很重要。

第一步，先界定范围。夜里三点被告警叫醒的时候，人最想直接去读那条最吓人的坏例子，我劝你忍一忍，先问：是所有请求都坏，还是某一类坏？哪个版本，哪个租户，哪条路由，从什么时候开始？把这几个维度切一遍，范围往往一下子缩小九成。很多人会卡在这里：一上来就盯着一条坏例子猛看，其实先切片比先读例子快得多。

第二步，对时间线。把问题开始的时间，和所有变更排在一条线上：代码发布、提示词改动、模型切换、工具或者 MCP 服务器的更新、知识库同步、配置和功能开关、上游数据格式的变化。「昨天下午三点开始」加上「昨天下午两点五十发了一版」，嫌疑人就出来了。

第三步，找一个能复现的最小例子。从坏的 trace 里把当时的完整输入拿出来，原样重放。这里有个提醒：模型输出有随机性，一次没复现不代表没问题，要跑很多次，看比例。

第四步，一次只改一个变量。把提示词换回旧版，其他不动，看问题还在不在。再把模型换回去，其他不动。同时改两样，你永远不知道是哪个起了作用。

第五步，分清相关和因果。「长会话更容易出错」，可能因为上下文太长，也可能只是因为长会话调的工具更多，撞上工具故障的机会更大。靠感觉分不清，要靠对照实验。

**idea-04 · 为什么说「叠在一起」**
你可能会想：八层里挑一层不就行了？现实没这么客气。一次发布往往同时碰了两三层。比如一版改动里提示词加了一段，输出变长，同时有人顺手把上限调低了。用户看到的是回复不完整，运维看到的是限流，两边各说各的，谁都没错。所以诊断的目标不是找到「一个嫌疑人」，而是找到那个往上游追、能把后面所有现象一并解释掉的点。这个点一旦找对，你会有一种很明显的感觉：几个看着不相干的现象，忽然连成了一条线。

**idea-05 · 四处定位，和一类容易被忽略的故障**
考纲还把定位的目标收成四个地方：模型输出、agent 的运行框架、工具、数据。你可以把八层理解成这四处的细分。

还有一件事要单独说：模型拒绝，在考纲里是一类正式的故障。拒绝率上升的时候，别把它当成偶发错误重试掉。要查的是，什么样的输入触发了拒绝，是不是某次提示词或者数据变更带来的。重试掉，等于把线索也一起扔了。

**idea-06 · 五种经典的复合故障**
最后讲五种脸谱，考试里很爱出这一类。

第一种，截断引发解析失败。输出碰到上限被截断，JSON 不完整，下游解析报错，重试，再截断。表面看是「解析错误率上升」，根因是输出变长了，或者上限定得太低。

第二种，缓存失效引发限流。有人在系统提示里加了一个时间戳，缓存命中率直接归零，输入 token 的计量暴涨，撞上限流，开始大量 429。表面看是「平台限流」，根因是一行提示词改动。

第三种，工具静默失败引发幻觉。工具没报错，返回了空结果，模型以为查无此项，于是凭印象回答。表面看是「模型编造」，根因是工具的错误处理。

第四种，重试风暴。平台短暂过载，所有客户端同时重试，而且没有抖动，过载被放大，还被拖长。

第五种，一个子 agent 拖垮整体。某个子 agent 陷入循环，没有轮数和 token 预算，把整个任务的时间和额度都耗光。

这类题的做法，说白了就是一句话：顺着线索往上游找，直到找到一个「改了它，后面的现象全都会消失」的点。

### 课堂提问 · check

**check-01 · 考考你**
来，用刚才的地图做一道题。假设你们组的法律文档摘要 agent，最近开始出一种怪事：长文档的摘要总是漏掉最后几个章节。应用这边没有发过版。团队一查，发现只有周一以后上传的文档受影响，而且周一另一个团队更新过文档提取工具，更新后长文档的平均结果大小下降了 40%。你先选一个，再往下听。

> **Question.** A legal-document summarization agent starts omitting the final sections of long documents. The application has not been deployed since last week. The team finds that only documents uploaded since Monday are affected, that another team updated the document-extraction tool on Monday, and that the tool's average result size for long documents has fallen by 40%. Which step should the team take first to confirm the cause?
> A. Raise max_tokens so that summaries can be longer.
> B. Replay several affected documents through the old and the new version of the extraction tool and compare what reaches the model.
> C. Rewrite the system prompt to say the summary must cover every section.
> D. Switch to a model with a larger context window.

**check-02 · 揭晓**
选 B。线索全指向工具：只有周一以后上传的文档坏，工具周一更新过，长文档的结果缩小了 40%。这时候最干净的做法是一次只改一个变量，同样的文档，分别过旧版和新版工具，对比最后送到模型手里的内容。

A 和 D 是加大力度。输出上限也好，上下文窗口也好，如果工具压根没把最后几章交给模型，上限再高也是空的。C 是换个地方出问题：提示词写得再用力，模型也不可能总结它没看到的章节。你看，这几个错误选项都有一个共同点，它们没有对准那条最硬的线索，也就是 40% 这个数字。

### 老师演示 · demo

**demo-01 · 一次截断引发的解析失败，怎么一步步查**
我们用工单助手的夜间批量打标签任务来走一遍五步。先说清楚，下面的数字是我设的假设，用来练习推理。

假设监控上，解析错误率从平时的 0.5% 涨到了 6%。第一步，界定范围。切片以后发现，错误几乎全部集中在「长工单」这一类，也就是客户把整段邮件往来都贴进来的那种，其他类别没有变化。范围缩小了。

第二步，对时间线。查变更记录，两天前有人给打标签的提示词加了一句「同时给出每个标签的理由」。时间对得上。

第三步，找最小例子。从失败的 trace 里拿出一条完整输入，原样重放二十次，其中十四次复现了解析失败。这就是比例：七成复现。再看这些失败的 stop_reason，全部是 max_tokens。

先看一个细节：失败比例是七成，不是百分之百。这正是模型输出有随机性的样子，同一条输入，有时刚好写短一点，就逃过去了。如果你只重放一次，碰巧是那三成，就会得出「没问题」的错误结论。

这里我停一下。你看到 stop_reason 是 max_tokens，就知道输出被截断了。截断的 JSON 不完整，下游自然解析不了。所以表面是「解析错误」，其实是第六层模型这边的输出上限，叠上第二层提示词的改动，输出变长了。

第四步，一次只改一个变量。先只把提示词换回旧版，上限不动，重放二十次，解析失败为零。再换一条路，保留新提示词，只把上限调高，重放二十次，失败也降到零。两条路都有效，说明因果成立：是「提示词让输出变长」和「上限偏低」共同造成的。

第五步，分清相关和因果。别忘了，「长工单更容易失败」只是相关。因果是对照实验给我们的。最后动手修的时候，把上限留足，并且让下游把 stop_reason 当成一等公民来检查，别等解析器去替你发现问题。

### 你来做 · practice

**practice-01 · 三段故障，三个根因**
下面是三段故障描述。每一段你都要写两样东西：根因在八层里的哪一层，以及第一步做哪个对照实验。我提醒一下，对照实验的意思是只改一个变量，别写成「去看看日志」。

> **任务**：读下面三段故障，各写出根因所在的层，和第一步要做的对照实验。
> 故障 A：工单助手回复里引用的退款政策，是三个月前已经废止的旧版本。检索日志显示，每次召回的都是那份旧文档，新文档在知识库里存在。
> 故障 B：某一天起，查订单状态的回复里频繁出现「系统里没有找到这个订单」，客户去核对，订单明明存在。模型本身没有报错，工具调用也都是成功状态。
> 故障 C：夜间批量任务里，某个子 agent 一直在调用同一个工具，同样的参数，一夜之间耗掉了当天的大部分额度。
> **交付**：一张三行的表，每行写：层、证据、第一个对照实验。
> **检查**：
> - [ ] 每段都落在八层里的一层，并且写出了你依据的那条线索
> - [ ] 对照实验只改一个变量，写清楚改什么、不改什么
> - [ ] 故障 B 的答案里，把「工具返回了什么」放在「模型为什么编造」之前
> - [ ] 故障 C 里写到了轮数或 token 预算

**practice-02 · 再多想一步**
三段都写完以后，给每一段再多加一行：如果你的实验结果出乎意料，也就是改完这个变量问题还在，下一个嫌疑是哪一层？这一行会逼你把八层真的用起来，而不是只用第一反应。

### 常见的坑 · verify

**verify-01 · 一上来就改提示词**
这里很多人会卡住。看到结果变差，第一反应是改提示词，写得更严厉一点，再加一句「务必」。可是你还不知道问题出在哪一层。提示词改完，万一碰巧好了，你还以为找到了原因，其实可能只是随机性帮了忙。先界定范围，再对时间线，这两步便宜，而且准。

**verify-02 · 一次改两样**
线上压力大的时候，人会想「顺手把别的也换了」。换提示词的同时换了模型，问题消失了，你不知道是谁的功劳，下次还会再出。一次只改一个变量，听着慢，其实是最快的路。

**verify-03 · 把拒绝当偶发错误重试**
拒绝率慢慢往上走，团队把它当成偶发错误，写了个自动重试。表面上指标好看了，其实触发拒绝的那一类输入，一直在原地。这是考纲明确点名的一类故障，要查什么输入触发，以及是不是某次提示词或数据变更带来的。

### 小结 · wrap

**wrap-01 · 今天就记住这几句**
第一句，LLM 的故障常常是一切 200，结果悄悄变差。第二句，八层：输入、提示词、上下文、检索、工具、模型、平台、下游。第三句，五步：界定范围、对时间线、最小例子、一次一个变量、分清相关和因果。第四句，拒绝是一类故障，别重试掉。第五句，复合故障要找那个「改了它，后面现象全消失」的上游点。

**wrap-02 · 明天见**
今天讲的是怎么查。可一旦线上真的在冒烟，先查还是先救？明天是 Day 17，先止血，再变成回归用例。我们会走一遍事故响应的顺序，再写一页复盘，场景就是同一次发布，同时引入了截断和 429。明天见。

## 课后小测

**Q1.** A support agent suddenly answers "I could not find any record of that order" for orders that clearly exist. Model calls succeed, no errors are logged, and the order-lookup tool's response sizes dropped sharply on the same day a new tool version was released. Which layer is the most likely root cause?

A. The model, because it is inventing a refusal
B. The tool, because it returns empty results instead of an error
C. The platform, because requests are being rate limited
D. The input, because customers changed how they write tickets

- Answer: B
- Explanation: The tool's response size dropped on the day of its release, and the model's answers follow what the tool returned. A tool that returns empty results instead of an error makes the model conclude "not found". The model is acting reasonably on bad input, rate limiting would show up in status codes, and no clue points to a shift in customer input.
- 解析：工具返回内容的大小在发布当天骤降，模型的回答是跟着工具返回走的。工具返回空而不是报错，模型就会得出「查无此项」。模型是根据坏输入做出的合理反应；限流会体现在状态码上；也没有任何线索指向客户输入的变化。

**Q2.** A team's output parser starts failing on about 6% of responses after a prompt change that asks for an explanation next to each label. Replaying one failing input 20 times reproduces the failure 14 times, and every failing response has stop_reason set to max_tokens. Which step tests the cause while changing a single variable at a time?

A. Add a retry around the parser
B. Replay with the old prompt and the same max_tokens, then separately with the new prompt and a higher max_tokens
C. Switch to a different model and change the prompt at the same time
D. Lower the temperature so the output is shorter

- Answer: B
- Explanation: The pattern points to truncation caused by longer output and a low limit. Changing one variable at a time, first the prompt and then the limit, confirms the cause. A hides the problem and repeats the truncation, C changes two things at once, and D does not reliably shorten output.
- 解析：线索指向「输出变长加上限偏低」造成的截断。分别只改提示词、只改上限，能确认原因。A 只是掩盖问题，重试还会再被截断；C 同时改了两样；D 不能可靠地让输出变短。

**Q3.** Which TWO statements about diagnosing a complex LLM failure are correct? Select two.

A. Scope the failure by version, tenant, route, and start time before reading individual traces
B. A rising refusal rate should be handled by adding automatic retries
C. If one replay does not reproduce the failure, the problem can be ruled out
D. Line up the start of the problem against every change made to prompts, tools, models, and data
E. Change the prompt and the model together to find the cause faster

- Answer: A, D
- Explanation: Slicing by dimension and lining up the timeline are the first two steps of the diagnosis order. Retrying refusals discards the clue about which inputs trigger them, one non-reproducing replay says little because outputs are random so the ratio over many runs matters, and changing two variables at once makes the result unreadable.
- 解析：按维度切片、对时间线是诊断顺序的前两步。把拒绝重试掉会丢掉「什么输入触发」这条线索；输出有随机性，一次没复现说明不了什么，要看多次的比例；同时改两个变量会让结果无法解读。

---

## 今天配套的官方内容

1. **视频 · Evals in production: CI, batch, and drift**（Anthropic 官方 YouTube，全长 3:00）
   - 看哪段：全片
   - 为什么看：三分钟讲完怎么发现质量在滑。返回全是 200 的时候，靠的就是这些。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/qpSyAg0_lHY>，原视频：<https://www.youtube.com/watch?v=qpSyAg0_lHY>
   - 配套图文课：[Evals in production: CI, batch, and drift（Introduction to evals）](https://academy.claude.com/courses/introduction-to-evals/evals-in-production)，官方标注 10 分钟

2. **官方文档 · [Refusals and fallback](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「What a refusal looks like」
   - 为什么看：拒绝也是一种“成功的失败”，先学会认它。
   - 打开方式：点链接到官网看，免费
