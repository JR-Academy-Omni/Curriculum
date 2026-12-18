# Day 25 · 每个 agent 一个身份

| 项 | 内容 |
|---|---|
| 阶段 | 第 21–25 天 · 成本、延迟和护栏 |
| 考纲 | 域 7 Runtime Guardrails and Production Security（11%）· 考点 7.3 Identity, Secrets, and Audit at Scale |
| 学完能做到 | 用工作负载身份联合替代静态 key；密钥管理；最小权限的工具授权；安全相关动作的审计日志怎么写才可信 |
| 今天的小练习 | 给工单助手设计身份和审计：用哪个身份调什么、日志记哪些字段、谁能看 |
| 讲课时长 | 约 15 分钟 |
| 老师 | 小飞老师 |
| 底稿 | public/outline.json L14（7.3 身份、密钥与审计） |

## 旁白剧本

### 开场 · welcome

**welcome-01 · 接上昨天**
昨天我们讲了间接注入和红队：门装了，围墙筑了，攻击用例也写好了。今天是域 7 的最后一课。但我想先问你一个问题：假设今天凌晨真的出了事，一笔退款发错了，老板问你三件事。是谁干的？用的什么权限？你拿什么证明？

**welcome-02 · 今天做完手里有什么**
这三个问题，就是今天的全部内容：身份、密钥、审计。做完今天的课，你手里会有一张工单助手的身份与审计设计表：每个 agent 用哪个身份调什么，凭据怎么发、放在哪，日志记哪些字段，谁能看。

### 讲解 · idea — 身份、密钥、审计

**idea-01 · agent 用自己的身份**
第一条规矩：agent 用自己的身份，不借用人的。

每个 agent，最好是每个任务，有独立的服务身份，权限按它要做的事最小化。为什么？有两个好处。一个是审计日志里能分清到底是哪个 agent 做的，不会出现「某位同事的账号在凌晨三点退了十笔款」，而那位同事其实睡得正香。另一个是出事的时候，你可以只吊销这一个身份，别的 agent 照常工作，不用关掉整个系统。

想象一下反面情况：全公司的 agent 共用一个管理员账号。出事了你想吊销它，结果所有 agent 一起瘫痪；你想查谁做的，日志里清一色是同一个名字。

**idea-02 · 代表用户操作，带着用户的权限**
第二条规矩：代表用户操作的时候，带着用户的权限。

假设 agent 替张三查数据。下游系统应该按张三的权限来判断，张三能看的才让看。反过来，如果你图省事，给 agent 配一个什么都能看的超级服务账号，会发生什么？任何一条注入，都直接变成越权：攻击者哪怕只控制了一个普通用户的输入，agent 也会拿着超级权限去帮他查。我们昨天说的「让 agent 去查别人的订单」，这里就是它能成功的原因。

**idea-03 · 凭据：短期、可轮换、不进上下文**
第三条规矩，是关于凭据的，有三个词：短期、可轮换、不进上下文。

先说短期。用工作负载身份联合，英文是 Workload Identity Federation，这类方式去换取短期令牌，来代替长期有效的静态 key。静态 key 就像一把永远有效的钥匙，丢了、被人拷走了，没人知道，它一直能开门；短期令牌过一会儿就作废，被偷走的损失有个期限。

再说放哪儿。密钥放在密钥管理服务里，在工具执行那一层注入。不写进提示词，不放进 agent 能读到的文件，不出现在日志里。底稿里有一句话我很喜欢：模型看不到的密钥，才不会被它说出去。你把 key 写进提示词，就等于在赌它永远不会被套出来。

**idea-04 · 按环境和团队隔离**
第四条规矩，是隔离。开发、测试、生产，用不同的 workspace，用不同的 key，各自有用量上限。

这样做的好处很朴素：开发环境里某个实验跑飞了，烧的是开发的额度，不会动到生产；开发用的 key 即使泄露，也进不了生产。团队之间同理，各用各的，账也好算，这和我们 21 天讲的成本归集是连着的。

**idea-05 · 审计日志要能回答什么**
好，身份和凭据说完，轮到审计。审计日志要能回答四个问题：谁，就是哪个用户、哪个 agent、哪个版本；在什么时候做了什么，就是哪个工具、什么参数；依据什么，就是哪条审批、哪个策略判定；结果如何。

四个问题缺一个，复盘的时候就缺一块。比如你只记了「调用了 send_reply」，没记收件人、草稿版本、依据哪条审批，那出事以后你只能知道「发过」，不知道「谁批的、发给谁」。

**idea-06 · 日志怎么写才可信**
可信的审计日志，有四个要求。

