---
day: 26
title: 把 Claude Code 推到整个组织
segment: 第 26–30 天 · 团队推广，模考与冲刺
domain: 7 · Developer Productivity and Operational Enablement（8%）
durationMin: 15
teacher: 小飞老师
---

# Day 26 · 把 Claude Code 推到整个组织

- **学完能做到**：把一个团队验证过的 Claude Code 工作流推广到全组织：plugin 里放什么，怎么走 marketplace 和 managed settings，哪些控制集中管、哪些留给团队；配置权限模式、hooks、subagent 和 headless 或 CI 运行；设计保住人对代码负责的评审流程。
- **当天小练习**：给一个 40 人的工程团队写一页 Claude Code 推广配置；做 Domain 6–7 小测。

## 开场

欢迎来到最后一段。还有五天，你就要进考场了。

今天讲最后一个 domain，Domain 7，开发效率与运维落地，占 8%。讲完这一课，七个 domain 就全部过了一遍。后面四天，我们打模考、补漏洞、做考前准备。

今天的场景，很多技术负责人都碰到过：某个小组用 Claude Code 用得特别顺，有一套自己的规则、技能、hooks。老板说，推广到全公司吧。然后问题就来了：每个团队装的东西不一样，权限设得五花八门，有人开着最宽松的模式在生产仓库里跑。

## 讲解 · 用 plugin 打包，用 marketplace 分发

一个团队验证过的工作流，怎么让别的团队也能用上？打包成 plugin。

plugin 里可以放这几样：skills，做某类事的指令和资料；hooks，在特定时机自动执行的检查，比如每次改完文件跑格式化，或者在执行某些命令前拦截；subagents，专门干某类活的子 agent 定义，比如专门写测试的、专门做代码审查的；commands，团队常用的命令；还有 MCP 配置，接公司内部系统的连接。

打包好以后，通过 marketplace 分发。marketplace 就是一个 plugin 的目录，团队可以从里面挑需要的装。公司可以维护一个内部的 marketplace，只放审过的 plugin。

这样做的好处是：工作流有版本、可复用、可审查，不再是大家互相拷贝配置文件。

## 讲解 · 哪些集中管，哪些留给团队

推广的时候，关键问题是：哪些控制集中管，哪些留给团队自己定？

集中管的，用 managed settings。它由组织统一下发，个人和项目的设置覆盖不了。适合放进去的是安全和合规底线：禁止使用的权限模式、禁止访问的路径和命令、必须启用的审计 hooks、只能从内部 marketplace 安装 plugin。

留给团队的，是工作方式：用哪些 skills、项目的编码规范、常用命令、团队自己的 subagent。这些各团队差别很大，集中管只会让大家绕开。

这里很多人会卡住：要么什么都集中管，团队觉得被捆住了，偷偷用别的办法；要么什么都不管，底线守不住。原则是：底线集中，方式放开。

## 讲解 · 权限模式怎么选

Claude Code 有几种权限模式，考纲点了这几个：default、acceptEdits、plan、auto、dontAsk、bypassPermissions。

我用人话讲一下每种适合什么。default，界面里叫 Manual，会改东西的操作都停下来问你；注意新版 Claude Code 在终端里一开始就是 auto，所以 default 不等于一打开就是它。acceptEdits，改文件不再问，适合你信任它改代码、只想在执行命令时把关的场景。plan，只出方案、不动手，适合先让它分析。auto，由分类器判断哪些操作可以放行，减少打断。dontAsk，不弹确认，没有预先允许的操作一律拒绝，适合无人值守、只允许一组明确操作的场景。bypassPermissions，把确认都跳过，只许在完全隔离、可以随时丢弃的容器或虚拟机里用，绝不能用在连着生产的环境里。另外，deny 规则在任何模式下都有效。

在组织层面，常见的做法是：用 managed settings 禁止在普通开发环境使用 bypassPermissions；用允许和禁止规则把危险命令挡住；用 hooks 在执行前做检查，比如禁止推送到主分支、禁止读取密钥文件。

## 讲解 · headless 和 CI

Claude Code 和 Agent SDK 都可以 headless 运行，也就是不需要人在终端前交互，适合放进 CI 里，比如自动审查每个 PR、自动修复简单的 lint 错误。

在 CI 里跑，没有人能实时点确认，所以权限要提前定好：用 dontAsk 这类模式，配合一组明确允许的工具和命令；凭证用 CI 的密钥管理注入，权限最小；它产出的改动不能直接合并，要走评审。

## 讲解 · AI 写的代码，人要负责

最后一点，考纲专门写了：团队用 AI 写代码时，怎样的评审流程才能保住人对代码的责任。

核心原则：代码是谁提交的，谁负责。AI 生成的代码，提交的人要读懂、要能解释。评审的时候，不能因为是 AI 写的就放松，也不能因为量大就只看一眼。

