# Day 1 · 这张证考的是排查，不是背书

- 域：总览（八个域全部）
- 学完能做到：说出八个域和各自的权重；认出「读材料、找根因」这种题型
- 小练习：八域自评表，标出自己最弱的三个域
- 时长：约 15 分钟 · 讲课：小飞老师

---

## 开场

### 打个招呼

你好，我是小飞老师。接下来三十天，我陪你把 Claude Certified Developer – Foundations 这张证拿下来。考试代码是 CCDV-F，后面我就这么叫它了。

我知道你为什么来。可能是老板说了一句「咱们组得有人有这个证」；也可能是你自己用 Claude 写了大半年代码，想要一张纸证明一下。不管哪种，先说一句：你来对地方了，而且你不用一次学完。每天十五分钟，加一个小练习，就够了。

### 今天做完你手里会有什么

今天不写代码。今天做完，你手里会有一张八域自评表。八行，每行写一件你自己真做过的事，最后圈出三个最弱的域。这张表后面二十九天都会用。哪个域花多少时间，就看它。

---

## 讲解 · 它到底考什么

### 先说一个你肯定遇到过的场景

想象一下。周五下午，产品经理跑过来说：「客服机器人回答到一半就断了，可前端显示已完成。用户投诉一下午了。」

你打开日志。HTTP 状态 200，没有报错。你会先看哪里？

如果你脑子里蹦出来的是「看一下这次响应是为什么停的」，恭喜，你已经有这门考试要的那种直觉了。如果你想的是「先把超时时间调长一点试试」，也别慌，这三十天就是来改这个习惯的。

### 这门考试的题，大多长这样

现行的考纲是 v1.1，2026 年 12 月 7 日起用。里面的考点，大多以同一个动作开头：分析一段 trace，分析一段报错，分析一份用量数据，分析一个配置文件。

所以一道题通常是三件东西。一段现象：响应断了、账单没降、agent 停不下来、工具老被调错。一份材料：几行日志、一段 usage 字段、一个 settings 文件。一个问题：哪项改动最直接地解决它。

难就难在，四个选项往往都「有点用」。调大输出上限，有点用。多重试几次，有点用。在 prompt 里加一句「请务必」，也有点用。但只有一个是修在根因上的，其他三个都只是把症状压下去。

这里很多人会卡住。工程师的本能是「先让它跑起来」。考试要的是「先找到为什么」。

### 八个域，八块地

考纲一共八个域，权重我念一遍，你不用背，扫一眼就行：

- 域 1，Agents and Workflows，17%。
- 域 2，Applications and Integration，20%，全卷最重。
- 域 3，Claude Code，8%。
- 域 4，Eval, Testing, and Debugging，10%。
- 域 5，Model Selection and Optimization，12%。
- 域 6，Prompt and Context Engineering，15%。
- 域 7，Security and Safety，8%。
- 域 8，Tools and MCP，10%。

你可能在网上看过老攻略，说 Claude Code 才 3% 多，可以跳；评估调试不到 3%，也可以跳。那是旧版考纲的数。v1.1 里 Claude Code 是 8%，评估调试是 10%，两块加起来 18%。现在再跳，就是主动送分了。

还有一件事：旧攻略花大篇幅讲的第三方 agent 框架，新考纲里已经没有了。不用准备。

---

## 课堂提问

### 你先想一想

回到刚才那个场景。客服机器人回答到一半断了，前端显示完成，HTTP 200。给你四个修法：

A，把 HTTP 客户端的超时时间调长。B，回答看着太短就自动再发一次。C，以真正的结束事件为准，并读一下 stop_reason，按原因分别处理。D，在 system prompt 里写「请完整回答」。

先别往下听，自己选一个。

### 讲一讲

选 C 的，对了。A 也许让断的次数变少，但它没回答「为什么前端会以为完成了」。B 是碰运气，多花一次钱，下次还可能断。D 是叮嘱，模型听不听是它的事，而且问题根本不在模型那边。