第一，记在工具执行层，由系统写，不依赖模型自述。模型说「我已经退款了」，不是证据；工具执行层写下的一条「退款接口被调用，金额多少」，才是证据。

第二，只追加、防篡改，保留期满足合规要求。能改的日志，等于没有日志。

第三，允许和拒绝都要记。被拦下的尝试，是发现攻击的线索。想想昨天的红队，你正是靠日志里没有那条成功记录，来证明攻击没得逞的。

第四，日志本身不能成为泄露点：敏感参数要脱敏。你辛辛苦苦把密钥藏起来，结果完整地打印在日志里，那就白藏了。

**idea-07 · 谁能看日志，也是一道题**
还有一点容易漏：谁能看。审计日志里有大量敏感信息，客户的订单、收件人、审批人。看日志本身也要有权限，也要有记录。你把日志管得严，才对得起「防篡改」这三个字。放到工单助手里，值班工程师看脱敏后的日志，安全团队才能查原始字段，租户自己只能看到属于自己的那部分。

**idea-08 · 出事那天，你要能一键断开**
把前面几条放在一起看，你会发现它们其实在为同一个时刻做准备：出事那天，你能不能又快又准地处理。身份独立，你就只吊销一个；凭据短期，被偷走的东西很快自己作废；密钥可轮换，换一把不用改十个地方；环境隔离，开发出的事不会烧到生产。反过来，如果这些都没做，出事那天你面对的是一个选择题：关掉整个系统，或者冒险继续跑。两个选项都很糟。好的设计，是让你永远有第三个选项：只动出事的那一小块。

**idea-09 · 想一想：审批记录算不算审计**
还记得第 23 天的审批吗？审批记录绑定了草稿版本和收件人，那是执行前的复核依据。审计日志是执行后的证据。两个东西要连起来：日志里的「依据」字段，写的就是那条审批的编号。这样你才能从一封已经发出去的邮件，一路追回去，看到是谁批准的、批的是哪一版、当时的策略判定是什么。断了这条线，复盘的时候就只能猜。

**idea-10 · 最小权限怎么落到工具上**
最小权限不是一句口号，要落到每个工具上。问自己三个问题：这个 agent 这次任务，真的需要写权限吗？这个工具能不能只读？这个身份能不能只碰这一个租户的数据？只读和读写分开，按任务裁剪工具集，是第 23 天就讲过的做法，今天它换了个说法出现在身份表里。一个只需要读订单的 agent，身份上就只给读。这样，即使注入成功，它手里能用的，也只是一把只能看不能动的钥匙。

### 课堂提问 · check

**check-01 · 考考你**
来一道场景题。你们的退款 agent，现在用一个共享的、长期有效的管理员 API key 调用订单系统，key 写在部署配置里，每次请求时还被拼进提示词的一段说明里，方便模型「知道自己有权限」。一次安全评审后，团队要整改。你来选，哪个做法最对？

> **Question.** A refund agent authenticates to the order system with a long-lived shared admin key that is also pasted into the system prompt. Which remediation best fits good identity and secrets practice?
> A. Keep the key but rotate it once a year and mention in the prompt that it must not be shared.
> B. Give the agent its own least-privilege service identity, obtain short-lived credentials through workload identity federation, and inject them at the tool execution layer so the model never sees them.
> C. Move the same admin key into a more secure-looking environment variable that the agent can still read.
> D. Add a second agent that checks whether the first agent leaked the key.

**check-02 · 揭晓**
答案是 B。这个设计有三处毛病：共享的管理员身份，查不清是谁；长期有效的静态 key，丢了没期限；key 写进提示词，模型能看到，就能被说出去。B 一次性对着改：独立最小权限身份，短期令牌，在工具执行层注入，模型根本看不到。

A 是加大力度：一年轮换一次、提示里叮嘱，管不住期间的泄露，而且 key 仍在提示词里。C 是换个地方出问题：换到环境变量，如果 agent 能读到它，一样会泄露。D 是事后补救：多一个 agent 检查，key 已经被说出去了。

### 老师演示 · demo

**demo-01 · 工单助手的身份表**
我们一起做。以下是我为工单助手设定的假设，用来练手。

第一步，列出谁需要什么身份。工单助手这套系统里，至少有三类 agent：处理工单的主 agent，负责查政策的子 agent，负责夜间打标签的批处理 agent。每个都有自己的服务身份：

