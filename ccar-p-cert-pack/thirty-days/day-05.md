---
day: 5
title: 选部署面和 agent 运行时
segment: 第 1–5 天 · 看清这门考试，开始做架构判断
domain: 1 · Solution Design and Architecture（18%）
durationMin: 15
teacher: 小飞老师
---

# Day 5 · 选部署面和 agent 运行时

- **学完能做到**：在数据驻留、合规、模型可用性、运维归属这几个约束下，选出部署面（Anthropic API、Amazon Bedrock、Google Vertex AI、Microsoft Foundry）和 agent 运行时（自己写的 Messages API 循环、自托管 Agent SDK 或 headless Claude Code、Claude Managed Agents），并说清代价。
- **当天小练习**：给 3 家公司的约束各写一行选型、一行代价。

## 开场

第五天了。坚持到这儿的人，我先给你点个赞。第一周最难的不是内容，是养成每天打开的习惯，你做到了。

今天这课是 v1.1 新考纲里明确写进来的内容：部署面和 agent 运行时怎么选。听起来像采购问题，其实是架构问题。选错了，后面的合规、运维、功能全跟着别扭。

我先说今天最重要的一句话，你可以记在本子第一行：硬约束一出现，答案就定了，剩下的是接受代价。

你可能会想：选部署面不是采购和运维的事吗，为什么架构师考试要考？因为这个选择一旦做了，后面的合规、日志、权限、新功能的节奏、出了事谁来修，全都跟着定了。改起来非常贵。考试想看的，是你能不能在一开始就把这些约束摆上桌，而不是等上线前安全团队来否决。

## 讲解 · 四个部署面

Claude 可以从几个地方用到。一个是 Anthropic 自己的 API，也就是 Claude Developer Platform。另外三个是云厂商：AWS 上的 Amazon Bedrock，Google Cloud 上的 Vertex AI，Azure 这边的 Microsoft Foundry。

同一个 Claude，为什么要分这么多入口？因为企业的约束不一样。

有的公司所有数据、账单、权限都在 AWS 上，安全团队审过一整套 AWS 的控制，走 Bedrock，身份、日志、网络都能沿用现成的。有的公司规定数据必须在某个国家或地区处理，那就要看哪个部署面能在那个区域提供需要的模型。还有的团队就想第一时间用上最新的功能，Anthropic API 往往是新功能最先到的地方。

## 讲解 · 数据驻留是硬约束，零数据保留替代不了它

这里是很多人会卡住的地方，我放慢说。

数据驻留，说的是数据在哪里处理、存在哪里。比如监管要求客户数据不能出某个地区。零数据保留，说的是数据处理完不被保留。这是两件事。

考题经常这么设局：一家公司有数据驻留要求，然后给你一个选项，「开通零数据保留就可以了」。听着很安全对吧？不对。零数据保留解决的是「处理完留不留」，解决不了「在哪儿处理」。数据还是出了那个地区。

所以只要题干里出现了驻留要求，你第一件事就是找：哪个部署面能在要求的区域里提供需要的模型。找到它，答案基本就定了。代价是什么？可能某些新功能来得晚一点，可能有些运行时要自己管。考题会让你接受这个代价，而不是为了功能放弃驻留。

## 讲解 · 四种 agent 运行时

部署面说的是模型从哪儿调用。运行时说的是 agent 的循环在哪儿跑、谁来管。

第一种，你自己写 Messages API 循环。就是 Day 2 讲的那个 while。最灵活，所有控制都在你手里，代价是重试、状态、沙箱、日志全要自己做。

第二种，自托管 Agent SDK，或者在你自己的环境里跑 headless 的 Claude Code。循环和工具框架现成，但跑在你自己的机器、你自己的云上。数据不出你的环境，运维归你。

第三种，Claude Managed Agents。agent 跑在 Anthropic 托管的运行时和沙箱里，你不用管机器。省事，但这个运行时在 Anthropic 那边，所以你得先确认它满足你的数据驻留和合规要求。

怎么选？问两个问题。agent 要碰的数据和环境能不能离开你的边界？谁来负责半夜三点它挂了？能离开、又不想自己运维，托管很合适。不能离开、或者要接很多内网系统，就自托管。需要极细的控制，就自己写循环。

## 讲解 · 采购会上常听到的三句话

