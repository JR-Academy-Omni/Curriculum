# Day 1 · 这张证考的是排查，不是背书

- 域：总览（八个域全部）
- 学完能做到：说出八个域和各自的权重；认出「读材料、找根因」这种题型；知道考场规矩和三十天的排法
- 小练习：八域自评表，标出自己最弱的三个域
- 时长：约 17 分钟 · 讲课：小飞老师

> 本课旁白以 `narration/script.json` 为准，这份课文与它同步。考试数字来自 `SYLLABUS_OFFICIAL.md`（v1.1，2026-12-07 起适用）。

---

## 开场

### 周五下午的场景

想象一下，周五下午四点，你刚想合上电脑，产品经理端着咖啡走过来，脸色不太对。他说客服机器人回答到一半就断了，前端却显示已完成，用户从中午投诉到现在。

我是小飞老师，接下来三十天我陪你备考一张证。全名是 Claude Certified Developer – Foundations。考试代码是 CCDV-F，后面我就这么叫它。你面前这个周五下午，就是它真正在考的东西。

今天不写代码，也不背题。我们把这个下午走一遍，再看考试怎么出题、八个域怎么分，最后你会亲手填出一张自评表。往后每天一课，讲完做一个小练习，三十天的时间往哪里使，就看这张表。

---

## 讲解

### 客服机器人说了一半：三处线索

先看左边这段对话。用户问退款到账了吗，机器人答到“预计会在”就没了，气泡下面还挂着一个绿色的已完成。右边有三处线索，你一个一个点开。

先点前端。它写着已完成，看着让人放心，可这个完成是前端自己判的。假如它的写法是请求一收尾就标完成，那话没说完它也照标，因为它不知道这句话该有多长。

再点日志。HTTP 状态码是 200，没有任何报错，很多人看到这里就开始猜了。可 200 只说明一件事：请求送到了，响应也回来了。话有没有说完，它不管。

最后一处才是关键。每个成功的响应里都带着一个字段叫 stop_reason，回答的就是它为什么停下来。假如这次的值是 max_tokens，说明话撞到了字数上限，被拦腰截断。可代码里没人读过它，这个字段的各种取值，我们第 4 天细讲。

前端说已完成，日志说 200，两位都很自信，只可惜谁也没替那句话负责。所以你排查时要先问的，是它为什么停，修法留到后面再想。

### 一道题给你三样东西：现象、材料、问题

接着说考试怎么出题。官方考纲里，大多数考点的开头是同一个动词：分析。分析 trace，分析报错，分析用量，分析配置。所以一道题，通常会递给你三样东西。

第一样是现象，也就是出了什么事，比如 agent 停不下来，账单不降，工具老被调错。这多半就是有人在周五下午敲你桌子时说的话。

第二样是材料，点中间的页签一个个看。trace 是一份流水账：模型这一步想调哪个工具，工具回了什么，下一步又做了什么。高亮的两行里，同一个工具被调了两次，回来的都是空列表。

报错一般就几行：HTTP 状态码，错误类型，一句说明。400 加 invalid_request_error，是说请求本身有问题。说明里写着，这个模型不接受预填的 assistant 消息。

用量叫 usage，每次响应里都带，记着这次用了多少 token。高亮的两行都是 0，意思是这次既没写缓存，也没读缓存，账单当然降不下来。

配置文件比如 Claude Code 的 settings.json。permissions 里有两个清单，allow 放了 Read，deny 是空的。也就是说，没有东西拦着它读文件。

第三样是问题，几乎都是同一句：哪项改动最直接地解决它？注意最直接这三个字，它是个限定词。四个选项往往都有点用，所以后面我们专门练怎么读。

### 症状会回来，根因不会

难就难在，四个选项往往都有点用，所以先分清两个词。症状是你眼睛看到的现象，比如回答断了。根因是它背后的原因，比如没人去问它为什么停。左边的按钮，你可以试试看。

拿客服机器人走一遍。你把输出上限调大，这一次回答写完了，灯灭了，大家松一口气。

可是下一位用户的问题更复杂，回答更长，又撞到了新的上限，灯又亮了。多重试几次是碰运气，还要多花一次钱。在 prompt 里加一句请务必，是叮嘱模型，可毛病出在你自己的代码。而且前端还是不知道这次断没断。

