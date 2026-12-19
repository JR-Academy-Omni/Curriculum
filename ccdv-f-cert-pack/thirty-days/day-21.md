# Day 21 · MCP，和四种能力机制怎么选

- 域：8 Tools and MCP（10%）· MCP Server Development and Integration、Capability Mechanism Selection
- 学完能做到：说清 host、client、server 各是谁；说出 MCP server 提供的 tools、resources、prompts 分别由谁来决定用；按机器和使用人数选 stdio 或 HTTP，并知道远程共用的 server 要怎么做认证；在内建工具、自定义工具、Skill、MCP server 之间选
- 小练习：给库存团队画一张连线图，每条线说清走什么传输、谁来认证、谁来维护；跑通一个最小的 stdio MCP server 接进 Claude Code
- 时长：约 25 分钟 · 讲课：小飞老师

---

## 开场

### 接上周

最后一个完整的星期开始了。还剩十天，你已经学完了六个域。

假如你们公司有三个产品团队，客服、销售、仓库，各自写了一份查库存的代码。库存团队把一个字段改了名，三份代码一起坏掉。要是库存只被接一次，字段改名只改一处，就不会这样。今天讲的 MCP，就是干这件事的。

### 今天做完你手里会有什么

一张库存团队的连线图，每条线都说得清走什么传输、谁来认证、谁来维护。还有一个跑通的最小 MCP server，接在你的 Claude Code 里。

---

## 讲解 · MCP 是什么

### 三个角色

MCP 是一个开放协议。参与的有三个角色：host 是 AI 应用本身，比如 Claude Code；server 是提供能力的程序；host 会为每个 server 单独开一个 client，由 client 维护和这个 server 的连线。

一次调用是这样走的：应用启动，读到配置，为 server 开 client；client 可以先发一个 discover 请求，问 server 支持哪些版本和能力，官方文档说这一步是可选的，因为每个请求本来就带着协议版本和 client 的能力；client 再用 tools/list 列出工具，应用把它们交给 Claude，格式和你在第五天学的普通工具一样；Claude 回一个 tool_use，应用交给 client，client 用 tools/call 发给 server，结果最后装进 tool_result。模型看到的始终是一份普通的工具清单，变的只是执行的地方。

### 三类东西

server 能提供三类东西。

Tools，可以执行的动作，由模型决定调用。在 Claude Code 里，工具的完整名字是 mcp__server名__工具名。应用可以在调用前加人工批准。

Resources，可以读取的只读资料，每份有自己的地址，由应用决定加载。在 Claude Code 里敲 @ 选择资源，内容会作为附件带上。

Prompts，预先写好的提示模板，可以带参数，由用户选择使用。在 Claude Code 里它们变成斜杠命令，格式是 /mcp__server名__模板名。

这里很多人会卡住：把 resources 也当成「模型自己会去调的」。不是。工具是模型决定的，资源是应用决定加载的，提示模板是用户选的。

### 两种传输

stdio：客户端在本机把 server 当成子进程启动，请求写进标准输入，答案从标准输出读出来。因此标准输出只能放协议消息：在 stdio server 里用 print 打印，会弄坏协议消息，连接会失败；日志要写到 stderr（Python 用 logging 模块）。HTTP 的 server 往标准输出打印没有这个问题。stdio 的 server 在本机，凭证从本机环境变量里拿，登记时可以用 `--env` 带进去。

Streamable HTTP：server 独立部署，有固定网址，客户端每条消息发一次 HTTP POST。一个 server 通常服务很多个 client。更早的 HTTP + SSE 写法已弃用；遇到只提供 SSE 的老服务，Claude Code 会先试 HTTP，不行再切到 SSE，但新做的 server 不要再用 SSE。

题目问传输方式，看两点：server 在不在同一台机器上，是不是给多人用。

### 远程 server 的认证

认证对 MCP server 是可选的，但只要涉及用户自己的数据、需要记录是谁做了什么，官方强烈建议做。远程共用的 server 就应该做。标准做法是 OAuth 2.1：

- 客户端没带 token 就请求，server 回 401，并在 `WWW-Authenticate` 里告诉客户端去哪里登录。
- 用户在登录服务里登录、同意授权，客户端拿到 token。server 是资源服务器，只检查 token，不发 token。
- 之后每个请求都带 token。server 要检查签名，还要检查这枚 token 是不是发给自己的（audience）。发给别家服务的 token，签名对也要拒绝。
- server 如果还要调别的 API，每个 API 要单独拿一份 token，不能把收到的 token 原样转手（token 透传）。
- 数据按当前用户自己的权限返回，不要用一个总账号查所有人的数据。
- stdio 的 server 不走这套流程，用本机环境里的凭证。

### 写一个最小的 server，并登记

官方 Python SDK（2.0.0 及以上）里用 MCPServer。函数上的 `@mcp.tool()` 加类型提示和 docstring，会自动变成工具的名字、参数结构和描述。`mcp.run(transport="stdio")` 启动。

登记用 `claude mcp add`：

- stdio：`claude mcp add --transport stdio 名字 -- 启动命令`。两个短横线把 Claude 自己的选项和启动命令隔开。
- HTTP：`claude mcp add --transport http 名字 网址`。

范围（`--scope`）有三个：local 是默认，只在当前项目、只有你；project 写进项目根目录的 `.mcp.json`，跟着仓库提交，团队共用，第一次用的人要确认信任；user 在你所有项目里都能用。`.mcp.json` 里别写密钥，用环境变量引用。

### 接不上，怎么查

