# Day 21 · MCP，和四种能力机制怎么选

- 域：8 Tools and MCP（10%）· MCP Server Development and Integration、Capability Mechanism Selection
- 学完能做到：说出 MCP server 提供的 tools、resources、prompts；按机器和使用人数选 stdio 或 HTTP；在内建工具、自定义工具、Skills、MCP server 之间选
- 小练习：跑通一个最小的 stdio MCP server 接进 Claude Code；给三个需求各选一种机制
- 时长：约 15 分钟 · 讲课：小飞老师

---

## 开场

### 接上周

最后一个完整的星期开始了。还剩十天，你已经学完了六个域。说真的，能走到这儿，你已经比大多数「收藏了就等于学了」的人强太多了。

今天讲 MCP。很多人听过这个词，但一到考试就分不清：这个需求该写个工具，还是做个 MCP server，还是写个 Skill？今天把这件事理清楚。

### 今天做完你手里会有什么

一个跑通的最小 MCP server，接在你的 Claude Code 里。还有三个需求的机制选择，每个带一句理由。

---

## 讲解 · MCP 是什么

### 一句话

Model Context Protocol 是一个开放协议。一个 server 提供的能力，可以被多个客户端用：Claude Code、桌面应用、你自己写的 agent。不用每个应用都重写一遍。

### 三类东西

server 能提供三类东西。

Tools，可以执行的动作，由模型决定调用。

Resources，可以读取的数据，比如文件、记录，由应用决定加载。

Prompts，预先写好的提示模板，由用户选择使用。

这里很多人会卡住：把 resources 也当成「模型自己会去调的」。不是。工具是模型决定的，资源是应用决定加载的，提示模板是用户选的。三个触发方不一样。

### 两种传输

stdio：客户端在本机启动 server 进程。适合本机工具、个人使用、访问本地文件。认证一般靠本机环境里的凭证。

HTTP：server 独立部署，客户端通过网络连接。适合远程服务、多人和多个客户端共用。必须做认证，通常用 OAuth 这类标准方式，并且按用户的权限限制他能看到的数据。

题目问传输方式，看两点：server 在不在同一台机器上，是不是给多人用。

---

## 讲解 · 四种机制怎么选

### 四样东西

内建工具，平台已经提供的，比如搜索、代码执行、文件操作。通用能力，不用自己写。

自定义工具，你在应用里定义并执行的函数。只有这一个应用用得到的能力。

Skills，打包好的说明、脚本和资料，需要时才加载。教模型按固定方法做一类事，比如按公司规范出报告、按流程做审查。

MCP server，独立的服务，通过协议提供工具和数据。要给多个应用或团队复用、由专人维护的集成。

### 三个判断问题

这个能力是「能做一个动作」，还是「知道怎么做一类事」？前者是工具，后者是 Skill。

只有一个应用用，还是很多个？一个，自定义工具；多个，MCP。

谁维护？如果是另一个团队维护的系统，让他们提供 MCP server，比你在应用里写死调用更好。

---

## 课堂提问

### 你先想一想

公司有三个产品团队，各自维护一份代码，让自己的 Claude 应用去查公司的库存系统。库存团队想做一个统一的集成，三个应用都能用，工程师在 Claude Code 里也能用，而且库存团队在一个地方就能更新。

用什么最合适？

### 讲一讲

一个由库存团队运行的 MCP server，通过 HTTP 访问，带认证。

多个应用和客户端复用、一个团队集中维护，这是 MCP 的标准场景。它是远程、共用的，所以用 HTTP 加认证。

写成 Skill 不行，Skill 是说明，它自己查不了库存。把工具定义复制进每个应用，就是现在的问题，三份各自维护。把库存 API 文档塞进 system prompt，模型还是没有工具可调。

---

## 老师演示

### 我跑一个最小的 MCP server

我按官方文档，写一个最小的 stdio server。它只提供一个工具：get_exchange_rate，输入两个币种，返回一个固定的汇率。代码不到三十行。

然后在 Claude Code 的配置里登记这个 server，告诉它用什么命令启动。重启 Claude Code，看一下已连接的 server 列表，它在里面。

我问：「一澳元换多少人民币？」Claude Code 调用了 get_exchange_rate，拿到结果，回答了我。

