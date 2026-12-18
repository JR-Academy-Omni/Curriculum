# Day 29 · 全真模考和逐题复盘

| 项 | 内容 |
|---|---|
| 阶段 | 第 26–30 天 · 编码 agent 集群，然后上考场 |
| 考纲 | 全部八个域 · 考试形式：70 题（60 题计分、10 题不计分）、120 分钟、单选与多选 |
| 学完能做到 | 按 70 题 / 120 分钟的节奏做题；读题四个动作；按域统计丢分；每道错题归到四类原因之一；定两个弱域的补强计划 |
| 今天的小练习 | 做一场全真模考，填完逐题归因表 |
| 讲课时长 | 约 15 分钟（讲方法；模考本身另需约 2 小时，复盘约 1 小时） |
| 老师 | 小飞老师 |
| 底稿 | public/outline.json L17 |

## 旁白剧本

### 开场 · welcome

**welcome-01 · 接上昨天**
昨天你做了一次完整的发布评审：算三个指标，写门禁，补对抗用例，写放量计划，对了一遍八个域。如果你昨天算错过什么地方，别难过，那是好事，错的地方就是你今天要盯的地方。

**welcome-02 · 今天做完手里有什么**
今天是全真模考。我先用十几分钟，把做题的节奏和复盘的方法讲清楚，然后你去做题。题目来自考证匠的 CCDV-P 题库，按官方八个域的权重抽取。做完以后，你会有一张逐题归因表，和一份两个弱域的补强计划。这两样，比分数值钱得多。

### 讲解 · idea — 先定节奏，再进考场

**idea-01 · 条件和官方一样**
条件要尽量和正式考试一样：70 题，120 分钟，一次做完，不查资料，不暂停。你可能会想：我先翻翻笔记再做，不是更准吗？不是。你要测的是你在考场上的真实水平，翻了笔记，测的就是笔记。

先说时间。70 题，120 分钟，平均每题大约 1 分 43 秒。你可以这样规划：目标是 100 分钟左右做完第一遍，100 分钟除以 70 题，每题大约 1 分 26 秒，剩下 20 分钟，回看标记的题。再给自己一条硬规矩：单题超过 3 分钟还没头绪，就选当前最可能的答案，标记，往下走。70 题里有 10 题不计分，而且你看不出是哪 10 题，所以千万别在一道题上耗五分钟，说不定它根本不计分。

多选题怎么办？每道题都标明该选几个。先圈出「选几个」，再看选项。很多人是读完了才发现自己该选两个，却只选了一个。

**idea-02 · 读题的四个动作**
Professional 的题干长。读了后面，容易忘了前面。所以每道题，按同一个顺序处理，练成习惯。

第一，先读最后一句。它在问什么？是最直接解决问题的改动，是第一步该做什么，是哪两项，还是哪个风险最大。读完你就知道，接下来读场景该盯什么。第二，再读场景，圈出约束：实时还是离线，有没有合规要求，不能改什么，已经确认了什么。

第三，找根因线索。题干里的数字和日志片段不是装饰，通常直接指向根因：哪个限流维度到顶，哪个停止原因，哪个版本，从哪天开始。第四，逐个排除。拿四类错误选项去套：加大力度、换个地方出问题、事后补救、没对准约束。你这二十几天听我提过很多次，今天它就是你的工具。

**idea-03 · 复盘比分数重要**
说一件事，你要先在心里放好。平台上的模考，不是官方题库，它的分数不能换算成正式考试的量表分。别拿它去算「我大概能得多少分」。它的价值在错题分析。所以复盘要花和做题一样长的时间。

**idea-04 · 做题时的心态**
再说一点心态。模考做到一半，你一定会遇到几道看着陌生的题。这很正常，Professional 的题就是要把你放进没见过的具体场景里。陌生的是场景，不是原理。你把场景拆开：这是限流，还是截断？是评估问题，还是护栏问题？拆出来，你会发现底下还是这些天练过的东西。

标记也不是认输。标记是在说：这题我先给个当前最可能的答案，回头再看。它帮你把时间花在更值得的地方。做完这场，你不用急着判断「我行不行」，先把表填完。数据会告诉你，比你的感觉准得多。

### 讲解 · steps — 复盘的四步

**steps-01 · 第一步：按域统计**
做完以后，先列出八个域各自的正确率，对照权重，算每个域丢了多少分。别只看正确率，看丢分。