先看状态：终端里 `claude mcp list`，Claude Code 里 `/mcp`，会显示已连接、需要认证或连接失败。stdio 的 server 起不来，多半是命令没跑起来：路径要写绝对路径，需要的环境变量要带进去，标准输出里不能有 print。改完在 `/mcp` 里选这个 server 重新连接。分不清是 server 还是配置的问题，用 MCP Inspector 单独试 server，它不经过 Claude Code，直接向 server 发请求。

---

## 讲解 · 四种机制怎么选

### 四样东西，看三件事

内建工具，平台自带的，比如搜索、代码执行、文件操作。能力在平台里，平台维护，打开就能用。

自定义工具，你在应用里定义并执行的函数。能力在你的应用里，你们自己维护。工具定义随每次请求发出，算在上下文里。

Skills，打包好的说明、脚本和资料。写它的人维护。平时只有名字和描述在上下文里，用到时才读完整正文。

MCP server，独立的服务，通过协议提供工具和数据，由写 server 的团队维护。在 Claude Code 里默认只先加载工具名，完整的参数结构用到才取。

### 三个判断问题

这个能力是「能做一个动作」，还是「知道怎么做一类事」？前者是工具，后者是 Skill。

只有一个应用用，还是很多个？一个，自定义工具；多个，MCP。

谁维护？如果是另一个团队维护的系统，让他们提供 MCP server，比你在应用里写死调用更好。

### 组合起来用

MCP 提供连接，Skill 教怎么把这个连接用好，同一件事常常两个都要。比如 MCP 查库存，Skill 写库存团队的补货规则。只有一个应用用时别做 MCP：多一个要部署、要维护的服务。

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

我按官方文档，写一个最小的 stdio server，提供一个工具 get_rate，输入两个币种，返回汇率。然后用 `claude mcp add` 登记，用 `claude mcp list` 看它连上没有。我问：「一澳元换多少人民币？」Claude Code 调用了 get_rate，拿到结果，回答了我。

如果财务、销售、客服都要用这个汇率，就不能让它跑在我的笔记本上，要部署成 HTTP 的 server，加上认证。机制没变，变的是传输和谁来用。

最后判断三个需求。「按公司格式写周报的方法」：Skill。「我这个应用要查自己的用户表」：自定义工具。「全公司都要查的工单系统」：MCP server，工单团队维护。

---

## 动手

### 两件事

第一件，按官方文档跑通一个最小的 stdio MCP server，接进 Claude Code，调用一次它的工具。

第二件，给库存团队画一张图：三个应用、工程师的 Claude Code、库存 server、库存数据库。每条线写清三件事：走什么传输，谁来认证，谁来维护。

看到什么算做对？Claude Code 里能看到你的 server 并成功调用；图上每条线都有明确答案，认证那条线说得出 token 要发给 server 自己，传给后面系统的是另一份。

---

## 常见错误

### 这里很多人会卡住

第一个，在 stdio server 里 print 调试信息。标准输出被弄脏，连接失败。日志写 stderr。

第二个，把收到的 token 原样转给后面的系统，或者用一个总账号查所有人的数据。

第三个，用 Skill 去做「动作」，或者给多人用的远程 server 不做认证。

第四个，只有一个应用用的能力也做成 MCP，多了一个要部署、要维护的服务。

第五个，把第三方 MCP server 返回的内容当成自己的指令。它同样是外来内容，明天讲 prompt injection。

---

## 小结

### 今天带走三句话

每条连线问三件事：走什么传输，谁来认证，谁来维护。

工具模型调，资源应用加载，模板用户选；stdio 的标准输出只留给协议。

动作用工具，方法用 Skill，两个常常一起用；很多应用共用、专人维护才做成 MCP。

域 8 讲完了。明天进入域 7，安全，先讲 prompt injection。

---

## 小测

**Q1.** A teammate adds one print() call for debugging to a stdio MCP server. Afterwards Claude Code shows the server as failed to connect. What is the most likely cause?

- A. The server must authenticate with OAuth before it is allowed to print anything.
- B. Python servers need a restart after each edit, and the client retries only once.
- C. The extra line on stdout broke the protocol messages; log to stderr instead.
- D. The client blocks any server that writes to a log file during startup.

答案：C。解析：stdio 的标准输出只能放协议消息。多出一行普通文字，客户端就读不懂了，日志应该写到 stderr。

**Q2.** A team wants Claude to follow its own method for writing incident reviews, a few times a month. Which mechanism fits?

- A. An MCP server.
- B. A Skill.
- C. The full method, pasted into every system prompt.
- D. A custom tool that returns the date.

答案：B。解析：这是“怎么做一类事”，而且只是偶尔才用。打包成 Skill，用到的时候再加载。

**Q3.** An MCP server offers a reusable "weekly report" template. Who normally decides to use it?

- A. The model, whenever it sees the word report.
- B. The server, on a schedule.
- C. The network layer between the client and the server.
- D. The user, by choosing it.

答案：D。解析：这类模板叫 prompts，要用户自己点出来，在 Claude Code 里表现为斜杠命令，不会自动触发。

**Q4.** An HTTP MCP server must call an internal billing API for the signed-in user. What should it do with the token it received from the client?

- A. Get a separate token meant for the billing API.
- B. Pass the received token straight on to the billing API.
- C. Swap it for one shared admin token that every user's request uses.
- D. Skip tokens, because the billing API sits on the internal network.

答案：A。解析：收到的 token 是发给这个 server 的，不能转手给别的系统。后面的系统要单独拿一份。

**Q5.** One internal app needs to look up its own user table. No other app will use this. What is the simplest choice?

- A. A remote MCP server with its own on-call team.
- B. A custom tool in that app.
- C. A Skill that describes the user table in detail.
- D. A web search.

答案：B。解析：只有一家用，写成 MCP 就多出一个要部署、要维护的服务，不划算。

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
