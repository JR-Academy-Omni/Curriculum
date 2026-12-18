# Day 04 · 派 subagent：上下文要显式交给它

| 项 | 内容 |
|---|---|
| 所属阶段 | 第 1–5 天 · 认清考试，搭好 agent 的骨架 |
| 考纲对应 | 1.3 Configure subagent invocation, context passing, and spawning（D1 Agentic Architecture & Orchestration，权重 27%） |
| 学完能做到 | 写出一段合格的 subagent 任务说明：路径、前面的结论、要交回什么；知道 subagent 拿不到 parent 的历史 |
| 今天的小练习 | 把一句“去分析一下这个模块”改写成完整的派活说明，并限定它能用的工具 |
| 旁白 | 约 3,300 字，一个人讲 15 分钟左右 |
| 素材 | 本包 L06（coordinator 与 subagent 的职责边界、自测第 4 题）；L08（subagents 一节）；L10（状态清单 manifest） |

---

## 开场 · 开场

### welcome-01 · 欢迎回来

你好，我是小飞老师。昨天我们讲了单 agent 和多 agent 怎么选，也讲了 coordinator 和 subagent 的边界：subagent 是一段全新的对话，通信只经 coordinator，报告缺了整块，先查任务分解。

昨天结尾我留了个话头，说 subagent 只能靠派活那段 prompt 拿到信息。今天我们就专门讲这一段 prompt。考纲 1.3，配置 subagent 的调用、传递上下文、派出去。

### welcome-02 · 为什么值得单独讲一天

你可能觉得，不就是写一段任务说明吗，值得讲一整天？这是多 agent 系统里最常见的失败原因之一，也是考试里最爱出的诊断题。题目会说，subagent 回了一句“我不知道该分析哪个文件”，或者它做出来的东西和前一步的结论对不上。你要能一眼说出：不是 subagent 笨，是 coordinator 没交代清楚。

### welcome-03 · 下课以后

下课以后，你能写出一段合格的派活说明，里面该有什么、不该省什么，你心里有数。你还会知道怎么限定 subagent 能用哪些工具。小练习就做这个：把一句含糊的“去分析一下这个模块”，改写成能直接交出去的版本。

## 讲解 · subagent 手里只有一张纸

### idea-01 · 它什么都没有

先把昨天讲的那条再拧紧一圈。每个 subagent 跑在一段全新的对话里。它拿不到 coordinator 的对话历史，拿不到 coordinator 的 system prompt，也拿不到其他 subagent 的结果。

把派活想成给刚进公司的新同事发一张便条，他得靠它干完活。他没开过你前面的会，没看过聊天记录，也不知道你已经查到了什么。便条上没写的，他就是不知道。

这张便条，就是 Agent 工具那段 prompt 字符串。它是 coordinator 到 subagent 唯一的通道。

### idea-02 · 便条上该写什么

那便条上该写什么？我给你三样，每一样都对应一种“它不知道就会出事”的情况。

第一样，对象在哪。文件路径、模块名、数据在哪个位置。你让它“分析一下财报”，它不知道是哪一份财报，只能回来问你，或者更糟，自己随便挑一份。

第二样，前面已经发现了什么。上一步的结论、已经排除的可能、已经看到的错误信息。你不写，它就从零开始，重复你已经做过的工作，甚至得出和前一步矛盾的结论。

第三样，要交回什么。交回来的格式、关心的重点、哪些要列出来。这一条很多人会漏。subagent 做完以后，只有最终那条消息会回到 coordinator，中间读的文件、调的工具都留在它自己那。所以你得提前说好，最终消息里要带什么，否则它可能给你一段很长的叙述，你要的那个数反而不在里面。

### idea-03 · 多个独立的活，一次派出去

如果几个任务彼此独立，coordinator 可以一次派出多个 subagent，像昨天的四路研究那样。

每个 subagent 拿到的便条要各自完整，彼此不共享。技术博客那一路的便条里，不会自动有 LinkedIn 那一路查到的东西。如果需要，等 LinkedIn 那路回来，由 coordinator 把有用的内容写进下一张便条。

## 讲解 · 限定它能做什么

### read-01 · 工具要有边界

便条写好了，再看另一半：这个 subagent 能用什么工具。

subagent 可以有自己的定义。在 Claude Code 里，subagent 是放在 `.claude/agents/` 目录下的 Markdown 文件，用户级的放在 `~/.claude/agents/`。文件顶上是 YAML frontmatter，必填的只有两个字段：`name` 和 `description`。可选的有 `tools` 和 `model`。

`tools` 就是用来限定它能用哪些工具的。一个只负责读代码、做分析的 subagent，给它读文件、搜索的工具就够了，没必要让它能改文件、能跑命令。给得越少，出事的范围越小。`model` 让你给不同的活配不同的模型，比如只是探索一下仓库的活，可以指定一个更便宜的模型。

### read-02 · description 是给谁看的

