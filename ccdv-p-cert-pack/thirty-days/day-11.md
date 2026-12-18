# Day 11 · MCP 是生产依赖，变更要能回滚

| 项 | 内容 |
|---|---|
| 阶段 | 第 11–15 天 · 变更、检索和看得见 |
| 考纲 | 域 2 Production Integration, Reliability, and Knowledge Grounding（20%）· 考点 2.3 Production MCP and Change Management |
| 学完能做到 | 管好 MCP 清单、认证和最小权限、工具出错带 is_error、网关和平台对照；提示词、模型、工具、检索四样变更走同一套灰度和回滚；模型版本固定；一次只动一样 |
| 今天的小练习 | 给「换模型版本」写一页变更发布单：评估门禁、灰度比例、自动回滚条件、回滚清单 |
| 讲课时长 | 约 15 分钟 |
| 老师 | 小飞老师 |
| 底稿 | public/outline.json L09（2.3 部分） |

## 旁白剧本

### 开场 · welcome

**welcome-01 · 接上昨天**
昨天我们算了吞吐：RPM、ITPM、OTPM 三个维度，哪一个先见底，哪一个就是瓶颈。算完你应该有个感觉，生产系统不是「能跑」就行，每一个环节都得有数。今天换个方向，不看流量，看变化。你们组的工单助手上线以后，不会一直是今天这个样子。有人要换模型版本，有人要改一句工具说明，有人要接一个新的 MCP 服务器。这些变化，每一个都可能让线上行为悄悄变样。

**welcome-02 · 今天做完手里有什么**
今天讲完，你手里会有一页自己写的变更发布单。题目就是「把工单助手的模型换一个版本」。发布单上有四块：合并前的评估门禁、灰度放多少流量、什么情况自动回滚、回滚时具体切回哪些东西。这一页写好，考试里碰到变更管理的题，你的判断标准就都在上面了。别慌，内容不多，我们一块一块来。

### 讲解 · idea — MCP 服务器是一个生产依赖

**idea-01 · 开发机上的插件，生产里的依赖**
在你自己的电脑上，MCP 服务器就是个方便的插件，装上去，模型多了几个工具，挺好用。可是一到生产，它的身份变了。它会宕机，会变慢，会改接口，还能碰到真实数据。说白了，它跟你依赖的数据库、依赖的支付网关是一类东西，就得按依赖来管。

想象一下，你们组的工单助手接了三个 MCP 服务器：一个查订单，一个查政策，一个发邮件。半年后有人问你：线上这个 agent 现在到底能调哪些工具？如果你得去翻代码、翻配置、再问三个同事才答得上来，那就是没管。第一条要求很朴素：每个环境里连了哪些 MCP 服务器、各是什么版本、暴露哪些工具，要有一份受版本管理的清单。清单进仓库，改动有提交记录。

**idea-02 · 工具定义既是接口，也是提示词**
这一条很多人会漏掉。工具的名字、说明、参数 schema，都会进到模型的上下文里。也就是说，你改了一句工具说明，不是改了一段注释，是改了模型看到的内容。模型什么时候调这个工具、怎么调，都可能跟着变。

所以规矩是：工具定义的变更，要像提示词变更一样过评估。比如有人觉得 lookup_order 的说明太短，想写得更详细，加两段话。听起来是好心。可这两段话进了上下文，模型可能开始在本来不需要查订单的问题上也去查订单，调用量变了，成本变了，延迟也变了。单元测试一个都不会红。这就是为什么它要过评估集，而不是只过 code review。

**idea-03 · 认证、超时、故障**
接下来是认证。远程 MCP 服务器用 OAuth 之类的方式认证，令牌按用户或者按服务划定范围，遵循最小权限。这里有个考试里常出现的细节：agent 代表某个用户操作的时候，下游看到的应该是这个用户的权限，而不是一个万能的服务账号。你想，如果工单助手用一个管理员账号去查订单，那任何一个租户的客服，都有可能通过 agent 看到别的租户的订单。账号越万能，出事时的后果越大。

再说超时和故障。每次工具调用都要有超时。工具失败的时候，要把清楚的错误作为工具结果交还给模型，带上 is_error，让它换个办法，或者如实告诉用户。别让整个循环挂在那里等。一个查订单的服务卡了二十秒没回，agent 也跟着卡二十秒，用户在对话框前面就只能干等。

**idea-04 · 信得过、按需加载、网关**
还有三条，快速过一下。第一，只接信得过的服务器。第三方 MCP 服务器返回的内容会进上下文，等于多了一条外部输入通道。接之前要审，接之后它返回的东西也要当不可信数据对待，这个我们第 24 天细讲。

