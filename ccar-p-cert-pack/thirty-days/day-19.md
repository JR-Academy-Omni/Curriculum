---
day: 19
title: 两种配置怎么比，trace 怎么读
segment: 第 16–20 天 · Integration 收尾，评估、测试与优化
domain: 4 · Evaluation, Testing, and Optimization（17%）
durationMin: 15
teacher: 小飞老师
---

# Day 19 · 两种配置怎么比，trace 怎么读

- **学完能做到**：在样本和成本预算内，设计一次能看懂的两种配置对比，想清楚每个用例要跑几次，才能分清配置差异和随机波动；从日志和 trace 定位根因：prompt、检索、幻觉、工具或 subagent 出错、模型不匹配。
- **当天小练习**：设计一次「改 prompt 还是换检索」的对比；给 3 段坏 trace 各定一个根因。

## 开场

欢迎回来。今天是两个很实用的技能，我保证你下周上班就能用上。

第一个，你改了一版 prompt，跑了一遍测试，分数从 82 涨到 85。你跟老板说，新版更好。真的吗？如果你把旧版再跑一遍，它可能也会得 85。

第二个，线上出了个坏结果，你打开 trace，几十步，从哪里看起？

## 讲解 · 同样的输入，结果会不一样

先说第一件事。模型的输出有随机性，同一个用例跑两次，结果可能不一样。尤其是 agent，路径可能不同，最后的结果有时对有时错。

这意味着：一次跑分，里面混着两样东西，一样是配置真正带来的差别，一样是随机的波动。你要比较两种配置，就得把这两样分开。

怎么分开？每个用例多跑几次。

## 讲解 · 每个用例跑几次

跑几次？看这个用例本身有多不稳定。

先做一件事：拿当前的配置，每个用例重复跑若干次，看结果的波动有多大。如果一个用例跑十次，十次都对，那它很稳定，跑一两次就够。如果一个用例跑十次，有时对有时错，那它波动大，要多跑几次，看的是它的通过率，而不是某一次的结果。

然后看你想发现多大的差别。你想证明新配置比旧配置好 10 个百分点，比想证明好 2 个百分点容易得多。差别越小，需要的重复次数和样本越多，才能确定不是运气。

这里很多人会卡住：预算有限，到底是多跑几个不同的用例，还是每个用例多跑几次？两者都要。用例要覆盖不同的情况，否则结论只对一小类问题成立；每个用例要跑够次数，否则分不清是配置好还是运气好。预算紧的时候，可以先跑一轮找出波动大的用例，把重复次数集中花在它们身上。

## 讲解 · 让对比能看懂

一次能看懂的对比，还要注意几件事。

只改一个变量。你同时改了 prompt 又换了检索，分数涨了，你不知道是哪个起的作用。

用同一批用例。两种配置在同样的用例上跑，才可比。

报告时带上波动。不要只报「85 对 82」，要报「新配置通过率 85%，旧配置 82%，单个用例重复运行的波动范围是多少」。如果差别还没有波动大，就不能说新配置更好。

## 讲解 · 从 trace 定位根因

第二件事，读 trace 找根因。考纲列了几类根因，我给你一个查的顺序。

先看检索。回答错了，检索回来的资料里有没有正确的信息？没有，根因在检索。

再看工具和 subagent。trace 里有没有工具报错、返回空、返回的数据格式不对？subagent 有没有失败却被当成成功？有，根因在工具或 subagent。

然后看 prompt。资料和工具结果都对，模型却没按要求做，比如漏了某个条件、格式不对、越了范围，回去看 prompt 有没有写清楚。

再看幻觉。回答里有资料和工具结果里都没有的内容，是模型编的。

最后看模型匹配。任务明显超出当前档位的能力，比如复杂的多步推理在轻量档上反复出错，而其他环节都没问题，那就是模型和任务不匹配。

为什么这个顺序？因为前面几样更常见，也更容易验证。一上来就说「模型不行」，往往是最后才该得出的结论。

## 讲解 · 周会上的「涨了三个点」

我讲一个你在周会上可能听到过的对话。

工程师说：「我改了 prompt，测试集通过率从 82 涨到 85，涨了三个点。」负责人说：「好，上线吧。」

