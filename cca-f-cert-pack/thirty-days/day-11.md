# Day 11 · 接 MCP server，选对内置工具

| 项 | 内容 |
|---|---|
| 所属阶段 | 第 11–15 天 · MCP 落地，配好 Claude Code |
| 考纲对应 | 2.4（Integrate MCP servers into Claude Code and agent workflows）、2.5（Select and apply built-in tools） |
| 学完能做到 | 说清 MCP 的 host / client / server、tools 和 resources 的区别、Claude Code 里 MCP 的三个作用域；会在 Read、Write、Edit、Bash、Grep、Glob 里选对 |
| 今天的小练习 | 为团队共用的 MCP server 写一份 `.mcp.json` 思路（密钥用环境变量）；六个任务各选一个内置工具 |
| 旁白 | 约 3,300 字，一个人讲 15 分钟左右 |
| 素材 | 本包 L07「MCP 架构」「什么时候上 MCP」「内置工具怎么选」；L08「MCP」一节 |

---

## 开场 · 开场

### welcome-01 · 接上昨天

你好，我是小飞老师。欢迎来到第十一天。

昨天是上一段的关卡日。我们讲了工具怎么按职责分给不同的 agent，给最少够用的；还有 tool_choice 的四个取值：auto 自己定，any 必须调但自己选，tool 强制指定的那个，none 不许调。最后你把第六到第十天的判据收成了一张卡。

### welcome-02 · 今天是第二域的最后一天

今天是第二域的最后一天，也是第十一天到第十五天这一段的开头。今天讲两件事。第一件，MCP：它到底是什么架构，在 Claude Code 里怎么接，配置放哪、共不共享。第二件，Claude Code 自带的几个内置工具，遇到一个活，该选哪个。



### welcome-03 · 今天下课你手里有什么

今天下课，你会有一份团队共用 MCP server 的配置思路，和一张内置工具的选择小表。好，开始。

## 讲解 · MCP 的架构和配置

### idea-01 · 什么时候上 MCP

先讲一个前提：什么时候该上 MCP。你在自己的 API 调用里定义一个工具，自己的代码去执行，这是最直接的做法，没有额外的协议开销，适合单一应用内部的逻辑。MCP 是另一层抽象。当你想把同一套工具和数据源，复用到多个 AI 应用里，比如 Claude Code、Claude Desktop、你自己写的 app，或者要接远程服务，或者想直接用社区写好的 server，这时才用 MCP 这个开放标准，把工具“插”进去，而不是每个应用各写一遍。

判断依据是复用面和标准化，不是“MCP 更高级”。

### idea-02 · 三个角色

MCP 是 client-server 架构，有三个角色。

MCP Host，是 AI 应用本身，比如 Claude Code、Claude Desktop。它负责协调一个或多个 client。

MCP Client，host 为每一个 server，各创建一个 client。每个 client 维护一条到对应 server 的专属连接。

MCP Server，是给 client 提供上下文的程序，可以跑在本地，也可以跑在远端。

关键是那个对应关系：host 接三个 server，就有三个 client、三条专属连接，一对一。考试里有两种错误说法，你要能一眼认出来：“一个 client 连多个 server”，不对；“server 主动连 host”，也不对。连接是 host 这边发起的，通过 client。

### idea-03 · 两层，两种 transport

MCP 分两层。内层叫 data layer，用 JSON-RPC 2.0 定义消息的结构和含义，管生命周期，比如 initialize 握手协商能力，还有核心的东西。外层是 transport layer，管怎么建立连接、怎么传消息、怎么鉴权。同一套消息格式，在所有 transport 上通用。

官方有两种 transport。Stdio，通过标准输入输出，在同一台机器的进程之间直接通信，没有网络开销，本地 server 用它。Streamable HTTP，用 HTTP POST 发消息，可以用 Server-Sent Events 做流式，支持远程通信和标准的 HTTP 鉴权，官方推荐用 OAuth 拿 token。老的 SSE 已经被标成 deprecated，能用 HTTP 就别用它。

### idea-04 · tools 和 resources

server 能暴露三种东西：tools，可执行的函数，比如查数据库、调 API；resources，上下文的数据源，比如文件内容、数据库的 schema；prompts，可复用的交互模板。client 先用 tools/list 发现有哪些工具，再用 tools/call 去执行。

一句话记：tools 让 agent 能做事，resources 让 agent 能看见数据。举个例子，把数据库的 schema 做成 resource 提前给出去，agent 就不用一遍遍探索式地列表、一张张描述表了。

## 讲解 · 在 Claude Code 里配 MCP，和内置工具

### read-01 · 三个 scope 和 .mcp.json

在 Claude Code 里配 MCP，有三个 scope。local，只在当前项目加载，不跟团队共享，存在 ~/.claude.json 里，这是默认值。project，只在当前项目加载，通过版本控制跟团队共享，存在项目根目录的 .mcp.json。user，在你所有的项目里加载，不共享，也存在 ~/.claude.json。