第二，工具太多的时候按需加载。一次挂上百个工具，上下文吃不消，模型选工具的准确率也会掉。用工具搜索，或者按任务裁剪工具集。

第三，网关和多平台配置。流量如果走统一的网关或路由层，认证、限流、日志、模型路由就集中在一处管，省心很多。另一种情况是同一个应用跑在多个平台上，各平台的配置，比如模型标识、可用功能、区域，要有一份对照清单。改了一处，就去检查其他几处。不然你在一个平台上换了模型，另一个平台还停在旧的，两边行为不一致，查起来很痛苦。

### 讲解 · steps — 变更管理：四样东西都会变

**steps-01 · 行为由四样东西共同决定**
一个 Claude 应用的行为，由四样东西共同决定：提示词、模型版本、工具定义、检索内容。任何一样变了，行为都可能变。要命的是，这种变化不会让单元测试变红。代码没动，测试当然是绿的，可回答已经不是原来的回答了。

所以这四样东西的变更，走的是同一套安全上线流程。我把它拆成五步，你记个顺序就行。

**steps-02 · 五步流程**
第一步，变更进版本管理。提示词和工具定义跟代码一样，有提交记录，有评审。第二步，离线评估做门禁。合并前在固定的评估集上跑，关键指标不达标，就不让合。第三步，影子流量或小比例灰度。新版本先接 1% 到 5% 的真实流量，和旧版本同时跑，对比质量、成本、延迟。第四步，按指标自动推进或自动回滚。推进和回滚的条件事先写好，不靠值班的人盯着屏幕看。第五步，保留回滚路径。旧版本的提示词、模型标识、工具集，要能一键切回。

注意第四步这句：事先写好。半夜两点，谁都不想临场发挥。条件写在发布单上，到了线就执行。

**steps-03 · 模型版本要固定**
模型这块再单独说两句。生产里用带具体版本的模型标识，别用一个会悄悄指向新版本的别名。升级模型是一次有计划的变更：先在评估集上对比，再灰度。还要关注官方的弃用时间表，别等旧模型下线前一周才开始迁。迁的时候提示词经常也要跟着调，因为旧模型上为了纠偏加的强调语气，在新模型上可能变成过度约束。

**steps-04 · 一次只动一样**
最后一条，我觉得是今天最值钱的一条：同时改多样东西，是事故的常见来源。假设你们周四发布，一次里面换了模型、改了提示词、给工具加了说明。周五客户投诉退款拒绝率上升了。请问是谁的锅？分不清。三样一起回滚，等于什么都没学到。所以一次只动一样，或者至少让它们能分开回滚。

### 课堂提问 · check

**check-01 · 考考你**
来一道场景题。你们的工单助手，周三发了一个新版本，里面同时有两处改动：模型换成了新版本，lookup_order 的工具说明也改得更详细。发布后第二天，退款拒绝率上升了。你是值班工程师，要决定下一步。先别急着往下听，自己选一个。

> **Question.** A support agent release changed two things at once: the model version and the description of the lookup_order tool. The next day the refund rejection rate is higher. The team cannot tell which change caused it. Which approach best prevents this situation in future releases?
> A. Ship each kind of change separately, or make sure the changes can be rolled back independently, and gate each one on the evaluation set
> B. Add more reviewers to the pull request so that both changes are read more carefully
> C. Keep both changes and add a dashboard that shows the refund rejection rate by hour
> D. Ask the model to explain, in the answer itself, which change caused the higher rejection rate

**check-02 · 揭晓**
答案是 A。问题的根子是两样东西绑在一起发，出了事分不清谁的责任。A 直接对着这个根子：分开发，或者至少能分开回滚，并且每一样都过评估集门禁。

B 是加大力度。多找几个人看 PR，能多发现几处代码问题，可行为变化不会让测试变红，人眼看 diff 也看不出模型会怎么反应。C 是换个地方出问题，仪表盘当然有用，但它只能告诉你拒绝率升了，告诉不了你是哪一样改动引起的。D 是事后补救，还有点离谱：让模型自己解释哪个改动导致了变化，它看不到你的发布历史，说出来的只是听起来合理的猜测。记住这个套路，考试里类似的题，对准约束的选项就是答案，也就是「让变更可以分开归因」。

### 老师演示 · demo

**demo-01 · 把一张换模型的发布单一步步推出来**
我现场推一张发布单给你看。场景是：工单助手要从当前的模型版本，换到一个新的带具体版本的模型标识。下面的数字都是我设定的假设，你写自己的时候换成你们的数据。