两周后，另一个工程师什么都没改，重新跑了一遍测试集，通过率是 83。大家很困惑：是不是有什么东西变坏了？

其实什么都没变。同一个配置，跑两次，结果本来就会有一两个点的波动。那三个点的提升，有一部分甚至全部，可能只是运气。

如果当时有人问一句：「这个测试集，同一个配置重复跑几次，波动有多大？」答案可能是正负两个点。那么三个点的提升，就只是刚刚超过波动，说服力很弱。如果每个用例跑五次，看平均通过率，差别还在，才更可信。

在你的团队里，养成一个习惯：任何人报一个提升，都顺便问一句波动多大。这一个问题，能挡住很多错误的结论。

## 课堂提问

问你一个问题。你改了一版 prompt，在 50 个用例上各跑一次，通过率从 80% 到了 84%。你还没有测过这 50 个用例自己跑多次的波动。你能说新 prompt 更好吗？

不能。你不知道 4 个百分点是配置带来的，还是随机波动。先测出当前配置下重复运行的波动范围，波动大的用例多跑几次，再比较。

再问你一个。一个 agent 回答错了，你打开 trace，发现它调用了正确的工具，拿到了正确的数据，但最后的回答把两个数字弄反了。按我们的顺序，根因在哪一类？

检索和工具都没问题，数据都是对的，问题出在模型怎么用这些数据。先看 prompt 有没有写清楚要怎么比较、怎么呈现；如果 prompt 清楚，再看是不是这类计算超出了当前档位的能力。这时候才轮到 prompt 和模型匹配。

## 老师演示 · 三段坏 trace

第一段。用户问：我们公司的年假可以跨年度结转吗？检索返回了三段内容：一段关于病假，一段关于加班调休，一段关于年假的申请流程。没有一段讲结转。模型回答：可以结转，最多五天。根因？先看检索：检索回来的东西里没有关于结转的内容。这是检索问题。同时模型在资料没有的情况下给了具体数字，还叠加了幻觉。主因在检索，修检索；同时 prompt 里要加「资料里没有的，不要猜」。

第二段。一个订单查询 agent，trace 显示：调用查询订单工具，返回了一个空列表。模型回答：您没有任何订单。可用户明明有订单。继续往下看工具的日志：查询接口因为权限过期返回了错误，但工具的实现把错误转成了空列表。根因：工具。错误被吞掉了，伪装成了正常结果，跟 Day 4 讲的 subagent 失败一样。

第三段。一个合同比对 agent，检索到了正确的两份条款，工具都正常，模型回答漏掉了一个关键的例外条件。看 system prompt：要求「简要总结差异」，没提要列出例外和限制条件。根因：prompt 没写清楚。

三段，三个根因，没有一个是「换个更大的模型」。

## 老师演示 · 第一段 trace 我为什么说主因是检索

第一段 trace 里，模型说「可以结转，最多五天」，这明显是编的。有同学会问：既然模型编了，根因为什么不是幻觉？

我是这么判断的。问自己一句：如果检索回来了正确的结转规定，模型还会编吗？大概率不会，它会照着规定说。所以幻觉是结果，检索没找到资料是原因。修好检索，这类幻觉的源头就少了一大块。

但我也没有放过幻觉这一层，因为就算检索修好了，以后还会有资料里确实没有的问题。所以 prompt 里要加一条：资料里没有的，直接说没找到，不要猜。

这里很多人会卡住，看到编造的内容就判成幻觉，然后去调 prompt 或者换模型。考试里，你要问的是：在这条因果链上，最早出错的是哪一环？最早出错的那一环，才是根因。

## 你来做

两件事。

第一件，课程里有一个场景：一个客服系统在考虑两个改动，一个是改 prompt，一个是换检索方式。预算只够跑大约 600 次调用。请你设计这次对比：怎么控制变量，用多少用例，每个用例跑几次，怎么判断差别是真的。

第二件，课程里有三段坏 trace，各写一个根因，写出你在 trace 的哪一步看到的证据。

做对的标准：对比设计里两个改动分开测，或者有清楚的方案区分它们各自的效果；trace 的根因写出了具体证据所在的步骤。

