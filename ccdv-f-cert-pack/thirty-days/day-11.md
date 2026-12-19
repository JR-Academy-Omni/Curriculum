# Day 11 · 同一个模型，不同的界面

- 域：2 Applications and Integration（20%）· Application Boundary and Surface Behavior
- 学完能做到：说出 Messages API、Agent SDK、Claude Code、claude.ai 各自替你做了什么；把提示词从一个界面搬到另一个界面时补回缺的东西；分清指令和数据；按主人隔离历史、缓存、记忆、文件和检索库
- 小练习：画一张自己应用的边界图
- 时长：约 22 分钟 · 讲课：小飞老师

---

## 开场

### 同一段提示，两封回信

假如有位工程师小周做了一个回信助手：商家的销售收到客户来信，点一下按钮，助手起草回信。小周先在 claude.ai 里把提示词调好，回信又准又有礼貌；原样搬进自己的后端（Messages API）以后，回信开头变成一大段产品介绍，订单的事只字没提。

模型没有变。变的是它身边的东西：产品在你看不见的地方加的提示、Project 指令、记忆、搜索这些功能，到了 API 都没有。

### 今天做完你手里会有什么

一张你自己应用的边界图：哪些东西进了 system，哪些是数据，数据放在哪里，输出流向哪里、有没有检查，谁能看到谁的数据。

---

## 讲解 · 每个界面替你做的事不一样

### 四个界面，四件事

问一个界面能不能照搬，就问四件事：指令从哪来，历史谁存，工具谁给，谁来跑。

Messages API：指令只有你传的 system 和 messages；历史你自己存，每次把整段对话再发一遍（接口默认无状态）；工具由你声明，调用由你的代码执行，循环由你写。

Agent SDK：把 Claude Code 的循环和内置工具做成库，跑在你自己的进程里；读写文件、执行命令等内置工具现成，会话替你管历史。你不设 system prompt 时，用的是一段很小的默认提示，只管怎么调用工具；界面你自己做。

Claude Code：每个新会话开始都会读 CLAUDE.md，指令来自 CLAUDE.md、设置和你的输入；历史它管；能读写文件、执行命令、搜索；终端界面现成。

claude.ai：产品还加了一层你看不见的提示和功能（系统提示、Project 指令、记忆、搜索）；聊天界面自己管上下文，对话太长时会把最早的内容挤出去。

### 搬家：少了什么，怎么补

从 claude.ai 搬到 Messages API，要自己补回：指令（口气、署名、禁区写进 system）、历史（每次带上前面的来信和回信）、记忆（把每家店的口吻、话术存进自己的库，请求前取出来拼进 system）、工具（搜索、查订单要在请求里声明）。补完以后，在 API 这个界面上把提示词重新评估一遍：同一段文字在两个界面里是两次不同的实验。

### 谁会读 CLAUDE.md

Claude Code 会，每个新会话都读，把它当上下文（不是写死的开关，写得越具体越容易照做）。Agent SDK 默认会读。Messages API 不会，claude.ai 的聊天框也读不到你仓库里的文件。很多人卡在这里：「我仓库里明明写了 CLAUDE.md，为什么我的服务不遵守？」因为你的服务根本没读它。

### Agent SDK 读哪些设置

Agent SDK 的 `settingSources`（Python 是 `setting_sources`）决定读哪些文件系统设置：

- 不传：等于 `["user", "project", "local"]`，三处全读。
- 点名：传 `["project"]` 就只读项目；项目设置从 `cwd` 指定的目录找。三处是叠加的，没有谁一定压过谁。
- 传 `[]`：用户、项目、本地三处都不读。

位置：用户在 `~/.claude/`；项目在 `<cwd>/.claude/`、CLAUDE.md 和 `.claude/rules/`；本地是 `CLAUDE.local.md` 和 `settings.local.json`。

### 空列表也管不到的

不管 `settingSources` 传什么，这些照样会读：组织管理的设置（主机上的策略，或者进程用组织凭证登录后取回的服务端设置）、`~/.claude.json` 全局配置、自动记忆（`~/.claude/projects/<project>/memory/`，每次新会话放进系统提示）、用 claude.ai 账号登录时的 claude.ai MCP 连接器。

所以官方文档提醒：多租户部署别靠默认选项做隔离。做法是每个租户一个独立的文件系统，`settingSources: []`，再把自动记忆关掉（环境变量 `CLAUDE_CODE_DISABLE_AUTO_MEMORY=1`）。服务端下发的组织设置不在文件系统里，隔离拿不掉它。

