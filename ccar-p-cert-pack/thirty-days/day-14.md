---
day: 14
title: 连接方式：MCP、直接 API/CLI、agent-to-agent
segment: 第 11–15 天 · Integration 上半场（21%，权重最高）
domain: 3 · Integration（21%）
durationMin: 15
teacher: 小飞老师
---

# Day 14 · 连接方式：MCP、直接 API/CLI、agent-to-agent

- **学完能做到**：按场景在 MCP、直接 API 或 CLI、agent-to-agent 交接之间选连接方式；决定工具是渐进式发现，还是一次性全部加载。
- **当天小练习**：给一个要接 6 个内部系统的 agent 画一张连接方案。

## 开场

欢迎回来。前三天我们讲了工具给多少、凭证放哪、资料怎么找。今天讲的是线怎么接。

一个 agent 要接外部系统，至少有三种接法。很多团队的问题不是不会接，而是不管什么都用同一种接法。有的团队什么都包成 MCP server，有的团队什么都让 agent 直接敲命令。今天我们看看每种接法擅长什么。

## 讲解 · 三种连接方式

第一种，MCP。Model Context Protocol，把一个外部系统包成标准的 server，对外提供工具、资源、提示。好处是标准化和复用：同一个 MCP server，可以给 Claude Code 用，给你自己的 agent 用，给公司里别的团队用。连接一次，到处能用。适合会被多个 agent 或多个团队共用的系统，比如公司的工单系统、内部知识库。

第二种，直接调 API 或 CLI。在你的应用里直接写工具函数去调接口，或者让 agent 在受控环境里执行命令行工具。好处是简单直接、没有额外的一层、控制最细。适合只有这一个 agent 用、调用方式很固定的场景。还有一种情况：很多开发工具本身就有成熟的命令行，比如 git，agent 直接用命令行反而比再包一层更自然，模型对这些常见命令也很熟。

第三种，agent-to-agent 交接。把一部分工作交给另一个 agent。这个 agent 可能是别的团队维护的，有自己的工具、自己的权限、自己的上下文。适合这样的场景：另一块业务很复杂，有专门的团队在维护一个 agent 处理它，你不应该也不需要把它的工具都拿过来自己用。

## 讲解 · 选的时候看三件事

看三件事。

谁在用：只有我一个 agent 用，直接 API 就行。多个 agent、多个团队要用，MCP 更值得。

边界在哪：这件事的权限和责任是不是在另一个团队手里？是的话，交给他们的 agent，比你拿到他们系统的工具权限更合适。这样权限边界清楚，出了问题也知道找谁。

需要多少控制：调用要做复杂的参数校验、要严格控制副作用，直接写工具函数控制最细。

这里很多人会卡住：agent-to-agent 交接，交接的时候传什么？Day 4 说过，多 agent 最容易丢的是约束。交接的时候要把任务目标、约束、已经知道的信息、期望的返回格式都说清楚。返回的时候，对方也要明确告诉你：成功了、失败了，还是部分完成。

## 讲解 · 渐进式发现还是一次性加载

还有一个问题：工具多了以后，是一开始全部加载，还是按需发现？

一次性全部加载，就是把所有工具定义在开头全塞给模型。工具少的时候这没问题。可如果接了六个系统，每个系统二三十个工具，一百多个工具定义全部加载，上下文先被吃掉一大块，模型选工具也更容易选错。

渐进式发现，就是一开始只给模型一个简短的目录，或者一个搜索工具的能力，模型需要某一类工具的时候再把具体的工具定义加载进来。Skills 也是同样的思路：只放描述，用到再加载全文。

怎么选？工具少、每次都要用，一次性加载。工具多、每次只用其中一小部分，渐进式发现。

## 讲解 · 同一个工单系统，被接了四遍

我讲一个很多大公司都有的情况。

公司的工单系统，被四个团队各自接进了自己的 agent。每个团队都写了一套自己的工具：A 团队的叫 create_ticket，B 团队的叫 new_issue，C 团队的参数名不一样，D 团队还多加了一个「强制关闭工单」的工具。

