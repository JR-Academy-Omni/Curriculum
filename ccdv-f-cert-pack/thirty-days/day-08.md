# Day 8 · 必须做到的事交给 hook，从 trace 看缺了什么

- 域：1 Agents and Workflows（17%）· Agent SDK Construction and Hooks、Agent Pattern Diagnosis
- 学完能做到：分清哪些要求放 prompt、哪些放 hook；从 trace 判断缺了终止条件、subagent 隔离、记忆还是上下文管理
- 小练习：给第 5 天的循环加一个工具调用前的检查；读三段 trace，各写一句缺了哪个模式
- 时长：约 15 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

今天是域 1 的最后一天。我先跟你说，今天这个知识点，是整份考纲里出现频率最高的一种对错。你把它吃透，后面安全、Claude Code 两个域都能直接用上。

### 今天做完你手里会有什么

你的循环多了一道检查：工具执行之前，代码先看一眼，不合格就拦下。还有三段 trace 的诊断笔记。

---

## 讲解 · prompt 管偏好，hook 管必须

### 一个让人睡不着的场景

你在 system prompt 里写：「删除任何文件之前，必须先向用户确认。」测了一百次，九十九次都乖乖确认了。第一百次，它直接删了。

模型大多数时候会照 prompt 做，但不是每一次。对风格、语气、偏好，这没问题。对「必须」「每次」「绝不」，这不够。

### 放进代码，确定地执行

凡是「必须」「每次」「绝不」的要求，放进代码，确定地执行。在 agent 里，这个代码通常就是 hook。

风格、偏好，写在 prompt 里。

某类工具调用之前必须检查、必要时拦下，用工具调用前的 hook。

每次工具调用之后必须记日志、跑检查，用工具调用后的 hook。

某些命令永远不许执行，用权限规则加 hook。

### 考题怎么出

几乎每次都是这个样子：一个选项说「在 system prompt 里强调这条规则，标成最重要」，另一个选项说「加一个 hook，在调用前确定性地拦截」。

题干里只要有「必须」「不能有一次例外」「监管要求」，选 hook。这里很多人会被「多加几个 few-shot 范例」「换更听话的模型」这种选项晃一下。它们都让合规的概率更高，但没有一个能保证每一次。

---

## 讲解 · 从 trace 看缺了什么

### 一张对照表

我把最常见的五种现象念给你，你对着自己的经验想一想。

工具调用一轮接一轮停不下来：缺终止控制。按 stop_reason 判断，加最大轮数和预算。

模型同时返回了文字和工具调用，代码只看第一块就退出：终止判断写错了。按 stop_reason 是不是 tool_use 来判断。

主 agent 的上下文被子任务的大段原始结果塞满：缺 subagent 隔离。交出去，只带回摘要。

第二天接着做，agent 把昨天问过的问题又问一遍：缺跨会话记忆。把要保留的信息写到外部存储，下次开始时读回来。

跑到后面开始忘了最初的要求：缺上下文窗口管理。压缩历史、清掉旧的工具结果、把关键要求放在稳定的位置。

---

## 课堂提问

### 你先想一想

一个理赔 agent，监管要求：金额超过某个阈值的理赔，在调用付款工具之前，必须查一遍欺诈名单，没有例外。测试中，它偶尔会跳过这一步。

四个修法：A，把这条规则挪到 system prompt 最上面，标成关键。B，加一个付款工具调用前的 hook，没有这笔理赔的欺诈检查记录就拦下。C，换一个更强的模型。D，在 prompt 里加几个正确做法的范例。

### 讲一讲

B。没有例外的要求，只有确定性的机制能保证，付款前的 hook 是四个选项里唯一做得到的。A、C、D 都能让它更常照做，但都不能保证每一次。

---

## 老师演示

### 给循环加一道检查

打开第 5 天的天气循环。在执行工具之前，加一个函数，叫 before_tool。

它拿到工具名和输入。如果工具是 get_weather，而 city 是空的，它不执行工具，直接构造一个 tool_result，标成错误，内容写：「city 不能为空，请提供城市名，比如 Brisbane。」

然后我故意问一句：「明天要不要带伞？」不说城市。模型第一次调工具，city 填了个空字符串。检查拦下，错误交回去。下一轮，模型回过头来问用户：「请问你在哪个城市？」

你看，拦截不是把循环打断，而是把一条清楚的错误交回给模型，让它自己改。这一点第 20 天讲工具错误时还会用到。

---

## 动手