---

## 讲解 · 什么东西跨过了边界

### 画一条线

一边是你的应用，一边是模型。每样东西过线，先问：进去的，是指令还是数据？出来的，下游拿它做什么？

指令是你们自己人写的（system、登录用户的请求）。数据分两种：外面来的（客户来信、上传的文件、网上抓来的页面），和自家的但有主人的（这位客户的订单、历史）。

### 外面来的数据：放进 tool_result

官方文档的做法：第三方的内容只放进 `tool_result`，不放 system，也不放普通的用户文字块。Claude 训练时就对 tool_result 里的指令多留了心眼。具体做法：

- 让助手调用一个读信的工具，信的正文作为工具结果送回来。
- 写明这是什么、从哪来，比如「陌生人来信的正文」。
- 最好用 JSON 把内容包起来，引号会被转义，信里的文字没法假装自己是结构的一部分。
- 客户上传的文件、粘贴进来的内容，官方也算在不可信里，放法一样。
- 你自己的要求，放在 tool_result 后面的用户消息里，别塞进工具结果。

这只是降低风险，不是没有风险。怎么补牢，第 22 天专门讲。

### 出去的东西：先检查再用

- 给人看的：显示之前先转义。回信里夹着 HTML 时，不转义就会在销售登录的页面里执行。
- 进数据库的：结构化输出保证形状（字段名、类型），不保证内容对。退款金额超没超、订单是不是这位客户的，要你的代码按业务规则查。形状也不总有保证：被 `max_tokens` 截断或被拒绝时，输出可能不符合格式，所以解析之前先看 `stop_reason` 是不是 `end_turn`。
- 拼命令的：别把模型的话直接拼进去。
- 发邮件这类撤不回的动作：等人确认。

---

## 讲解 · 多商家：别人的数据怎么跑出来

### 串单

两家店共用同一个助手。青禾茶具的销售替李女士回信，助手答出了豆子咖啡陈先生的咖啡机订单。订单是真的，模型没有编，只是历史放在一个公共的地方、取的时候没有核对主人。

### 五个会漏的地方

1. 历史：只按会话编号取，编号一撞就串。每条历史写上商家和客户，取之前核对它属不属于当前登录的人。
2. 你应用自己的缓存：缓存键只写订单号，两家店都有 1001 号订单。键里带商家编号，取出来再核对。（Claude API 的提示缓存本身不会在组织之间共用，在 Claude API 上还按 workspace 分开；出事的是你自己写的缓存键。）
3. 记忆：按店、按客户各存一份，写入时标主人，读取时按主人过滤。Agent SDK 的自动记忆按目录存，多租户要关掉。
4. Files：上传的文件属于整个 workspace，不属于某个用户或会话，同一个 workspace 里任何密钥都能读。多租户应用每个租户一个 workspace，file_id 只放在你的服务器上，绝不接收用户传来的 file_id。
5. 检索库：所有商家的文档放在一个索引里、查询又没加条件，就会搜出别人的。每条文档写上商家编号，过滤写在查询里，别查出来再挑。

### 会话怎么设计

Messages API 不管会话，会话是你自己的数据结构。一个话题一个会话；会话编号由服务器随机生成（别用自增数或邮箱这类能猜到的东西）；会话记录里写明属于哪家店、哪个人，取历史时拿登录身份去核对，对不上就拒绝；一个人可以有多个会话，表要能按店和人一起查。

---

## 课堂提问

### 你先想一想

上线几天以后，青禾茶具的销售说，助手在回信里引用了一条退货规定，可青禾根本没有这条。运维去查，这条规定是真的文档，属于豆子咖啡。根因是什么？

### 讲一讲

检索时没有按商家过滤。别去怪模型编造（编的话文件里找不到），也和 `max_tokens`、模型版本无关。修法：每条文档写上商家编号，过滤写在查询里，取出来再核对归属。考试里遇到「另一个用户或租户的信息出现了」，第一反应就是隔离。

---

## 老师演示

### 我画一张边界图

左边是回信助手，右边是模型，中间一条线。往右五支箭头：

1. system：回信规则、署名、不许承诺退款。自己人写的，指令。
2. 客户来信：外面来的，最不可信。放进 tool_result，JSON 包好，写明来源。
3. 客户资料和订单：自家的数据但有主人，只取这一家店、这位客户的，查询带商家编号。
4. 历史对话：只带这家店、这位销售、这位客户的，取之前拿登录身份核对。