最后这个按钮，先找它为什么停，再去改那里，灯灭了就没再亮。你可能会想，线上着火，先让它跑起来不行吗？止血当然可以，可题目问的是哪项改动最直接地解决它，这个弯越早转过来越好。

### 怎么读一道题

读题的顺序：先读最后一句看它问什么，再圈出限定词（most directly、first、most reliably、without 这类），回材料找证据行，最后才排除。

练习用的题（我们自己编的，不需要 Claude 知识）：

```
A nightly report agent now sends every report twice. The scheduler log shows:
23:00:00  start report-nightly  run=a1
23:00:30  timeout, retry        run=a2
23:01:20  run=a1  email sent
23:01:34  run=a2  email sent
Which change most directly stops the duplicate emails?
A. Switch to a larger model.
B. Tell the agent in the prompt to check whether the report was already sent.
C. Set the scheduler timeout above the job's normal run time.
D. Delete the second email each morning.
```

来一道不用任何 Claude 知识就能做的题。定时报表 agent 每晚发邮件，结果每封都发了两遍，日志里同一个 job 被调度了两次。读这种题，别从头读，先跳到最后一句，看它问什么。

第二步，圈出限定词。屏幕上这句问的是哪项改动最直接地停掉重复邮件。最直接这个词，把凡是能缓解的办法都挡在了外面。同类的词还有 first、most reliably、without。

第三步，回到材料，找能支持答案的证据行。这里有两行很关键：30 秒就超时重试，而 a1 要到 01:20 才发出信。也就是说，a1 还没做完，调度器就又启动了 a2。

到这里才开始排除。每个选项都问一句：日志里有证据支持它吗？没有证据的，不管听着多合理，都先划掉。下一页，我们就这样把四个选项一个个过一遍。

### 四个选项，逐个问证据

还是这道题，四个选项摆出来了。你先别急着看答案，点开每一项，看看它为什么会骗到人。

A 是换更大的模型。听上去有道理，大模型更聪明，出错更少。可日志里没有一封邮件是写错的，是同一个 job 被调度了两次，换成再大的模型，也还是跑两遍。

B 是在 prompt 里叮嘱它先查有没有发过。这个想法不蠢，可 a2 启动的时候，a1 还在跑，信根本没发出去，a2 去查也查不到。再说叮嘱本来就不是机制。

C 是把超时时间提到比任务正常耗时更长。证据就在日志里：30 秒一到就重试，而 a1 要跑 80 秒才发完信。重试是由超时触发的，改它就切断了源头，所以 C 对。

D 是每天早上手动删掉第二封。用户当天就不抱怨了，所以它最诱人，还顺便给你安排了一份稳定的早班。可第二封信每晚照发，症状压住了，根因原封不动。

### 考场上的规矩

先把考场的事交代清楚。一共 70 题，其中 60 题计分，另外 10 题不计分，而且考场上不会告诉你哪些是哪些。所以每一题都当成计分题认真做。

时间是 120 分钟，平均下来每题一分四十三秒左右，比你想象的紧。题型是情景选择题，先给你一个场景，再问你怎么办。

题有单选，也有多选，每道题都会写明该选几个。考试是闭卷，全程监考，线上监考或者去考场都行。没有前置要求，没考过别的证，也能直接报。

多选题怎么做？先看它让你选几个，这个数字就写在题目里。然后把每个选项当成一道判断题，单独问：它对不对，有证据吗？你看屏幕上这道，要选两个，我们一项一项判。

最后一个问题：只选对一半，有没有分？官方考纲没写多选给不给部分分，所以我不知道，网上的说法也都不是官方的。稳妥的办法，是按全选对来准备。

### 八个域（一）：最重的四个

考纲一共八个域，柱子越高，分越多。先看最高的域 2，应用与集成，占百分之二十。旧版里它占三分之一左右，现在降了，可还是最重。它会递给你一段断流的日志，或者一段不分错误类型的重试代码，让你指出错在哪。

第二高是域 1，agent 与工作流，百分之十七。材料通常是一段 trace，同一个工具被一遍遍调用，没有人喊停。你要判断这个循环缺了什么，是终止条件，还是上下文管理出了问题。

再往下是域 6，prompt 与上下文，百分之十五。材料是一段效果变差的 prompt，加上评估里跑出来的几条失败输出。题目问你改哪里最管用，而且改完不能把之前好的用例弄坏。