接着我想：如果财务、销售、客服三个团队都要用这个汇率，我还让它跑在我本机吗？不，那就要部署成 HTTP 的 server，加上认证。机制没变，还是 MCP，变的是传输和谁来用。

最后判断三个需求。「按公司格式写周报的方法」：Skill，这是一类事的做法。「我这个应用要查一下自己的用户表」：自定义工具，只有这个应用用。「全公司都要查的工单系统」：MCP server，工单团队维护。

---

## 动手

### 两件事

第一件，按官方文档跑通一个最小的 stdio MCP server，接进 Claude Code，调用一次它的工具。

第二件，从你工作里挑三个想让 Claude 具备的能力，各选一种机制：内建工具、自定义工具、Skill、MCP server。每个写一句理由，理由要对上今天三个判断问题中的一个。

看到什么算做对？Claude Code 里能看到你的 server 并成功调用；三个选择各有一个站得住的理由。

---

## 常见错误

### 这里很多人会卡住

第一个，用 Skill 去做「动作」。Skill 是方法和说明，查数据、改数据要靠工具。

第二个，给多人用的远程 server 不做认证。

第三个，只有一个应用用的能力也做成 MCP。多了一个要部署、要维护的服务。

---

## 小结

### 今天带走三句话

MCP server 提供 tools、resources、prompts：工具模型调，资源应用加载，模板用户选。

本机个人用 stdio；远程、多人、多客户端用 HTTP，并且做认证。

动作用工具，方法用 Skill；一个应用用自定义工具，多个应用、专人维护用 MCP。

域 8 讲完了。明天进入域 7，安全。先讲 prompt injection。

---

## 小测

**Q1.** Three product teams each keep their own code for querying the inventory system from their Claude apps. The inventory team wants one integration that all apps and Claude Code users can share, maintained in one place. What fits best?

- A. An MCP server run by the inventory team, accessed over HTTP with authentication.
- B. A Skill that describes how to query the inventory system.
- C. A custom tool definition copied into each application.
- D. A longer system prompt containing the inventory API documentation.

答案：A。解析：多个应用和客户端复用、一个团队集中维护，是 MCP server 的典型场景；远程共用要走 HTTP 并做认证。B 只是说明，不能执行查询；C 就是现状；D 没有可调用的工具。

**Q2.** A developer wants Claude Code on their own laptop to read files from a local folder through a small personal server. Which transport fits?

- A. HTTP with OAuth, deployed to a shared cluster.
- B. Either, because transport does not matter for local files.
- C. No transport; MCP cannot access local files.
- D. stdio, with the client starting the server process locally.

答案：D。解析：本机、个人使用、访问本地文件，用 stdio 由客户端在本机启动 server 即可。

**Q3.** A team wants Claude to follow the company's fixed method for writing incident reviews, used only occasionally. Which mechanism fits best?

- A. An MCP server.
- B. A Skill that is loaded when needed.
- C. A custom tool.
- D. Adding the full method to every system prompt.

答案：B。解析：「知道怎么做一类事」而且偶尔才用，适合打包成 Skill 按需加载。写进每次的 system prompt 会一直占上下文。

---

## 今天配套的官方内容

1. **官方课程 · [Introducing MCP（Introduction to Model Context Protocol）](https://academy.claude.com/courses/introduction-to-model-context-protocol/introducing-mcp)**（Claude Academy，整节官方标注 2 分钟）
   - 看哪里：整节
   - 为什么看：两分钟先认清 MCP 到底省了什么事。
   - 打开方式：点链接到官网看，免费，不登录也能看

2. **官方课程 · [State and the StreamableHTTP transport（Model Context Protocol: Advanced topics）](https://academy.claude.com/courses/model-context-protocol-advanced-topics/state-and-the-streamablehttp-transport)**（Claude Academy，整节官方标注 2 分钟）
   - 看哪里：整节
   - 为什么看：stdio 还是 HTTP，多台机器部署时差别就出来了。
   - 打开方式：点链接到官网看，免费，不登录也能看

3. **官方文档 · [Extend Claude Code](https://code.claude.com/docs/en/features-overview)**（Claude Code文档，预留 10 分钟）
   - 看哪里：「Compare similar features」
   - 为什么看：内建工具、Skills、MCP 怎么选，看这张对照。
   - 打开方式：点链接到官网看，免费