往回一支：回信草稿。转义，检查金额，先给销售看，点了发送才真发。

---

## 动手

### 画你自己的边界图

拿你手上一个调用 Claude 的应用，画这张图。每条进去的箭头标上：指令还是数据，外面来的还是自家有主人的，放在哪个位置。每条出来的箭头标上：去哪里，有没有检查。

再查一件事：历史、缓存、记忆、文件、检索库，是不是都按主人分开，取的时候有没有核对。

看到什么算做对？没有一条外部内容进了 system；每条输出在使用之前都有检查；多用户的数据有明确的隔离键，取的时候用登录身份核对。

---

## 常见错误

### 上线前三张清单，各漏一项

1. 搬家清单：system、历史、工具都补了，漏的是在 API 上重新评估。
2. 输出清单：来信进了 tool_result，发信要人点头，漏的是回信显示前转义。
3. 多商家清单：历史带商家编号，文件各有 workspace，会话编号服务器生成，漏的是取数据时用登录身份核对。

---

## 小结

### 今天带走

同一个模型，四个界面替你做的事不一样：指令从哪来、历史谁存、工具谁给、谁来跑。

外面来的内容放 tool_result，system 里只放你们自己写的话；输出用之前要检查。

历史、缓存、记忆、文件、检索库，都按主人分开存，取的时候用登录身份核对。

明天讲配置：你在自己电脑上改了一行，为什么上线以后一点反应都没有？

---

## 小测

**Q1.** A repository has a detailed CLAUDE.md. A team's backend calls the Messages API directly, and its answers ignore the file. Why?

- A. The file only works with the largest model.
- B. The Messages API does not load it.
- C. The service must be restarted after each change to the file.
- D. The file must be written in English.

答案：B。解析：直接调 Messages API，模型只看到你传的 system 和 messages。要用这些规矩，就自己写进请求里。

**Q2.** A prompt gave excellent replies in claude.ai, but the same text gives worse replies through the Messages API. What is the best first step?

- A. Re-create the missing context in the request and test again on the API.
- B. Move the whole prompt from the system field into the first user message to make it count.
- C. Switch to a larger model for the API.
- D. Lower max_tokens so that replies stay focused.

答案：A。解析：产品那一层的提示、记忆、功能，到了 API 都不存在。要自己补，并且在 API 这个界面上重新评估。

**Q3.** A SaaS company runs one Agent SDK process per tenant on a shared server. Which setup follows the documentation for tenant isolation?

- A. Keep the default options, because every tenant makes its own query call.
- B. Set the setting sources to an empty list, since that disables every filesystem input.
- C. Give each tenant its own working directory on one shared filesystem and host.
- D. Give each tenant its own filesystem, with empty setting sources and auto memory off.

答案：D。解析：空列表管不到组织下发的设置、自动记忆这些。多租户要各自一个文件系统，再关掉自动记忆。

**Q4.** An app uses structured outputs to get a refund amount from Claude. The response matches the schema. What should the app still do before saving the value?

- A. Nothing, since structured outputs guarantee that the content is correct.
- B. Ask Claude in a second request whether the amount is safe.
- C. Check the value against business rules, such as the order total.
- D. Store it as it is and review the logs each month.

答案：C。解析：结构化输出保证形状，不保证内容对。金额合不合理，要你的代码按业务规则查。

**Q5.** A multi-tenant app lets users send a file_id so that Claude can read their uploaded file. What is the risk?

- A. Claude cannot read a file unless the file_id is repeated in the system prompt.
- B. A user could send another tenant's file_id and read that content.
- C. File IDs expire after one request.
- D. Uploaded files are billed to the user who sends the request.

答案：B。解析：文件属于整个 workspace，不属于某个用户。file_id 只该放在服务器上，由你的程序按主人去查。

---

## 今天配套的官方内容

1. **官方文档 · [Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview)**（Claude Code文档，预留 10 分钟）
   - 看哪里：「Compare the Agent SDK to other Claude tools」
   - 为什么看：同一个模型，哪个界面替你做了什么，直接看对照。
   - 打开方式：点链接到官网看，免费

2. **官方课程 · [Building with Claude Code（Claude Platform 101）](https://academy.claude.com/courses/claude-platform-101/building-with-claude-code)**（Claude Academy，整节官方标注 5 分钟）
   - 看哪里：整节
   - 为什么看：五分钟，把 Claude Code 和自己调 API 的关系理顺。
   - 打开方式：点链接到官网看，免费，不登录也能看