做部署面选型，你在公司里大概率会听到这三句话，我教你怎么接。

第一句，来自安全团队：「我们只批准了某个云的账号体系，别的入口不行。」这句话的意思是，选那个云上的部署面，身份、日志、网络都能沿用现成的审批。你别去争哪个入口功能更多，安全审批本身就是一个硬约束。

第二句，来自法务：「客户数据不能出这个国家。」这是数据驻留。你要回去查，哪个部署面能在这个地区提供你要用的模型。如果有人说「开个零数据保留就行」，你要能当场指出，这两件事不一样。

第三句，来自工程团队：「我们就五个人，谁也不想半夜起来修服务器。」这句话决定的是运行时。不想管运维，又没有驻留限制，托管的运行时就很合适。

三句话，三个约束，各自决定了答案的一部分。你在会上把它们写在白板上，选型就不再是吵架，而是对照着约束打勾。

## 课堂提问

问你一个问题。一家公司规定客户数据只能在某个特定地区处理，同时又想用一个刚发布的新功能，这个功能目前只在 Anthropic API 上有。你怎么选？

先守驻留。选能在那个地区提供所需模型的部署面，新功能等它上线，或者先用现有能力做一个替代方案。不能为了一个新功能让数据出境。这就是那句话：硬约束定答案，接受代价。

## 老师演示 · 三家公司各选一次

我给你演示三家。

第一家，一家医疗科技公司，所有系统都在 AWS 上，安全团队只批准了 AWS 的身份和日志体系，要求数据留在指定区域。选型：Bedrock，在指定区域调用；agent 用 Agent SDK 跑在自己的 AWS 账号里。代价：新功能可能晚到；运行时、沙箱、监控自己管。

第二家，一家小型 SaaS 创业公司，没有驻留要求，团队就五个工程师，没人想值夜班。选型：Anthropic API，agent 用 Managed Agents。代价：运行环境不在自己手里，深度定制受限，要确认托管环境能接到自己需要的外部系统。

第三家，一家在 Azure 上的大型零售企业，所有数据平台在 Azure，采购只认 Azure 的合同。选型：Microsoft Foundry；agent 自托管在 Azure 环境。代价：和第一家类似，功能节奏跟着这个部署面走，运维自己管。

你看，每一家我都写了代价。考试里那个看起来十全十美、没有代价的选项，往往是错的。

## 老师演示 · 第三家我差点选错

演示的第三家零售企业，我第一次想的时候差点选错。

我一开始想：零售企业，没有驻留要求，那就用 Anthropic API 加托管运行时，最省事。可再看一眼条件：所有数据平台在 Azure，采购只认 Azure 的合同。这句话我差点略过去了。

采购只认某个云的合同，意味着你如果选了别的入口，可能连合同都签不下来，项目根本启动不了。这也是一个硬约束，而且比技术约束还硬。

这里很多人会卡住，觉得采购、合同这些是「非技术因素」，不该影响架构选择。可考纲写的就是按「运维归属」等条件选，现实里这类约束常常起决定作用。考题里如果出现这种看起来不起眼的组织约束，别跳过，它很可能就是题眼。

## 你来做

课程里给了三家公司的约束卡片。一家银行，有驻留要求，数据平台在 Google Cloud。一家出海游戏公司，没有驻留要求，想要最快用上新功能，团队有专门的平台组。一家律所，要求 agent 能读内网文件服务器，文件不能离开公司网络。

每家写两行。第一行：部署面加运行时。第二行：你接受的代价。

做对的标准：银行那家没有选「零数据保留」来替代驻留；律所那家的 agent 运行时能接触到内网，不是托管在外面却要读内网文件。

做的时候，先把每家公司的约束抄成一列，每条后面标「硬」或「软」。硬的是驻留、法规、合同、内网访问；软的是想要新功能、想省事。先满足所有硬的，再在软的里面取舍。

写代价那一行的时候，如果你一时写不出来，就问自己：这个选择，我放弃了什么？新功能、灵活性、省心，总有一样。

## 常见坑

三个坑。

第一，用零数据保留去解决驻留。两件事，别混。

第二，只选部署面，忘了运行时。题目问的是「端到端怎么搭」，你只答了「用 Bedrock」，等于只答了一半。

