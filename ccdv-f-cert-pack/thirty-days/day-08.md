# Day 8 · 必须做到的事交给 hook，从 trace 看缺了什么

- 域：1 Agents and Workflows（17%）· Agent SDK Construction and Hooks、Agent Pattern Diagnosis
- 学完能做到：说清 hook 怎么被叫起来、PreToolUse 怎么拦、哪三种情况 hook 会漏；分清哪些要求放 prompt、哪些放 hook；从 trace 判断缺了终止控制、终止判断、subagent 隔离、跨会话记忆还是上下文管理
- 小练习：给第 5 天的循环加一个工具调用前的检查；读三段 trace，各写一句缺了哪个模式
- 时长：约 23 分钟 · 讲课：小飞老师

---

## 开场

### 审计问了一句话

假设你们做了个理赔付款的 agent，金额超过一条线的理赔，付款之前必须先查欺诈名单。审计问：你怎么保证，每一笔都查了？团队答：我们在 prompt 里写了，大写的 IMPORTANT。审计接着问：那它有没有哪一笔漏过去？

今天正面回答这个问题。下课时你的循环多了一道检查：工具执行之前，代码先看一眼，不合格就拦下。你还会看一份运行记录，说出 agent 缺的是哪样东西。

---

## 讲解 · prompt 管偏好，hook 管必须

### 为什么靠写不行

模型是一个词一个词往下写的，每一步按概率挑。你写的规则，只是它读到的一大堆文字里的一段，多数时候会照做，偶尔会被别的内容带偏。跑一百笔，漏一笔，下次漏的是另一笔。把同一条规则写进代码，付款工具跑之前程序先看有没有查过名单，一格都不会漏，因为这段代码不管模型记不记得。

漏的概率小，和不会漏，是两回事。题干里的 must、every time、no exceptions，问的是后一种。

### hook 是什么

程序走到某个时刻，会自动叫起你写的一段代码，跟模型想不想没关系。一次 hook 走五步：事件发生；SDK 找已登记的 hook；matcher 按工具名筛；你的函数收到输入并执行；函数返回决定。没写 matcher 的 hook，这个事件上的每个工具都会触发。

### 七个要认得的事件

按一次运行的先后：UserPromptSubmit（用户提交之后、模型读到之前，可检查或补背景）、PreToolUse（参数生成了、工具没跑，可拦或改）、PostToolUse（工具成功跑完，可记日志、补提示）、PostToolUseFailure（工具开始执行后出错，可记录、告知模型）、SubagentStop（子 agent 结束）、PreCompact（压缩之前，可存档完整记录）、Stop（agent 要停下来时，可存状态，也可返回 block 让它接着做）。

### 拦下付款的 hook

PreToolUse 的回调读 tool_name、tool_input，查这一笔有没有查过名单。小额或已查过，返回 `{}`，意思是不表态，权限流程照常走。没查过，返回 hookSpecificOutput，里面是 hookEventName、permissionDecision 为 deny、permissionDecisionReason。理由会交给模型，写清楚它才知道该去查名单。

登记写在 options 的 hooks 字典里：键是事件名（大小写要对），值是一组 HookMatcher；matcher 写工具名，从 MCP 服务接进来的工具名带 mcp__服务名__ 前缀。

### 几种决定

PreToolUse 的决定有四种：allow 放行、deny 拦下、ask 请人确认、defer 先挂起以后再续。多个 hook 意见不同时，deny 压过 defer，defer 压过 ask，ask 压过 allow。同一事件上的 hook 并行运行，不要指望先后顺序。

hook 还能返回 updatedInput 改参数：它整个替换输入，没改的字段要原样带上。PostToolUse 触发时工具已经跑完，钱已经付出去，只能记账或补一句提示。必须在动作之前拦住，就要用 PreToolUse。

### hook 的三个洞

一，matcher 只比工具名。付款有 pay_claim 和 wire_payout 两个工具，只写了一个，另一个直接绕过；想保护 .env，matcher 写 Write|Edit，模型用 Bash 写同一个文件，hook 也不会运行。二，回调自己出错，默认动作照常进行，应用只收到 hook_callback_failed 警告；守门的 hook 在 matcher 上设 onFailure 为 block，并且别在函数里把异常吞掉再返回 `{}`。三，异步 hook（返回 async 为 true）程序不等它，拦不住也改不了，只适合记日志和通知。