域 5，模型选择与优化，百分之十二。常见的材料是一组 usage 数据，缓存命中是 0，或者成本大头不知道在哪。你要先读出钱花在了哪，再选对优化办法。

### 八个域（二）：另外四个，别跳过

再看矮一点的四根。域 4，评估、测试与调试，百分之十。材料是几条失败的输出，要你判断问题出在集成层，还是模型输出本身。虚线是旧攻略里的高度，评估当年只有百分之二点六。

域 8，工具与 MCP，百分之十。典型的材料是两个名字相近的工具，Claude 老是调错。解法多半是改工具的描述和返回的错误信息，这比在 system prompt 里泛泛叮嘱管用。

域 3，Claude Code，百分之八。材料常常是一份 settings.json，或者一段 headless 的配置。旧攻略里它才百分之三点一，所以网上不少人说可以跳，现在它涨到了八。

域 7，安全，也是百分之八。材料可能是一个会读外部网页的 agent，权限一路开到底，让你选分层的防护。指望一句请不要照做就拦住注入，是靠不住的。

旧攻略花大篇幅讲的第三方框架，新考纲里已经没有了。Strands、LangGraph、PydanticAI 这三个名字，考试不会问。评估和 Claude Code 合起来百分之十八，现在跳过它们，考试中心也不会给你写感谢信。

---

## 课堂提问

### 你先想一想

回到周五下午的机器人。客服机器人回答到一半断了，前端显示完成，HTTP 200。给你四个修法：

A，把 HTTP 客户端的超时时间调长。B，回答看着太短就自动再发一次。C，等真正的结束事件，再按 stop_reason 分别处理。D，在 system prompt 里写「请完整回答」。

回到周五下午的机器人，现在把它变成考试里的样子。题目是英文的，因为真考也是英文，你先读一遍，读不懂就点看中文。按刚才的顺序来：最后一句问什么，限定词是哪个，证据在哪几行。

四个选项里，有三个都能让灯暂时灭掉。你要找的，是回答了它为什么停的那一个。自己选一个，我等你。

### 讲一讲

我们一起看，答案是 C。以真正的结束事件为准，并读 stop_reason，按原因分别处理。其他三个都只是把症状压下去，根因没动。

---

## 三十天怎么排

接下来看三十天怎么排。第 1、2 天讲考试和报名，第 3 到 27 天按域讲内容，每个域占几天，大致跟权重成比例。点上面任何一个域，下面就会亮出它在哪几天。

你看域 2，权重最高，占第 3、4 天和第 9 到 12 天，一共六天。域 1 占第 5 到 8 天。评估只有两天，可它的诊断方法，在第 28、29 天的模考复盘里会再练。

最后几天是收尾。第 28 天做模考 A，按真考条件做完 70 题，第 29 天补最弱的域，隔两天以上做模考 B，也就是第 31 天。弱域想多花时间，办法很朴素：到了那几天把练习多做一遍，模考复盘后再按错得最多的域补。

---

## 老师演示

### 替小林填一遍自评表

假如有位工程师小林，写了大半年客服机器人，我们替他把八域自评表填一遍。规则只有一条：每行写一件他真做过的事，一句话。域 1，他写：给客服机器人写过查订单的调用循环。

域 2，他写：接过流式回答，但没认真处理过断流。留意后半句，没做过的那一半他也写了出来，以后一眼就能看出缺在哪。

域 3，他天天用 Claude Code，可权限模式没弄明白，就写这句。域 5、6、8 也都有真事可写，我就不一行行念了。

域 4 评估，小林想了很久，写不出来，他确实没给应用写过评估。域 7 安全也一样。空着就空着，没人会扣你分，然后把这三行圈起来。

那怎么分清自己是真会，还是只觉得眼熟？问自己一句：当时哪里出过错，后来怎么改的？说得出细节，就是真会。说不出来，多半只是眼熟。

---

## 动手

### 填你的八域自评表

现在填你自己的。一个域一个域来，每个写一件你真做过的事，一句话。做过一半的，把没做过的那半也写上，完全没碰过的，就老老实实点没碰过。

八个都过完，圈出三个你最没底的域。圈的是最没底的，不是权重最小的。写不出细节的那几行，其实最值钱，因为后面的时间怎么分，全看它们。

---

## 常见错误

### 听着有道理的三种想法