先写第一块：门禁。假设评估集有 300 条工单，其中 40 条是硬线用例，比如「未经审批不得发送外部邮件」。门禁规则：硬线用例必须 40 条全过，一条不能错；整体任务完成率不能比旧版本低超过 2 个百分点；平均每个任务的成本不能涨超 10%。这里说的是我假设的阈值，真正写的时候，你们要依据自己的评估历史定。

再写第二块：灰度。先接 5% 的真实流量，跑 24 小时，新旧两个版本同时在线，同一批指标并排看。为什么是 5%？因为样本要够看，而出了问题又不至于影响太多客户。第三块是自动回滚条件：盯三个指标，退款拒绝率、截断比例也就是 stop_reason 为 max_tokens 的占比、每任务成本。假设任何一个比旧版本恶化超过设定的幅度，系统自动把流量切回旧版本，不用等人批准。

最后一块是回滚清单。这块很多人漏。你要列出：旧的模型标识、旧的提示词版本、旧的工具集版本，三样能不能一个开关切回。如果换模型的同时，提示词为了适配新模型也改了，那回滚的时候这两样要一起切，所以发布单上要写清楚「模型和提示词必须同时回滚」，或者干脆拆成两次发布。

```text
变更：模型标识 A → B（只动模型，提示词和工具集保持不变）
门禁：40 条硬线用例全过；完成率不低于旧版本 2 个百分点以内；成本涨幅不超过 10%
灰度：5% 流量 × 24 小时，新旧并排
自动回滚：退款拒绝率 / max_tokens 截断占比 / 每任务成本，任一项恶化超阈值
回滚清单：模型标识 A、提示词 v 当前版本、工具集 v 当前版本，一个开关切回
```

### 你来做 · practice

**practice-01 · 写一页变更发布单**
现在轮到你。题目是「给工单助手换模型版本」写一页变更发布单。你可以直接按我刚才那四块来，但数字要换成你自己认为合理的，并且写下为什么。写在你的运行手册里就行，一页纸，别写长。

> **任务**：为「把工单助手的模型换成另一个带具体版本的标识」写一页变更发布单。
> **交付**：一页发布单，包含评估门禁、灰度比例和时长、自动回滚条件、回滚清单四块。
> **检查**：
> - [ ] 门禁里有硬线用例和至少一个质量指标、一个成本指标，阈值都写成数字
> - [ ] 灰度比例在 1% 到 5% 这个量级，写了跑多久，新旧版本并排看
> - [ ] 回滚条件事先写好，不写成「看情况」，至少三个指标
> - [ ] 回滚清单列出模型标识、提示词版本、工具集版本，并且这次只动了模型一样

**practice-02 · 给 MCP 清单补三个字段**
再来一个五分钟的小任务。拿出你们现在用的 MCP 服务器清单，如果还没有清单，现在就建一个。每个服务器至少写三样：版本、暴露的工具名、认证方式和令牌范围。写完你自己对着看一遍：有没有哪个服务器，用的是万能账号而不是代表用户的权限？如果有，把它记下来，这就是你们的第一个待办。

> **任务**：为你们在用的（或工单助手假设会用的）MCP 服务器建一张清单。
> **交付**：一张表，每行一个服务器：名称、版本、暴露的工具、认证方式、令牌范围、超时设置。
> **检查**：
> - [ ] 每个服务器都有版本号
> - [ ] 每个工具调用都写了超时，以及失败时是否带 is_error 返回
> - [ ] 标出了谁在用万能账号，并写了改成代表用户权限的计划

### 常见的坑 · verify

**verify-01 · 以为改工具说明只是改文字**
这里很多人会卡住。工具说明改了几个字，PR 里看着无关痛痒，直接合了。可那几个字会进模型的上下文。我说一个很典型的情况：说明里多加了一句「查询订单前先确认客户身份」，结果模型开始在每个对话开头都去问客户要身份信息，对话轮数多了，客户烦了。工具定义的变更，必须走评估，跟提示词一样。

**verify-02 · 灰度只看总量**
灰度期间只看整个服务的总指标，会被旧版本的 95% 流量稀释掉。这个我们第 14 天还会细讲，今天先记住一句：灰度的指标必须按版本切开，新版本一行，旧版本一行，并排放。

**verify-03 · 回滚只回了一半**
发布时换了模型，同时调了提示词。出事了，值班的人把模型切回去了，提示词还是新的。结果旧模型配新提示词，是一个谁都没测过的组合。回滚路径要在发布单里就写清楚：哪几样、怎么切、能不能一个开关切回。