场景：团队要接公司自建的 Confluence，希望全队共享这份配置，又不能把 token 写进仓库。答案是 project scope，配置落到项目根的 .mcp.json，它设计出来就是要提交进版本控制的。token 用环境变量展开：写成 ${VAR}，会展开成环境变量 VAR 的值；写成 ${VAR:-default}，没设的时候用默认值。这样配置文件可以安全地提交，每个人在自己机器上设自己的 token，轮换 token 也不用改配置。

命令的形态：远程的用 claude mcp add --transport http --scope project，后面接名字和地址。本地 stdio 的用 claude mcp add --scope project，名字后面跟两个横杠，横杠后面的东西原样传给 server。

### read-02 · 六个内置工具

再讲考纲 2.5，内置工具怎么选。记两句话：Grep 搜内容，Glob 找文件名；Edit 改局部，Write 写整份。

找一个函数的所有调用方，或者找一句报错是从哪里来的，用 Grep。找所有 .test.tsx 文件，用 Glob。改文件里的一小段，用 Edit，它靠一段唯一的文字来定位。要是文件里有好几处一模一样的文字，Edit 定位不了，就退回去：先 Read 整份，再 Write 写回去。

弄懂一个陌生的代码库，别一上来把所有文件全读一遍。这是常见的错项。正确做法是先用 Grep 找入口，再 Read，顺着 import 往下读。还有一个小坑：函数被包了一层再导出，你只搜原来的名字会漏。要先把导出的名字列出来，再逐个名字去搜。

Bash 是兜底的那个，跑命令、跑测试，别的工具干不了的才用它。

## 课堂提问 · 考考你

### check-01 · 两道快问

停一下，考你两句。

第一句：一个 host 同时接了三个 MCP server，它有几个 client？

想好了吗？三个。host 为每个 server 各建一个 client，一对一。

第二句：我想找出项目里所有以 .test.ts 结尾的文件，用 Grep 还是 Glob？

Glob。找文件名用 Glob，搜文件内容才用 Grep。

## 老师演示 · 给团队配 Confluence，再选工具

### demo-01 · 写 .mcp.json 的思路

我来演示一次。第一件事，团队要接自建的 Confluence，我会这么想。

范围：全队共享，所以 project scope。位置：项目根的 .mcp.json，要提交进仓库。transport：这是个远程服务，所以用 http。密钥：地址和 token 里凡是敏感的，都写成环境变量展开，比如 ${CONFLUENCE_TOKEN}，不写明文。各人自己在本机设好这个变量。

这样提交的 .mcp.json 里没有任何密钥，队友设好自己的环境变量就能用。

### demo-02 · 选内置工具

第二件事，选工具。接手一个陌生的订单模块，要弄清楚退款是在哪里处理的。我会先 Grep “refund”，找到几个入口文件。再 Read 其中最核心的一个，顺着 import 往下读。读懂了，要改其中一个函数的一行判断，我用 Edit，找一段唯一的文字来定位。要是它是个整份重写的新配置文件，才用 Write。需要跑一遍测试看有没有挂，用 Bash。

## 你来做 · 你来做

### practice-01 · 第一件：写配置思路

现在轮到你。第一件事，为你团队共用的某个 MCP server，写一份 .mcp.json 的思路。不用写完整的文件，写这几行：用哪个 scope，为什么；什么 transport，为什么；哪些值要用环境变量展开；队友拿到之后要自己做哪一步。

### practice-02 · 第二件：六个任务各选一个工具

第二件事，下面六个任务，各选一个最合适的内置工具，并写一句理由。一，找出项目里所有以 .spec.ts 结尾的文件。二，找出所有调用了 sendInvoice 这个函数的地方。三，把一个配置文件里的端口号从 3000 改成 3010。四，跑一遍单元测试。五，新建一个完整的 README 文件。六，一个文件里有三处一模一样的文字，只想改其中一处，Edit 总是定位失败。答案提示：Glob，Grep，Edit，Bash，Write，最后一个先 Read 整份、再 Write 写回。

## 常见错误 · 这里很多人会卡住

### verify-01 · 三个常见的坑

说三个坑。

第一个，把 host、client、server 的关系记反。“一个 client 连多个 server”“server 主动来连 host”，都是错的。记住：一个 host，每个 server 一个 client，连接从 host 这边发起。

第二个，配置放错 scope。想让团队共享，却用了 local 或 user，队友什么也拿不到。为了共享把 token 明文写进 .mcp.json，也不行。

第三个，探索陌生代码库时一上来全读。先 Grep 找入口，再 Read，顺着往下读。

## 小结与小测 · 小结与小测

### wrap-01 · 今天就记三句

