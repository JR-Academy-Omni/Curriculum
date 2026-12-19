# Day 10 · 重试之前先看是哪种错

- 域：2 Applications and Integration（20%）· Integration Resilience、Messages API Mechanics
- 学完能做到：按错误类型决定改请求、等待还是退避；分清实时和批处理；按文件类型选内容块
- 小练习：写一个按错误类型分流的重试函数；把「夜间 4 万条」任务改成批处理方案
- 时长：约 25 分钟 · 讲课：小飞老师

---

## 开场

### 一段熟悉的代码

先看一段你可能写过的代码：不管什么错，睡一秒，再试一次，最多三次。

假如有位工程师阿森，每晚要给四万张客服工单打标签，分析师第二天早上看结果。这段代码一直在跑，没出过大事，所以没人想过改。今天我们看它会害到谁，再把整个任务改一遍。

### 今天做完你手里会有什么

一个按错误类型分流的重试函数，和一份「夜间任务改批处理」的方案。

---

## 讲解 · 先看是哪种错

### 这段代码会害到谁

三个习惯，三种受害者。格式不对的请求，每次都被拒绝，重试三次全是白跑。什么错都接，就分不出该改的和该等的。大家一起睡一秒、一起醒来，又一起撞回去。还有一种：调用带副作用（比如退款），超时后重试，可能做两遍。

### 请求自己有问题：去改，别重试

- 400，invalid_request_error：请求的格式或内容有问题。例如 tool_result 的 tool_use_id 和 tool_use 块的 id 对不上。读错误信息，改请求。
- 401，authentication_error：key 写错、被撤销或过期。核对 key。浏览器直接调接口时，信息以 CORS 开头的 401 要改成从自己的后端发请求。
- 402，billing_error：账单或付款信息有问题，要有人去控制台处理。
- 403，permission_error：key 有效，但没有权限用这个资源。查组织和工作区设置。
- 404，not_found_error：路径或资源 id 找不到。
- 413，request_too_large：请求字节数超限。Messages 接口 128 MB，Batch 256 MB，Files 500 MB。缩小请求，或先传 Files、请求里只放 file_id。

### 服务一时忙：才轮到等

- 429，rate_limit_error：发得太快。响应头常带 retry-after，等够再试。
- 500，api_error：对方出了意外。可以重试，但响应头 x-should-retry 为 false 就别试；持续出现，带 request-id 联系支持。
- 504，timeout_error：处理中超时。接口有时把 timeout_error 配在别的状态码上，所以看 type。
- 529，overloaded_error：整个服务过载，退避重试，必要时走备用方案。
- 409，conflict_error：请求和资源当前状态冲突。可以重试，但要先解决冲突。

### 429 的两张脸

普通限流：有 retry-after，等够就好。花费上限：组织用到所在档位的月度花费上限，用量暂停到下个月 1 日 00:00 UTC（除非申请提高），也返回 429，但没有 retry-after，重试（包括 SDK 自动重试）一直失败，Messages 接口上 error code 是 enforced_spend_limit_reached，要找人调额度。自己在控制台设的花费上限，返回的是 400，信息里写着恢复时间。

### SDK 已经替你重试了

官方 SDK 默认在失败后重试两次，一次请求最多发三次，可用 max_retries 调整，0 表示关闭。它重试连接错误、超时，以及 408、409、429 和 500 及以上的状态码；响应里有 x-should-retry 就听它，有 retry-after 就等那么久，没有就在 0.5 到 8 秒之间指数退避。外面再自己套三层重试，层数是相乘的：最坏一张工单发 9 次。

### 等多久，怎么等

有 retry-after 听它的。没有就指数退避，再加一点随机抖动，免得一群客户端同时醒来又撞在一起。要设重试上限，试够就走备用方案。限流用令牌桶：额度持续补充到上限，不是整点重置，所以匀速发比猛发更划算。

### 限流按三个数分别算