举个例子，粗算一下。70 题里域 2 占 20%，大约 14 题，你错了一半，丢了大约 7 题。域 6 占 8%，大约 5 到 6 题，你全错，丢了大约 5.6 题。也就是说，一个权重 20% 的域错一半，比一个权重 8% 的域全错，丢得还多。所以补强要看「权重乘错误率」，不是看哪个域看着最难受。这里的权重是近似的，而且 10 道不计分题你分不出来，所以这是粗算，用来排优先级足够了。

**steps-02 · 第二步：每道错题归因**
接着是最有用的一步。每一道错题，只有四种可能的原因，逐题标上。

不知道：选项里的概念没见过，或者不知道它的行为。补法是回对应的课时和官方文档。知道但判断错：每个选项你都懂，但选了一个「也能做」，没对准根因的。这是最该练的一类。补法是重读题干，找出当时漏掉的线索。读题失误：漏看约束，多选当成单选，看错问的是什么。补法是把读题动作做扎实。时间不够：没做到，或者匆忙选的。补法是调整时间分配。

**steps-03 · 第三步：蒙对的也要看**
做题的时候，把没把握的题都标记上。复盘时，不管对错，都过一遍。为什么？蒙对的题，在正式考试里就是五五开。你这次蒙对了，下次不一定。它在成绩单上是对，在你的能力上是空。

**steps-04 · 第四步：定补强计划**
最后选出丢分最多的两个域，各安排一段时间：重读课时，把动手任务补做完，再做这个域的练习题。别平均用力。每个域都复习一遍，是最舒服也最没用的办法。

还有，什么时候做第二次模考？至少隔两天。中间只做三件事：按复盘表回看，补动手任务，做弱域的练习题。隔天就重做一套，分数会因为你记得题目而虚高，看不出真实水平。

### 课堂提问 · check

**check-01 · 考考你**
来练练读题的四个动作。我出一道题，你按顺序走。

> **Question.** A batch pipeline receives HTTP 429 responses. The rate limit headers show that requests per minute still have plenty of headroom, but input tokens per minute remaining is close to zero. Each request sends about 8,000 input tokens, of which 6,000 are an identical system prompt and tool definitions. What is the most direct way to reduce the 429 responses?
> A. Add more parallel workers so the pipeline finishes before the limit resets.
> B. Cache the identical system prompt and tool definitions so that most of the repeated input no longer counts toward the input token limit.
> C. Fail over to a backup region whenever a 429 is received.
> D. Create an alert that fires whenever the 429 rate exceeds a threshold.

**check-02 · 揭晓**
答案是 B。我们按四个动作走一遍。最后一句问：最直接减少 429 的办法。场景圈约束：请求数还有空间，输入 token 快到顶。线索：每个请求 8,000 输入 token，其中 6,000 是完全相同的系统提示和工具定义。到顶的是输入 token 这一个维度，而这 6,000 恰好是可以缓存的，对多数当前模型，缓存读取不计入 ITPM。所以缓存是对准根因的。

排除一下。A 是加大力度：更多并行，只会更快撞到输入 token 的顶。C 是换个地方出问题：限流是你的额度到顶，换区域并不会让你的这个维度多出额度，反而引入新问题。D 是事后补救：告警让你知道出事了，却没减少 429。

### 老师演示 · demo

**demo-01 · 一次模考的复盘，假设是这样**
我们看一个假设的结果，带你走一遍复盘。假设某位同学做完，70 题，答错 18 题，他把每道错题都归了因。

| 归因 | 题数 |
|---|---|
| 不知道 | 5 |
| 知道但判断错 | 8 |
| 读题失误 | 3 |
| 时间不够 | 2 |

先数。「知道但判断错」最多，8 题，占 18 题的将近一半。这说明什么？知识够了，缺的是读题和排除。如果「不知道」最多，才说明要回去学。所以这位同学接下来的重点，不是重读所有课文，而是重练读题的四个动作，在每道错题上找出当时漏掉的线索。

再看域。假设他的域统计是这样：域 2 错了 5 题，域 5 错了 4 题，其余的域各错 1 到 3 题。丢分最多的两个域，就是域 2 和域 5。这就是他的补强计划：这两个域，回对应的课时，补做动手任务，再做练习题。别的域，不用平均用力。

**demo-02 · 一行归因表怎么填**
我们填一行给你看。假设第 23 题，域 2，考点 2.2，你选了 A，正确答案是 B。你回头看，每个选项你都懂。题干里写着「输入 token 余量接近零」，你当时没有圈这个线索，被「请求数还有空间」带偏了。归因：知道但判断错。漏掉的线索：输入 token 维度到顶。回看：第 10 天。

