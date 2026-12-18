# Day 05 · 关卡 · 多步流程：哪些步骤必须强制，怎么交接

| 项 | 内容 |
|---|---|
| 所属阶段 | 第 1–5 天 · 认清考试，搭好 agent 的骨架（本段关卡） |
| 考纲对应 | 1.4 Implement multi-step workflows with enforcement and handoff patterns（D1 Agentic Architecture & Orchestration，权重 27%） |
| 学完能做到 | 区分“必须每次执行”的门槛和“最好这样做”的偏好；会设计交给人的交接内容 |
| 今天的小练习 | 给退款流程画一张步骤图：标出哪一步用程序强制、哪一步交给人、交接时要带哪些信息；回顾第 1–5 天的判据；再做本段 5 题自测 |
| 旁白 | 约 3,300 字，一个人讲 15 分钟左右 |
| 素材 | 本包 L06（判据一、可靠性设计）；L10 ④（升级给人）、事实块；L12 类型 3 |

---

## 开场 · 开场

### welcome-01 · 欢迎来到关卡日

你好，我是小飞老师。今天是第一段收尾的一天，关卡日。前面几天，我们讲了循环怎么停，单 agent 和多 agent 怎么选，coordinator 和 subagent 的边界，派活那张便条怎么写。

今天讲考纲 1.4：多步流程。一个流程有好几步，哪些步骤必须每次都执行、模型绕不过去，哪些只是希望它这样做；以及流程走到一半要交给人的时候，交接要带什么。讲完以后，我们把这五天的判据收成一张卡。

### welcome-02 · 今天的主线

今天的主线只有一个问题：这件事，错一次能不能接受？

能接受的，写进 prompt，引导它就够了。不能接受的，就得用程序卡住，不能指望模型“记得”。再往下一层，有些事连程序都不该替它决定，要停下来交给人。我们拿一个退款流程，把这三种情况一起走一遍。

### welcome-03 · 下课以后

下课以后，你有三样东西：一张退款流程的步骤图，标好哪里强制、哪里交人；一份交接信息的清单；还有你的判据卡的第一页，记着第一域前五天的判断依据。另外还有五道自测题，当作这一段的小结。

## 讲解 · 必须发生的，和最好发生的

### idea-01 · 判据：单次失败会出什么事

先说判据。Anthropic 的《Building Effective Agents》讲过，agent 意味着更高的成本和错误累积的风险，所以要给它设停止条件，让它在检查点或者遇到阻塞时暂停，交给人给反馈。

翻译到客服场景，我们按“单次失败会造成什么后果”来分。查课程开班时间、回答已经公开的课程常见问题，是读操作，错了顶多重查一次，agent 全程自己处理，不用惊动谁。改学员绑定的邮箱、办退款，是写操作，动的是账户和钱。这类动作必须先验证身份，金额超过阈值还要转人工审批。至于签证合规这种回答错了有法律风险的问题，agent 不该自己下结论，要识别出超出范围，告诉学员请联系持牌顾问，而不是编一个听着很专业的答案。

### idea-02 · 为什么 prompt 里写一句不够

很多人的第一反应是：在 system prompt 里写一句“退款前务必验证身份”。这不够。

prompt 是概率性的。它能把遵守率推得很高，但永远压不到零失败。对退款、转账、身份验证这类单次失败就出事的动作，需要确定性机制。你昨天、前天学的“查 coordinator 分解”“传完整的便条”，都是在把系统做对。今天这条，是在说，对关键的步骤，不要靠模型的“自觉”。

那确定性的做法是什么？在工具执行之前插一道门，叫 PreToolUse hook。比如匹配退款那个工具，检查这个会话里，查客户身份的工具有没有返回过已验证的结果、金额有没有超过阈值。不满足，就返回 `deny`，工具根本不会跑，并且把原因告诉模型，让它别重试。这是代码层面的前置门槛，模型绕不过去。hook 的细节，明天专门讲。

### idea-03 · 强制和偏好，各放哪

我给你一个口诀，一句话分开两类。必须百分之百遵守、单次失败就有金钱或法律后果的，用程序强制，也就是 hook 这一类。只是偏好、偶尔偏离也能接受的，放在 prompt 里。

退款超额要转人工、转账前必须过风控、身份没验证不能放行敏感操作，这些走程序。回复的语气、中英文怎么排版、先给结论再解释，这些写进 system prompt 就好，偶尔跑偏，无伤大雅。

这里很多人会卡住：把“重要”当成“必须强制”。重要的事很多，但如果偶尔做不到也能补救，就不值得上一道硬门槛。硬门槛是留给“错一次就出事”的那几步的。

## 讲解 · 什么时候交给人，怎么交

### read-01 · 交给人的三种情况

再讲交给人。什么时候该转？看规则，不看情绪。

