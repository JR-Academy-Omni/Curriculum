# Day 29 · 补最弱的两个域，诊断题混练

- 域：全部八个域
- 学完能做到：按复盘结果分配时间；用固定读题动作做诊断题；判断什么时候可以去考
- 小练习：两个弱域各补一轮；隔两天以上再做模考 B
- 时长：约 15 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

昨天模考完，复盘表填完了吧？不管分数怎么样，先给自己一点耐心。你手里那张表，比分数有用得多。

今天不讲新东西。今天教你怎么用那张表，把最后几天的时间花在刀刃上。

### 今天做完你手里会有什么

一份两个弱域的补强计划，和一组你自己做完、自己复盘的诊断题。

---

## 讲解 · 按归因补

### 不同的病，不同的药

复盘表上，归因那一列决定了你怎么补。

「不知道」多的域：回到那个域的那几天，重读，把当天的动手练习补做完。光看不做，下次还是不知道。

「知道但判断错」多的：不用重学，练读题。把错题重新读一遍，用红笔圈出你当时漏掉的那个词。比如「第二天早上看结果」「没有例外」「只在本机」「代码没改过」。这些词就是题目给你的答案。

「读题失误」多的：每道题强制先读最后一句，再读场景。

「时间不够」：下次模考严格执行三分钟就标记往下走。

---

## 讲解 · 诊断题的线索词

### 一张速查

我把这一路的线索词串一下。你听到这些词，脑子里该亮起对应的那一天。

「HTTP 200 但回答不完整」：stop_reason，第 4 天。

「前端显示完成，其实断了」：message_stop 和 message_delta，第 9 天。

「429」加「没人等结果」：批处理，第 10 天。

「400 一直重试」：别重试，改请求，第 10 天。

「另一个用户的数据出现了」：会话隔离，第 11 天。

「本地好的，CI 里不行」：配置层级，第 12 天。

「代码没改，行为变了」：模型别名，锁 ID，第 12 天和第 14 天。

「cache_read 一直是 0」：前缀里有会变的东西，第 15 天。

「跑了二十轮开始不听话」：先裁再压，第 16 天。

「schema 通过了，数据还是错的」：业务校验，第 18 天。

「编了文档里没有的」：先查文档进没进请求，再加出口，第 19 天和第 27 天。

「两个工具总选错」：改描述，第 20 天。

「多个团队共用、一个团队维护」：MCP over HTTP，第 21 天。

「没有例外」「必须」：hook，第 8 天和第 25 天。

「key 在前端」：服务端代理，第 23 天。

「CI 里没人确认」：最小允许清单，不询问，第 24 天。

「评审分数涨了，人觉得变差了」：校准评审，第 26 天。

---

## 课堂提问

### 你先想一想

一道题：「某服务升级后，成本没降，cache_read_input_tokens 为零，团队最近在 system prompt 开头加了一行请求追踪 ID。」四个选项：先发几个预热请求、调大 max_tokens、把追踪 ID 移出缓存前缀、增加断点数量。

你圈哪个线索词？选哪个？

### 讲一讲

线索词：「cache_read 为零」和「system 开头加了追踪 ID」。每次都变的东西在前缀最前面，缓存永远对不上。选「把追踪 ID 移出缓存前缀」。

其他三个，都没碰到那个每次都变的 ID。你看，线索词一圈，答案几乎是自己跳出来的。

---

## 老师演示

### 我排一份补强计划

假设我昨天的复盘结果是：丢分最多的是域 2 和域 6。域 2 的错题，归因大多是「知道但判断错」；域 6 的错题，归因大多是「不知道」，集中在结构化输出和 grounding。

那我这样排。

今天：域 6。重听第 18 天和第 19 天，把那两天的动手练习真的做一遍，特别是「去掉找不到就说」的对比实验，我上次偷懒没做。

明天：域 2。不重学，把域 2 的错题拿出来重读，每道题圈出漏掉的线索词，然后在题库里按域 2 再做二十道，每道都先读最后一句。

后天：休息半天，只看复盘表。

大后天：模考 B。

为什么要隔两天？隔天就重做一套，分数会因为你还记得题目而虚高，看不出真实水平。

---

## 动手

### 补你的两个域

按你的复盘表，选出丢分最多的两个域。看每个域的归因主要是哪一类，按今天讲的办法补：「不知道」就回那几天把练习做完；「判断错」就重读错题、圈线索词、再按域练一组。

隔至少两天，做模考 B。条件和模考 A 一样。做完同样复盘，这次重点看两件事：上次那两个域的正确率有没有上来；「知道但判断错」和「读题失误」有没有变少。

### 什么时候可以去考

两次模考都稳定在你满意的水平，没有哪个域明显塌掉，时间还有富余。如果权重最大的域 2 和域 1 还在一半上下徘徊，把考试往后改几天，比硬上划算。别忘了改期的时限：线上监考最晚考前 1 小时，考场最晚考前 48 小时。

---

## 常见错误

### 这里很多人会卡住

第一个，所有域平均复习。时间要给丢分最多的两个域。

第二个，模考 A 一完，第二天就做模考 B。隔两天以上。

第三个，「判断错」的题又去重学知识点。你缺的不是知识，是读题。

---

## 小结

### 今天带走三句话

按归因补：不知道就回去做练习，判断错就练读题、圈线索词。

线索词一圈，答案往往自己跳出来。

模考之间隔两天以上；两次都稳了、没有塌掉的域，再去考。

明天是最后一天，考前 48 小时。

---

## 小测

**Q1.** A scenario says: "After the upgrade, costs did not drop. `cache_read_input_tokens` is zero. The team recently added a per-request trace ID at the start of the system prompt." Which change fixes the cause?

- A. Move the trace ID out of the cached prefix.
- B. Send warm-up requests before traffic starts.
- C. Increase `max_tokens`.
- D. Add more cache breakpoints.

答案：A。解析：每次都变的追踪 ID 位于前缀开头，前缀永远对不上，缓存不会命中。把它移到断点之后或 user 消息里。其余选项都没碰到这个每次都变的内容。

**Q2.** A candidate's missed questions in one domain are mostly "knew it but judged wrong." What is the most effective way to study that domain?

- A. Re-read all lessons for the domain from the beginning.
- B. Re-read the missed questions, mark the clue words they overlooked, and practice more questions in that domain by reading the final sentence first.
- C. Skip the domain because the concepts are already known.
- D. Memorize the correct option letters.

答案：B。解析：知识够了、缺的是读题和排除。重读错题、圈出漏掉的线索词、再按同样动作做一组练习，针对的正是这一类失误。

**Q3.** Why should there be at least two days between the first and second mock exams?

- A. The platform blocks repeat attempts within two days.
- B. Official rules require it.
- C. Scores reset every 48 hours.
- D. Retaking too soon inflates the score through memory of the items, which hides your real level.

答案：D。解析：隔天重做，分数会因为记得题目而虚高。隔两天以上，中间按复盘补强，第二次模考才能看出真实水平。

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
