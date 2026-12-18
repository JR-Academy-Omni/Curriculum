# Day 15 · 看 usage 找成本大头，放对缓存断点

- 域：5 Model Selection and Optimization（12%）· Cost Diagnosis and Optimization
- 学完能做到：读懂 usage 的四个字段；选单个、分层、滚动断点；查缓存为什么不命中
- 小练习：拿一组 usage 数据算各项占比；在 system 前面加时间戳看缓存命中归零，再挪走
- 时长：约 15 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

第 15 天，过半了。你已经走完一半的路，给自己鼓个掌。

今天这节课很实在，讲钱。月底财务找你：「这个月 Claude 的账单怎么翻了一倍？」你打开后台，一堆数字。今天学完，你知道先看哪一列，也知道怎么让它降下来。

### 今天做完你手里会有什么

一张成本占比表，和一次你亲手弄坏、又亲手修好的缓存。

---

## 讲解 · 先找大头

### 四个字段

每次响应里有一个 usage。四个字段：

input_tokens，没走缓存的输入。

cache_creation_input_tokens，这次写进缓存的部分，比普通输入贵一些。

cache_read_input_tokens，从缓存读到的部分，比普通输入便宜得多。

output_tokens，输出，包括 thinking。

### 大头是什么，就用什么办法

优化之前，先回答一个问题：钱主要花在哪？

每次都重复的长前缀，比如 system、工具定义、固定文档：用 prompt caching。

没人等结果的批量任务：用批处理，五折。

输出太长：限定格式和长度，设合理的 max_tokens。

简单任务用了大模型：换小一档，用评估确认质量。

历史越滚越长：压缩或者裁剪上下文，这个第 16 天讲。

这里很多人会卡住：一看账单贵，就先上缓存。可如果大头是输出，缓存做得再好也省不了多少。先看数据。

---

## 讲解 · 缓存断点怎么放

### 缓存是前缀匹配

缓存按前缀匹配。顺序是：工具定义、system、messages。从开头到断点的内容一字不差，才算命中。前面任何一个地方变了，后面全部失效。

### 三种放法

单个断点：在稳定内容的末尾放一个。适合 system 加固定文档，后面每次是不同的问题。

分层断点：按变化频率从低到高分段，每段末尾一个。比如工具定义几乎不变，产品文档每周变，用户资料每次会话变。分开放，文档更新了，工具那一段的缓存还在。

滚动断点：断点跟着对话末尾往后移。适合多轮长对话，每轮都复用之前的全部历史。

原则只有一条：稳定的放前面，会变的放后面。

### 不命中怎么查

cache_read_input_tokens 一直是 0，按这个顺序查。

前缀里有没有每次都变的东西：时间戳、请求 ID、字段顺序随机的 JSON。

工具列表的顺序和内容每次是不是一样。

前缀够不够最低可缓存的长度。

两次请求的间隔有没有超过缓存的有效期。

---

## 课堂提问

### 你先想一想

一个客服应用加了 prompt caching，账单一分没降。看 usage，cache_read_input_tokens 每次都是 0。看代码，system 的第一行是「当前时间：」加一个精确到秒的时间戳。

问题在哪？怎么改？

### 讲一讲

时间戳在前缀的最前面，每次请求都不一样，所以前缀永远对不上，缓存永远不命中。

把时间挪到 user 消息里，或者挪到断点后面。稳定的放前面，会变的放后面。多发几次「把缓存焐热」是没用的，前缀每次都不一样，焐不热。

---

## 老师演示

### 我算一次账，再弄坏一次缓存

我拿最近五十次调用的 usage，按四个字段求和。假设算出来，没走缓存的输入占大头，输出次之，缓存读写几乎是零。

再看请求内容：每次都带一份很长的产品手册，放在 system 里。那答案很清楚，给手册加缓存。

我在手册末尾放一个断点，连发两次。第二次，cache_read_input_tokens 有了一个大数，input_tokens 掉下来了。