你看，A、B、D 都不算错得离谱。这就是这门考试的味道。我们后面会专门讲 stop_reason 和流式事件，今天你先记住这个判断顺序：先找根因，再选修法。

---

## 老师演示

### 我是怎么做自评的

我拿自己当例子，填一遍自评表给你看。

域 1，我写：「写过一个查订单的工具调用循环。」够了，一句话，一件真事。域 2，我写：「接过流式，但没认真处理过断流。」你看，我把不熟的那半句也写上了。域 4，我写不出来。我确实没给 Claude 应用正经写过评估。那就空着，旁边画个圈。

写完八行，我数了一下，空着的、写得心虚的有三行：域 4 评估，域 7 安全，域 3 Claude Code 的权限模式。这就是我的三个弱域。

你会发现，自评最有用的地方不是那几行写满的，是那几行写不出来的。

---

## 动手

### 填你的八域自评表

打开一个空文档，写八行，每行一个域的名字和权重。每行后面写一件你自己真做过的事，一句话。做过一半的，就把没做过的那半也写上。完全没碰过的，空着。

写完以后，圈出三个最弱的域。看到什么算做对？八行都有内容或者明确空着；三个圈是你真心觉得最没底的，不是权重最小的。

这张表存好。第 28 天模考完，我们会拿它出来对一对，看看你当初的感觉准不准。

---

## 常见错误

### 这里很多人会卡住

第一个，自评写成了「了解 MCP」「熟悉 prompt」。这种话写了等于没写。写一件事，一件你能讲出细节的事。

第二个，看到权重小的域就想跳。域 3 和域 7 各 8%，70 题里加起来也有十来道。跳过它们，就是把及格线往自己脸上推。

第三个，把 720 分当成「答对 72%」。不是。720 是 100 到 1000 的量表分。这事明天细讲。

---

## 小结

### 今天带走三句话

这门考试考的是排查：给你材料，让你找根因，选最直接的修法。

八个域，域 2 最重，20%；Claude Code 和评估调试合计 18%，别再按老攻略跳过。

你手里有一张自评表，三个弱域已经圈出来了。

明天我们讲报名。这件事比你想的麻烦一点，早办早安心。

---

## 小测

**Q1.** A support bot built on the Messages API sometimes stops mid-sentence, but the front end marks the reply as complete. The HTTP status is 200 and there is no error in the logs. Which change goes after the cause?

- A. Increase the HTTP client timeout.
- B. Resend the request whenever a reply looks too short.
- C. Add "Always give a complete answer" to the system prompt.
- D. Treat a reply as complete only after the real end-of-message event, and branch on `stop_reason`.

答案：D。解析：问题在于前端没有按真正的结束信号判断「完成」，也没读 stop_reason 去区分正常结束和被截断。A 可能让断的次数少一点，但没修判断逻辑；B 是碰运气，还多花一次钱；C 是叮嘱模型，而毛病出在你的代码。

**Q2.** Under the v1.1 exam guide, which domain carries the most weight?

- A. Agents and Workflows
- B. Applications and Integration
- C. Prompt and Context Engineering
- D. Claude Code

答案：B。解析：Applications and Integration 占 20%，是八个域里最重的；Agents and Workflows 17%，Prompt and Context Engineering 15%，Claude Code 8%。

**Q3.** A colleague says, "Claude Code and evaluation are tiny in this exam, so we can skip them." Based on the v1.1 weights, what is the best reply?

- A. Agreed, together they are under 6%.
- B. Only Claude Code can be skipped; evaluation is large.
- C. Neither appears in the v1.1 blueprint.
- D. Together they are 18% (8% and 10%), so skipping them gives away a lot of points.

答案：D。解析：不到 6% 是旧版考纲的数。v1.1 里 Claude Code 8%、Eval, Testing, and Debugging 10%，合计 18%。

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
