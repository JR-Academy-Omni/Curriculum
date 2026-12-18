# Day 06 · Hook：确定性拦截，和 prompt 引导分开用

| 项 | 内容 |
|---|---|
| 所属阶段 | 第 6–10 天 · agent 收尾，工具开始 |
| 考纲对应 | 1.5 Apply Agent SDK hooks for tool call interception and data normalization（D1 Agentic Architecture & Orchestration，权重 27%） |
| 学完能做到 | 知道 PreToolUse 能拦、PostToolUse 拦不住；会用 PostToolUse 做数据规整；分清什么交给 hook、什么交给 prompt |
| 今天的小练习 | 五条团队要求逐条判：用 hook、用 prompt，还是两样都不对 |
| 旁白 | 约 3,300 字，一个人讲 15 分钟左右 |
| 素材 | 本包 L06（可靠性设计：hook 的方向性、什么用 hook 什么用 prompt）；L08（hooks 一节，exit code 语义） |

---

## 开场 · 开场

### welcome-01 · 欢迎回来

你好，我是小飞老师。上一段我们走完了 agent 的骨架：循环靠 `stop_reason` 停，多 agent 要值得，subagent 手里只有那张便条，关键步骤用程序强制、该交人的时候带着事实块交。你的判据卡第一页，应该已经写好了。

今天进第二段，第一天。昨天我提了一嘴 PreToolUse hook，说它是退款流程里那道“程序强制”的门。今天把它讲透，这是考纲 1.5。

### welcome-02 · 今天的两个问题

今天有两个问题。第一，hook 到底能拦什么、拦不住什么，方向一搞反，整道题就错。第二，hook 还有另一个用法，不是拦，是把工具返回的东西规整一下，再交给模型。

另外还要练一个判断：一条要求来了，该交给 hook，还是交给 prompt，还是两样都不对。

### welcome-03 · 下课以后

下课以后，一句话说清 PreToolUse 和 PostToolUse 谁在前谁在后、各能干什么。你还会拿到一个判断的习惯：看到一条要求，先问一句“偶尔做不到，行不行”。

## 讲解 · hook 在哪一刻插手

### idea-01 · PreToolUse：在工具跑之前

hook 就是在 agent 运行的关键节点，插进你自己的代码。今天要分清方向的有两个。

先看 PreToolUse。它在工具执行之前触发。你的回调返回一个 `permissionDecision`，决定这一次调用怎么办。官方给了四个取值。`deny`，硬拦，工具根本不会跑。`ask`，转给人确认。`allow`，放行，而且可以同时带一个 `updatedInput`，把有危险的入参改安全了再放行。`defer`，把这次查询挂起，以后再恢复。

要拦一个动作，就返回 `deny`。如果好几个 hook 同时命中，优先级是 `deny` 大于 `defer` 大于 `ask` 大于 `allow`。只要有一个 hook 说 `deny`，整体就否决。这一条考试会考，记住“拒绝最大”。

### idea-02 · PostToolUse：在工具跑完之后

再看 PostToolUse。它在工具已经执行、结果已经拿到之后才触发。这时候你能做的事是：用 `additionalContext` 追加一些信息给模型，或者用 `updatedToolOutput`，改写模型接下来看到的那份输出。

可是有一件事你做不到：撤销。工具的副作用已经发生了。

所以考试里最强的一个陷阱来了：“用 PostToolUse 去阻止一笔违规转账。”听着挺合理，对吧？可是 PostToolUse 触发的时候，钱已经转出去了。你顶多记一笔账，让人事后复查。“一百个里不能有一个”这种要求，这种做法满足不了。想让一个动作在条件不满足前物理上不可执行，只能用 PreToolUse 的 `deny`。

一句话：拦，要在前；改写和补充，才在后。

### idea-03 · 另外两个要认识的

另外两个 hook 的名字，也值得认识。SubagentStop，在 subagent 结束的时候触发，可以用来校验它交回来的结果符不符合 schema、做脱敏、做汇总。Stop，在整个 agent 停下的时候触发，可以用来保存会话状态。

这两个今天不展开，你知道有它们、各自什么时候触发就行。

## 讲解 · 用 hook 做数据规整，以及什么交给谁

### read-01 · PostToolUse 做数据规整

再讲 hook 的另一个用法，数据规整。设想一个客服 agent，它背后接了好几个系统。订单系统返回的日期是一串时间戳数字，学籍系统返回的是带时区的日期字符串，还有的系统用数字编码表示状态，一个人看不懂的那种。

这些东西如果原样交给模型，模型要自己去猜、去换算，既占上下文，又容易换错。更稳的做法，是在 PostToolUse 里，拿到工具输出以后，用 `updatedToolOutput` 把它规整成统一的格式：日期统一成一种写法，状态编码换成人能读的名字。模型看到的，就是干净的、统一的数据。

注意这里没有拦任何东西，副作用已经发生了，我们只是改了模型“看到什么”。这就是 PostToolUse 的正当用途。

### read-02 · 什么交给 hook，什么交给 prompt

现在给你判据，这是今天最重要的一条。

