# Day 10 · 重试之前先看是哪种错

- 域：2 Applications and Integration（20%）· Integration Resilience、Messages API Mechanics
- 学完能做到：按错误类型决定改请求、等待还是退避；分清实时和批处理；按文件类型选内容块
- 小练习：写一个按错误类型分流的重试函数；把「夜间 4 万条」任务改成批处理方案
- 时长：约 15 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

昨天讲流式，最后提到流里会冒出 error 事件。今天就讲错误。

我先猜一下你项目里的重试逻辑：所有错误，一律重试三次，每次等一秒。对吧？很多项目都是这么写的。今天我们一起看看它哪里有问题。说白了，考试特别爱考这一段代码。

### 今天做完你手里会有什么

一个按错误类型分流的重试函数。还有一份「夜间任务改批处理」的小方案。

---

## 讲解 · 按错误类型分流

### 先分两类

错误分两类：请求本身有问题的，和服务暂时有问题的。前一类重试没用，后一类才值得重试。

请求本身有问题的：

400，invalid_request_error。请求写错了，比如 tool_result 的 id 对不上。改请求，别重试。

401，authentication_error。key 不对。检查 key。

403，permission_error。这个 key 没权限。

413，request_too_large。请求太大。缩小它。

服务暂时有问题的：

429，rate_limit_error。被限流了。按响应头里的 retry-after 等，等够了再试。

500，api_error。可以指数退避，加点随机抖动再试。

529，overloaded_error。服务过载。退避重试，必要时走降级路径，比如换一条备用的处理方式。

### 「一律重试三次」错在哪

两个地方。400 重试多少次都不会成功，白白浪费时间和钱。429 不看 retry-after 立刻重试，只会让限流更严重。

### 超时要单独想

还有一个陷阱：请求超时了，不代表服务端没处理。

如果这次调用带着有副作用的工具，比如发邮件、扣款，你一重试，同一件事可能做两遍。这类操作要么让工具本身能识别重复请求，要么在重试前先确认上一次到底有没有执行。

---

## 讲解 · 实时还是批处理，文件放哪

### 有没有人在等

有用户在等结果，用实时请求。

没人等、量又大，用 Message Batches。它是异步的，多数在一小时内完成，最长 24 小时，价格是标准的五折，而且不占实时请求的限流。

夜间给几万张工单打标签、跑评估、离线生成内容，都是批处理的典型场景。

### Files API：先分流再放块

文件先上传一次，拿到 file_id，之后在消息里引用，不用每次重传。

放错内容块是这里最常见的错。PDF 和纯文本放 document 块。图片放 image 块。表格这类要用代码处理的数据文件，交给代码执行工具的容器。把一个 CSV 当 document 塞进去，是这类题里的经典 bug。

---

## 课堂提问

### 你先想一想

一个夜间任务，要把 4 万张客服工单送给 Claude 打标签，分析师第二天早上看结果。现在是用 20 个并发实时调用，经常碰到 429。

怎么改最合适？

### 讲一讲

改成 Message Batches。没人实时等结果，量又大，这就是批处理的场景：便宜一半，还不占实时限流。

加并发会让限流更严重；收到 429 立刻重试也一样；改成流式不会减少请求数和 token 数。

---

## 老师演示

### 我写一个分流重试

我把逻辑念一遍。

函数拿到一个错误，先看类型。

400、401、403、413：不重试，直接抛出去，日志里记下错误信息，让人去改请求或者配置。

429：读响应头里的 retry-after，等这么久，再试。

500、529：指数退避。第一次等一秒左右，第二次两秒，第三次四秒，每次加一点随机抖动，最多试 4 次。还不行，走降级路径，或者告诉用户稍后再试。

超时：先看这次调用有没有执行带副作用的工具。没有，按 500 处理。有，先去查那件事做没做，再决定。

你看，就多了十几行。可是它把「重试」从一个习惯，变成了一个判断。

---

## 动手

### 两件事

第一件，写你的分流重试函数，至少覆盖 400、401、403、429、500、529 六种。

第二件，挑你工作里一个「没人在等结果、量又大」的任务，写三句话的批处理方案：现在怎么跑、改成批处理后怎么跑、结果什么时候能拿到。

看到什么算做对？400 类不重试；429 读 retry-after；500 和 529 退避有上限；你的批处理方案里，「没人在等」这一点写清楚了。

---

## 常见错误

### 这里很多人会卡住

第一个，所有错误一律重试。400 类重试没意义。

第二个，429 立刻重试。要等 retry-after。

第三个，有人在等的请求也塞进批处理。批处理是异步的，用户等不起。

---

## 小结

### 今天带走三句话

请求本身有问题的错（400、401、403、413）别重试，改请求；暂时的错（429、500、529）才重试，429 等 retry-after，500 和 529 退避。

超时不等于没执行，带副作用的工具重试前先确认。

没人等、量又大，用批处理，五折；文件按类型放进 document、image 或代码执行的容器。

第二周结束了。下周我们讲应用的边界、配置，还有你的账单。

---

## 小测

**Q1.** A nightly job sends 40,000 tickets for tagging, and analysts read the results the next morning. It runs 20 parallel real-time workers and keeps hitting 429 errors. What is the best change?

- A. Submit the tickets through the Message Batches API.
- B. Increase the number of workers.
- C. Retry every 429 immediately.
- D. Switch to streaming responses.

答案：A。解析：没人实时等结果，量又大，适合批处理：费用减半，也不占实时限流。B、C 会让限流更严重；D 不减少请求和 token。

**Q2.** An integration retries every failed request three times with a one-second delay. Which failures should it NOT retry?

- A. 429 rate_limit_error and 529 overloaded_error.
- B. 500 api_error only.
- C. 400 invalid_request_error and 401 authentication_error.
- D. Timeouts only.

答案：C。解析：400 是请求本身有问题，401 是 key 不对，重试多少次都不会成功，应该改请求或检查凭证。429、500、529 才值得按规则重试。

**Q3.** A request that includes a "send refund email" tool call times out. The developer wants to retry automatically. What is the main risk?

- A. The retry may use more tokens.
- B. Timeouts always mean the request was invalid.
- C. The server may have already processed the call, so the email could be sent twice.
- D. Retries are not allowed by the API.

答案：C。解析：超时不代表服务端没处理。带副作用的操作直接重试，可能把同一件事做两遍。重试前要先确认上一次有没有执行，或让操作能识别重复请求。

---

## 今天配套的官方内容

1. **官方文档 · [Claude API errors](https://platform.claude.com/docs/en/api/errors)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「HTTP errors」
   - 为什么看：先看是哪种错，再决定改请求、等一等还是退避重试。
   - 打开方式：点链接到官网看，免费

2. **官方文档 · [Rate limits](https://platform.claude.com/docs/en/api/rate-limits)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Response headers」
   - 为什么看：该等多久，响应头会告诉你，别自己拍脑袋。
   - 打开方式：点链接到官网看，免费

3. **官方 Notebook · Batch Processing with Message Batches API**（anthropics/claude-cookbooks，MIT 许可，预留 15 分钟）
   - 看哪里：「Example 1: Basic Batch Processing」
   - 为什么看：不着急的活走批量，看一遍最小流程就够今天用。
   - 放在哪：[`official/claude-cookbooks/misc/batch_processing.ipynb`](../official/claude-cookbooks/misc/batch_processing.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/misc/batch_processing.ipynb>