### 这条要求放哪

偏好（语气、风格、尽量）写 prompt。动作之前必须满足的，用调用前 hook。做完以后必须办的，用调用后 hook。永远不许的，用权限规则再加 hook。题干里有「必须」「每次」「绝不」「没有例外」，选会拦的那个。

---

## 课堂提问

### 你先想一想

理赔 agent，监管要求：金额超过阈值的理赔，付款工具调用之前必须查欺诈名单，没有例外。测试中偶尔跳过。四个修法：A，把规则挪到 system prompt 最上面标成关键。B，换更强的模型。C，加几个正确做法的范例。D，付款工具前加 hook，没有欺诈检查记录就拦下。

### 讲一讲

D。A、B、C 只是让它更常照做。只有 hook 不管模型记不记得，每一次都会发生。

---

## 老师演示

### 给自己写的循环加一道检查

SDK 会替你叫 hook；自己写循环，就在执行工具之前自己调一个函数，叫 before_tool。用户问「明天要不要带伞？」没说城市，模型调工具，city 是空字符串。before_tool 不执行工具，交回一条 tool_result，is_error 为 true，内容：「city 不能为空，请给一个城市名，比如 Brisbane。」下一轮模型回头问用户在哪个城市。

两点区别：一，拦下就把错误当工具结果交回去，不要抛异常，抛了循环就崩了。二，用 SDK 时你返回 deny 和理由，程序替你变成给模型的结果；自己写循环要亲手造这个 tool_result。错误写清哪里不对、再给个对的例子，模型一轮就能改。

---

## 从 trace 看缺了什么

### 五种现象

一，工具调用一轮接一轮停不下来：缺终止控制。按 stop_reason 判断，再加最大轮数和预算。

二，文字后面有工具调用，代码只看第一块就退出：终止判断写错了。一条响应有好几块，要看 stop_reason 是不是 tool_use。

三，主线被大段原文塞满：缺 subagent 隔离。子 agent 在自己的上下文窗口里读，只把摘要交回来。

四，第二天重开对话又问同样的问题：缺跨会话记忆。新会话是空窗口，要留的信息写到对话外面，下次开始时读回来。

五，同一次对话聊长了，开头的约定被忘了：缺上下文窗口管理。压缩（compaction）把较早的轮次换成摘要；清掉旧的工具结果（context editing 的 tool result clearing）；把全程要遵守的要求放在稳定的位置，比如 system prompt。

### 两种「忘」怎么分

问自己：那句话现在在不在这个窗口里？在，但被淹没，是上下文管理。不在，是跨会话记忆。

### 考试怎么考

给一段 trace，先找时间（同一个会话还是隔天）、再找现象、最后看选项。例如退订客服：用户第二轮说别再给优惠，中间十几轮都是长账单，第三十一轮 agent 又提折扣，会话编号没变：同一次对话里被淹没，选上下文管理的药，不选存到下次会话的。

---

## 动手

### 两件事

第一件，给你的循环加一个工具调用前的检查，规则你自己定一条，比如参数为空就拦。拦下时把一条能照着改的错误交回给模型。

第二件，三段现象各写一句缺了哪个模式：一，agent 每天早上都重新问用户的时区；二，客服 agent 聊到第三十轮，开始用错最初约定的称呼；三，代码审查 agent 把整个仓库的文件内容读进了主上下文，越来越慢。

看到什么算做对？拦截能触发，模型收到错误后能自己纠正；三段现象分别对上跨会话记忆、上下文窗口管理、subagent 隔离。

---

## 常见错误

### 这里很多人会卡住

第一个，觉得 prompt 写得够强就行。对抗场景、长会话里，prompt 一定会有漏的时候。

第二个，hook 里拦下就抛异常。在 SDK 的 hook 里，回调出错默认放行，付款照样发生；自己写的循环里，抛异常会让循环崩掉。要返回 deny，或者把错误当工具结果交回去。

第三个，工具结果没标 is_error，或者缺参数时偷偷填默认值。前者模型会把错误当正常结果，后者可能把钱付给另一个人。

第四个，matcher 只盖了一个工具。同一件事有几个工具能做，就要都盖住。