具体做法：保持 PR 小，AI 一次生成的大改动拆开提交；关键路径的改动，比如鉴权、支付、数据迁移，必须有人工深度评审；测试要覆盖 AI 改动的行为；还可以用一个审查 subagent 先过一遍，但它只是辅助，最终批准的是人。

## 讲解 · 一个工作流是怎么从五个人推广到四十个人的

我讲一个推广的过程，有成功也有教训。

支付组五个人，用 Claude Code 用了两个月，效率提升很明显。他们的秘诀是一份写得很好的 CLAUDE.md、几个专门写测试的 skills、一个在提交前自动跑检查的 hook。

技术负责人决定推广。第一版的做法很简单：把支付组的配置文件发到群里，让大家自己复制。一个月后，情况很乱：有的组复制了，有的组改了一半，有的组根本没装；支付组更新了配置，其他组还在用旧的；还有人为了图快，把权限模式改成了最宽松的那种。

第二版，他们换了做法。把支付组的工作流拆成两部分：通用的部分，比如代码规范、提交规范、审查 subagent，做成公司通用的 plugin；支付专用的部分，做成支付组自己的 plugin。都放进内部的 marketplace。安全底线，比如禁止最宽松的权限模式、禁止读密钥目录，写进 managed settings，统一下发。

第二版推下去，各组从 marketplace 装需要的 plugin，更新的时候自动拿到新版本，底线谁也改不了。推广这件事，才算真正落了地。

## 课堂提问

问你一个问题。一个团队为了让 Claude Code 跑得快，在连着生产数据库凭证的开发机上开了 bypassPermissions。组织层面应该怎么做？

用 managed settings 在组织范围禁止 bypassPermissions，只在隔离的一次性环境里允许；生产凭证不放在开发机上；用 hooks 拦截高危操作。这是底线，要集中管。

再问你一个。一个团队想让 Claude Code 在 CI 里自动修复 lint 错误，并直接提交到主分支。你怎么看？

不建议直接提交到主分支。无人值守的 agent 产出的改动，应该以 PR 或建议的形式出现，经过评审再合并。可以给它只修 lint 的有限权限，用 hooks 禁止推送到主分支，让人对最终合并负责。

## 老师演示 · 40 人团队的推广配置

场景：一个 40 人的工程团队，分 5 个小组。支付组用 Claude Code 用得最好，有一套规则和技能。

我写一页配置。

集中管，写进 managed settings：禁止 bypassPermissions；禁止读取密钥目录和环境变量文件；只能从公司内部 marketplace 安装 plugin；强制启用一个审计 hook，记录所有执行过的命令。

内部 marketplace 放三个 plugin：一个公司通用 plugin，包含代码规范 skill、提交信息规范 command、一个代码审查 subagent、公司工单系统的 MCP 配置；一个支付组的 plugin，包含支付相关的 skills 和更严格的 hooks，比如改动支付代码必须跑完整测试；一个前端组的 plugin。

留给团队：各组自己的 CLAUDE.md、自己的 subagent、自己选的权限模式，在底线允许的范围内。

CI：每个 PR 由 headless Claude Code 做一次初审，权限只读，评论到 PR 上，不能直接改代码或合并。

评审：AI 生成的改动单个 PR 不超过一定规模；支付、鉴权、数据迁移相关的改动必须有两人评审；提交人必须能解释改动。

## 讲解 · 我是怎么决定一条规则该不该集中管的

演示里我把一些规则放进 managed settings，一些留给团队。我讲讲我判断的标准，你可以带到自己的团队去用。

对每一条规则，我问两个问题。第一，如果某个团队不遵守这条规则，会不会伤害到团队以外的人或系统？第二，不同团队在这件事上，是不是应该有不同的做法？

如果第一个答案是「会」，比如读取了公司的密钥、在生产环境跑了危险命令，那这条规则就要集中管，团队不能自己关掉。

如果第一个答案是「不会」，第二个答案是「应该不同」，比如用什么测试框架、代码风格偏好、常用命令，那就留给团队。

这里很多人会卡住，因为他们会把「公司推荐的最佳实践」也放进集中管理。最佳实践应该放在通用 plugin 里推荐，而不是强制。强制的只应该是那些不遵守就会出事的底线。管得太多，团队就会想办法绕开，最后底线也守不住。

## 你来做

两件事。

第一件，课程里有一个 60 人的数据平台团队，有人在用 Claude Code，各自装各自的东西，有一次 agent 误删了一个共享目录。请你写一页推广配置：集中管什么、marketplace 放什么、留给团队什么、CI 怎么跑、评审怎么定。

第二件，做 Domain 6 和 Domain 7 的小测。

做对的标准：误删共享目录的事，你有集中的控制，比如 managed settings 的禁止规则或 hooks；CI 里的 agent 不能直接合并代码。