有一天，工单系统的接口升级了，四个团队都得改，有一个团队忘了改，它的 agent 建出来的工单全部缺字段。又有一天，安全团队问：「到底有哪些 agent 能关闭工单？」没有人能马上答上来。

后来公司做了一个工单系统的 MCP server，统一提供工具，统一做权限和审计，四个团队都改成接这个 server。接口升级只要改一处；哪些 agent 能做什么，在 server 上一查就知道。

这就是 MCP 在组织里的价值：不是技术上更酷，而是把一个被反复接入的系统收拢到一个地方管。反过来，如果一个系统只有你一个 agent 用，就没必要包这一层。

## 课堂提问

问你一个问题。公司的工单系统，现在有 4 个不同团队的 agent 都要接入，查工单、建工单、改状态。你推荐哪种连接方式？

MCP。多个 agent、多个团队共用同一个系统，包成一个 MCP server，统一维护工具定义、统一做权限和审计。每个团队各写一套直接 API 调用，工具定义会分叉，权限也很难统一管。

再问你一个。你的 agent 把任务交给另一个团队的 agent，对方返回了一句「已处理」。你的 agent 告诉用户「申请已经通过」。可实际上对方只是收到了申请，还没审批。问题出在哪？

交接的返回状态不明确。「已处理」可能是收到、处理中、通过、拒绝中的任何一种。交接要约定明确的状态，比如收到、进行中、通过、拒绝、失败，并附上原因。你的 agent 只能根据明确的状态来告诉用户结果。

## 老师演示 · 6 个系统的连接方案

场景是：一个企业内部的运营助手 agent，要接 6 个系统。

一，公司知识库，全公司多个 agent 都在用。用 MCP，接已有的知识库 MCP server。

二，工单系统，同样被多个团队共用。用 MCP。

三，一个只有这个 agent 用的内部报表接口，就两个查询。直接写工具函数调 API，没必要再包一层。

四，代码仓库，agent 要看提交记录。在受控的沙箱里用 git 命令行，只读。

五，财务审批。审批规则复杂，财务团队已经有一个专门的审批 agent，有自己的权限和审计。用 agent-to-agent 交接：我们的助手把申请的内容、金额、申请人、理由整理好交过去，对方返回审批状态。我们的助手不直接拿财务系统的写权限。

六，HR 系统，有四十多个工具。用渐进式发现：一开始只给 HR 能力的简短目录，需要的时候再加载具体工具。

你看，一张图里三种方式都用上了。没有哪种是标准答案，看的是每个系统的使用方、边界和控制需求。

## 老师演示 · 财务那条我为什么没直接接系统

演示里第五个系统，财务审批，我选了交给财务团队的 agent，而没有让我们的助手直接接财务系统。我讲讲我当时怎么想的。

最直接的做法，当然是给我们的助手一个调用财务系统的工具，自己提交、自己查状态，看起来更快。

可我问了自己两个问题。第一，审批规则谁来维护？财务团队。规则改了，他们改自己的 agent，我们不用跟着改。如果我们直接接系统，规则散在我们的代码里，财务团队改了规则，我们可能不知道。第二，出了问题谁负责？一笔不该批的报销被批了，如果是我们的助手直接写进财务系统的，责任就说不清了。

交给他们的 agent，边界很清楚：我们负责把申请整理好，他们负责审批。这里很多人会卡住，觉得多一次交接就多一个出错点。没错，但换来的是清楚的权限和责任边界，在跨团队的场景里，这通常更值得。

## 你来做

课程里给了一个客户成功团队的 agent 场景，要接 6 个系统：CRM、邮件、会议日程、产品使用数据、合同系统、以及另一个团队维护的续约定价 agent。每个系统附了说明：谁在用、有多少工具、权限归谁。

请你画一张连接方案，每个系统标出连接方式和一句理由，并说明哪些工具一次性加载、哪些渐进式发现。

做对的标准：续约定价交给对方的 agent，而不是自己去调定价系统；交接时你写清楚了传过去什么、要什么返回。

画连接方案时，每个系统先回答：谁在用？权限归谁？有多少工具？这三个答案基本就决定了连接方式。