每分钟请求数、输入 token、输出 token 各有上限，哪项先超就 429。默认规则下，缓存读取的 token 不计入输入限流，未命中缓存的输入和写入缓存的部分才计。用量涨得过陡也会 429（ramp limit，error code 是 ramp_limit_exceeded），批量任务要从低速开始、匀着往上加。响应头里带各项余量和恢复时间。

### 超时要单独想

请求超时，不代表对面没处理。带副作用的调用（发邮件、扣款、退款）一重试，同一件事可能做两遍。办法：给每笔操作一个幂等编号，由你的工具来识别；重试前先查这个编号做过没有。没有副作用的调用，超时按 500 处理。长请求（尤其超过十分钟）用流式或批处理，因为有些网络会断掉空闲太久的连接。

### 流开始之后出的错

流式响应先回 200，之后出错，会以 error 事件出现在流里（例如 overloaded_error，对应 529）。这时 HTTP 状态已是 200，SDK 不替你重试，要在读流的代码里自己捕获、决定是否重来。

---

## 讲解 · 实时还是批处理，文件放哪

### Message Batches，一步一步

1. 打包：每张工单一条请求，带 custom_id（1 到 64 位，字母数字、连字符、下划线，批次内不重复）和 params（和 Messages 接口一样的参数）。一个批次最多 100,000 条或 256 MB。
2. 创建后状态是 in_progress，隔一阵查 processing_status，变成 ended 才表示每一条都有了结果。多数 1 小时内完成，24 小时没做完的过期。
3. 结果是 jsonl，一行一条，顺序可能和提交不同，必须用 custom_id 对回去。
4. 每条结果是四种之一：succeeded、errored、canceled、expired。后三种不收费。errored 里 invalid_request_error 要先改请求，服务器错误可以直接重发。只重新打包没成功的。
5. 结果保留 29 天（从创建算起）。批次有自己的限流，不和实时请求抢。价格是标准价的一半。

### 什么时候不能用

有人在等；要流式（批处理不支持 stream: true）；一步要等上一步结果的多轮 agent。判断办法：这批请求在提交的那一刻是不是已经全写得完，而且没人在等。

### 算笔账

假设每张工单 500 个输入 token、50 个输出 token，四万张。Haiku 5.5 实时输入 0.10、输出 0.50 美元每百万 token，批处理各一半（提示词不超过 10 万 token）：约 3 美元对 1.5 美元。Sonnet 5.5 实时 2 和 10 美元，批处理 1 和 5 美元：约 60 美元对 30 美元。批处理还能和提示词缓存叠加，但批次里命中靠尽力而为。

### Files API：先分流再放块

文件先上传一次，拿到 file_id，之后在消息里引用。PDF 和纯文本放 document 块，图片放 image 块，要拿来算数的数据文件（CSV、表格）放进代码执行工具的容器，用 container_upload 块。块和文件类型对不上，接口返回 400。把 CSV 当 document 塞进去，Claude 只能当文字读，不会替你算。

文件属于整个 workspace，不隔离终端用户或对话：不要接受用户传来的 file_id，多租户应用一个租户一个 workspace。自己上传的文件不能再下载，只有代码执行工具或技能生成的才可以。上传时可以设 expires_in_seconds（1 小时到 90 天）让文件自动过期。

---

## 课堂提问

### 你先想一想

阿森的批次跑完了：四万条里 39,412 条 succeeded，520 条 errored，68 条 expired。接下来怎么办？

### 讲一讲

成功的留着。用 custom_id 找出没成功的，请求有毛病的先改，再把它们单独打成一个新批次。不要全部重做，不要按行号对（结果是乱序的），也不要把几百条冲回实时通道。

---

## 老师演示

### 我写一个分流重试

用 Python，把 SDK 自带的重试先关掉（max_retries=0），这样只剩这一层循环。外面最多四次，里面按类型接异常，窄的类放前面：