做练习时，先把数据平台团队现在的问题列出来：各装各的、误删共享目录。每个问题对应一个控制：前者靠 plugin 和 marketplace 统一，后者靠 managed settings 的禁止规则或者执行前的 hook。

写 CI 那部分时，写清楚它用什么权限模式、能用哪些工具、产出放在哪里，以及谁来最终批准。

## 常见坑

三个坑。

第一，所有东西都集中管，或者什么都不管。底线集中，方式放开。

第二，在连着生产资源的环境里用 bypassPermissions。

第三，AI 写的代码评审放松，或者让 AI 审查代替人工批准。

第四个坑，plugin 推下去就不管了。plugin 也要有人维护、有版本、有更新说明。一个没人维护的通用 plugin，过几个月就会和公司的实际规范脱节，大家又开始各自修改，回到推广前的混乱。

## 讲解 · 考场上这类题怎么读

这个 domain 的题，常见三种问法。一种问推广：怎么把一个团队的工作流推到全组织，同时保住底线。答案通常是 plugin 加内部 marketplace 分发，底线放 managed settings。

一种问权限配置：给你一个场景，问选哪种权限模式或者怎么配置。无人值守选不弹确认、只允许明确操作的方式；bypassPermissions 只在隔离环境；连着生产资源的地方，优先收紧。

一种问代码责任：AI 生成的代码怎么评审。选项里让 AI 审查代替人工批准、测试通过就自动合并的，通常是错的。

## 小结与小测

工作流打包成 plugin：skills、hooks、subagents、commands、MCP 配置；用内部 marketplace 分发。底线用 managed settings 集中管，工作方式留给团队。权限模式按场景选，bypassPermissions 只在隔离环境。headless 进 CI 要提前定好权限。AI 写的代码，提交的人负责。

七个 domain 全部讲完了。你真的很棒。明天，我们讲读材料题的打法，然后考第一套整卷。今晚早点睡。

### 小测（匠人练习题，非官方真题）

**Q1.** A company wants to roll out one team's proven Claude Code workflow to all teams while enforcing security baselines that individual projects cannot override. Which approach fits best?

- A. Email the team's settings file to everyone.
- B. Package the workflow as a plugin in an internal marketplace, and enforce baselines through managed settings.
- C. Require every engineer to write their own configuration.
- D. Put all rules in each repository's README.

答案：B。解析：工作流打包成 plugin 用内部 marketplace 分发，可复用可审查；安全底线放 managed settings，个人和项目覆盖不了。

**Q2.** A CI job runs Claude Code headlessly to review pull requests. No human is present to approve actions. Which configuration is most appropriate?

- A. bypassPermissions with production credentials.
- B. A non-interactive mode with an explicit allowlist of read-only tools, least-privilege credentials injected by CI, and output limited to PR comments.
- C. default mode, waiting for approvals.
- D. Allow the agent to merge PRs it approves.

答案：B。解析：无人值守要提前定好权限，只允许明确的只读操作，凭证最小，产出只是评论，不能直接合并。

**Q3.** Which review practice best preserves human accountability for AI-generated code?

- A. Approve AI-generated code automatically if tests pass.
- B. Let a review subagent give final approval.
- C. Keep PRs small, require the submitter to understand and explain the change, and require in-depth human review for critical paths such as auth and payments.
- D. Skip review for AI-generated code to save time.

答案：C。解析：代码谁提交谁负责。小 PR、提交人能解释、关键路径人工深度评审。AI 审查只是辅助。

---

## 今天配套的官方内容

1. **官方文档 · [Set up Claude Code for your organization](https://code.claude.com/docs/en/admin-setup)**（Claude Code文档，预留 10 分钟）
   - 看哪里：「Decide what to enforce」
   - 为什么看：哪些集中管、哪些放手，按这张表一项项定。
   - 打开方式：点链接到官网看，免费

2. **官方 代码 · plugin_example.py**（anthropics/claude-agent-sdk-python，MIT 许可，预留 10 分钟）
   - 看哪里：整份
   - 为什么看：打包给别的团队用，先看一个最小的 plugin 怎么加载。
   - 放在哪：[`official/claude-agent-sdk-python/examples/plugin_example.py`](../official/claude-agent-sdk-python/examples/plugin_example.py)，原文件：<https://github.com/anthropics/claude-agent-sdk-python/blob/1988d83c66b805b6cb46e9745731fe487549d2a5/examples/plugin_example.py>

### 推荐观看（选看，不看也能完成今天的内容）

- **Running an AI-native engineering org**（Anthropic 官方 YouTube，全长 26:38）
  - 为什么值得看：全组织都用上之后，卡住的是流程。Claude Code 的负责人讲他们自己哪里先坏掉。
  - 原视频：<https://www.youtube.com/watch?v=IA5LWIGqnyM>