今天记三句话。一，MCP 里一个 host 为每个 server 各建一个 client，一对一；tools 让 agent 能做事，resources 让 agent 能看见数据。二，团队共享的 MCP 配置，用 project scope 加 .mcp.json 加环境变量展开，密钥不进仓库。三，内置工具：Grep 搜内容，Glob 找文件名，Edit 改局部，Write 写整份，Bash 是兜底。

明天进第三域，Claude Code 的配置。先从 CLAUDE.md 讲起：它有几层，是拼接还是覆盖，还有一个很实用的问题：一条要求，到底该放 CLAUDE.md，还是权限规则，还是 hook。明天见。

### 小测（5 题）

> 匠人自己出的题，不是官方题。题干和选项是英文，解析是中文。

**1.** An AI application connects to a calendar server, a database server and a ticketing server through MCP. Which description of the architecture is correct?

- A. One MCP client holds connections to all three servers and routes requests between them.
- B. Each server connects to the host on its own, so no client is needed.
- C. The host creates three MCP clients, one per server, and each client keeps a dedicated connection to its server.
- D. The host keeps one shared connection and the three servers take turns using it.

答案：C。host 为每个 server 各建一个 client，每个 client 维护一条专属连接。A 把一对一说成了一对多；B 里 server 主动连 host，方向反了；D 的共享连接不是 MCP 的做法。

**2.** A team wants all developers to use the same Confluence MCP server in Claude Code. The configuration must be committed to the repository and the API token must not be. Which setup is correct?

- A. Project scope with the server defined in the root .mcp.json, and the token referenced as ${CONFLUENCE_TOKEN} set locally by each developer.
- B. User scope on each developer's machine with the token written in the command.
- C. Local scope, with the token committed in a separate file.
- D. Project scope with the token written in .mcp.json and the file added to .gitignore.

答案：A。project scope 的 .mcp.json 设计上就是要提交的，环境变量展开让密钥不进文件。B 和 C 不进版本控制，也没有共享；D 把文件忽略后团队就不再共享，而且明文 token 仍在项目文件里。

**3.** A server wants to give the agent the database schema up front, so that the agent does not have to list and describe every table one by one. Which MCP primitive fits best?

- A. A prompt template
- B. A tool that runs a schema query on demand
- C. A transport setting
- D. A resource that exposes the schema as context data

答案：D。resource 是让 agent 能看见的上下文数据，把 schema 做成 resource 提前给出，可以省掉反复探索。A 是可复用的交互模板；B 要靠 agent 每次去调用；C 管的是连接方式，不是内容。

**4.** A developer needs to find every file in a repository whose name ends in .stories.tsx. Which built-in tool is the best fit?

- A. Grep
- B. Glob
- C. Edit
- D. Write

答案：B。按文件名模式找文件，用 Glob。A 的 Grep 搜的是文件里的内容；C 用来改文件的局部；D 用来写入整份文件。

**5.** An agent needs to change one line in a file where the same text appears in three places, and Edit cannot locate a unique match. What is the appropriate approach?

- A. Run a sed command in Bash on the whole repository.
- B. Delete the file and let the agent recreate it from memory.
- C. Repeat the Edit call until it happens to succeed.
- D. Read the whole file, then use Write to save the corrected content.

答案：D。Edit 靠唯一的一段文字定位，定位不了时，退回先 Read 整份、再 Write 写回。A 会波及整个仓库；B 靠记忆重建会丢内容；C 没有改变定位不唯一这个根因。

---

## 今天配套的官方内容

1. **视频 · MCP in Claude Code**（Anthropic 官方 YouTube，全长 3:37）
   - 看哪段：全片
   - 为什么看：加 server、给团队定作用域、控制上下文开销，三分多钟讲完今天的上半场。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/kkBFmwkDzdo>，原视频：<https://www.youtube.com/watch?v=kkBFmwkDzdo>
   - 配套图文课：[MCP（Claude Code 101）](https://academy.claude.com/courses/claude-code-101/mcp)，官方标注 6 分钟

2. **官方文档 · [Connect Claude Code to tools via MCP](https://code.claude.com/docs/en/mcp)**（Claude Code文档，预留 10 分钟）
   - 看哪里：「MCP installation scopes」
   - 为什么看：写 `.mcp.json` 思路前读这一节，别把个人配置塞进团队仓库。
   - 打开方式：点链接到官网看，免费

3. **官方课程 · [Defining resources（Introduction to Model Context Protocol）](https://academy.claude.com/courses/introduction-to-model-context-protocol/defining-resources)**（Claude Academy，整节官方标注 8 分钟）
   - 看哪里：整节
   - 为什么看：tools 和 resources 老是分不清？看它怎么定义一个 resource，就有感觉了。
   - 打开方式：点链接到官网看，免费，不登录也能看