设计对比实验时，如果预算只够 600 次调用，可以这样分：先拿一小部分预算把每个用例跑几次，找出哪些用例波动大；剩下的预算，集中给波动大的用例多跑几次，稳定的用例跑一两次就够。两个改动分别和基线比，不要叠在一起。

定根因时，每段 trace 都写出证据在第几步，别只写结论。

## 常见坑

三个坑。

第一，每个用例跑一次就下结论。

第二，同时改多个变量。

第三，看到坏结果就怪模型。先查检索、工具、prompt。

第四个坑，测试集只有容易的用例。如果测试集里都是模型很稳定能答对的问题，两种配置都会接近满分，你根本看不出差别。好的测试集要包含难题和边界情况，那才是两种配置真正拉开差距的地方。

## 讲解 · 考场上这类题怎么读

实验设计的题，常见问法是「怎么设计才能分清配置差异和随机波动」，或者「每个用例应该跑几次」。答案的方向一般是：先测波动，按波动大小决定重复次数，一次只改一个变量，同一批用例。

根因的题，题干会给一段日志或 trace。你按顺序检查：检索回来的东西对不对，工具和 subagent 有没有出错，prompt 有没有写清楚，有没有编造，最后才是模型能力。选项里直接说「换更大的模型」的，除非前面几项都排除了，否则多半不对。

## 小结与小测

配置对比：只改一个变量，同一批用例，先测波动，波动大的用例多跑，差别要大于波动才算数。trace 定根因的顺序：检索、工具和 subagent、prompt、幻觉、模型匹配。

明天是 Domain 4 最后一天：读成本和延迟数据，还有模型下线时怎么办。还有 Domain 4 的阶段测。做完小测，今天收工。

### 小测（匠人练习题，非官方真题）

**Q1.** A team runs a new prompt once on each of 50 test cases and sees the pass rate rise from 80% to 84%. They have not measured run-to-run variability. What should they do before concluding the new prompt is better?

- A. Ship it; a 4-point gain is significant.
- B. Measure variability by repeating runs per case, run high-variance cases more times, and compare pass rates only if the difference exceeds the variability.
- C. Add 50 more test cases and run each once.
- D. Switch to a larger model and rerun once.

答案：B。解析：单次运行混着随机波动。先测出重复运行的波动，波动大的用例多跑，差别要大于波动才能下结论。

**Q2.** A team wants to know whether a prompt change or a retrieval change improves accuracy. Which experiment design is most interpretable?

- A. Apply both changes together and compare to baseline.
- B. Test each change separately against the same baseline on the same cases, with repeated runs.
- C. Test the prompt change on one set of cases and the retrieval change on a different set.
- D. Ask users which version they prefer.

答案：B。解析：一次只改一个变量、用同一批用例、重复运行，才能分清各自的效果。

**Q3.** A trace shows the order lookup tool returned an empty list and the agent told the user they had no orders. Tool logs show the API returned an authorization error that the tool converted into an empty list. What is the root cause?

- A. Hallucination.
- B. The tool swallowed an error and presented it as a valid empty result.
- C. The model tier is too small.
- D. Retrieval depth is too low.

答案：B。解析：工具把错误转成了正常的空结果，模型无从得知查询失败。修工具，让错误以明确的错误状态返回。

---

## 今天配套的官方内容

1. **视频 · Hill climbing with Claude Code**（Anthropic 官方 YouTube，全长 5:58）
   - 看哪段：全片
   - 为什么看：五个会让分数骗人的坑，设计对比之前一定先看。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/rjI-Xieb9v8>，原视频：<https://www.youtube.com/watch?v=rjI-Xieb9v8>

2. **官方 Notebook · Trace Claude API requests and Managed Agents sessions with OpenTelemetry**（anthropics/claude-cookbooks，MIT 许可，预留 20 分钟）
   - 看哪里：「How to read this span」「How to read a session trace」
   - 为什么看：trace 里每一段怎么读，跟着走一遍再去定位根因。
   - 放在哪：[`official/claude-cookbooks/observability/opentelemetry_tracing.ipynb`](../official/claude-cookbooks/observability/opentelemetry_tracing.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/observability/opentelemetry_tracing.ipynb>
