# Day 13 · 自定义命令、skill 和按路径生效的规则

| 项 | 内容 |
|---|---|
| 所属阶段 | 第 11–15 天 · MCP 落地，配好 Claude Code |
| 考纲对应 | 3.2（自定义 slash command 与 skill）、3.3（按路径生效的规则） |
| 学完能做到 | 知道命令和 skill 的作用域与 frontmatter；会用 `.claude/rules/` 的路径规则管跨目录的文件约定 |
| 今天的小练习 | 为“所有测试文件”的约定写一条路径规则；把团队每周重复的一件事设计成 skill |
| 旁白 | 约 3,300 字，一个人讲 15 分钟左右 |
| 素材 | 本包 L08「第二层：slash commands 与 skills」「path-scoped rules」「SCENARIO：给匠人团队配一套可靠的 AI 工作流」 |

---

## 开场 · 开场

### welcome-01 · 接上昨天

你好，我是小飞老师。欢迎来到第十三天。

昨天我们讲了 CLAUDE.md 的层级，几层是拼接，不是覆盖，冲突的时候没有胜负规则；它是引导，不是强制。然后是三分法：偏好放 CLAUDE.md，禁令放 permissions.deny，每次必跑放 hook；要看内容才能判断的禁令，用 PreToolUse hook，命中就 exit 2。

### welcome-02 · 今天讲什么

今天讲配置里另外三样东西：自定义命令、skill，还有按路径生效的规则。它们解决的是同一类问题：CLAUDE.md 太宽了，什么都往里塞，常驻在上下文里烧 token，而且团队里的人要复用同一个工作流，不能每个人各写一份。

### welcome-03 · 今天下课你手里有什么

今天下课，你手里会有一条自己写的路径规则，和一个设计好的 skill。再有一句口诀，能帮你在“放哪”这类题里很快定位。

## 讲解 · 命令和 skill

### idea-01 · 命令和 skill 的关系

先说一个版本上的事。新版官方文档里有一句话，大意是：自定义命令已经合并进 skill 了。放在 .claude/commands/ 里的 deploy 文件，和放在 .claude/skills/deploy/ 下面的 SKILL 文件，都会创建同一个 /deploy 命令。旧的 commands 目录里的文件继续能用；同名的时候，skill 的形态优先。

skill 比旧的命令多三样东西：SKILL 文件旁边可以放辅助文件的目录；Claude 可以根据描述自动发现并调用它；还有一批 frontmatter 开关。

不过我要提醒你：“已经合并”是跟版本相关的说法，别拿它去赌单选题。考纲 v1.2 里，commands 和 skills 仍然是分开列的，考点写的是“项目级还是个人级”，没有考两者合没合并。所以你真正要稳稳拿住的，是下面这条。

### idea-02 · 作用域：project 和 personal

不管是 skill 还是旧的 command，作用域只有两级，新旧版本一致。

项目级：放在 .claude/skills/ 或者旧的 .claude/commands/，进 git，全队 clone 下来就有。

个人级：放在 ~/.claude/skills/ 或者 ~/.claude/commands/，只在你自己的机器上，不进 git。

场景题落点就在这儿。“要让全队 clone 之后，都能用同一个 /deploy”：不管你做成 skill 还是 command，都必须放项目级，并且提交进 git。放进 ~/.claude/，队友 clone 之后什么也拿不到。

### idea-03 · 几个常考的 frontmatter

skill 的 frontmatter 里，有几个字段常考，名字要记准。

description：Claude 靠它判断什么时候自动调用。

allowed-tools：这个 skill 活跃时，哪些工具不用再弹权限提示。注意，它不是“限制只能用这些工具”，只是预先批准，免得问你。

disallowed-tools：从可用的工具里，把这些去掉。

argument-hint：提示用户这个命令接什么参数。

disable-model-invocation，设成 true：只允许用户显式地敲 /名字 去调，禁止模型自己触发。像“部署到生产”这种有副作用的，适合这样设。

context，设成 fork：在一个分出去的 subagent 里跑，输出再多，也不会污染主对话。

内容里用 $ARGUMENTS 或者 $1，接收传进来的参数。

### idea-04 · skill 还是 CLAUDE.md

什么该做成 skill，什么该写进 CLAUDE.md？一句话：skill 是按需的任务型流程，正文只在调用的时候才加载，所以再长的参考资料，平时几乎不占上下文。CLAUDE.md 是每个会话都常驻的通用事实。

把任务流程塞进 CLAUDE.md，是反模式，每个会话都白白背着它。反过来，把每个会话都要的标准做成 skill，也是反模式，它不一定会被调到。

## 讲解 · 按路径生效的规则

### read-01 · 一个 root CLAUDE.md 和目录级都搞不定的场景