| 题号 | 域和考点 | 我的答案 | 正确答案 | 归因 | 漏掉的线索或不知道的点 | 回看哪节 |
|---|---|---|---|---|---|---|
| 23 | 域 2 · 2.2 | A | B | 知道但判断错 | 输入 token 余量接近零，没圈 | 第 10 天 |

最后一列写「第几天」，是为了让你复盘完立刻知道回哪里补。表要写得具体到你一周后还看得懂。

**demo-03 · 再带你读一道题，这次是多选**
再来一道，这次是多选，我边读边讲。

> **Question.** After a release, a support agent's replies are cut off mid-sentence for about 4% of requests. All requests return HTTP 200. The stop_reason distribution shows a new spike of max_tokens that began on the day of the release. Which two actions most directly address the problem? Select two.
> A. Retry every cut-off request three times with exponential backoff.
> B. Compare the release's output length settings and prompt changes with the previous version.
> C. Switch the agent to a backup model provider.
> D. Add an alert on the share of max_tokens in the stop_reason distribution, sliced by version.

先读最后一句：哪两项最直接解决问题。圈出「选两个」。再读场景：全部返回 200，大约 4% 被截断，从发布那天开始，停止原因里 max_tokens 冒出来了。线索很清楚：版本、日期、max_tokens。根因在这次发布改了什么。

排除。A 是加大力度：截断不是等一等就会好的失败，重试三次，只会把同样被截断的回复多生成三遍，还多花钱。C 是换个地方出问题：模型提供方没毛病，问题出在你自己的发布。B 对准了根因：对比这次发布的输出长度设置和提示词改动。D 是让以后能更早发现，按版本切片盯停止原因，这是可观测性的正确做法，也是解决问题的一部分。所以选 B 和 D。

你看，四个动作用完，不需要你背任何一道原题，靠的是场景里的线索。这就是为什么我一直说，别背题，练读题。

**demo-04 · 一条时间线**
最后给你一条时间线，让你心里有数。假设你 0 分钟开始。第一遍按每题大约 1 分 26 秒走，大约 100 分钟时做完 70 题。其间有 9 道标了记号。进入最后 20 分钟，先回看标记的题，每道最多给 2 分钟，9 道大约 18 分钟。剩下的时间，不要再改没有新理由的答案。

为什么？你第一次选的时候，是读完整道题以后的判断。回看时，更多是焦虑在说话。除非你找到了新的线索，比如发现自己漏看了一个约束，否则别改。

### 你来做 · practice

**practice-01 · 做一场全真模考**
现在去做题。找一个两小时不被打扰的时间，手机静音，关掉笔记。

> **任务**：在考证匠 CCDV-P 题库里开一场全真模考，按 70 题 / 120 分钟、一次做完、不查资料、不暂停。做题时把没把握的题都标记上，多选先圈「选几个」。
> **交付**：一场做完的模考，包含标记的题。
> **检查**：
> - [ ] 开考前写下了时间分配：第一遍 100 分钟左右，回看 20 分钟
> - [ ] 有单题超过 3 分钟就标记、跳过的记录
> - [ ] 没有查资料，也没有中途暂停
> - [ ] 没把握的题都标记了，对错都要在复盘里过一遍

**practice-02 · 填逐题归因表，定补强计划**
做完休息一下，然后花和做题差不多长的时间复盘。

> **任务**：为每道错题和每道蒙对的题填复盘表，数一数四类归因各多少题，统计八个域的丢分，选出最弱的两个域。
> **交付**：填完的归因表，一份两个弱域的补强计划（回看哪几天、补做哪个动手任务、做多少练习）。
> **检查**：
> - [ ] 每道错题归到四类原因中的一类，而且写了漏掉的线索
> - [ ] 按「权重乘错误率」选出了丢分最多的两个域，不是凭感觉
> - [ ] 蒙对的题也在表里
> - [ ] 计划里写了第二次模考至少隔两天，中间只做回看、补任务、练弱域

### 常见的坑 · verify

**verify-01 · 把平台模考的分数当成正式分数**
这里很多人会卡住：做完看见一个分数，就开始算「我是不是能过 720」。平台模考不是官方题库，分数不能换算成量表分。你用它来找错因，不用它来预测成绩。

**verify-02 · 错题只看答案，不归因**
看一眼正确答案，说「哦，原来是 B」，然后翻篇。这样等于没复盘。你要问的是：我当时为什么选了 A？是没见过，是漏了线索，还是时间不够？归不了因，下次还会在同一个地方错。

**verify-03 · 隔天重做同一套题**
想快点验证补强的效果，隔天重做一套。结果分数涨了不少，很开心。可那是因为你记得题目。至少隔两天，中间做真正的补强，才看得出真实水平。