### 两件事

第一件，给你的循环加一个工具调用前的检查，规则你自己定一条，比如参数为空就拦，或者某个城市不在允许清单里就拦。拦下时把一条能照着改的错误交回给模型。

第二件，我给你三段现象，你各写一句缺了哪个模式：一，agent 每天早上都重新问用户的时区；二，客服 agent 聊到第三十轮，开始用错最初约定的称呼；三，代码审查 agent 把整个仓库的文件内容读进了主上下文，越来越慢。

看到什么算做对？拦截能触发，模型收到错误后能自己纠正；三段现象分别对上跨会话记忆、上下文窗口管理、subagent 隔离。

---

## 常见错误

### 这里很多人会卡住

第一个，觉得 prompt 写得够强就行。对抗场景、长会话里，prompt 一定会有漏的时候。

第二个，hook 拦下以后直接抛异常，把整个循环弄崩了。拦下就把错误当工具结果交回去。

第三个，看到 agent 忘事就加长 prompt。先分清是同一次会话里被冲淡了，还是跨会话根本没存。

---

## 小结

### 今天带走三句话

prompt 管偏好，hook 管必须。「必须、每次、绝不」放进代码。

题干里有「没有例外」，选确定性的那个选项。

trace 里五种现象，对应五种缺失：终止控制、终止判断、subagent 隔离、跨会话记忆、上下文管理。

域 1 学完了。明天回到域 2，讲流式响应。你第 1 天见过的那个「前端显示完成」的 bug，明天彻底讲透。

---

## 小测

**Q1.** Regulators require that every claim above a threshold is checked against a fraud list before the payout tool runs, with no exceptions. In testing, the agent occasionally skips the check. Which change best meets the requirement?

- A. Move the fraud-check instruction to the top of the system prompt and mark it critical.
- B. Switch to a more capable model.
- C. Add examples of correct behavior to the prompt.
- D. Add a hook that runs before the payout tool and blocks the call unless the fraud check is recorded for that claim.

答案：D。解析：没有例外的要求需要确定性机制。付款工具前的 hook 能保证每次都检查；A、B、C 只是提高照做的概率。

**Q2.** A support agent asks customers for their time zone every morning, even though they gave it the day before. What is missing?

- A. Persistent memory stored outside the conversation and loaded at the start of each session.
- B. A maximum turn limit.
- C. Subagent isolation.
- D. A higher `max_tokens` value.

答案：A。解析：信息是跨会话丢失的，说明没有把要保留的信息写到外部存储、下次开始时读回来。

**Q3.** A pre-tool check finds that a required argument is empty. What should the check do?

- A. Return an error as the tool result that explains what is wrong and how to fix it.
- B. Raise an exception that stops the agent loop.
- C. Return an empty successful result.
- D. Silently fill in a default value and run the tool.

答案：A。解析：把清楚的错误作为工具结果交回，模型能据此纠正，比如回头向用户要缺的信息。直接抛异常会打断循环；返回空的成功结果或偷偷补默认值会让模型基于错误信息继续。

---

## 今天配套的官方内容

1. **视频 · Hooks in Claude Code**（Anthropic 官方 YouTube，全长 3:21）
   - 看哪段：全片
   - 为什么看：三分多钟看懂 hook 为什么算“必须做到”。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/IkaPHiMDazM>，原视频：<https://www.youtube.com/watch?v=IkaPHiMDazM>
   - 配套图文课：[Hooks（Claude Code 101）](https://academy.claude.com/courses/claude-code-101/hooks)，官方标注 6 分钟

2. **官方 代码 · hooks.py**（anthropics/claude-agent-sdk-python，MIT 许可，预留 10 分钟）
   - 看哪里：整份
   - 为什么看：把拦截和补充信息两种写法各找出来，跑不跑都行，先读懂。
   - 放在哪：[`official/claude-agent-sdk-python/examples/hooks.py`](../official/claude-agent-sdk-python/examples/hooks.py)，原文件：<https://github.com/anthropics/claude-agent-sdk-python/blob/1988d83c66b805b6cb46e9745731fe487549d2a5/examples/hooks.py>

3. **官方文档 · [Observability with OpenTelemetry](https://code.claude.com/docs/en/agent-sdk/observability)**（Claude Code文档，预留 10 分钟）
   - 看哪里：「Read agent traces」
   - 为什么看：从 trace 里找缺了什么，先知道 trace 长什么样。
   - 打开方式：点链接到官网看，免费