第三，选了没有代价的答案。架构选型一定有代价，说不出代价的方案，通常是没想清楚。

第四个坑，只看今天的约束，不看以后的。比如一家公司今天没有驻留要求，但它下个季度要进入一个有驻留法规的市场。考题有时候会把这种信息藏在背景的最后一句。你选型的时候，要问一句：这个选择，半年后还成立吗？如果明确知道将来会有硬约束，今天的方案至少要留好迁移的余地，比如别把运行时和某个入口绑得太死。

另外，选完别忘了告诉运维团队你选了什么、代价是什么。Day 25 讲交接包的时候，你会再见到这件事。

## 讲解 · 考场上这类题怎么读

部署面的题，题干一般会写一段公司背景，混着好几条信息：用什么云、有什么法规要求、团队多大、想不想要新功能。

读的时候，先把带「必须」「不能」「只能」的句子挑出来，那是硬约束。然后看选项，凡是违反硬约束的，不管它别的地方多好，直接划掉。剩下的选项里，再看哪个代价最小、最符合软需求。

还有一个小提醒：如果某个选项把零数据保留当成驻留的解法，或者让需要读内网的 agent 跑在外面，这两种都是这门考试特别爱放的干扰项。

## 小结与小测

今天两张表：部署面四个，运行时四种。驻留是硬约束，零数据保留替代不了它。选完一定写代价。

第一周到这里就结束了。明天开第二段，先做一次架构图审阅，再进入 Domain 2。做完小测，奖励自己一顿好的。

### 小测（匠人练习题，非官方真题）

**Q1.** A healthcare company must keep all patient data processed within a specific region. A team member proposes enabling zero data retention on the Anthropic API instead of changing the deployment surface. What is the problem with this proposal?

- A. Zero data retention is not compatible with healthcare data.
- B. Zero data retention controls whether data is kept after processing, not where it is processed, so it does not satisfy a residency requirement.
- C. Zero data retention increases latency beyond acceptable limits.
- D. There is no problem; zero data retention satisfies residency.

答案：B。解析：零数据保留解决的是处理完是否保留，驻留解决的是在哪里处理。驻留要求要靠选能在该区域提供所需模型的部署面来满足。

**Q2.** A law firm needs an agent that reads documents from an on-premises file server; documents must not leave the corporate network. Which agent runtime fits best?

- A. Claude Managed Agents with documents uploaded to the hosted sandbox.
- B. A self-hosted Agent SDK or headless Claude Code running inside the firm's network.
- C. Asking lawyers to paste document text into a chat interface.
- D. Any runtime, as long as prompts instruct Claude not to store documents.

答案：B。解析：文件不能离开公司网络，agent 就得跑在网络内部能直接读文件的地方。托管运行时需要把文件送出去，违反约束。

**Q3.** Which pairing correctly states a trade-off an architect accepts when choosing a cloud-provider deployment surface to satisfy data residency?

- A. No trade-off; all features arrive on every surface at the same time.
- B. Some features may arrive later than on the Anthropic API, and the team may need to operate more of the agent runtime itself.
- C. The model will be less accurate.
- D. The exam fee becomes higher.

答案：B。解析：为了驻留选云厂商部署面，常见代价是功能节奏跟着该部署面走、运行时要自己运维。

---

## 今天配套的官方内容

1. **官方文档 · [Enterprise deployment overview](https://code.claude.com/docs/en/third-party-integrations)**（Claude Code文档，预留 10 分钟）
   - 看哪里：「Compare deployment options」
   - 为什么看：几种部署面放在一张表里比，今天的约束题照着找。
   - 打开方式：点链接到官网看，免费

2. **官方文档 · [Claude Managed Agents overview](https://platform.claude.com/docs/en/managed-agents/overview)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「When to use Claude Managed Agents」
   - 为什么看：自己托管还是交给平台，看官方说什么情况适合。
   - 打开方式：点链接到官网看，免费

3. **官方 Notebook · Hosting your agent**（anthropics/claude-cookbooks，MIT 许可，预留 15 分钟）
   - 看哪里：「Choosing your tier」
   - 为什么看：从一个容器到 Kubernetes，一层层往上加，代价也写清楚了。
   - 打开方式：文件较大，直接在 GitHub 上看：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/claude_agent_sdk/07_Hosting_the_agent.ipynb>
