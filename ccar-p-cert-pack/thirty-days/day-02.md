---
day: 2
title: Foundations 的前提速补
segment: 第 1–5 天 · 看清这门考试，开始做架构判断
domain: CCAR-F 已知前提
durationMin: 15
teacher: 小飞老师
---

# Day 2 · Foundations 的前提速补

- **学完能做到**：看一段 agent trace，说出哪一步是模型在想、哪一步是在调工具、它为什么停下来；知道 P 默认你会这些。
- **当天小练习**：读一段 12 步的客服 agent trace，标出每一步属于循环的哪个环节，找出它多调了哪一次工具。

## 开场

欢迎回来。昨天你做了自评表，我猜不少人 Domain 2 和 Domain 3 打得不高，没关系，后面都会讲。

今天这一课有点特殊。官方说了，Foundations 的范围是这门考试的已知前提。意思是 P 的题不会停下来跟你解释什么叫 agent 循环，它直接拿一段 trace 问你：这里哪儿出了问题。如果你连 trace 都读不顺，后面每道材料题都会慢半拍。

所以今天我们花 15 分钟，把 F 里最常被 P 拿来当地基的几样东西过一遍。考过 F 的同学，就当复习，顺便检查一下有没有哪块其实已经忘了。

## 讲解 · agent 循环，就是一个 while

我们先说 agent 循环。别被名字吓到，它就是一个 while 循环。

你把用户的话、system prompt、还有一份工具清单，发给 Claude。Claude 回你一条消息。这条消息有两种结局。一种是它直接回答完了，停止原因是 end_turn，循环结束。另一种是它说：我要用工具。它会给出一个工具调用，写清楚调哪个工具、参数是什么，停止原因是 tool_use。

注意，Claude 自己不执行工具。执行的是你的代码。你的程序拿到工具调用，去真的查数据库、调接口，把结果包成工具结果，再发回给 Claude。Claude 看了结果，决定是继续调下一个工具，还是给出最终回答。

就这么转圈，直到它说我做完了，或者你的程序设了上限把它停下来。

这里很多人会卡住的一个点：「模型调用了退款工具」，这句话其实不准确。准确的说法是模型请求调用，你的代码执行。这个区分，到了 Day 15 讲幂等和重试的时候特别关键。重试是在你的代码层发生的，模型根本不知道。

## 讲解 · 工具描述就是给模型看的说明书

第二样，工具定义。每个工具有名字、描述、参数结构。模型选不选这个工具、怎么填参数，几乎全靠描述。

描述写得含糊，比如两个工具都叫「查询」，一个查订单一个查物流，描述又差不多，模型就会选错。F 里讲过的修法是：把描述写清楚，写明什么时候用、什么时候别用，参数是什么格式。

到了 P，问题会升一级：不是描述写得好不好，而是这个 agent 该不该拿到这个工具。这是 Day 11 最小权限要讲的。

## 讲解 · 上下文窗口是一张有限的桌子

第三样，上下文。你可以把上下文窗口想成一张桌子。system prompt、对话历史、工具定义、每次工具返回的结果，全摊在这张桌子上。桌子再大也有边。

agent 跑得越久，桌上堆得越多。工具返回一大段 JSON，十几轮下来，桌子就满了，而且早期那些关键约束会被埋在下面。F 里讲过 subagent 的一个用处：让子 agent 在自己的桌子上把脏活干完，只把结论交回来，主 agent 的桌子保持干净。

P 会在这上面再问：桌子满了怎么办，是压缩、是删旧的工具结果，还是外接记忆？这是 Day 10 的内容。

## 讲解 · Claude Code、MCP、Skills 先认个脸

最后快速认三张脸。

Claude Code，是在终端和代码库里干活的 agent。项目级的规则写在 CLAUDE.md 里，它每次都会读。

MCP，Model Context Protocol，是把外部系统接给 Claude 的一种标准方式。一个 MCP server 可以提供工具、资源和提示。

Skills，是把指令、脚本和资料打成一个包，模型需要的时候再加载进来，不用一开始就全塞进上下文。

今天认脸就够了。这三样在 P 里都会被拿来做选择题：什么时候用 MCP，什么时候直接调 API；Skill 打包能省多少上下文；Claude Code 怎么推给整个组织。

## 课堂提问

问你一个问题。一段 trace 里，Claude 的回复停止原因是 tool_use，后面跟着一个查询订单的工具调用。这一刻，订单查到了吗？

