# Day 29 · 补最弱的两个域，诊断题混练

- 域：全部八个域
- 学完能做到：按复盘结果分配时间；用固定读题动作做诊断题；两个选项都像对时用三问筛；判断什么时候该改期
- 小练习：两个弱域各补一轮；隔两天以上再做模考 B；写下接下来三天每天做什么
- 时长：约 20 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

先出一道题，凭感觉答。两位同学昨天模考拿了一模一样的分数，复盘表也都填完了。第一位把三十天的课从第 1 天重新听一遍，第二位只翻开复盘表，挑出丢分最多的两件事去补。你觉得过一个星期，谁进步得更多？为什么？

两个人丢分的地方是同一批，第一位却把已经会的课也重听了一遍，那就像搬家时，连打包好的箱子都全拆开再装一次。第二位有个前提：他得知道自己丢在哪里，还得知道怎么补。今天就练这两件事。

### 今天做完你手里会有什么

一份两个弱域的补强计划，一套读题的办法，和接下来三天的日程。

---

## 讲解 · 按归因补

### 不同的病，不同的药

复盘表上，归因那一列决定你怎么补。每一种毛病，都要知道药是什么，也要知道怎么看出它补好了。

「不知道」：回到那一天，把当天的动手练习补做完。光看不做，下次换个说法就认不出来。补好的标志：合上笔记，把那一天对应的错题再做一遍，每个选项错在哪都说得出。

「知道但判断错」：不用重学，练读题。把错题重读一遍，用笔圈出当时漏掉的词，比如「没有例外」「只在本机」「第二天早上才看结果」，再换一组新题练同样的动作。补好的标志：新做的那一组里，漏圈的词变少了。

「读题失误」：每道题强制先读最后一句，知道它在问什么，再读场景。补好的标志：这个动作成了习惯，「看反了」「漏看了」的错题少了。

「时间不够」：下次模考严格执行，一道题想了三分钟还没想明白，就标记，往下走。补好的标志：做到最后还剩一点时间，能回头看标记的题。要是拖时间是因为题根本不会，病根其实是「不知道」。

一个域里常常混着两种毛病，哪种占大头，就先开哪种药。

---

## 讲解 · 诊断题的线索词

### 速查表，分三组

题干里那几个词，是出题人留给你的路标。每条写出题干里常见的样子、指向的答案，以及什么时候会指错。

**请求和响应**

- 「HTTP 200, but the answer is cut off」：看 stop_reason，max_tokens 是撞到长度上限。第 4 天。会指错：stop_reason 是 end_turn，那是 Claude 自己说完了，毛病在 prompt。
- 「The UI says done, but the text is cut」：流式里 stop_reason 在 message_delta 里送来，真正的结尾是 message_stop。第 9 天。会指错：没等到 message_stop 就断线，是连接问题，要重连。
- 「Nobody waits, and 429 keeps coming」：批处理（Batch API），费用能省一半。第 10 天。会指错：有用户守着等答案，批处理帮不上。
- 「Every retry returns 400 again」：别重试，改请求。第 10 天。会指错：花费上限到了，API 同样返回 400，要去控制台看。

**配置和版本**

- 「Works on my laptop, fails in CI」：查哪一层配置没带上。第 12 天。会指错：CI 报的是 429 或鉴权错误。
- 「Same code, but behavior changed」：锁定具体模型 ID，升级前跑回归集。第 12 天和第 14 天。会指错：配置里本来就是具体 ID，就去查提示词和检索来的数据。
- 「cache_read_input_tokens is always 0」：前缀里有每次都变的东西。第 15 天。会指错：前缀太短没到缓存门槛，或者隔得太久缓存过期，也会是零。
- 「After 20 turns, it ignores early rules」：先裁旧的工具结果，再压缩。第 16 天。会指错：第一轮就不听话，跟长度无关，是 prompt 不清楚。

**设计和控制**