该转的就三种。第一种，学员明确说要找人，那就立即转，别先“让我帮你试试”，也别先调查一圈再转。第二种，政策本身对这种情况没写，这叫政策空白，agent 没有依据，该转。第三种，agent 真的实际尝试过了，推进不下去，该转。

有一个区分考试爱考：政策空白和违反政策不是一回事。学员申请退款，已经超过了政策写明的退款窗口，这是违反政策，白纸黑字写着不行，agent 直接按政策答复，不用转人工。政策对这种情况压根没写，才是空白，才转。

### read-02 · 两个常见错项

还有两个常见的错项，一看到就划掉。一个是按情绪转：学员语气很冲，就转人工。情绪和问题难不难没有关系，一个很生气的学员问的可能是个简单问题，agent 先安抚、解决，对方再次要求找人时再转。另一个是让模型自己打个信心分，低于多少就转。模型自报的信心，校准得很差，不能当触发条件。

还有一种情形：查客户时搜出来三个同名的学员。这时候别自己挑一个“看着最像的”，该做的是多问一个能识别身份的信息，比如邮箱或者订单号。

### read-03 · 交接要带什么

再讲交接内容。流程走到一半转给人，接手的人不应该让学员把前面的话再说一遍。所以交接带的东西，要让接手的人能直接往下做。

我的做法是带这么几样：学员是谁，学员 ID；报的是什么课；涉及的金额和日期；已经答应过学员什么；前面已经做了哪些、验证了什么、为什么在这一步停下来。这几样，其实就是前面讲上下文的时候提到的“事实块”：学员 ID、报的课、金额、日期、已经答应的事。它们不能只放在会被摘要压缩的聊天历史里，要单独拎出来，随时带着。

交接不是把整段对话原样甩过去，是给接手的人一份能看懂的小结，加上事实块。

## 课堂提问 · 考考你

### check-01 · 两道快问

停一下，考你两句。

第一句：学员说“我要找真人”，agent 说“让我先帮你查查看”，对不对？

不对。学员明确要求，立即转，零调查。

第二句：超过了政策写明的退款窗口，该转人工吗？

不用。这是违反政策，政策白纸黑字已经给了答案，agent 直接按政策答复。只有政策没写的空白，才转。

## 老师演示 · 画一张退款流程图

### demo-01 · 先列步骤

我来演示一下，我会怎么给退款流程画图。

流程是这样走的：学员提出退款；agent 查订单；查客户身份，并确认是已验证的；看这笔订单符不符合退款政策；金额没超阈值就执行退款；超阈值的，交给人审批；告诉学员结果。

### demo-02 · 给每一步贴上“怎么保证”

然后我给每一步贴一个标签：用什么方式保证它发生。

查订单、看政策，是 agent 自己的活，交给模型，写进 prompt 引导就行。身份验证，这是门槛，用 PreToolUse hook，没验证就 `deny`，模型绕不过。金额超阈值，也是一道门，同样用程序判断，超了就不让它直接执行，转人工确认。告诉学员结果，措辞怎么写，是偏好，放在 prompt。

在转人工那一步，我会写上要带的东西：学员 ID、订单号、金额、已验证的身份结果、agent 前面查到的政策结论，还有为什么停在这一步。一眼就能看出整个流程里，哪几块是硬的，哪几块是软的，哪里有人。

## 你来做 · 你来做

### practice-01 · 退款流程图

现在轮到你。第一件事，自己画一张退款流程图。步骤用我刚才那一组，也可以换成你自己熟悉的业务，比如改邮箱、更换课程。

每一步写清三件事：这一步谁做，模型、程序还是人；怎么保证它发生，prompt 引导还是程序强制；如果这一步转给人，交接要带哪些信息。

### practice-02 · 回顾第 1–5 天，写进判据卡

第二件事，是这个段落的回顾。打开你的文档，开一个新的小节，叫“判据卡 · 第一域上”，把这五天的判据写成几句话。我给你五个问题，你用自己的话回答。

循环靠什么停？什么时候该上多 agent？coordinator 和 subagent 的通信规则是什么？派活的便条里要写什么？什么事用程序强制、什么事交给人？每个问题写一两句，加起来半页纸。这就是你判据卡的第一页，考前翻一眼，比翻一整本书有用。

### practice-03 · 自测

第三件事，下面有五道题，以今天的内容为主，也回看了前几天的判据。先别翻解析，自己做完再对。

## 常见错误 · 这里很多人会卡住

### verify-01 · 三个常见的坑

再说三个坑。

第一个，用 prompt 保证必须执行的事。题目里一旦出现“绝对不能”“百分之百”“单次失败就有金钱后果”，答案就在确定性机制里，不在“加强提示词”里。

第二个，把情绪和自报信心当成转人工的依据。转不转，看规则：学员要求、政策空白、推进不了。