现在讲 3.3。先看一个场景。你们的 monorepo 里，.test.ts 文件散落在四十多个功能目录里。团队有一条约定：每个测试都要覆盖正常路径、边界情况和错误路径。这条约定，放哪里？

放 root 的 CLAUDE.md？每次会话都会加载，哪怕你这回只是在写 React 组件，测试约定也在烧 token。放每个功能目录各一份 CLAUDE.md？四十多份拷贝，改一条约定要改四十多处，一定会漂移，而且那个目录里的组件文件也会触发加载。放 skill？skill 是模型觉得相关、或者有人调用才加载，它保证不了“一碰到测试文件就生效”。

### read-02 · 正解：.claude/rules 加 paths

正解是 .claude/rules/ 目录下，放一个 Markdown 文件，在 YAML frontmatter 里写 paths，给一个 glob。比如 paths 下面写 “**/*.test.ts”，正文写测试约定。这个文件只在 Claude 读到匹配的文件时，才进上下文。四十多个目录里的测试文件，一个文件管完，改一次全生效，写组件的时候一个字也不占。

如果一个 rules 文件不写 paths，它就是无条件加载的，优先级和 .claude 下的 CLAUDE.md 相同。

所以决策口诀可以这么记：常驻事实，放 CLAUDE.md；跨目录的某一类文件的约定，放路径规则；按需的任务流程，放 skill；必须发生在某个时点、或者必须硬拦的，放 hook 或 settings。

## 课堂提问 · 考考你

### check-01 · 两道快问

停一下，考你两句。

第一句：要全队 clone 之后就能用同一个 /deploy，放 ~/.claude/skills/ 行不行？

想好了吗？不行。那是个人级，只在你自己的机器上。要放项目级，并提交进 git。

第二句：skill 的 allowed-tools，是限制只能用这些工具吗？

不是。它是预先批准，让这些工具在 skill 活跃时不用再弹权限提示。想把工具去掉，用的是 disallowed-tools。

## 老师演示 · 一条路径规则，一个 skill

### demo-01 · 写路径规则

我来演示。先写一条路径规则。场景还是那四十多个目录里的测试文件。

我在 .claude/rules/ 下新建一个 testing 的 Markdown 文件。顶上是 frontmatter，paths 里写一个 glob，所有 .test.ts 结尾的文件。正文很短：每个测试至少覆盖正常路径、一个边界情况、一个错误路径。就这样。

写完我会想：如果我现在去改一个 React 组件，这个规则会加载吗？不会，因为没有匹配的文件被读到。如果我去改一个测试文件呢？会。这就是我要的效果。

### demo-02 · 设计一个 skill

再设计一个 skill。团队每周都要做一件重复的事：整理一周的客服工单，按类别汇总，给运营写一份周报。

我会这么设计。放在项目级的 .claude/skills/ 下，进 git，全队都能用。description 写清楚“整理本周客服工单并生成周报，当用户提到周报或工单汇总时使用”。因为它会往主对话里灌一大堆工单明细，我会设 context 为 fork，放到分出去的 subagent 里跑，主对话只收到最后的周报。要接受一个“周数”参数，我写 argument-hint，正文里用 $ARGUMENTS 接。这个流程不会有危险副作用，所以不需要 disable-model-invocation。

这样，流程平时不占上下文，需要的时候一句话调出来，全队用的是同一份。

## 你来做 · 你来做

### practice-01 · 第一件：写一条路径规则

现在轮到你。第一件事，为“所有测试文件”的约定，写一条路径规则。你要写出三样东西：文件放在哪个目录，paths 里的 glob 怎么写，正文写哪两三句约定。再加一句，它为什么比“放 root CLAUDE.md”和“每个目录一份”都好。

### practice-02 · 第二件：设计一个 skill

第二件事，把你团队每周都要重复做的一件事，设计成 skill。写下来：名字叫什么；放项目级还是个人级，为什么；description 怎么写；要不要设 disable-model-invocation，要不要设 context 为 fork，为什么；接什么参数。

## 常见错误 · 这里很多人会卡住

### verify-01 · 三个常见的坑

说三个坑。

第一个，把团队共享的命令或 skill 放在 ~/.claude/ 下面。自己用得好好的，队友 clone 之后什么都没有。共享就放项目级、进 git。

第二个，把 allowed-tools 理解成限制。它是预先批准免提示，不是白名单。要去掉工具，用 disallowed-tools。

第三个，一种文件散在很多目录的约定，用目录级 CLAUDE.md 到处复制，或者塞进 root CLAUDE.md。前者会漂移，后者烧 token。正解是一条带 paths 的规则。

## 小结与小测 · 小结与小测

### wrap-01 · 今天就记三句

今天记三句话。一，命令和 skill 的作用域是两级：项目级进 git，全队共享；个人级只在自己机器上。二，skill 是按需加载的任务流程，CLAUDE.md 是常驻事实；allowed-tools 是免提示，不是限制。三，跨目录的某一类文件的约定，用 .claude/rules 里带 paths 的规则。

明天继续第三域：什么时候先出计划再动手，什么时候直接改；还有改完不对的时候，怎么一轮一轮往下磨。明天见。

### 小测（5 题）

> 匠人自己出的题，不是官方题。题干和选项是英文，解析是中文。

**1.** A team wants every developer who clones the repository to have the same /release command. Where should the command or skill live?

- A. In ~/.claude/skills/release on one developer's machine.
- B. In .claude/skills/release/SKILL.md inside the repository, committed to git.
- C. In the local scope of the MCP configuration.
- D. In the first line of CLAUDE.local.md.

答案：B。要全队 clone 就有，必须放项目级并提交进 git。A 是个人级，别人拿不到；C 是 MCP 的配置，不是命令；D 的 CLAUDE.local.md 是个人偏好文件，按惯例不进 git。

**2.** A skill's frontmatter contains allowed-tools: Read, Grep. What does this field do?

- A. It prevents the skill from using any tool except Read and Grep.
- B. It removes Read and Grep from the tool pool.
- C. It lets Read and Grep run without a permission prompt while the skill is active.
- D. It forces Claude to call Read and Grep before anything else.

答案：C。allowed-tools 是预先批准，让这些工具在 skill 活跃时不再弹权限提示，不是限制。A 把它当成白名单；B 说的是 disallowed-tools；D 它没有强制调用的作用。

**3.** A skill runs a deployment and has side effects, so the team wants it to run only when a person types the command. Which frontmatter setting helps?

- A. disable-model-invocation: true
- B. context: fork
- C. argument-hint: production
- D. description: "Run only on request"

答案：A。disable-model-invocation 设为 true 后，只允许用户显式调用，禁止模型自动触发。B 是在分出去的 subagent 里运行；C 只是参数提示；D 只是文字描述，不构成开关。

**4.** In a monorepo, .test.ts files sit in more than 40 feature directories. The team wants the testing convention to load only when test files are worked on. Which option fits best?

- A. A copy of the convention in a CLAUDE.md in each feature directory.
- B. The convention in the root CLAUDE.md.
- C. A skill that Claude is expected to remember to call.
- D. A file in .claude/rules/ with paths: ["**/*.test.ts"] in its frontmatter.