写交接的时候，把你要传过去的内容列成清单：目标、约束、已知信息、期望的返回格式。少了约束这一项，是最常见的问题。

## 常见坑

三个坑。

第一，什么都包 MCP。只有一个 agent 用、就两个接口，包一层只增加维护成本。

第二，为了省事，把别的团队系统的写权限直接拿过来。权限和责任在别人手里，就交给别人的 agent。

第三，一次性加载一百多个工具。上下文被吃掉，选错工具的概率也上去了。

第四个坑，接了第三方的 MCP server 就直接用，不看它提供了哪些工具。一个第三方 server 可能附带了你根本不需要、权限还很大的工具。接进来以后，同样要按 Day 11 的方法，只启用需要的那几个。

## 讲解 · 考场上这类题怎么读

连接方式的题，题干里关键的信息是使用方和边界：几个团队用、系统归谁管、要不要统一审计。多个团队共用、需要统一管理，指向 MCP；只有一个 agent 用、调用固定，指向直接 API；权限和责任在另一个团队，指向 agent 之间交接。

问加载方式的题，看工具数量和每次用到的比例。工具很多、每次只用几个，答案是渐进式发现。选项里如果有「把所有工具一次性加载，并换更大的上下文窗口」，那是在用资源掩盖设计问题。

## 小结与小测

三种连接：MCP 适合共用和复用，直接 API 或 CLI 适合单一使用和细控制，agent-to-agent 适合边界在别的团队。交接要传全约束、要求明确的返回状态。工具多就渐进式发现。

明天讲可靠性：限流、重试、幂等、降级。这是考试里一定会碰到的内容。做完小测，今天收工。

### 小测（匠人练习题，非官方真题）

**Q1.** Four teams' agents all need to read and update tickets in the same ticketing system. Which connection approach is most appropriate?

- A. Each team writes its own direct API tool functions.
- B. Expose the ticketing system through a shared MCP server with centrally managed tools, permissions, and auditing.
- C. Give every agent shell access to the ticketing database.
- D. Have users copy ticket data into chat.

答案：B。解析：多个 agent、多个团队共用，包成 MCP server 统一维护工具定义和权限，避免各自分叉。

**Q2.** Finance owns approval rules and runs its own approval agent with audit controls. Your operations agent needs approvals. What is the best integration?

- A. Grant your agent write access to the finance system.
- B. Hand off to the finance agent with the request details and constraints, and receive an explicit approval status.
- C. Ask your agent to approve requests below a threshold itself.
- D. Email the finance team a transcript.

答案：B。解析：权限和责任在财务团队，用 agent-to-agent 交接，传全约束、拿明确状态。

**Q3.** An agent connects to systems exposing over 120 tools, but any single task uses only a few. What should the architect do?

- A. Load all tool definitions at the start of every request.
- B. Use progressive discovery: expose a brief catalog or search capability and load specific tool definitions on demand.
- C. Remove all but ten tools permanently.
- D. Switch to a larger context window.

答案：B。解析：工具多、每次只用一小部分，用渐进式发现，省上下文也降低选错工具的概率。

---

## 今天配套的官方内容

1. **视频 · Building with MCP and the Claude API**（Anthropic 官方 YouTube，全长 25:59）
   - 看哪段：14:20–18:20「Best practices for managing context and tools with MCP」
   - 为什么看：工具一多上下文就撑爆，四分钟讲怎么管。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/aZLr962R6Ag?start=860>，原视频：<https://www.youtube.com/watch?v=aZLr962R6Ag&t=860s>

2. **官方文档 · [Tool search tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「How tool search works」
   - 为什么看：渐进式发现怎么实现，看这一节就能画出来。
   - 打开方式：点链接到官网看，免费

3. **官方课程 · [How is a multiplayer agent different from traditional AI tools?（Building effective human-agent teams (beta)）](https://academy.claude.com/courses/building-effective-human-agent-teams/how-multiplayer-agents-differ)**（Claude Academy，整节官方标注 8 分钟）
   - 看哪里：整节
   - 为什么看：多人多 agent 一起干活时会多出哪些问题，八分钟读完。
   - 打开方式：点链接到官网看，免费，不登录也能看