---

## 小结

### 回答审计的问题

付款工具前面有一个 hook，没有欺诈检查记录就拦下，模型记不记得都一样；matcher 盖住两个付款工具，回调出错设成拦下。prompt 管偏好，hook 管必须。

trace 里五种现象，对应五种缺失：终止控制、终止判断、subagent 隔离、跨会话记忆、上下文管理。

域 1 学完了。明天回到域 2，讲流式响应。你第 1 天见过的那个「前端显示完成」的 bug，明天彻底讲透。

---

## 小测

**Q1.** Which requirement belongs in the prompt rather than in a hook?

- A. Every refund over the limit must be approved before the tool runs.
- B. Use a friendly, informal tone.
- C. Never execute a command that drops a database table.
- D. Each file edit must be written to the audit log.

答案：B。解析：语气是偏好，偶尔偏一点没有大碍。另外三条带着「必须、绝不、每次」，要靠代码保证。

**Q2.** A support agent asks customers for their time zone every morning, even though they gave it the day before. What is missing?

- A. A hard limit on the number of turns allowed in each conversation.
- B. A separate subagent created for every single customer.
- C. Memory stored outside the conversation and loaded next time.
- D. A larger output limit for each response the model writes.

答案：C。解析：信息是跨会话丢失的，要写到外部存储、下次开始时读回来。

**Q3.** A pre-tool check finds that a required argument is empty. What should the check do?

- A. Return an error as the tool result, saying what is wrong.
- B. Raise an exception so that the whole agent loop stops immediately.
- C. Return an empty result marked as successful.
- D. Fill in a common default value and run the tool without saying so.

答案：A。解析：清楚的错误能让模型自己改。抛异常会打断循环；返回空的成功结果或偷偷补默认值会让模型带着错信息继续。

**Q4.** A PreToolUse hook is registered with the matcher Write|Edit to protect a secrets file. The agent then writes that file with a Bash command. What happens?

- A. The hook runs and denies the call, because it also checks every file path.
- B. The hook runs but only logs the call, because Bash is a different tool.
- C. The hook runs after the command has finished, so the file is written first.
- D. The hook never runs, because the matcher only matches the Write and Edit tool names.

答案：D。解析：matcher 比的是工具名，Bash 不在 Write|Edit 里，hook 没被叫起来。

**Q5.** A response contains text followed by a tool call. The app shows the text and ends the loop, so the tool never runs. What is wrong?

- A. The model should not be allowed to mix text and tool calls in one reply.
- B. The stop check looks at the first block instead of the stop reason.
- C. The tool needs a longer description so the model calls it correctly.
- D. The context window is full, so the second block was cut off.

答案：B。解析：一条响应可以有好几块。停不停，看 stop_reason 是不是 tool_use，别看第一块是什么。

---

## 今天配套的官方内容

1. **官方 代码 · hooks.py**（anthropics/claude-agent-sdk-python，MIT 许可，预留 10 分钟）
   - 看哪里：整份
   - 为什么看：把拦截和补充信息两种写法各找出来，跑不跑都行，先读懂。
   - 放在哪：[`official/claude-agent-sdk-python/examples/hooks.py`](../official/claude-agent-sdk-python/examples/hooks.py)，原文件：<https://github.com/anthropics/claude-agent-sdk-python/blob/1988d83c66b805b6cb46e9745731fe487549d2a5/examples/hooks.py>

2. **官方文档 · [Observability with OpenTelemetry](https://code.claude.com/docs/en/agent-sdk/observability)**（Claude Code文档，预留 10 分钟）
   - 看哪里：「Read agent traces」
   - 为什么看：从 trace 里找缺了什么，先知道 trace 长什么样。
   - 打开方式：点链接到官网看，免费

### 推荐观看（选看，不看也能完成今天的内容）

- **Hooks in Claude Code**（Anthropic 官方 YouTube，全长 3:21）
  - 为什么值得看：三分多钟看懂 hook 为什么算“必须做到”。
  - 原视频：<https://www.youtube.com/watch?v=IkaPHiMDazM>
  - 配套图文课：[Hooks（Claude Code 101）](https://academy.claude.com/courses/claude-code-101/hooks)，官方标注 6 分钟