然后我故意在 system 最前面加一行时间戳，再连发两次。cache_read 回到 0。把时间戳挪到 user 消息里，再发，又命中了。

最后估效果。办法是：缓存部分的 token 数，乘以命中率，乘以单价差。如果这份手册只占输入的一成，缓存做得再好，也只能省那一成里的一部分。先算，再动手，别做完了才发现没省多少。

---

## 动手

### 两件事

第一件，拿你的应用最近几十次调用的 usage，按四个字段求和，算出各自的占比。找出最大的一项，从今天的表里选一个办法，估一下能省多少。

第二件，复现一次缓存失效：在前缀最前面加时间戳，看 cache_read 归零；挪走，看它恢复。

看到什么算做对？你说得出大头是哪一项；你的办法对得上那一项；缓存实验两个状态你都亲眼看到了。

---

## 常见错误

### 这里很多人会卡住

第一个，不看数据就上缓存。先找大头。

第二个，把会变的东西放在前缀前面：时间戳、请求 ID、随机顺序的字段。

第三个，缓存不命中就靠多发几次去「焐热」。先查前缀是不是每次都一样。

---

## 小结

### 今天带走三句话

usage 四个字段：普通输入、缓存写入、缓存读取、输出。先找钱花在哪。

缓存是前缀匹配：工具、system、messages，稳定的放前面；单个、分层、滚动三种断点按变化频率选。

不命中先查前缀里有没有每次都变的东西。

域 5 讲完了。明天进入域 6，Prompt 和上下文，先讲长会话。

---

## 小测

**Q1.** After adding prompt caching, a team sees `cache_read_input_tokens` stay at 0 on every request. The system prompt starts with a timestamp accurate to the second. What is the fix?

- A. Send a few warm-up requests before real traffic.
- B. Round the timestamp to the nearest second.
- C. Move the timestamp out of the cached prefix, for example into the user message.
- D. Add more cache breakpoints at the start of the system prompt.

答案：C。解析：缓存按前缀匹配。时间戳每次都变且位于前缀开头，前缀永远对不上。把会变的内容挪到断点之后。A 的预热请求前缀也不一样，焐不热；B 仍然每秒都变；D 断点再多，前面的内容变了照样全部失效。

**Q2.** A request includes tool definitions that rarely change, a product manual updated weekly, and a customer profile that changes every session. Which caching layout fits best?

- A. One breakpoint at the very end of the request.
- B. No caching, because some content changes.
- C. Put the customer profile first so it is always fresh.
- D. Layered breakpoints: one after the tools, one after the manual, with the customer profile placed after them.

答案：D。解析：按变化频率从低到高分段、每段末尾一个断点。手册更新时，工具那一段的缓存仍然有效；每次会话都变的内容放在最后。

**Q3.** Usage data shows that output tokens make up most of a service's cost, and cached input is already high. Which optimization targets the largest cost?

- A. Constrain the output format and length, and set a sensible `max_tokens`.
- B. Add more cache breakpoints.
- C. Move to a larger context window.
- D. Add more tools.

答案：A。解析：大头是输出，就从输出下手：限定格式和长度。缓存省的是输入，这里已经做得不错，再加也省不了多少。

---

## 今天配套的官方内容

1. **官方 Notebook · Prompt caching with the Claude API**（anthropics/claude-cookbooks，MIT 许可，预留 20 分钟）
   - 看哪里：「Example 3: Explicit cache breakpoints」「Choosing an approach」
   - 为什么看：三种用法都能跑，盯着 `usage` 里的缓存读写数字看，比背规则快。
   - 放在哪：[`official/claude-cookbooks/misc/prompt_caching.ipynb`](../official/claude-cookbooks/misc/prompt_caching.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/misc/prompt_caching.ipynb>

2. **官方文档 · [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「What invalidates the cache」
   - 为什么看：缓存不命中，十有八九能在这张表里找到原因。
   - 打开方式：点链接到官网看，免费