这里有个容易混的点。`description` 不是写给人看的备注。Claude 靠它决定什么时候把任务委派给这个 subagent。所以 description 要写清楚“什么时候用我”。

比如你写了个负责审查数据库迁移脚本的 subagent，description 里就应该写明：遇到数据库迁移相关的审查任务时使用。如果你只写“一个帮忙的助手”，Claude 判断不出什么时候该找它。考试里，如果题目说“subagent 总是没被调用”，要先想到是不是 description 太含糊。

### read-03 · 用 subagent 隔离脏活

再回到为什么要用 subagent。官方的定位是：它在自己的 context window 里干活，只带摘要回来。

设想你在一个陌生的大代码库里，要排查一个横跨二十个文件的 bug。如果在主对话里一路 grep 和读文件，你的上下文很快就被搜索结果塞满了。把这件事交给一个 subagent，它在自己的窗口里翻来翻去，最终只回一段结论：问题在哪几个文件、为什么。你的主对话保持干净。这是 subagent 最典型的用法，也是为什么“便条”的第三样东西，要交回什么，这么重要。

## 课堂提问 · 考考你

### check-01 · 两道快问

停一下，考你两句。

第一句：coordinator 让 subagent 去分析财务报告，subagent 回了一句：“我不知道该分析哪个文件，也不知道前一步结论是什么。”最可能的原因是什么？

想好了吗？coordinator 派活的那段 prompt 里，没有写文件路径和前一步的发现。subagent 不继承 coordinator 的对话历史，也不是历史被压缩过才丢的，是它压根没拿到。

第二句：那能不能让它去问负责前一步的那个 subagent？

不能。subagent 之间不直接通信，信息要经 coordinator 写进 prompt。

## 老师演示 · 把便条写完整

### demo-01 · 一张含糊的便条

我来演示一下。场景是一个团队用 Claude Code，在一个有很多模块的后端仓库里，让 coordinator 分派几个 subagent 去排查一个线上告警：退款接口偶尔超时。

coordinator 派出的第一张便条是这样的：“去分析一下退款模块。”

你站在 subagent 的位置读这句话：哪个目录？分析什么，性能、逻辑、还是测试？有没有已经知道的线索？结果要怎么交？一概不知。它只能自己猜，猜的结果可能跟你要的完全对不上。

### demo-02 · 改成能交出去的

我把它改一遍。

便条里先写对象：退款模块在这个仓库的 `src/refund` 目录下，重点看调用支付网关的那几个文件。再写已知的线索：前一步已经查过日志，超时集中在晚上批量对账的时间段，数据库的慢查询已经排除了。再写这一次要它做的事：看这个模块里调用外部支付网关的地方，有没有没设超时或者重试没有上限的情况。再写要交回什么：列出每个可疑的位置，标上文件和行号，说明为什么可疑，没发现问题的也要说明看过哪几处。

同时我会限定它能用的工具：只给读文件和搜索，不给写文件，也不给执行命令。这是一次纯分析的活，没理由让它有改代码的能力。

你看，同样是一件事，写成两行字，和写成这么一段，subagent 做出来的东西可能完全两样。

### demo-03 · 状态太多时，用清单

再补一个做法。如果流程很长，多个 agent 各自产生了不少中间状态，coordinator 也可能中途恢复。考纲点名的做法是状态清单，也就是 manifest：每个 agent 把自己的状态导出到一个约定的位置，coordinator 恢复的时候先读清单，再把需要的内容放进各个 agent 的 prompt。

注意这一步：还是 coordinator 把内容写进 prompt。清单是 coordinator 的记忆，不是让 subagent 自己去翻别人的状态。

## 你来做 · 你来做

### practice-01 · 改写派活说明

现在轮到你。我给你一句话：“去分析一下这个模块。”场景你自己选一个熟悉的：可能是你自己项目里的支付模块、通知模块，也可能是一个你正想排查的功能。

请你把它改写成完整的派活说明，写出四样东西。一，对象在哪，写具体路径或名字。二，前面已经知道什么，至少写两条线索或者排除项。三，这一次要它做什么，用一句话说清。四，要它交回什么，格式和重点都写上。

### practice-02 · 限定工具

写完以后，再补一行：这个 subagent 能用哪些工具，不能用哪些，为什么。如果它只是做分析，就别给它写文件的能力。

写完自己读一遍，假装自己是第一次看到这张便条的新同事，看能不能不问任何问题就开工。能，就合格。

## 常见错误 · 这里很多人会卡住

### verify-01 · 三个常见的坑

再说三个坑。

第一个，以为 subagent 会继承 coordinator 的历史。考试里出现“历史被压缩了所以文件引用丢了”这类说法，要警惕。subagent 根本不继承历史。

第二个，让 subagent 之间自己传话。看到“让 subagent 向同伴要上下文”的选项，直接排除，通信只经 coordinator。

第三个，把工具权限给得过宽。分析类的活给了写文件和执行命令的能力，出了问题影响面就大。工具给最少够用的，这个原则我们到第十天会讲得更细。