**verify-04 · 一道题耗掉太多时间**
还有一个坑，和知识无关：在一道题上越想越深，十分钟就过去了。你要记住，你不是在证明这道题的所有选项都不对，你只需要选出最对的一个。选一个，标记，往下走。回头还有 20 分钟，那才是深想的时间。

### 小结 · wrap

**wrap-01 · 今天就记住这几句**
条件和正式考试一样：70 题，120 分钟。平均每题 1 分 43 秒，第一遍 100 分钟左右，单题超过 3 分钟就标记跳过。读题四个动作：先读最后一句，再读场景圈约束，找根因线索，逐个排除。复盘四步：按域统计，每道错题归因，蒙对的也看，定两个弱域的补强计划。平台模考的分数不能换算成官方量表分。

**wrap-02 · 明天见**
明天是第 30 天，也是最后一天。我们讲考前 48 小时的清单：预约、时区、姓名、证件、线上监考的环境，然后是考场节奏，考完之后续证或者重考怎么办。你会带着一张考前清单，和一份八个域的速查表走出这个课。

## 课后小测

**Q1.** A candidate finishes a mock exam and finds that most wrong answers were questions where all four options seemed plausible, and each option made sense on its own, but the chosen one did not address the root cause hinted at in the scenario. Which error category is this, and what is the best remedy?
A. Did not know the concept; reread the documentation.
B. Knew the content but judged wrongly; reread the scenario for the missed clue and practice the elimination steps.
C. Reading mistake; slow down the whole exam.
D. Ran out of time; skip more questions.

- Answer: B
- Explanation: When every option is understood but the choice misses the root cause, the knowledge is there and the judgment is off. The remedy is to find the clue that was missed in the scenario and practice the reading and elimination steps. It is not a content gap, and it is not caused by time pressure.
- 解析：每个选项都看得懂，却选了没对准根因的那个，说明知识够了，判断出了问题。补法是回到题干找当时漏掉的线索，练读题和排除的动作。这不是知识缺口，也不是时间压力造成的。

**Q2.** After a mock exam, a candidate has domain scores. Domain A has weight 20% and half of its questions were wrong. Domain B has weight 8% and all of its questions were wrong. Which statement is most accurate for deciding where to spend study time first?
A. Domain B, because its error rate is higher.
B. Domain A may cost more points, because points lost depend on both weight and error rate.
C. Both are equal because both are below 100%.
D. Neither matters, because the mock exam score cannot be converted to an official score.

- Answer: B
- Explanation: Points lost are roughly weight multiplied by error rate. Half of a 20% domain is about 10% of the questions, while all of an 8% domain is about 8%. The mock score cannot be converted to the official scale, but the pattern of lost points is still useful for prioritising.
- 解析：丢分大致等于权重乘错误率。权重 20% 的域错一半，约丢 10% 的题；权重 8% 的域全错，约丢 8%。模考分数换算不成官方量表分，但丢分的分布，仍然可以用来排优先级。

**Q3.** Which two actions fit a good plan between the first and second mock exam? Select two.
A. Retake a new mock exam the next day to check progress.
B. Review the error table, redo the hands-on tasks for the weakest domains, and practise questions from those domains.
C. Wait at least two days before the second mock exam, so that remembering the questions does not inflate the score.
D. Study all eight domains equally for the same amount of time.

- Answer: B, C
- Explanation: The gap should be used for targeted work on the weakest domains, and it should be long enough that remembering the questions does not inflate the second score. Retaking the next day inflates results, and equal effort across all domains ignores where the most points were lost.
- 解析：两次模考之间，要针对最弱的域做回看、补动手任务和练习，而且至少隔两天，避免因为记得题目而让分数虚高。隔天重考会虚高，平均用力则忽略了丢分最多的地方。

---

## 今天配套的官方内容

1. **官方测验 · [Course quiz（Introduction to evals）](https://academy.claude.com/courses/introduction-to-evals/course-quiz)**（Claude Academy，整节官方标注 10 分钟）
   - 看哪里：整份测验
   - 为什么做：模考先做完。评估这块还虚，就用这份官方课程测验补一补，它不是认证考题。
   - 打开方式：点链接到官网看，免费；登录免费的 Claude 账号才会保存成绩

2. **官方测验 · [Course quiz（Tool use with the Messages API）](https://academy.claude.com/courses/tool-use-with-the-messages-api/course-quiz)**（Claude Academy，整节官方标注 10 分钟）
   - 看哪里：整份测验
   - 为什么做：工具这块还虚，就做这份。
   - 打开方式：点链接到官网看，免费；登录免费的 Claude 账号才会保存成绩
