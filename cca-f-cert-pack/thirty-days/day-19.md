# Day 19 · 校验、重试，和批量处理

| 项 | 内容 |
|---|---|
| 所属阶段 | 第 16–20 天 · Prompt 与结构化输出 |
| 考纲对应 | 4.4 为抽取质量设计校验、重试和反馈循环；4.5 设计高效的批量处理策略（官方考纲 v1.2，Domain 4） |
| 学完能做到 | 会设计“校验不过就带着错误再试”的循环；知道什么错误重试也没用；知道 Message Batches 适合什么、不适合什么，以及 `custom_id` 干什么 |
| 今天的小练习 | 设计一条抽取流水线的校验重试环；判断三个任务该不该用批处理 |
| 旁白 | 约 3,300 字，一个人讲 15 分钟左右 |
| 素材 | 本包 L09「Step 3」中关于校验重试、重试无效的症状，以及批处理选型的一段；`../SYLLABUS_OFFICIAL.md` 第五节 4.4、4.5 |

---

## 开场 · 开场

### welcome-01 · 欢迎回来

你好，我是小飞老师。欢迎来到第十九天。

昨天我们讲了结构化输出：用工具加 JSON schema，把语法错误消除在机制里。我们也留了一个尾巴：schema 保证字段在、类型对，可保证不了数值对。总额对不对，值有没有放错字段，源文档没写的信息有没有被编出来，这些是语义错误。今天就接着这个尾巴讲。

前半节讲 4.4：校验不过，怎么带着错误再试一次，以及哪些错误再试也没用。后半节讲 4.5：成本想省一半，哪些任务能放进 Message Batches，哪些不能。

### welcome-02 · 两件事的联系

这两件事看着分开，其实在同一条抽取流水线里会碰到一起。设想你每晚要处理几千张发票：要不要实时？不要，那可以走批处理省钱。批处理跑完，结果回来，你要校验：加得上吗，字段对吗？不过关的，带着错误再试一次。所以今天你学的是一条完整的流水线怎么搭。

### welcome-03 · 今天下课你手里有什么

今天下课，你手里有一条画好的校验重试环，还有三个任务的批处理判断。

好，我们开始。

## 讲解 · 校验、重试：什么能救，什么救不了

### idea-01 · 带着错误再试

先看场景。发票抽取出来了，你写了一段校验：把行项目的金额加起来，和抽出来的总额比，不相等，就算校验失败。

校验失败以后怎么办？有一个最容易的做法：把同一个请求原样再发一遍。这叫裸重试。它通常没用。模型拿到的信息和上一次一模一样，往往复现同样的错。

正确的做法，是带着错误再试。重试的消息要有三样东西：原文档，上一次失败的抽取结果，以及具体的校验错误。比如：“行项目金额加起来是一千二百八十，你抽出的总额是一千二百零八，两者对不上，请核对原文档，修正后再给出结果。”你看，它知道哪一处错了，知道错在哪里，还能回头对照原文。这样的重试，才有改对的可能。

顺便说一句校验放在哪。加总、必填、枚举这些检查，写成普通的程序逻辑，放在模型外面跑，它又快又不会累，每次的判定还一模一样。别让模型自己检查自己的加法，那样检查的和被检查的是同一个脑子。你要的是一个独立于它的判官，这个思路明天会讲得更透。

### idea-02 · 有的错，重试也没用

这里很多人会卡住：以为只要校验失败，就重试，多试几次总能好。不是。重试只对“再来一次有可能成功”的错有效。

最典型的，是源文档里根本没有这个信息。比如一张发票，上面没有写供应商的税号，你的校验说“税号缺失”，让它再试。再试多少次，它也变不出源文档没有的东西。更糟的是，它可能为了让校验通过，编一个出来。又或者，某个字段需要外部知识，而模型手里没有。这些情况，重试是白烧成本。该怎么办？字段设计成可空，诚实地返回空；或者转人工审。

考试里很爱出这样一道题：两份文档，一份总额对不上，一份某个字段在源文本里压根没有。正确答案是分别处理。总额对不上的，带着错误重试；字段根本不存在的，返回空或转人工。不是两个都重试，也不是两个都不重试。

我再给你一条自检：看到“重试”“提高重试次数”这几个字，先问一句，这个错重试有救吗？有救，是格式错了、算错了、放错字段了，原文档里本来有答案。没救，是原文档里就没有。

## 讲解 · 批处理：什么时候能省一半

### read-01 · Message Batches 的特点

再讲 4.5。Message Batches API，批处理接口，最大的好处是便宜：成本省百分之五十。