## 小结与小测 · 小结与小测

### wrap-01 · 今天就记三句

今天就记三句话。一，subagent 手里只有派活那一段 prompt，历史、system prompt、别人的结果它一概没有。二，便条里写清对象在哪、前面发现了什么、要交回什么。三，工具给最少够用的，description 写清什么时候用它。

明天是第一段的关卡日：多步流程里，哪些步骤必须强制，哪些交给模型，什么时候交给人，怎么交接。我们把这五天的判据收在一起。明天见。

### 小测（5 题）

> 匠人自己出的题，不是官方题。题干和选项是英文，解析是中文。

**1.** A coordinator spawns a subagent to review a contract and the subagent answers: "I don't know which contract to review or what the previous step found." What is the most likely cause?

- A. The subagent's context was compacted before it started.
- B. The subagent should have asked a sibling subagent for the missing information.
- C. The subagent lacks the Read tool, so it cannot see the contract.
- D. The coordinator's spawning prompt did not include the file path or the findings from the previous step.

答案：D。subagent 是全新的对话，coordinator 派活的 prompt 是唯一通道，没写进去的它就不知道。A 假设它继承了历史，实际上它不继承。B 违反了 subagent 之间不直连的边界。C 缺工具会表现为读不了一个已经告诉它的文件，不是不知道文件是哪个。

**2.** Which information can a coordinator rely on a subagent to have WITHOUT including it in the spawning prompt?

- A. The coordinator's system prompt.
- B. None of the coordinator's conversation history, system prompt, or other subagents' results.
- C. The results of all sibling subagents that finished earlier.
- D. The coordinator's conversation history up to the moment of spawning.

答案：B。subagent 拿不到 coordinator 的对话历史、system prompt，也拿不到其他 subagent 的结果，只有 prompt 字符串。A、C、D 都假设了某种继承。

**3.** You are writing a subagent definition file for `.claude/agents/`. Which fields are required in the frontmatter?

- A. `name`, `description`, and `tools`
- B. `name`, `description`, `tools`, and `model`
- C. `name` and `description`
- D. `description` and `model`

答案：C。必填字段只有 `name` 和 `description`，`tools` 和 `model` 是可选的。A、B 把可选字段当成必填，D 漏了 `name`。

**4.** A team's `db-migration-reviewer` subagent is almost never invoked, even when users ask to review migration scripts. Its `description` reads "A helpful assistant." What is the best first fix?

- A. Rewrite the `description` to say when to use it, for example reviewing database migration scripts.
- B. Add `model: haiku` to the frontmatter.
- C. Remove its `tools` field so it has access to everything.
- D. Move the file to `~/.claude/agents/`.

答案：A。Claude 靠 `description` 判断什么时候委派，含糊的描述让它判断不出该找谁。B 只改变用哪个模型，C 扩大了权限但不影响是否被选中，D 只是换了作用域。

**5.** A subagent will analyse a payments module and report suspicious timeout handling. Which setup follows the principle of giving the subagent only what it needs?

- A. All available tools, so it can fix whatever it finds.
- B. No tools at all, with the full source code pasted into the prompt.
- C. Read and search tools only, and a prompt that states the directory, known findings, and the format of the report to return.
- D. Write and shell tools only, so it can run the code itself.

答案：C。纯分析的活只需要读取和搜索的工具，同时 prompt 里要写清路径、已知线索和交回的格式。A、D 给了不必要的写入或执行能力，B 既不现实，也没有解决说明里该写什么的问题。

---

## 今天配套的官方内容

1. **官方文档 · [Subagents in the SDK](https://code.claude.com/docs/en/agent-sdk/subagents)**（Claude Code文档，预留 10 分钟）
   - 看哪里：「What subagents inherit」
   - 为什么看：subagent 到底能继承什么、拿不到什么，这一节写得最明白，今天的判断题全靠它。
   - 打开方式：点链接到官网看，免费

2. **官方课程 · [Designing effective subagents（Introduction to subagents）](https://academy.claude.com/courses/introduction-to-subagents/designing-effective-subagents)**（Claude Academy，整节官方标注 10 分钟）
   - 看哪里：整节
   - 为什么看：学完再回头改你的派活说明，重点看描述和输出格式怎么写。
   - 打开方式：点链接到官网看，免费，不登录也能看

3. **官方 Prompt 文件 · research_lead_agent.md**（anthropics/claude-cookbooks，MIT 许可，预留 10 分钟）
   - 看哪里：整份
   - 为什么看：官方公开的主控 prompt。看它怎么要求把任务说明写全，拿来对照你今天改写的那一份。
   - 放在哪：[`official/claude-cookbooks/patterns/agents/prompts/research_lead_agent.md`](../official/claude-cookbooks/patterns/agents/prompts/research_lead_agent.md)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/patterns/agents/prompts/research_lead_agent.md>