第三个，交接时只丢一句“学员有问题，请处理”。接手的人得重新问一遍，学员的体验就垮了。把事实块和已做的步骤带上。

## 小结与小测 · 小结与小测

### wrap-01 · 这一段到这里

先收一下这一段。五天，一个主题：把 agent 的骨架搭对。循环靠 `stop_reason` 停。多 agent 要值得，边界要守。subagent 手里只有那张便条。关键的步骤用程序强制，该交给人的时候带着事实块交出去。

下一段，我们从明天开始，第一域收尾，然后进工具。明天讲 hook：它能拦什么、拦不住什么，以及什么该交给 hook、什么该交给 prompt。明天见。

### 小测（5 题）

> 匠人自己出的题，不是官方题。题干和选项是英文，解析是中文。

**1.** A support agent is told in its system prompt to "always verify the customer's identity before processing a refund", yet occasionally it skips the check. The business says a refund without verification must never happen. What is the best change?

- A. Repeat the instruction in the refund tool's description and add a few examples.
- B. Add a PreToolUse hook on the refund tool that denies the call unless identity verification has succeeded in the session.
- C. Add a PostToolUse hook that flags unverified refunds for review after they run.
- D. Ask the model to rate its own confidence and only refund when it is above 90%.

答案：B。要求是“绝不能发生”，必须用确定性机制，PreToolUse 在工具执行前拦截。A 仍是概率性手段，C 触发时钱已经转出，D 的自报信心校准很差，不能当硬门槛。

**2.** A learner writes: "This is the third time my refund has been delayed, I want to talk to a person." What should the agent do?

- A. Investigate the refund status first, then offer a human if the problem remains.
- B. Calm the customer and keep trying to resolve it for as long as possible.
- C. Ask the customer to rate how upset they are before deciding.
- D. Hand off to a human right away, without further investigation.

答案：D。学员明确要求真人，应立即转，不先调查。A、B 都是在拖延已经明说的要求，C 把情绪分数当触发条件，也不对。

**3.** A learner asks for a refund 40 days after purchase, and the written policy clearly states a 30-day refund window. How should the agent handle it?

- A. Answer directly according to the policy, because this is a policy violation with a documented answer.
- B. Escalate to a human, because any refund outside the window needs approval.
- C. Make an exception because the learner sounds upset.
- D. Escalate because the case is a policy gap.

答案：A。政策白纸黑字写明了窗口，这是违反政策，不是政策空白，agent 直接按政策答复。B、D 把两者混为一谈，C 用情绪当依据。

**4.** When a refund case is handed to a human reviewer, which handoff content is best?

- A. A single sentence saying that the customer has a problem.
- B. The complete raw conversation, without any summary.
- C. A short summary of what was checked and why the agent stopped, plus the key facts: customer ID, course, amount, dates, and promises already made.
- D. Only the customer's name, so the human can start fresh.

答案：C。接手的人需要能直接往下做的信息：已做的步骤、停下的原因，加上客户 ID、课程、金额、日期和已承诺的内容。A、D 信息太少，会让学员重复一遍。B 没有整理，接手的人要自己从头翻。

**5.** A research system's final briefing never mentions the company's technology stack, although every subagent returned a complete result for the tasks it was given. Which statement is the most accurate diagnosis?

- A. One subagent is weak and should be replaced with a stronger model.
- B. The coordinator never created a subtask for the technology stack, so the problem is in its task decomposition.
- C. The subagents should have talked to each other to find the missing topic.
- D. The iteration limit of the agent loop is too low.

答案：B。每个 subagent 都完整交付了被分配的任务，缺口出在分工：coordinator 没有给技术栈切一路。A 和 D 针对的是执行环节，C 违反了 subagent 之间不直连、通信经 coordinator 的规则。

---

## 今天配套的官方内容

1. **官方文档 · [Handle approvals and user input](https://code.claude.com/docs/en/agent-sdk/user-input)**（Claude Code文档，预留 10 分钟）
   - 看哪里：「Handle tool approval requests」
   - 为什么看：退款流程里“这一步必须等人点头”，落到代码就是这一节。
   - 打开方式：点链接到官网看，免费

2. **官方 Notebook · Gate: human-in-the-loop with custom tools**（anthropics/claude-cookbooks，MIT 许可，预留 15 分钟）
   - 看哪里：「2. Define the agent with two custom tools」
   - 为什么看：官方拿报销审批做了一条“程序卡住、人来决定”的流程，和今天画的步骤图很像。
   - 放在哪：[`official/claude-cookbooks/managed_agents/CMA_gate_human_in_the_loop.ipynb`](../official/claude-cookbooks/managed_agents/CMA_gate_human_in_the_loop.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/managed_agents/CMA_gate_human_in_the_loop.ipynb>