第一种想法，是自评表上写了解 MCP、熟悉 prompt。这种话到了考场一点用也没有，因为它没有细节。题目会问某个字段、某行配置会怎么样，只有做过的人才答得出，所以要像小林那样，写一件能讲出细节的事。

第二种，是看到权重小就想跳。域 3 和域 7 各占百分之八，加起来十六，按 70 题粗算，有十道上下。你可能会想，通过只看总分，少一个域也无妨。这话对了一半：各域的百分比只用来诊断，可丢掉的题，得靠别的域补。

第三种，是把 720 分当成答对百分之七十二。720 是 100 到 1000 的量表分，不是答对题数的比例，所以不能拿 70 题乘零点七二来算。这个分数怎么看，明天细讲。

---

## 小结

回头看看你刚填的那张自评表。圈起来的三个域，就是接下来二十九天要多留心的地方：每天的课照常听，轮到那个域的几天，练习多做一遍。

从明天起，每天学完，回到这张表上，把那一行改得更具体，写进你刚做完的练习。到第 28 天模考以后，我们拿它出来对一对，看你一开始的感觉准不准。

明天的课讲报名。账号、公司域名邮箱、Pearson 结账，这条链路比你想的麻烦一点，早办早安心。下面还有五道小题，先把今天的内容过一遍。

---

## 小测

**Q1.** Which description fits most items under the v1.1 exam guide?

- A. Recite the definition of every term in the Messages API reference.
- B. Write a complete program from scratch before the time runs out.
- C. Read the evidence, find the cause, pick the fix.
- D. Name the release date of each model in the Claude family.

答案：C。解析：考点大多以“分析一段 trace、报错、用量数据或配置”开头。题目给材料，你找根因，再选最直接解决它的那一项。

**Q2.** Under the v1.1 exam guide, which domain carries the most weight?

- A. Agents and Workflows
- B. Applications and Integration
- C. Prompt and Context Engineering
- D. Claude Code

答案：B。解析：Applications and Integration 占 20%，是八个域里最重的。Agents and Workflows 17%，Prompt and Context Engineering 15%，Claude Code 8%。

**Q3.** A colleague says, "Claude Code and evaluation are tiny in this exam, so skip them." What is the best reply under v1.1?

- A. Agreed, together they are under 6%, so skip them.
- B. Only Claude Code can be skipped, because evaluation is large.
- C. Neither appears in the v1.1 guide, so there is nothing to skip.
- D. Together they are 18%, so skipping them gives away points.

答案：D。解析：不到 6% 是旧版考纲的数。v1.1 里 Claude Code 8%，Eval, Testing, and Debugging 10%，合计 18%。

**Q4.** An agent keeps calling the same tool and never finishes. What should you do first?

- A. Read the trace to see why it calls the tool again.
- B. Restart the agent every time it starts looping so the cost stays low.
- C. Switch to a larger model and hope the loop goes away on its own.
- D. Give the agent more time to finish before you look at anything.

答案：A。解析：先从材料里找原因。重启、换模型、多等一会儿都没有回答“它为什么又调了一次”，症状过一阵还会回来。

**Q5.** Which line is the most useful entry in your self-assessment sheet?

- A. Familiar with MCP and comfortable with prompt design in general.
- B. Wired up streaming once; never handled a dropped stream.
- C. Very good at prompts and prompt engineering across projects.
- D. Know agents well and have worked with them for a long time.

答案：B。解析：它写的是一件真做过的事，还说清了哪一半没做过。“熟悉”“很会”“很懂”看不出你到底会什么。

---

## 今天配套的官方内容

1. **官方页面 · [认证常见问题（Anthropic Partner Academy）](https://anthropic-partners.skilljar.com/page/faq-certifications)**（预留 10 分钟）
   - 看哪里：常见问题列表里和今天有关的几条
   - 为什么看：先看官方怎么介绍这几张证、谁能考，心里有张地图。
   - 打开方式：点链接到官网看

2. **官方课程 · [What is the Claude Platform?（Claude Platform 101）](https://academy.claude.com/courses/claude-platform-101/what-is-the-claude-platform)**（Claude Academy，整节官方标注 6 分钟）
   - 看哪里：整节
   - 为什么看：六分钟认清 API、SDK、Claude Code 各站在哪，八个域就不再是一串生词。
   - 打开方式：点链接到官网看，免费，不登录也能看