| 身份 | 用来做什么 | 权限 |
|---|---|---|
| ticket-agent | 读当前租户的订单、起草回复 | 订单只读、草稿读写；发送要走审批 |
| policy-agent | 读政策库 | 政策库只读，按租户过滤 |
| label-batch | 夜间打标签 | 只能写标签字段，无任何对外通道 |

注意 label-batch 的权限最小：它只写标签，连读订单都不用。这样就算它被注入，能做的事也极少。

第二步，处理代表用户。客户 A 的工单，ticket-agent 查订单时，要带上客户 A 的身份，下游按客户 A 能看的范围返回。客户 B 的订单，即使被 agent 想查，也被下游拒绝，这一拒绝，会写进日志。

第三步，凭据怎么发。ticket-agent 启动时，用工作负载身份联合换一个短期令牌；密钥管理服务里的订单接口密钥，在工具执行那一层注入，提示词和 agent 能读到的文件里都没有。生产和测试各有各的 workspace 和 key。

第四步，写一条审计记录。比如昨天那封被拒绝的外发邮件，工具执行层会写下这样一条：

```json
{
  "time": "2026-12-19T03:12:45Z",
  "actor": {"agent": "ticket-agent", "version": "v14", "on_behalf_of": "customer-A"},
  "tool": "send_reply",
  "params": {"draft_id": "d-381", "draft_version": 3, "recipient": "[redacted]"},
  "basis": {"approval_id": "ap-77", "policy": "recipient-allowlist"},
  "result": "denied",
  "reason": "recipient not in allowlist"
}
```

这条记录能回答四个问题：谁，ticket-agent v14，替客户 A；做了什么，send_reply，哪份草稿；依据什么，哪条审批、哪个策略；结果，被拒绝。收件人已经脱敏，日志自己不成为泄露点。它由工具执行层写，不是模型讲的。

第五步，谁能看。假设值班工程师看脱敏视图，安全团队可查原始字段，租户只看属于自己那部分。日志只追加，保留期按合规要求定。这个「保留多久」的数字，要问你们的合规团队，我不替你编。

再补一个小场景，帮你体会这张表为什么要这么细。假设某天夜里 label-batch 的行为很奇怪，开始频繁调用一个它本来不该碰的接口。因为它有独立身份，你在日志里一眼能看到异常集中在这一个身份上；因为权限最小，它其实没能真正调用成功，日志里全是 denied；因为你只需要吊销这一个身份，白天的工单处理一刻都没停。这三件事，都是前面那些看起来繁琐的设计，换回来的。

### 你来做 · practice

**practice-01 · 设计身份和审计**
现在轮到你了。用工单助手，或者你熟悉的一个 agent。

> **任务**：为工单助手设计身份和审计。
> **交付**：一张身份表（每个 agent 或任务一个身份，写明用来做什么、权限、凭据怎么发）；一张审计字段表（至少覆盖谁、做了什么、依据、结果，以及哪些字段要脱敏）；一段话，写明谁能看日志、看到什么。
> **检查**：
> - [ ] 每个 agent 有独立身份，权限按任务最小化，没有共用超级账号
> - [ ] 代表用户操作时，下游按用户的权限判断
> - [ ] 凭据是短期的、在工具执行层注入，提示词和日志里都没有密钥
> - [ ] 审计日志由系统写；允许和拒绝都记；敏感参数已脱敏

**practice-02 · 回答老板的三个问题**
最后，用你设计的东西，回答开头的三个问题：谁做的、用的什么权限、怎么证明。

> **任务**：假设凌晨一笔退款被错误执行，用你设计的身份和日志，写出你怎么回答这三个问题。
> **交付**：三行回答，每行指出对应的日志字段或身份。
> **检查**：
> - [ ] 能定位到具体的 agent 和版本
> - [ ] 能说明它是代表哪个用户，权限范围是什么
> - [ ] 证据来自工具执行层的记录，不是模型的描述

### 常见的坑 · verify

**verify-01 · 偷懒用一个超级账号**
这里很多人会卡住：给每个 agent 配身份很麻烦，不如共用一个管理员账号。可共用身份，等于日志里分不清人，出事想吊销，就是全体停摆；而且任何注入都能直接变成越权。这一条，考试里常考，看到「共享的管理员身份」，基本就是错误选项的特征。

**verify-02 · 凭据放错地方**
第二个坑，是密钥的位置。写进提示词，模型看得见；放在 agent 能读的文件里，同样看得见；打在日志里，更是全公司都能看。密钥要在工具执行那一层注入，模型碰不到。

**verify-03 · 日志只记成功，或者让模型自己汇报**
第三个坑，是日志记得不全。只记成功，不记被拒绝的尝试，你就错过了发现攻击的线索。依赖模型自己汇报「我做了什么」，更不可信，因为证据应该由系统写，不是由被审计的对象写。

