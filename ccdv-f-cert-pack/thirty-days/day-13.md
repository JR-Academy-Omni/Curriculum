# Day 13 · 生成机制：token、窗口、非确定性、effort

- 域：5 Model Selection and Optimization（12%）· Generation Mechanics and Model Options
- 学完能做到：用这四条机制解释「时过时不过」「越聊越慢」「简单题也要等」
- 小练习：同一个用例跑 10 次记录通过率，写一句为什么不能靠「关掉随机性」解决
- 时长：约 15 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

今天进入域 5，模型选型和优化，12%。这个域的题有一个特点：它会给你一个奇怪的现象，问你用哪条机制解释。

我先问你一句：你有没有遇到过一个测试用例，昨天过了，今天没过，代码一行没改？是不是很抓狂？今天我们就从这里讲起。

### 今天做完你手里会有什么

一个用例跑十次的通过率记录。还有一张「现象 → 机制」的对照表，你自己填的。

---

## 讲解 · 四条机制

### Token 是计量单位

输入、输出，都按 token 计费，也按 token 限流。

输出 token 的单价比输入高。所以很多时候，「让它少写点」比「少给点输入」省得多。

### 上下文窗口是一次请求的总容量

system、工具定义、全部历史、这一轮的输入，还有这一轮的输出，全都算在里面。

这里很多人会漏掉一件事：工具定义本身也占 token。一个挂了几十个工具的 agent，每一轮都在为这些定义付钱。

还有，聊得越久，历史越长。每一轮都把全部历史重发一遍，所以长会话会越来越慢、越来越贵。

### 输出不是确定的

同样的输入，两次的输出可能不一样。

这对评估影响很大：一个用例跑一次通过，不代表它稳定。要多跑几次，看通过率。

想要一致，别指望「把随机性关掉」就万事大吉：新一代模型已经不接受 temperature 这类参数了，这个开关根本没有。要靠约束输出格式、给范例、做校验。

### Thinking 和 effort

Thinking 是模型回答之前的推理过程。它占输出 token，也花时间。

Adaptive thinking 让模型自己判断这道题要不要想、想多少。

Effort 调的是模型在这次请求上总体花多少功夫。调低了，更快更省，适合简单任务；调高了，更慢更贵，适合难题。

---

## 讲解 · 现象对机制

### 一张表

同一个用例时过时不过：输出的非确定性。

长会话越来越慢、越来越贵：每轮都重发全部历史。

简单的分类也要等很久：effort 或者模型档位配高了。

复杂的推理题答得很草率：effort 或者档位配低了。

回答在中间断掉：max_tokens 到了，去看 stop_reason。

你看，最后一条又绕回到第 4 天。我说过，很多诊断题最后都绕回地基上。

---

## 课堂提问

### 你先想一想

你们有个工单分类服务，只分五类，任务很简单。可用户抱怨每次都要等好几秒。看配置，用的是能力最强的档位，effort 也开得很高。

怎么改？

### 讲一讲

把 effort 调低，或者换一个更快、更便宜的档位，然后用评估确认准确率没掉。简单任务配了高档位、高 effort，就是在为用不上的「想」付时间和钱。

注意后半句：换完要跑评估。不跑评估就降档，是在赌。

---

## 老师演示

### 我跑一个用例十次

我拿一个用例：从一段客户留言里提取退款金额和订单号，要求输出 JSON。期望结果我先写好。

跑十次。我边跑边记：第一次对，第二次对，第三次 JSON 外面多了一句「以下是结果」，解析失败，第四次对……十次下来，八次通过。

八成。如果我只跑了一次，正好碰上通过的那次，我会以为它是稳的。

然后我加两样东西：用结构化输出约束形状，再给一个范例。再跑十次，十次都通过了。

你看，我没有去「关掉随机性」。我是把输出约束住了，把校验加上了。这才是让结果稳定的办法。

---

## 动手

### 跑你自己的十次

从你的应用里挑一个用例，写好期望结果，跑十次，记通过率。

如果不是十次全过，试着加一样约束：结构化输出、范例、或者更具体的格式要求。再跑十次，对比。

最后写一句话：为什么不能只靠「关掉随机性」来保证一致。

看到什么算做对？你有两组十次的记录；那句话里提到了约束输出和校验。

---

## 常见错误

### 这里很多人会卡住

第一个，用例跑一次就判通过。至少多跑几次看通过率。

第二个，忘了工具定义也占上下文。工具挂得越多，每轮越贵。

第三个，什么任务都开最高档位、最高 effort。贵，还慢，简单任务根本用不上。

---

## 小结

### 今天带走三句话

Token 是计量单位，输出比输入贵；上下文窗口装的是全部东西，工具定义也算。

输出不确定，评估要多跑几次；要一致，靠约束和校验。

Effort 和档位要配得上任务难度：简单任务配低，难题配高。

明天讲怎么选档位，以及模型升级为什么要当成一次发布。

---

## 小测

**Q1.** A test case passes on Monday and fails on Tuesday with no code or prompt change. Which explanation fits best?

- A. The API rejected Tuesday's request.
- B. The context window shrank overnight.
- C. Tool definitions do not count toward input tokens.
- D. Model output is non-deterministic, so one passing run does not prove the case is stable.

答案：D。解析：同样输入、输出可能不同。一个用例跑一次通过不代表稳定，评估要多跑几次看通过率，并用格式约束、范例和校验提高一致性。

**Q2.** A five-class ticket classifier uses the most capable tier with a high effort setting. Users complain about slow responses. What is the best first change?

- A. Add more examples to the prompt.
- B. Lower the effort or move to a faster tier, then confirm accuracy with an evaluation.
- C. Increase `max_tokens`.
- D. Switch to streaming so users see output sooner.

答案：B。解析：简单任务配了高档位、高 effort，时间和钱花在用不上的推理上。降低 effort 或换档位，再用评估确认质量没掉。D 只是让等待显得短一点。

**Q3.** An agent has 40 tools attached. Its per-turn input tokens are high even for short user messages. What contributes to this?

- A. Tools are only counted when they are called.
- B. Tool definitions are included in every request and count toward input tokens.
- C. Short messages are padded to a minimum length.
- D. Output tokens are billed as input.

答案：B。解析：工具定义每轮都随请求发送，计入输入 token。挂的工具越多，每一轮的固定成本越高。

---

## 今天配套的官方内容

1. **官方教程 · [Tokens: why some inputs cost more than others](https://academy.claude.com/tutorials/tokens-and-embeddings)**（Claude Academy，整节官方标注 15 分钟）
   - 看哪里：「Tokens」
   - 为什么看：先把 token 弄明白，窗口和费用才算得清。
   - 打开方式：点链接到官网看，免费，不登录也能看

2. **官方教程 · [What happens when you talk to AI?](https://academy.claude.com/tutorials/what-happens-when-you-talk-to-ai)**（Claude Academy，整节官方标注 5 分钟）
   - 看哪里：整段短片
   - 为什么看：五分钟短片。它讲明白一件事：模型是在生成，不是去查一个存好的答案，所以“时过时不过”就不奇怪了。
   - 打开方式：点链接到官网看，免费，不登录也能看

3. **官方文档 · [Effort](https://platform.claude.com/docs/en/build-with-claude/effort)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「How effort works」
   - 为什么看：“简单题也要等”就和它有关。
   - 打开方式：点链接到官网看，免费