### 小结 · wrap

**wrap-01 · 今天就记住这几句**
第一，MCP 服务器是生产依赖，有清单、有版本、有认证范围、有超时。第二，工具定义是接口也是提示词，改了要过评估。第三，agent 代表用户操作，下游看到的应该是用户的权限，不是万能账号。第四，提示词、模型、工具、检索，四样变更走同一套：版本管理、离线门禁、1% 到 5% 灰度、事先写好的推进和回滚条件、能一键切回的旧版本。第五，一次只动一样。

**wrap-02 · 明天见**
明天我们讲检索。变更管理里有一样东西我们一直说「检索内容」，它的坏法跟模型不一样：检索错了，模型再聪明，答案也是错的。明天你会拿到一张定位表，五个坏回答，各自归到召回、排序、生成、新鲜度、权限里的哪一段。今天先到这里，去把那张发布单写完。

## 课后小测

**Q1.** A team runs an agent that calls a remote MCP server on behalf of individual users. Which design best follows least privilege?
A. The agent uses a single service account with broad permissions for all users
B. The agent authenticates with tokens scoped to the acting user, so downstream systems see that user's permissions
C. The agent uses the MCP server owner's personal token and relies on the prompt to avoid sensitive data
D. The agent skips authentication for read-only tools to reduce latency

- Answer: B
- Explanation: Production MCP calls made on behalf of a user should carry credentials scoped to that user, so downstream permissions apply. A broad service account lets any user reach data they should not see. A personal token and a prompt instruction are not access control, and skipping authentication removes the control entirely.
- 解析：agent 代表用户操作时，令牌要按用户划定范围，下游才能按这个用户的权限放行。万能服务账号会让任何用户通过 agent 看到不该看的数据；个人令牌加提示词约束不是访问控制；跳过认证等于没有控制。

**Q2.** A team wants to upgrade the model version of a production agent. Which plan best follows safe change management? (Select two.)
A. Run the new version on the fixed evaluation set before merging, and block the merge if key metrics miss the agreed thresholds
B. Switch all traffic at once during low-traffic hours so that fewer users are affected
C. Send a small share of real traffic, such as 1% to 5%, to the new version alongside the old one and compare quality, cost and latency
D. Use a model alias that always points to the newest version so that upgrades happen automatically
E. Change the model, the system prompt and the tool descriptions in the same release to save review time

- Answer: A and C
- Explanation: An offline gate on a fixed evaluation set and a small-percentage canary are two core steps of safe rollout. Switching everything at once removes the chance to compare. An alias that moves silently turns an upgrade into an unplanned change. Changing three things together makes failures impossible to attribute.
- 解析：固定评估集做离线门禁，加上 1% 到 5% 的小比例灰度，是安全上线的两个核心步骤。一次全切没有对比机会；会悄悄指向新版本的别名让升级变成计划外变更；三样一起改，出了问题没法归因。

**Q3.** A tool call to an internal order service times out. What should the agent loop do?
A. Retry silently in a loop until the service responds
B. End the whole task and discard the conversation
C. Return a clear error as the tool result with is_error set, so the model can try another approach or tell the user honestly
D. Fill in a plausible order status so that the conversation can continue

- Answer: C
- Explanation: A tool failure should be handed back to the model as a clear error result with is_error, which lets it choose another path or report the problem. Silent infinite retries hang the loop, discarding the task wastes work, and inventing a status gives the user false information.
- 解析：工具失败要把清楚的错误作为工具结果带 is_error 交还给模型，让它换办法或如实告诉用户。无限静默重试会让循环挂住，丢弃任务浪费工作，编造订单状态会给用户错误信息。

---

## 今天配套的官方内容

1. **官方文档 · [MCP connector](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「MCP toolset configuration」
   - 为什么看：只开需要的工具，配置长这样。
   - 打开方式：点链接到官网看，免费

2. **官方 Notebook · Prompt Versioning and Rollback**（anthropics/claude-cookbooks，MIT 许可，预留 25 分钟）
   - 看哪里：「Ship version 2」「Score version 2」「Roll back」
   - 为什么看：发新版、打分、发现变差、退回去。今天讲的变更流程，它用代码走完一遍。
   - 放在哪：[`official/claude-cookbooks/managed_agents/CMA_prompt_versioning_and_rollback.ipynb`](../official/claude-cookbooks/managed_agents/CMA_prompt_versioning_and_rollback.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/managed_agents/CMA_prompt_versioning_and_rollback.ipynb>