### 小结 · wrap

**wrap-01 · 今天就记住这几句**
agent 用自己的身份，权限最小化，出事只吊销它一个。代表用户操作，就带着用户的权限，别用超级账号。凭据要短期、可轮换、不进上下文，用工作负载身份联合换短期令牌，密钥在工具执行层注入。开发、测试、生产分开。审计日志由系统写，只追加，允许和拒绝都记，敏感参数脱敏。

**wrap-02 · 明天见**
域 7 到这里结束了，你的工单助手现在有门、有围墙、有身份、有账本。明天换一个场景：一整队编码 agent 同时开工。多个 agent 往同一个仓库写代码，边界怎么切，冲突怎么办，生成快过审查的时候人怎么盯，这是域 8。明天见。

## 课后小测

**Q1.** An agent summarizes customer data on behalf of a user named Zhang. Which design best limits the damage if a prompt injection succeeds?
A. The agent uses a shared super-user service account so it can always complete the request.
B. The agent runs with its own least-privilege identity, and downstream systems evaluate Zhang's permissions for the data being requested.
C. The agent uses Zhang's password stored in the system prompt.
D. The agent has no identity and all requests are anonymous.

- Answer: B
- Explanation: An agent should have its own least-privilege identity so its actions are attributable and revocable, and when it acts for a user, downstream systems should apply that user's permissions. A super-user account turns any injection into privilege escalation, and passwords in prompts or anonymous requests destroy both control and traceability.
- 解析：agent 应该有自己的最小权限身份，这样动作可归因、可吊销；代表用户操作时，下游系统按该用户的权限判断。超级账号会让任何注入直接变成越权；密码写进提示词或匿名请求，则既失去控制也无法追溯。

**Q2.** Which audit-logging design is most trustworthy for security-relevant actions?
A. Ask the agent to write a summary of its actions at the end of each task.
B. Write entries from the tool execution layer, append-only, recording both allowed and denied attempts, with sensitive parameters redacted.
C. Log only successful actions to reduce volume.
D. Store full, unredacted request parameters, including keys, so investigations are complete.

- Answer: B
- Explanation: Trustworthy logs are written by the system at the execution layer rather than by the model, are append-only so they cannot be altered, include denials because blocked attempts reveal attacks, and redact sensitive parameters so the log itself does not leak. The other options depend on the model's self-report, omit denials, or create a leak.
- 解析：可信日志由执行层的系统写，不是模型自述；只追加，不能被改；允许和拒绝都记，因为被拦下的尝试是攻击线索；敏感参数脱敏，日志本身才不会泄露。其他选项要么依赖模型自述，要么漏记拒绝，要么制造新的泄露点。

**Q3.** Which TWO practices best protect credentials used by a production agent? (Select two.)
A. Exchange a workload identity for short-lived tokens instead of using a long-lived static key.
B. Place the API key in the system prompt so the model can use it directly.
C. Inject secrets from a secrets manager at the tool execution layer, so the model never sees them.
D. Share one key across development, test, and production to reduce management work.
E. Print the full key in logs to make debugging easier.

- Answer: A and C
- Explanation: Short-lived tokens limit the value of a stolen credential, and injecting secrets at the execution layer keeps them out of anything the model can read or repeat. Putting keys in prompts, sharing one key across environments, or logging keys in full all enlarge the blast radius.
- 解析：短期令牌让被偷走的凭据价值有限；在执行层注入密钥，让模型读不到也说不出去。把 key 写进提示词、三个环境共用一个 key、在日志里打印完整 key，都会扩大出事时的影响范围。

---

## 今天配套的官方内容

1. **官方文档 · [Workload Identity Federation](https://platform.claude.com/docs/en/manage-claude/workload-identity-federation)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「How it works」
   - 为什么看：今天的主角就是它：不放静态 key，也能让工作负载证明自己是谁。
   - 打开方式：点链接到官网看，免费

2. **官方 工作流文件 · claude-wif.yml**（anthropics/claude-code-action，MIT 许可，预留 10 分钟）
   - 看哪里：整份
   - 为什么看：把上面那套落到 GitHub Actions 里长什么样，几十行看完。
   - 放在哪：[`official/claude-code-action/claude-wif.yml`](../official/claude-code-action/claude-wif.yml)，原文件：<https://github.com/anthropics/claude-code-action/blob/1fc5034ff1e9c0c71974fbf7459e0f1b4e5f7ac2/examples/claude-wif.yml>
