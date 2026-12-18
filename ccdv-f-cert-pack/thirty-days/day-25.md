# Day 25 · 团队的重复流程，用哪种方式扩展

- 域：3 Claude Code（8%）· Claude Code Customization and Extension
- 学完能做到：在 CLAUDE.md、规则文件、Skill、slash command、subagent、hook、MCP server、plugin 之间按用途选
- 小练习：列出团队五个重复流程，各选一种扩展方式并写一句理由
- 时长：约 15 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

今天是第 25 天。再过五天就结课了。先说一句：坚持到这里真不容易，很多人在第二周就掉队了，你还在。

今天讲 Claude Code 的扩展。这一块选项特别多，CLAUDE.md、规则文件、Skill、slash command、subagent、hook、MCP、plugin，八样东西。听着头大，其实只要问对一个问题就能分清：这件事，是「一直要知道」「偶尔要会做」，还是「每次必须发生」？

### 今天做完你手里会有什么

一张表：你团队的五个重复流程，各配一种扩展方式，各带一句理由。

---

## 讲解 · 八样东西

### 一样一样过

CLAUDE.md 和规则文件：一直加载的项目说明。规则文件可以只对某些路径生效。放约定和背景知识。

Skill：按需加载的一套说明加脚本。一类任务的固定做法，用到时才占上下文。

Slash command：用一个命令触发的预设提示。经常手动发起的操作。

Subagent：有自己上下文和工具权限的专门助手。要隔离上下文的子任务，比如代码审查、查资料。

Hook：在特定事件上确定执行的脚本。必须每次都发生的事：格式化、拦截危险命令、记日志。

MCP server：接外部系统。让 Claude Code 能查工单、数据库、内部 API。

Plugin：把上面这些打包在一起分发。让整个团队一次装好同一套。

### 三个最常考的判断

「每次保存后必须跑格式化」：hook。不是写进 CLAUDE.md。写进去它会尽量照做，但不保证；hook 每次都执行。

「按公司规范写发布说明的方法，偶尔才用」：Skill。不是塞进 CLAUDE.md，让它每次都占上下文。

「让二十个人用同一套 Skill、hook 和 MCP 配置」：打包成 plugin 分发。不是让每个人手工复制文件。

这里很多人会卡住，什么都往 CLAUDE.md 里写。三个月后 CLAUDE.md 几千行，每次启动都在为一堆用不上的说明付 token，真正要紧的规矩反而被淹没了。

---

## 课堂提问

### 你先想一想

你们组有个约定：任何改到 migrations 目录的提交，都要先跑一遍数据库迁移的检查脚本，一次都不能漏。现在这条写在 CLAUDE.md 里，上个月漏了两次。

改成什么？

### 讲一讲

改成 hook。在相关的工具调用或事件上挂一个脚本，确定执行检查，不通过就拦下。「一次都不能漏」就是 hook 的信号，和第 8 天讲的是同一件事：说明管偏好，hook 管必须。

如果这个检查还要分享给全组，连同其他配置一起打包成 plugin。

---

## 老师演示

### 我给团队配一套

我拿一个后端团队举例，列五个重复流程。

第一个，「我们的代码风格和目录约定」：项目的 CLAUDE.md。一直要知道。

第二个，「改 api 目录下的文件时要遵守接口命名规则」：规则文件，只对 api 路径生效。别的目录用不着。

第三个，「按公司模板写事故复盘」：Skill。一年写几次，用到才加载。

第四个，「提交前必须跑 lint，危险命令一律拦截」：hook。必须每次。

第五个，「review 一个 PR，不想把它读的几十个文件塞进主会话」：subagent。隔离上下文。

再加一个：「查一下这个 bug 对应的工单」：MCP server，工单系统团队维护。

最后，这一整套怎么给新同事？打包成 plugin，指定版本。第 12 天讲过，plugin 要锁版本，升级走评审。新同事装一次，就和全组一样了。

---

## 动手

### 配你团队的一套

列出你团队五个重复的流程。每个选一种扩展方式，写一句理由。理由要用上今天的判断：一直要知道、偶尔要会做、每次必须发生、要隔离上下文、要接外部系统、要全组统一。

最后写一句：这套东西怎么分发给全组。

看到什么算做对？没有「必须每次」的事被写进 CLAUDE.md；没有偶尔才用的长流程常驻在 CLAUDE.md；分发方式是 plugin 而不是「大家自己复制」。

---

## 常见错误

### 这里很多人会卡住

第一个，什么都写进 CLAUDE.md。必须的事它不保证，偶尔的事它一直占着上下文。

第二个，把 Skill 当成能执行动作的东西。要接外部系统，用 MCP。

第三个，团队共用配置靠复制粘贴。用 plugin，锁版本。

---

## 小结

### 今天带走三句话

一直要知道的放 CLAUDE.md 或规则文件；偶尔要会做的做成 Skill；每次必须发生的用 hook。

要隔离上下文用 subagent；要接外部系统用 MCP；常手动触发的做成 slash command。

全组一套，打包成 plugin，锁版本。

域 3 讲完了。明天开始最后一个域，评估。

---

## 小测

**Q1.** A team requires that a formatter runs after every file edit Claude Code makes. The instruction is in `CLAUDE.md`, but it is sometimes skipped. What should they use instead?

- A. A longer, more emphatic `CLAUDE.md`.
- B. A Skill describing how to format code.
- C. A hook that runs the formatter on the relevant event.
- D. A slash command the developer runs manually.

答案：C。解析：必须每次都发生的事用 hook 确定执行。CLAUDE.md 是说明，不保证每次照做；Skill 和 slash command 都依赖被触发。

**Q2.** A team has a detailed method for writing release notes that is used about once a month. Where should it live?

- A. In `CLAUDE.md`, so it is always loaded.
- B. In a hook.
- C. In organization-managed settings.
- D. In a Skill, loaded only when needed.

答案：D。解析：偶尔才用的一类任务做法，适合做成按需加载的 Skill；放进 CLAUDE.md 会每次都占上下文。

**Q3.** Twenty engineers need the same set of Skills, hooks, and MCP configuration, and updates should be reviewed. What is the best way to distribute it?

- A. Ask each engineer to copy the files manually.
- B. Put everything in each engineer's user-level `CLAUDE.md`.
- C. Email the files whenever they change.
- D. Package them as a versioned plugin and review upgrades.

答案：D。解析：把一整套扩展打包成 plugin 分发、指定版本、升级走评审，全组一次装好且保持一致。手工复制容易各自漂移。

---

## 今天配套的官方内容

1. **视频 · How skills compare to other Claude Code features**（Anthropic 官方 YouTube，全长 3:01）
   - 看哪段：全片
   - 为什么看：今天要在八样东西里选，先用它把最容易混的几样分开。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/IgNN4v0BJdU>，原视频：<https://www.youtube.com/watch?v=IgNN4v0BJdU>
   - 配套图文课：[Skills vs. other Claude Code features（Introduction to agent skills）](https://academy.claude.com/courses/introduction-to-agent-skills/skills-vs-other-claude-code-features)，官方标注 6 分钟

2. **视频 · Claude Code Plugins: Package a Setup and Ship It to Your Team**（Anthropic 官方 YouTube，全长 3:09）
   - 看哪段：全片
   - 为什么看：打包成 plugin 发给全队，三分钟看完整套流程。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/DJNaTOFIQPs>，原视频：<https://www.youtube.com/watch?v=DJNaTOFIQPs>
   - 配套图文课：[Plugins（Claude Code in action）](https://academy.claude.com/courses/claude-code-in-action/plugins)，官方标注 7 分钟