答案：D。带 paths 的规则只在读到匹配文件时加载，一个文件管所有目录。A 要维护四十多份拷贝，容易漂移；B 常驻上下文，写组件时也在烧 token；C 不能保证碰到测试文件时就生效。

**5.** A rules file in .claude/rules/ has no paths field in its frontmatter. When is it loaded?

- A. Unconditionally, with the same priority as .claude/CLAUDE.md.
- B. Never, because rules files require paths.
- C. Only when the user types the file name.
- D. Only for files in the same directory as the rules file.

答案：A。没有 paths 的规则文件是无条件加载的，优先级和 .claude 下的 CLAUDE.md 相同。B、C、D 都不是它的行为。

---

## 今天配套的官方内容

1. **视频 · How skills compare to other Claude Code features**（Anthropic 官方 YouTube，全长 3:01）
   - 看哪段：全片
   - 为什么看：Skills、CLAUDE.md、subagent、hook、MCP 各管什么，三分钟帮你理清边界。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/IgNN4v0BJdU>，原视频：<https://www.youtube.com/watch?v=IgNN4v0BJdU>
   - 配套图文课：[Skills vs. other Claude Code features（Introduction to agent skills）](https://academy.claude.com/courses/introduction-to-agent-skills/skills-vs-other-claude-code-features)，官方标注 6 分钟

2. **官方文档 · [How Claude remembers your project](https://code.claude.com/docs/en/memory)**（Claude Code文档，预留 10 分钟）
   - 看哪里：「Organize rules with .claude/rules/」
   - 为什么看：写“所有测试文件”那条路径规则，照这里的格式来。
   - 打开方式：点链接到官网看，免费

3. **官方 Skill 文件 · skill-creator**（anthropics/skills，Apache-2.0 许可，预留 10 分钟）
   - 看哪里：整份
   - 为什么看：官方用来写 skill 的 skill。看它的 frontmatter 和描述怎么写，再动手设计你的那一个。
   - 放在哪：[`official/anthropics-skills/skills/skill-creator/SKILL.md`](../official/anthropics-skills/skills/skill-creator/SKILL.md)，原文件：<https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/skill-creator/SKILL.md>