- 「Schema passes, but the total is wrong」：schema 只管形状，加业务校验。第 18 天。会指错：格式本身就解析失败。
- 「It cites a clause the document lacks」：先查文档有没有进请求，再允许它说「文档里没有」并先摘引原文。第 19 天和第 27 天。会指错：文档压根没传，加什么提示都没用。
- 「Two similar tools, the wrong one wins」：改写工具描述，写清什么时候用。第 20 天。会指错：工具选对了、参数填错了，那是 schema 的事。
- 「Many teams share one tool server」：MCP over HTTP，一台服务器接很多客户端。第 21 天。会指错：只有你自己本机用，stdio 就够了。
- 「It must happen every time, no exceptions」：hook，由程序执行。第 8 天和第 25 天。会指错：得靠判断的事，不能指望一条固定规则。
- 「The API key sits in the browser bundle」：服务端代理，key 放服务端。第 23 天。
- 「In CI, nobody is there to approve」：最小允许清单，其余拒绝。第 24 天。会指错：把权限全放开，等于拆了清单。
- 「The judge score rose; people say worse」：拿人工标签校准评审。第 26 天。

---

## 课堂提问

### 你先想一想

一道题：「某服务升级后，成本没降，cache_read_input_tokens 为零，团队最近在 system prompt 开头加了一行请求追踪 ID。」四个选项：先发几个预热请求、调大 max_tokens、把追踪 ID 移出缓存前缀、增加断点数量。

你圈哪两个线索词？四个选项各错在哪？

### 讲一讲

线索词：「cache_read 为零」和「system 开头加了追踪 ID」。缓存按前缀匹配，每次都变的东西在最前面，后面再长也对不上。选「把追踪 ID 移出缓存前缀」。

预热只是先写一遍缓存，ID 下次又变了；max_tokens 管回答最长能写多长，碰不到缓存；断点再多，第一行每次都变，前缀照样对不上。

### 两个选项都像对的

有时两三个选项都说得通。用三问筛：它修的是原因还是症状？有没有违反题干的限制？题目问的是第一步还是长期？

一道例题：客服回复里出现了政策文件里没有的退款期限，可文件每次都在请求里；今天要上线，同一个模型，每条回复一次调用；问第一步做什么。

- 再调一次模型检查回复：只是善后，修的是症状，还多了一次调用。
- 换更大的模型：违反「同一个模型」的限制。
- 建两百题测试集每周看编造率：好习惯，是长期的事，不是今天的第一步。
- 允许它回答「政策里没写」，并先摘引相关句子：修原因，守限制，今天能做。选它。

三问之后还剩两个，就回到题干最后一句，看谁更直接地回答了它。

---

## 老师演示

### 我排一份补强计划

假如昨天的复盘结果是：丢分最多的是域 2 和域 6。域 2 的错题，归因大多是「知道但判断错」；域 6 的错题，归因大多是「不知道」，集中在结构化输出和 grounding。

第 29 天：域 6。重听第 18、19 天，把那两天的动手练习真的做一遍，特别是「去掉找不到就说」的对比实验，它最容易被跳过，因为看起来不像在学习。

第 30 天：域 2。不重学，把域 2 的错题拿出来重读，每道题圈出漏掉的线索词，再按域 2 做一组，每道都先读最后一句。然后休息半天，只看复盘表。

第 31 天：模考 B，和模考 A 隔了两天。考试日期先空着，等模考 B 的结果出来再放进日历。

为什么要隔两天？隔天重做一套，分数会因为你还记得题目而虚高，看不出真实水平。

---

## 讲解 · 什么时候该改期

### 四种情况

- 模考 A 没有想象中好，模考 B 还没做：先别改。一次分数说明不了什么，补完、做完模考 B 再看。
- 两次模考，域 2 和域 1 还在一半上下徘徊：改期。两个大权重域都不稳，把考试往后改几天，比硬上划算。
- 两次都稳，没有域塌掉，时间还有富余：按原定日期去考。
- 考前半小时才觉得没准备好：来不及。改期有时限，线上监考最晚考前 1 小时，去考场考最晚考前 48 小时。

没有哪个分数能保证一定通过，模考只是帮你看清自己在哪。看的是两次结果稳不稳。

---

## 动手

### 补你的两个域

按你的复盘表，选出丢分最多的两个域，看每个域的归因主要是哪一类，按今天讲的办法补。隔至少两天，做模考 B，条件和模考 A 一样。做完同样复盘，看两件事：那两个域的正确率有没有上来；「知道但判断错」和「读题失误」有没有变少。