必须百分之百遵守、单次失败就有金钱或法律后果的，用 hook，这是确定性的。只是偏好、偶尔偏离也能接受的，用 prompt，这是概率性的。

退款超额转人工，转账前要过风控，身份没验证不放行敏感操作，这些用 PreToolUse hook。回复的语气，中英文怎么排版，先给结论再解释，这些写进 system prompt，偶尔跑偏，无伤大雅。

这里很多人会卡住：把所有“重要”的事都想用 hook 做，把 hook 当成万能的紧箍咒。不是。hook 是用来卡“错一次就出事”的那几步，偏好类的东西用 hook 反而僵硬，也增加维护负担。

### read-03 · Claude Code 里的 hook

这个思想在 Claude Code 里也是一样的，只是写法是 shell 命令。Claude Code 里的 hook 绑在生命周期事件上，比如 PreToolUse、PostToolUse、UserPromptSubmit、Stop、SubagentStop。客户端在固定时机执行它，跟模型的“意愿”无关。

这里有个考试爱挖的坑：exit code。exit 0 是成功，Claude Code 会解析标准输出里的 JSON。exit 2 才是阻断，对 PreToolUse 来说，就是阻断这次工具调用，标准错误里的内容会回传给模型。其他非零，包括 exit 1，是非阻断错误，动作照样继续。所以你写脚本想拦 `rm -rf`，要是习惯性地写了 exit 1，命令照跑。要拦，必须 exit 2。另一条等效的路，是 exit 0 加输出 JSON，里面写 `permissionDecision: "deny"`。

## 课堂提问 · 考考你

### check-01 · 两道快问

停一下，考你两句。

第一句：团队想阻止一笔违规转账，有人建议写一个 PostToolUse hook，转账后检查，不合规就拦。行不行？

不行。PostToolUse 触发时钱已经出去了。要在转账前用 PreToolUse 的 `deny`。

第二句：你写了个 Claude Code 的 hook 脚本，检测到危险命令就往标准错误写原因，然后 exit 1。命令还是执行了，为什么？

因为只有 exit 2 才阻断，exit 1 是非阻断错误，动作继续。改成 exit 2。

## 老师演示 · 退款场景里的两道 hook

### demo-01 · 前置门：PreToolUse

我来演示一下，在退款场景里，我会放两道 hook。

第一道是前置门，PreToolUse，匹配退款那个工具。它做两个检查：这个会话里，查客户身份的工具，有没有返回过已验证的客户；退款金额有没有超过阈值。身份没验证，返回 `deny`，并且在原因里写清楚“请先完成身份验证”，让模型知道该先做什么，而不是原地重试。金额超过阈值，返回 `ask`，转给人确认。两个都通过，才 `allow`。

这是代码层面的前置门槛，模型想绕也绕不过去。

### demo-02 · 规整门：PostToolUse

第二道是规整门，PostToolUse，匹配查订单的工具。订单系统返回的日期是时间戳，状态是数字编码。这个 hook 拿到输出以后，把日期转成统一的日期字符串，把状态码换成人能读的状态名，用 `updatedToolOutput` 交回去。

模型再往下推理的时候，面对的就是整齐的数据。你注意区别：第一道在工具前，管“能不能做”；第二道在工具后，管“模型看到什么”。

### demo-03 · 这两道门管不到的

还有一件事要说清。语气友好、先给结论再解释、中文提问就用中文回答，这些我不会写 hook。写进 system prompt，偶尔偏一点，不会出事。

这就是今天的分工：错不起的，程序卡；改得起的，prompt 引。

## 你来做 · 你来做

### practice-01 · 五条要求，逐条判

现在轮到你。我给你五条团队提出的要求，请你逐条判：用 hook、用 prompt，还是两样都不对。每条写一句理由。

第一条，退款金额超过阈值，必须有人批准才能执行。第二条，回答学员的时候，要先给结论，再解释原因。第三条，几个系统返回的日期格式五花八门，希望交给模型之前统一一下。第四条，有人建议在转账完成之后用 PostToolUse hook 检查，不合规就阻止这笔转账。第五条，希望客服的语气像朋友一样亲切。

### practice-02 · 自检

写完以后自查，有没有这几样：第一条用了 PreToolUse，并且知道可以用 `ask` 转人工；第二条和第五条是偏好，写进 prompt；第三条是 PostToolUse 的数据规整；第四条两样都不对，因为 PostToolUse 拦不住，方向反了，正确做法是改成 PreToolUse 的 `deny`。

如果你第四条判成了 hook，别急，这正是我想让你自己踩一下的坑。

## 常见错误 · 这里很多人会卡住

### verify-01 · 三个常见的坑

再说三个坑。

第一个，拿 PostToolUse 拦东西。记住，后面发生的事，拦不住前面已经发生的事。

第二个，把偏好类的东西也做成 hook。语气、排版、措辞，这些用 prompt 就好。

第三个，Claude Code 的 hook 里，用 exit 1 想阻断。只有 exit 2 才阻断。这个错误特别常见，因为 exit 1 是很多人写脚本时习惯的失败码。