- EnforcedSpendLimitReachedError（RateLimitError 的子类）：直接抛出，去通知管账单的人。
- RateLimitError：读 retry-after，等够再试。
- OverloadedError、InternalServerError：2 的 n 次方加一点随机，一秒、两秒、四秒。
- 其余带状态码的错（APIStatusError，包括 400、401、403、404、413）：直接抛出，让人去改。
- 四次都没成：抛出 GiveUp，走备用方案或请用户稍后再来。

超时单独处理：没有副作用，按 500 处理；有副作用，先查那件事做了没有。

---

## 动手

### 两件事

第一件，写你的分流重试函数，至少覆盖 400、401、413、429（含花费上限）、500、529。

第二件，挑你工作里一个「没人在等结果、量又大」的任务，写三句话的批处理方案：现在怎么跑、改成批处理后怎么跑、结果什么时候能拿到。

看到什么算做对？400 类不重试；429 读 retry-after；花费上限的 429 找人；500 和 529 退避有上限；你的批处理方案里，「没人在等」这一点写清楚了。

---

## 常见错误

### 这里很多人会卡住

第一个，所有错误一律重试。400 类重试没意义。

第二个，429 立刻重试，或者把花费上限的 429 也当成限流去退避。

第三个，自己套了几层重试，又忘了 SDK 默认还有三次。

第四个，有人在等的请求也塞进批处理，或者按行号对批次结果。

---

## 小结

### 今天的重点

请求本身有问题的错（400、401、402、403、404、413）别重试，改请求；暂时的错（429、500、529）才重试，429 等 retry-after，500 和 529 退避；花费上限的 429 要找人。

超时不等于没执行，带副作用的工具重试前先确认。

没人等、量又大，用批处理，五折；结果按 custom_id 对回去，只重跑失败的；文件按类型放进 document、image 或代码执行的容器。

---

## 小测

**Q1.** Which of these failed responses should a client stop retrying?

- A. A 429 with a retry-after header of 12 seconds, sent during a short traffic burst.
- B. A 429 with no retry-after header and the error code enforced_spend_limit_reached.
- C. A 429 that appears right after traffic suddenly jumps from near zero to a very high rate.
- D. A 529 returned while the whole service is busy at peak hours.

答案：B。解析：没有 retry-after，code 又是花费上限，说明用量暂停到恢复为止，再试多少次都一样。要找人调额度。

**Q2.** A request that triggers a refund tool times out. The developer plans to retry automatically. What is the main risk?

- A. The refund may be issued twice.
- B. The retry is always rejected as a duplicate request.
- C. The model may answer in a different tone.
- D. Retrying a request permanently lowers the rate limit.

答案：A。解析：超时只说明你没等到回话，不说明对方没做。有后果的事，先查，再决定。

**Q3.** An analyst uploads a large CSV and asks for a chart computed from it. How should the file reach Claude?

- A. As an image block, so the model can look at the columns.
- B. Pasted into the system prompt as plain text.
- C. As a document block.
- D. In the code execution container.

答案：D。解析：要算数，就让代码去算。数据文件放进容器，由代码执行工具来读。document 块给的是 PDF 和纯文本。

**Q4.** A request fails with 429 and the response has a retry-after header of 20. What should the client do?

- A. Retry at once from a second worker.
- B. Rewrite the prompt.
- C. Wait at least 20 seconds, then try again.
- D. Give up and report that the key is invalid.

答案：C。解析：服务已经告诉你要等多久了，照着等。立刻再试只会继续被挡。

**Q5.** Which workload should stay on real-time requests?

- A. Labelling last month's reviews overnight.
- B. Suggesting a reply while a support agent is on a call.
- C. Scoring an evaluation set of 8,000 cases before a release next week.
- D. Generating product descriptions for a catalogue due on Friday.

答案：B。解析：有人正等着，就用实时。另外三件都可以晚点拿结果，交给批处理更省。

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