没有。tool_use 只是说模型请求调用。订单要等你的代码去查，把结果作为工具结果发回去，模型才看得到。如果你的代码这时候崩了，模型永远等不到这个结果。

## 老师演示 · 一起读一段 trace

我们读一段客服 agent 的 trace，一共 12 步。我挑重点念。

第 1 步，用户说：我上周买的耳机还没到，能退吗。第 2 步，Claude 请求调用查订单工具，参数是用户 ID。第 3 步，你的代码返回了三笔订单。第 4 步，Claude 请求调用查物流工具，参数是耳机那笔的订单号。第 5 步，返回：包裹在派送中，预计明天到。

第 6 步，Claude 又请求了一次查订单工具，参数一模一样。

停一下。这一步你看出来了吗？第 2 步已经查过了，结果就在上下文里。它为什么又查一次？常见原因有两个：要么第 3 步返回的结果太长，把关键字段埋了；要么工具描述没说清楚这个工具返回的内容包含什么，模型不确定自己拿到的是不是全的。

继续。第 7 步返回同样的三笔订单。第 8 步，Claude 回复用户：包裹明天到，建议先等等，如果还想退，告诉它。停止原因 end_turn。第 9 到 12 步是用户说好的、谢谢，Claude 礼貌收尾。

你看，读 trace 其实就三件事：每一步是谁在说话，是请求还是结果，它为什么停。抓住这三件事，P 里那些看日志定位问题的题，你就有了入口。

## 你来做

现在轮到你。课程里给了一段同样结构的 trace，是一个改签机票的 agent，也是 12 步。

请你在每一步旁边标一个字：「想」，是模型在给回复；「调」，是模型请求工具；「回」，是你的代码返回结果。然后回答两个问题：它在第几步停下来，停止原因是什么；它有没有多调、或者调错了工具，是哪一步，你猜原因是什么。

做对的标准很简单：每一步的标签都对，能指出多余的那一次调用，并且原因写的是「上下文里已经有了，但被埋了」或者「工具描述不清楚」这一类，而不是「模型笨」。

## 常见坑

三个坑。

第一，把「模型调用工具」当成模型自己执行。记住，执行永远在你的代码里。重试、超时、副作用，全发生在你那一层。

第二，看到模型重复调用就去改 prompt，叫它别重复。多数时候根子在工具返回太乱或者描述不清，改 prompt 是治标。

第三，以为 F 的内容 P 不考。P 不单独考，但每道题都踩在上面。读不懂 trace，后面就全是慢题。

## 小结与小测

今天补了四块地基：agent 循环是一个 while，模型请求、你的代码执行；工具描述就是说明书；上下文是一张有限的桌子；Claude Code、MCP、Skills 先认个脸。

明天我们正式进 Domain 1，从一个很像真实工作的问题开始：一条业务流程，哪些交给 Claude，哪些留给人。做完下面三道题，今天就到这。

### 小测（匠人练习题，非官方真题）

**Q1.** In an agent trace, Claude's response has a stop reason of `tool_use` with a request to call `lookup_order`. What has happened at this point?

- A. The order has already been retrieved by Claude.
- B. Claude has requested the tool call; the application must execute it and return a tool result.
- C. The conversation has ended.
- D. The tool call failed and Claude is retrying.

答案：B。解析：tool_use 表示模型请求调用工具，执行在应用代码里。结果作为工具结果发回后，模型才看得到。

**Q2.** An agent calls the same lookup tool twice with identical arguments, even though the first result is already in context. Which cause is most likely?

- A. The model is designed to double-check every tool result.
- B. The first tool result was long and unstructured, or the tool description did not make clear what the result contains.
- C. The context window was reset between the two calls.
- D. The tool returned an error the first time.

答案：B。解析：结果已经在上下文里，重复调用多半是结果太乱把关键字段埋了，或工具描述没写清返回什么。修源头比在 prompt 里叮嘱更有效。

**Q3.** Why might an orchestrator hand a long, noisy research task to a subagent?

- A. Subagents can execute tools directly without the application.
- B. The subagent works in its own context and returns only the conclusion, keeping the orchestrator's context clean.
- C. Subagents never consume tokens.
- D. Subagents are required for any tool use.

答案：B。解析：子 agent 在自己的上下文里处理大量中间结果，只把结论交回来，主 agent 的上下文不会被撑满。