最后把接下来三天写下来：今天、明天、后天，每天做一件事，写具体。

---

## 常见错误

### 这里很多人会卡住

- 所有域平均复习：时间要给丢分最多的两个域。
- 模考 A 一完，第二天就做模考 B：题目还热着，测到的是记性，隔两天以上。
- 「判断错」的域又去重学知识点：缺的不是知识，是读题。

---

## 小结

### 今天带走

按归因补：不知道就回去做练习，判断错就圈线索词、换一组新题练。

线索词一圈，答案往往自己跳出来；两个选项都像对，就问原因、限制、第一步。

模考之间隔两天以上；两次都稳、没有域塌掉就去考，不稳就在时限之前改期。

最后请对着日历，大声念出今天、明天、后天各做什么。明天把考前清单过一遍。

---

## 小测

**Q1.** The missed questions in one domain are mostly tagged "knew the concept, chose wrong". What is the best way to spend study time on that domain?

- A. Go back through every lesson for that domain again, starting from day one, before doing any questions.
- B. Memorize the right letter for each missed question and then move on to the next domain.
- C. Reread the misses, circle the clue words you skipped, and do a new set.
- D. Skip the domain for now, because the concepts are already clear to you.

答案：C。解析：知识够了，缺的是读题。重读错题、圈出漏掉的线索词，再换一组新题练同样的动作。

**Q2.** Why should there be at least two days between mock exam A and mock exam B?

- A. Memory of the old questions would inflate the second score.
- B. The practice platform only releases its answers after two days.
- C. It gives you time to relearn all eight domains from the beginning.
- D. A score only counts when the two attempts are exactly two days apart.

答案：A。解析：隔得太近，分数里会混进「记得答案」的部分。隔两天以上，中间按复盘补强，第二次才看得出真实水平。

**Q3.** After two mock exams you are still near half in Domain 2 and shaky in Domain 1. The exam is five days away. What is the sensible move?

- A. Keep the date and take a third full mock exam on the night before.
- B. Keep the date, because moving it would waste the fee already paid.
- C. Cancel everything and restart all thirty days from day one.
- D. Move the exam a few days later, before the deadline, and study those domains.

答案：D。解析：两个大权重域都不稳，硬上不划算。在改期时限之前把考试往后挪几天，比白白赔掉一次机会好得多。

**Q4.** A nightly summary job sends thousands of requests at 2 a.m. and keeps getting HTTP 429 errors. Nobody reads the results until morning. What fits best?

- A. Add a retry loop that sends the same requests faster, with no pause.
- B. Submit the work through the Batch API and collect the results later.
- C. Move the whole job to the largest model available.
- D. Pack every request into one very long prompt and send it only once.

答案：B。解析：没人等结果，又在被限流，正是批处理的场景：异步执行，费用也更低。把请求发得更快，只会撞更多的 429。

**Q5.** The code has not changed in a month, but replies started to look different after the model alias in the config began pointing to a newer model. What should the team do?

- A. Raise the temperature so that the replies vary more from run to run.
- B. Rewrite the whole prompt from scratch and test it on a few examples.
- C. Pin the exact model ID and rerun the regression set before upgrading.
- D. Wrap every request in a longer retry loop with more attempts each time.

答案：C。解析：代码没动、行为变了，先查模型简称有没有换了指向。锁具体 ID，升级前用回归集守住。

---

## 今天配套的官方内容

1. **官方测验 · [Quiz on tool use with Claude（Building with the Claude API）](https://academy.claude.com/courses/building-with-the-claude-api/quiz-on-tool-use-with-claude)**（Claude Academy，整节官方标注 5 分钟）
   - 看哪里：整份测验
   - 为什么做：弱项在工具，就做这份小测。
   - 打开方式：点链接到官网看，免费；登录免费的 Claude 账号才会保存成绩

2. **官方测验 · [Quiz on features of Claude（Building with the Claude API）](https://academy.claude.com/courses/building-with-the-claude-api/quiz-on-features-of-claude)**（Claude Academy，整节官方标注 5 分钟）
   - 看哪里：整份测验
   - 为什么做：弱项在缓存、引用、多模态，就做这份。哪个不弱就跳过。
   - 打开方式：点链接到官网看，免费；登录免费的 Claude 账号才会保存成绩
