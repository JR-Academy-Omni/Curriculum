# Day 24 · Claude Code：会话、权限模式、headless

- 域：3 Claude Code（8%）· Claude Code Operation
- 学完能做到：管好会话；按「够用里最小」选权限模式；在 CI 里用 headless 并配好允许清单、轮数和输出格式
- 小练习：在测试仓库里切 plan 模式看方案，再回默认模式执行；写一份 CI 里的 headless 配置清单
- 时长：约 15 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

今天进入域 3，Claude Code，8%。

如果你看过旧攻略，它可能告诉你这块才 3% 多，可以跳。新考纲翻了一倍还多。而且说实话，你天天在用 Claude Code，可能反而没仔细想过它的权限模式到底有几种、各自什么意思。今天我们把它当成一个工具认真看一遍。

### 今天做完你手里会有什么

一次 plan 模式和默认模式的对比体验。还有一份放进 CI 的 headless 配置清单。

---

## 讲解 · 在哪用，怎么管会话

### 同一个 agent，不同的地方

Claude Code 可以在终端、桌面应用、IDE 插件、网页、手机上用。核心是同一个 agent，区别在于它跑在哪、能碰到哪些文件。

### 会话的三个要点

可以继续上一次的会话，也可以恢复某一次历史会话。

上下文快满了，可以压缩；任务换了，就清空重开，别把不相关的历史带着走。这和第 16 天讲的是同一个道理。

项目的长期信息写进 CLAUDE.md，别指望它「记得上次说过」。

---

## 讲解 · 权限模式

### 六种

我一个个念。

default，第一次用到某类工具时问你。日常用。

acceptEdits，文件修改自动接受，其他的还是问。你信任它改文件，想少点确认。

plan，只读和分析，不改文件、不执行命令。先看方案再动手。

auto，由分类器判断操作安不安全，安全的自动执行。想少点确认，又不想完全放开。

dontAsk，没有预先允许的一律拒绝，不弹询问。没人值守、只允许白名单操作的时候用。

bypassPermissions，跳过所有权限检查。只应该在隔离的沙箱里用。

### 够用里最小

选的原则：够用里最小的。

题目出现「CI 里没人能点确认」，答案是预先配好允许的工具清单，用不询问的模式。不是直接跳过全部检查。这里很多人会卡住，觉得「反正 CI 是自动的，跳过检查最省事」。省事是省事，但流水线里的 Claude Code 一旦被一段恶意的提交说动，它能做任何事。

---

## 讲解 · Headless

### 不开界面跑

不开交互界面，直接传入提示运行，结果输出到标准输出，可以要求 JSON 或者流式 JSON 格式。用在脚本和 CI 里。

### 配套四件事

权限：允许哪些工具、哪些命令，事先写死，范围越小越好。

上限：最多跑几轮、最多花多少钱。

输出：机器可读的格式，方便流水线判断成功还是失败。

密钥：放在 CI 的密钥管理里，不写进仓库。昨天刚讲过。

---

## 课堂提问

### 你先想一想

团队想在每个 PR 上让 Claude Code 自动做一次代码审查，在 CI 里跑，没人值守。有人提议用 bypassPermissions，「省得卡住」。

你怎么配？

### 讲一讲

用 headless，配一个只读的允许清单：读文件、搜索、看 diff，不允许写文件、不允许执行任意命令。用不询问的模式，没在清单里的一律拒绝。设最大轮数，输出要 JSON，key 放 CI 的密钥管理。

bypassPermissions 只该用在隔离的沙箱里。PR 里的代码是别人写的，可能带着注入。

---

## 老师演示

### 我切一次 plan 模式

我在一个测试仓库里，让 Claude Code「把所有日期处理统一换成同一个工具函数」。

先切到 plan 模式。它读了十几个文件，给我一份方案：改哪七个文件、每个文件改什么、有两处它拿不准。它一个字都没改。

我看完方案，告诉它那两处怎么处理，然后切回默认模式，让它执行。第一次改文件的时候它问我，我同意了。

你看，plan 模式最大的价值，是让你在它动手之前看清它要干什么。大改动之前，先 plan。

然后我写 CI 的配置清单。五行：模式，不询问；允许的工具，只读三样；最大轮数，十；输出，JSON；密钥，从 CI 的密钥管理读。