代价是时间。大多数批次一个小时内完成，但设计的时候，要按最长的情况算：结果要等全部完成，或者满二十四小时，先到的为准；二十四小时没跑完，就过期。而且它是异步的，没有延迟保证。你交上去，什么时候回来，你不能指望。

每个请求，你要给一个 `custom_id`。回来的结果，靠它对应到请求。它的实用价值很具体：一批里有几条失败了，靠 `custom_id` 你能一条条找出来，单独挑出来重新提交，不用整批重跑。

### read-02 · 什么任务适合，什么不适合

判断一个任务适不适合批处理，问两个问题：有没有人或者系统在线等结果？能不能容忍延迟？

适合的，是能容忍延迟、没人等着的。隔夜批量翻译课程描述，每周一次的内容审计，每晚处理一批发票。不适合的，是有人在线等的：实时客服机器人，注册页面上的即时回复，一个必须通过才能放行的审核步骤。后者要走同步接口。

所以当经理说“全部切到批处理，省一半钱”，你的回答是：只把能容忍延迟的部分迁过去，在线等结果的留在同步接口。

拿一条产品线举例就清楚了。会员刷题 App 里，晚上批量给题库生成解析，没人等，走批处理；同一个 App 里，学员在页面上问 AI 导师一个问题，人就在屏幕前，必须走同步。同一个产品，两种任务，两种接口，各取所需。读题的时候，抓住题干里“用户在等”“必须先返回才能放行”这几个词，就能把批处理排除掉。

还有一个小边界，容易被忽略。批处理的请求，可以带工具定义，也可以带多轮的历史。但考纲写明，单个请求里做不了多轮的工具调用：它没法中途停下来，等你执行完工具，再把结果交回来。所以需要“调一个工具，看结果，再决定下一步”这种来回的任务，别选批处理。

## 课堂提问 · 考考你

### check-01 · 三句快问

停一下，考你三句。

第一句：校验失败了，把同一个请求原样再发一遍，会怎样？通常复现同样的错。要带着原文档、失败的结果和具体的校验错误一起重试。

第二句：某份文档，一个字段在源文本里根本没有，校验提示缺失。该重试吗？不该。再试也变不出来，设成可空，或者转人工。

第三句：每个批处理请求上的 `custom_id` 是干什么的？把结果对应回请求，失败的几条可以单独挑出来重新提交。

## 老师演示 · 一条夜间发票流水线

### demo-01 · 先选批处理，再校验

我来演示一下，一条夜间发票抽取的流水线，我怎么设计。场景是考试里的结构化数据抽取。

先问：要不要实时？不要，业务第二天早上才看，所以走批处理，省一半钱。每个请求带 `custom_id`，我拿发票文件的编号做它，这样回来的结果能对上是哪张发票。

批次跑完，结果回来。我写一个校验：行项目金额加总，等不等于总额；必填字段在不在；币种是不是落在枚举里。每张发票过一遍。

### demo-02 · 分流：重试、可空、转人工

校验有三种结果。

通过的，直接入库。

不过的，我要分流。看错误是哪一类。总额对不上、值放错字段，是原文档里有答案的，我把这三样东西装进重试消息：原文档，上次的抽取结果，具体的校验错误，再交给它一次。重试可以放进下一批，也可以用同步接口立刻处理，看有多急。

要是错误是“某个字段源文档里没有”，我不重试。字段已经设成可空，它返回了空，我就把它标成“需要人看”，转人工。

重试以后还不过的，别无限试。一个循环要有出口，试了几次还不过，就按“自动处理不了”来办，转人工。

你看，整条流水线里，批处理管省钱，校验管语义，重试只救能救的，救不了的交给人。每一层的职责都很清楚。

## 你来做 · 你来做

### practice-01 · 第一件：画一条校验重试环

现在轮到你。第一件事，为一条抽取流水线画校验重试环。写清楚：校验哪几项；校验不过，重试消息里放哪三样东西；哪几类错误不重试，直接转人工或返回空；重试几次还不过怎么办。画成一张小图，或者写成几行步骤，都可以。

### practice-02 · 第二件：三个任务该不该用批处理

第二件事，下面三个任务，各判一次：批处理，还是同步，写一句理由。一，每晚给五千条用户评论做情感标注，第二天早上出报表。二，一个客服助手回答用户的问题，用户在页面上等。三，一个 agent 为每份合同依次调用查询工具，根据查询结果决定下一步要查什么。

写完这两件事，今天就做完了。

## 常见错误 · 这里很多人会卡住

### verify-01 · 四个常见的坑

说四个常见的坑。

第一个，裸重试。不带错误信息，原样再发，模型多半复现同样的错。

第二个，对源文档里没有的信息重试。再试也变不出来，还可能逼它编。该设成可空，或转人工。