## 小结与小测 · 小结与小测

### wrap-01 · 今天就记三句

今天就记三句话。一，PreToolUse 在工具前，能 `deny`、`ask`、`allow`、`defer`；PostToolUse 在工具后，拦不住，只能补充或改写模型看到的输出。二，必须百分之百遵守的用 hook，偏好用 prompt。三，Claude Code 的 hook 里，exit 2 才阻断。

明天讲两件事：怎么把一个大任务拆开，以及会话怎么接着用、分叉，还是另起一个。这是第一域收尾的一天。明天见。

### 小测（5 题）

> 匠人自己出的题，不是官方题。题干和选项是英文，解析是中文。

**1.** A finance team wants to guarantee that no transfer above the approved limit is ever executed. Which design meets this?

- A. A PostToolUse hook that reverses the transfer if it exceeds the limit.
- B. A system prompt rule stating the limit, repeated at the end of every message.
- C. A PreToolUse hook on the transfer tool that returns `permissionDecision: "deny"` when the amount exceeds the limit.
- D. A second model call that reviews each transfer after it is sent.

答案：C。PreToolUse 在工具执行之前触发，`deny` 让工具根本不会跑。A、D 都发生在转账之后，副作用已经出现，B 是概率性手段。

**2.** You write a Claude Code PreToolUse hook script that detects a forbidden command, prints the reason to stderr, and exits with code 1. What happens to the command?

- A. It still runs, because only exit code 2 blocks the action.
- B. It is blocked, because any non-zero exit code blocks.
- C. It is blocked only if the reason is printed to stdout instead.
- D. It runs only after the user confirms.

答案：A。在 Claude Code 里，只有 exit 2 才是阻断，exit 1 是非阻断错误，动作照样继续。B 是常见的误解，C 搞反了：exit 2 时 stderr 才会回传给模型，D 与 exit code 的语义无关。

**3.** Three internal systems return dates as Unix timestamps, ISO strings with time zones, and plain local dates. The agent often miscalculates deadlines. What is the best fix?

- A. Add a sentence to the system prompt asking the model to convert dates carefully.
- B. Use a PreToolUse hook to deny any tool call that returns an unusual date format.
- C. Increase the loop's maximum number of iterations.
- D. Use a PostToolUse hook to normalise the tool output into one date format before the model sees it.

答案：D。PostToolUse 可以用 `updatedToolOutput` 改写模型看到的输出，把格式统一后再交给模型。A 是概率性手段，B 的 PreToolUse 发生在工具返回之前，看不到输出，C 与此无关。

**4.** Two PreToolUse hooks match the same call. One returns `allow` and the other returns `deny`. What is the overall outcome?

- A. The call is allowed, because the first hook to answer wins.
- B. The call is denied, because `deny` takes priority over `allow`.
- C. The call is deferred automatically.
- D. The call runs, and the user is asked afterwards.

答案：B。多个 hook 命中时优先级是 `deny` 大于 `defer` 大于 `ask` 大于 `allow`，只要有一个 `deny`，整体否决。

**5.** Which requirement is best handled by the system prompt rather than a hook?

- A. "Answer in a friendly, concise tone and put the conclusion first."
- B. "No refund may run before the customer's identity is verified."
- C. "Refunds above the approval threshold must go to a human."
- D. "Never run `rm -rf` in the production directory."

答案：A。语气和结构属于偏好，偶尔偏离可以接受，写进 prompt 即可。B、C、D 都是单次失败就出事的硬要求，要用确定性的 hook。

---

## 今天配套的官方内容

1. **视频 · Claude Code Hooks: Turn "Usually Follows" Into "Cannot Skip"**（Anthropic 官方 YouTube，全长 3:24）
   - 看哪段：全片
   - 为什么看：片名就是今天的考点：把“通常会照做”变成“跳不过去”。三分多钟，先看它再读参考手册。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/1m0huCacWPs>，原视频：<https://www.youtube.com/watch?v=1m0huCacWPs>
   - 配套图文课：[Hooks（Claude Code in action）](https://academy.claude.com/courses/claude-code-in-action/hooks)，官方标注 7 分钟

2. **官方 代码 · hooks.py**（anthropics/claude-agent-sdk-python，MIT 许可，预留 10 分钟）
   - 看哪里：整份
   - 为什么看：官方 SDK 的 hook 代码。先找哪个函数在工具执行前拦，哪个在执行后补信息，分清了题就不难。
   - 放在哪：[`official/claude-agent-sdk-python/examples/hooks.py`](../official/claude-agent-sdk-python/examples/hooks.py)，原文件：<https://github.com/anthropics/claude-agent-sdk-python/blob/1988d83c66b805b6cb46e9745731fe487549d2a5/examples/hooks.py>

3. **官方文档 · [Hooks reference](https://code.claude.com/docs/en/hooks)**（Claude Code文档，预留 10 分钟）
   - 看哪里：「Exit code output」
   - 为什么看：退出码怎么影响放行和拦截，考前查这一节。
   - 打开方式：点链接到官网看，免费