---

## 动手

### 两件事

第一件，在一个测试仓库里，让 Claude Code 先在 plan 模式下分析一个改动，再切回默认模式执行。写一句两种模式的差别。

第二件，为你团队的一个自动化场景，写一份 headless 配置清单：权限模式、允许的工具、最大轮数、输出格式、密钥位置。

看到什么算做对？你亲眼看到 plan 模式没改任何文件；配置清单里没有 bypassPermissions，允许清单是够用里最小的。

---

## 常见错误

### 这里很多人会卡住

第一个，CI 里图省事用 bypassPermissions。

第二个，一个会话从早用到晚，什么任务都往里塞。任务换了就清空重开。

第三个，指望 Claude Code 记住上次说的规矩。写进 CLAUDE.md。

---

## 小结

### 今天带走三句话

会话可以继续、恢复、压缩、清空；长期信息写进 CLAUDE.md。

六种权限模式，选够用里最小的；bypassPermissions 只在隔离沙箱里用。

Headless 进 CI，配好四件事：权限、上限、输出格式、密钥。

明天讲 Claude Code 怎么扩展：Skill、hook、subagent、plugin，团队的重复流程该用哪一个。

---

## 小测

**Q1.** A team runs Claude Code in CI to review every pull request. Nobody is present to approve prompts. Which configuration fits best?

- A. Use `bypassPermissions` so the job never blocks.
- B. Use the default mode and let the job wait for approval.
- C. Give it full write access so it can fix issues directly.
- D. Use headless mode with a minimal read-only allowlist and a non-prompting mode that denies anything not pre-approved, plus a turn limit and JSON output.

答案：D。解析：CI 里没人点确认时，应预先配好最小的允许清单，用不询问的模式拒绝其他操作，并设轮数上限和机器可读的输出。bypassPermissions 只适合隔离的沙箱。

**Q2.** A developer wants Claude Code to analyze a large refactor and propose a plan without changing any files. Which mode fits?

- A. `acceptEdits`
- B. `plan`
- C. `bypassPermissions`
- D. `auto`

答案：B。解析：plan 模式只读和分析，不改文件、不执行命令，适合先看方案再动手。

**Q3.** A developer keeps one Claude Code session open all week for unrelated tasks, and it starts mixing up details between tasks. What is the best practice?

- A. Keep the session and repeat instructions more often.
- B. Clear the session and start fresh when the task changes, and put long-term project information in `CLAUDE.md`.
- C. Switch to `bypassPermissions`.
- D. Increase the model's effort level.

答案：B。解析：任务换了就清空重开，避免带着不相关的历史；需要长期保留的项目信息写进 CLAUDE.md。

---

## 今天配套的官方内容

1. **视频 · Claude Code Permission Modes: When to Run Hands-Off with Auto Mode**（Anthropic 官方 YouTube，全长 2:41）
   - 看哪段：全片
   - 为什么看：权限模式一个个讲，听完再按“够用里最小”去选。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/IS6larFJBK8>，原视频：<https://www.youtube.com/watch?v=IS6larFJBK8>
   - 配套图文课：[Permission modes（Claude Code in action）](https://academy.claude.com/courses/claude-code-in-action/permission-modes)，官方标注 5 分钟

2. **视频 · Automate Claude Code with Routines and Headless Mode**（Anthropic 官方 YouTube，全长 3:08）
   - 看哪段：全片
   - 为什么看：headless 和定时任务怎么用，三分钟。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/7u366zBuUTM>，原视频：<https://www.youtube.com/watch?v=7u366zBuUTM>
   - 配套图文课：[Scheduled tasks and headless（Claude Code in action）](https://academy.claude.com/courses/claude-code-in-action/routines-and-headless)，官方标注 7 分钟

3. **官方 工作流文件 · claude.yml**（anthropics/claude-code-action，MIT 许可，预留 10 分钟）
   - 看哪里：整份
   - 为什么看：真能用的 CI 配置，找一找权限和触发条件写在哪。
   - 放在哪：[`official/claude-code-action/claude.yml`](../official/claude-code-action/claude.yml)，原文件：<https://github.com/anthropics/claude-code-action/blob/1fc5034ff1e9c0c71974fbf7459e0f1b4e5f7ac2/examples/claude.yml>