第三个，把所有任务都切到批处理。在线等结果的、阻塞放行的，都要走同步接口。

第四个，把需要多轮工具调用的任务放进批处理。单个请求里做不了中途执行工具、再交回结果这件事。

## 小结与小测 · 小结与小测

### wrap-01 · 今天就记三句

今天就记三句话。一，校验不过，带着原文档、失败的结果、具体的校验错误再试；原文档里根本没有的信息，重试无效，设成可空或转人工。二，批处理省百分之五十，但可能等到二十四小时，没有延迟保证，适合能容忍延迟的任务。三，`custom_id` 把结果对应回请求，失败的单独重提交。

明天是这一段的关卡日，第二十天：多实例、多轮 review。我们讲一个特别有意思的问题：为什么让同一个会话自己检查自己，不可靠；以及一个改了四十个文件的 PR，该怎么设计审查架构。明天见。

### 小测（5 题）

> 匠人自己出的题，不是官方题。题干和选项是英文，解析是中文。

**1.** An extraction pipeline validates that line-item amounts add up to the stated total. For one invoice they do not. Which retry request is most likely to fix the problem?

- A. Resend the identical request unchanged.
- B. Resend the request with the sentence "Be more careful with arithmetic".
- C. Resend the request with a higher temperature.
- D. Resend the original document, the failed extraction and the specific validation error ("line items sum to 1,280 but the extracted total is 1,208").

答案：D。重试消息要带原文档、失败的抽取结果和具体的校验错误，模型才知道错在哪里并对照原文修正。A 是裸重试，通常复现同样的错；B 是一句态度词；C 与问题无关。

**2.** A pipeline processes two invoices. Invoice 1: the line items do not add up to the total. Invoice 2: the supplier's tax ID is required by the validator, but the printed invoice contains no tax ID. What is the best handling?

- A. Retry both with the validation errors attached.
- B. Retry invoice 1 with the error attached; for invoice 2 allow a null and route it to human review.
- C. Retry neither; send both to human review.
- D. Retry invoice 2 until the model produces a tax ID.

答案：B。第一份的答案在原文档里，带着错误重试有救；第二份的信息源文档里根本没有，重试变不出来，还可能逼出编造，应返回空并转人工。A、D 对没有的信息重试；C 放弃了本可自动修正的那份。

**3.** A company wants to cut costs by moving workloads to the Message Batches API. Which workload is the best fit?

- A. A weekly re-extraction of 6,000 archived contracts, reviewed on Monday morning.
- B. A chat assistant answering users on a sign-up page.
- C. An agent that calls a lookup tool repeatedly and decides the next lookup from each result, all within one request.
- D. A pre-merge security check that must finish before a developer can merge.

答案：A。能容忍延迟、没有人在线等结果，适合批处理。D 是阻塞步骤；B 有用户在线等；C 单个批处理请求里没法中途执行工具再交回结果。

**4.** After a batch of 3,000 requests completes, 40 results contain errors. What lets the team resubmit only those 40 requests?

- A. The order in which the results were returned.
- B. The time each request took to complete.
- C. The `custom_id` supplied with each request, which is returned with its result.
- D. Resubmitting the whole batch and discarding duplicates.

答案：C。`custom_id` 把每条结果对应回原请求，失败的几条可以单独挑出来重新提交。A 不可靠，结果顺序不能当对应关系；B 与对应无关；D 浪费成本。

**5.** A manager says: "Batch processing is 50% cheaper, so move everything to it." Which response is most accurate?

- A. Move only the work that tolerates delay; batches are asynchronous, may take up to 24 hours and carry no latency guarantee, so work someone is waiting on stays synchronous.
- B. Disagree: batches cost the same as synchronous calls.
- C. Agree, but only for tasks that use tools.
- D. Agree: batch results always return within minutes.

答案：A。批处理省 50%，但异步、可能要等到 24 小时、没有延迟保证，所以只迁能容忍延迟的部分。D 与事实不符；B 说成本一样，错；C 的工具条件与适合与否无关。

---

## 今天配套的官方内容

1. **官方 Notebook · Batch Processing with Message Batches API**（anthropics/claude-cookbooks，MIT 许可，预留 20 分钟）
   - 看哪里：「Monitoring Batch Progress」「Retrieving Results」
   - 为什么看：提交、查进度、按结果类型处理，一条批量任务走完。
   - 放在哪：[`official/claude-cookbooks/misc/batch_processing.ipynb`](../official/claude-cookbooks/misc/batch_processing.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/misc/batch_processing.ipynb>

2. **官方文档 · [Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Batch limitations」
   - 为什么看：题目爱考“这活能不能走批量”，限制都在这一节。
   - 打开方式：点链接到官网看，免费
