# Day 12 · CLAUDE.md 层级，和“这条要求到底放哪”

| 项 | 内容 |
|---|---|
| 所属阶段 | 第 11–15 天 · MCP 落地，配好 Claude Code |
| 考纲对应 | 3.1（CLAUDE.md 层级；偏好、禁令、每次必跑的要求放在哪） |
| 学完能做到 | 知道几层 CLAUDE.md 是拼接不是覆盖；会按“偏好 / 禁令 / 每次必跑”把要求放进 CLAUDE.md、权限规则或 hook |
| 今天的小练习 | 十条团队要求逐条分到 CLAUDE.md、权限规则、hook |
| 旁白 | 约 3,300 字，一个人讲 15 分钟左右 |
| 素材 | 本包 L08「第一层：CLAUDE.md 层级 vs settings.json」「第三层：一条要求到底放哪」 |

---

## 开场 · 开场

### welcome-01 · 接上昨天

你好，我是小飞老师。欢迎来到第十二天。

昨天我们收完了第二域。MCP 里一个 host 为每个 server 各建一个 client，一对一；团队共享的 MCP 配置，用 project scope 加 .mcp.json 加环境变量，密钥不进仓库；内置工具里，Grep 搜内容，Glob 找文件名，Edit 改局部，Write 写整份。

### welcome-02 · 今天进第三域

今天进第三域，Claude Code Configuration & Workflows，权重百分之二十，和第四域并列第二。我先给你一个提醒：这一域，失分率特别高。原因很具体：网上很多二手教程，把配置的层级讲成“更具体的覆盖更宽的”，而官方文档明确否认了这套说法。你要是凭直觉答，会成片踩坑。

今天只抓一个主题：CLAUDE.md 到底怎么叠加的，还有一条要求到底该放在哪。

### welcome-03 · 今天下课你手里有什么

今天下课，你会有一套三分法，偏好、禁令、每次必跑，各放哪里。你拿着这个，十条里面能分对八九条。

## 讲解 · CLAUDE.md 的层级

### idea-01 · 四个位置

CLAUDE.md 按范围从宽到窄，有四个位置。

组织级，叫 managed policy，由 IT 下发。macOS 在 /Library/Application Support/ClaudeCode/CLAUDE.md，Linux 在 /etc/claude-code/CLAUDE.md。

用户级，在 ~/.claude/CLAUDE.md，你个人的，跨所有项目，不进 git。

项目级，团队共享，随仓库走，放在项目根的 CLAUDE.md，或者 .claude 目录下的 CLAUDE.md。两个位置都合法。

本地级，叫 CLAUDE.local.md，个人在这个项目里的偏好，按惯例放进 .gitignore。

### idea-02 · 拼接，不是覆盖

这里是最大的考点陷阱。官方文档的原话大意是：所有找到的文件，会被拼接进上下文，而不是互相覆盖。

加载顺序是从文件系统的根，往工作目录的方向走，宽的先、窄的后；同一个目录里，CLAUDE.local.md 接在 CLAUDE.md 后面。但是，读得晚，不等于优先级高。官方说得很直白：如果两条规则互相矛盾，Claude 可能随便挑一条。没有谁赢谁输的规则。

所以别写互相矛盾的规则，指望“项目级覆盖用户级”。那个覆盖不存在。

### idea-03 · 它是引导，不是强制

再深一层。CLAUDE.md 是作为用户消息的形式交给模型的，不是放进 system prompt。官方明说，不保证严格遵守。所以它天生就是软约束。

举个典型的场景。团队做双语客服机器人，规则是“回复必须中英双语”。小林的 Claude 总是只回英文，别的同事都正常。排查下来，根因几乎永远是同一个：那条规则被写在了小林自己的 ~/.claude/CLAUDE.md 里，用户级，不进 git。队友 clone 仓库，根本拿不到。修法是把规则从用户级，挪到项目级的 CLAUDE.md。

## 讲解 · 一条要求，放哪

### read-01 · 引导和强制是两层

分层的总纲，一句话：CLAUDE.md 是引导，settings 和 hook 是强制。

官方有一句判据式的话：settings 里的规则，由客户端强制执行，不管 Claude 怎么想；CLAUDE.md 只塑造行为，不是强制层。

settings.json 的作用域，和 CLAUDE.md 相反，是有严格优先级的。从高到低：managed，也就是企业托管；命令行；local，也就是 .claude/settings.local.json；project，也就是 .claude/settings.json；user，也就是 ~/.claude/settings.json。权限相关的字段在 permissions 对象下面：allow、deny、ask、defaultMode 和 additionalDirectories。有个细节：权限规则是跨作用域合并的，不是简单覆盖。所以某一层加了 deny，别的层删不掉。

### read-02 · 三分法

考纲 3.1 加的新考点，就是在 CLAUDE.md、权限规则和 hook 三者之间选。判据看这条要求是什么性质，我给你三类。

第一类，偏好：最好这样，偶尔没做到也能接受。放 CLAUDE.md。比如变量名用驼峰，提交信息写中文。

第二类，禁令：这个动作不许发生。放 settings 的 permissions.deny。比如不许读 .env，不许 git push。

第三类，每次必跑：到了某个时点，一定要执行。放 hook。比如改完文件自动格式化，提交前跑 lint。

读题的时候，先把这条要求翻译成这三类之一，答案基本就出来了。

### read-03 · 一个例外：要看内容才能判断的禁令

有一种禁令比较狡猾：“可以提交，但暂存区里有密钥就不行。”这类要看内容才能判断。权限规则看不到文件的内容，它只认工具和路径。这时改用 PreToolUse hook 去检查，命中了就 exit 2，把这次调用拦下来。

还记得 hook 的退出码吗？exit 2 才会阻断。exit 1 是非阻断错误，命令照跑。你写 exit 1 想拦，是拦不住的。

### read-04 · 两个容易混的小工具

还有两个容易混的东西。/memory 这条命令，只是列出这个会话已经加载了哪些 CLAUDE.md 和规则文件，是诊断用的，它不触发加载，也不强制执行。@path 导入，比如在 CLAUDE.md 里写一个指向某个文档的路径，能把一份 CLAUDE.md 拆成多个文件，但它是在启动时原地加载的，拆文件并不省上下文。想省 token，用的是下一天要讲的 .claude/rules 目录。

## 课堂提问 · 考考你

### check-01 · 两道快问

停一下，考你两句。

第一句：项目的 CLAUDE.md 和用户的 ~/.claude/CLAUDE.md 里，有两条互相矛盾的规则，哪个会赢？

想好了吗？没有谁赢。它们是拼接进上下文的，冲突的时候，Claude 可能随便挑一条。

第二句：“永远不许读 .env”，放 CLAUDE.md 还是放权限规则？

权限规则，permissions.deny 里加一条 Read(./.env)。禁令要由客户端强制，不能只靠引导。

## 老师演示 · 双语客服团队的七条要求

### demo-01 · 逐条分

我来演示，用一个双语客服机器人的团队，给七条要求分类。

第一条，项目用 TypeScript，函数用驼峰，提交信息写中文。这是偏好，常驻事实，放项目级的 CLAUDE.md。

第二条，永远不许读客户的个人信息目录。这是禁令。放 permissions.deny，写一条 Read 加那个目录的路径。

第三条，不许 git push。也是禁令，也是 deny。

第四条，每次改完代码，必须自动跑格式化。这是每次必跑，到了固定的时点，用 hook，PostToolUse 触发。

第五条，提交前必须跑 lint。每次必跑，hook。

### demo-02 · 两个难一点的

第六条，澳洲本地化的约定，比如金额含不含 GST、财年从七月一号算起。这些是每个会话都要的常驻事实，放项目级 CLAUDE.md。

第七条，“可以提交，但暂存区里有密钥就不行”。这是禁令，但要看内容。权限规则看不到内容，所以用 PreToolUse hook，检查暂存区，命中就 exit 2。

你看，七条下来，一条一条问自己：这是偏好、禁令，还是每次必跑？答案就出来了。再多一个小判断：要是它是“个人偏好，只有我自己要”，放用户级或者 CLAUDE.local.md；要全队一致，放项目级。

## 你来做 · 你来做

### practice-01 · 第一件：十条要求分类

现在轮到你。第一件事，下面十条要求，各分到 CLAUDE.md、权限规则、hook 三者之一，写一句理由。一，测试文件要写在被测文件旁边。二，不许运行 rm -rf。三，每次保存文件后自动跑格式化。四，回复先给结论再讲原因。五，不许读 secrets 目录。六，每次提交前必须跑单元测试。七，错误日志里不许出现客户邮箱。八，文档用中文写。九，不许修改 production 配置文件。十，合并之前必须通过类型检查。

提示一下，第七条要看内容才能判断，想想用哪个。第二条和第九条都是禁令，第三、六、十条都是到某个时点必跑。

### practice-02 · 第二件：挑一条规则找位置

第二件事，找一条你们团队现在写在 CLAUDE.md 里、但其实是“不许发生”的规则，把它挪到该在的位置，写下你打算怎么挪。

## 常见错误 · 这里很多人会卡住

### verify-01 · 三个常见的坑

说三个坑。

第一个，把“更具体的覆盖更宽的”当成事实。CLAUDE.md 的几层是拼接，不是覆盖，冲突的时候没有胜负规则。

第二个，用 CLAUDE.md 写禁令。“不许读 .env”写得再大声，它也只是引导。要硬拦，用 permissions.deny 或者 hook。

第三个，hook 里用 exit 1 去拦。只有 exit 2 才阻断，exit 1 是非阻断错误，动作照做。

## 小结与小测 · 小结与小测

### wrap-01 · 今天就记三句

今天记三句话。一，几层 CLAUDE.md 是拼接，不是覆盖，冲突时没有胜负规则，它是引导，不是强制。二，偏好放 CLAUDE.md，禁令放 permissions.deny，每次必跑放 hook。三，要看内容才能判断的禁令，用 PreToolUse hook，命中就 exit 2。

明天我们继续第三域：自定义命令、skill，还有按路径生效的规则。尤其是那个“测试文件散在几十个目录”的场景，很爱考。明天见。

### 小测（5 题）

> 匠人自己出的题，不是官方题。题干和选项是英文，解析是中文。

**1.** A project CLAUDE.md says "reply in both English and Chinese", while a teammate's ~/.claude/CLAUDE.md says "reply in English only". What happens?

- A. The project file always wins because it is more specific.
- B. The user file always wins because it is loaded last.
- C. Claude Code reports an error and refuses to start.
- D. Both are loaded into context; when they conflict, Claude may follow either one, so the rules should not contradict each other.

答案：D。所有找到的 CLAUDE.md 都是拼接进上下文，不是覆盖，冲突时没有胜负规则。A、B 都假设有优先级；C 没有这种行为。

**2.** Only one teammate's Claude Code replies bilingually as the team requires; everyone else gets English-only replies, although all of them cloned the same repository. What is the most likely cause?

- A. The bilingual rule lives in the first developer's ~/.claude/CLAUDE.md, so teammates who clone the repository never receive it.
- B. The bilingual rule lives only in the project CLAUDE.md.
- C. The first developer's settings.json has a deny rule.
- D. The first developer's hook script exits with code 0.

答案：A。只有一个人的机器表现不同，典型根因是规则被写在某个人自己的用户级 CLAUDE.md 里，别人拿不到，需要把它挪到项目级。B 的规则在项目里，所有人都会拿到；C、D 与回复语言无关。

**3.** The team requires that Claude can never run git push. Which placement is the most reliable?

- A. A sentence in the project CLAUDE.md saying "never run git push".
- B. A reminder at the top of every prompt typed by developers.
- C. An entry in permissions.deny in the project settings.
- D. A note in ~/.claude/CLAUDE.md on each machine.

答案：C。禁令要由客户端强制，放在 permissions.deny。A、B、D 都是引导，模型可能不遵守。

**4.** A team wants a formatter to run automatically after every file edit that Claude makes, without relying on Claude to remember. Which mechanism fits?

- A. A line in CLAUDE.md asking Claude to format files.
- B. A PostToolUse hook that runs the formatter.
- C. A permissions.allow rule for the formatter command.
- D. A skill with disable-model-invocation set to true.

答案：B。“到了某个时点一定要执行”属于每次必跑，用 hook，改完文件后触发 PostToolUse。A 是引导；C 只是免提示放行，不会触发执行；D 的 skill 要有人去调用。

**5.** The rule is: "Committing is allowed, but never when the staged changes contain an API key." Permission rules only see tool names and paths. Which implementation fits?

- A. A permissions.deny rule for the git commit command.
- B. A CLAUDE.md note asking Claude to check for keys.
- C. A @path import of a security guide into CLAUDE.md.
- D. A PreToolUse hook that inspects the staged content and exits with code 2 when it finds a key.

答案：D。这种禁令要看内容才能判断，权限规则看不到内容，改用 PreToolUse hook，命中就 exit 2 阻断。A 会把所有提交都禁掉；B 是引导；C 只是把文件拆开加载，不强制。

---

## 今天配套的官方内容

1. **视频 · Writing a CLAUDE.md That Claude Actually Follows**（Anthropic 官方 YouTube，全长 2:40）
   - 看哪段：全片
   - 为什么看：先分清哪些规则适合放 CLAUDE.md，哪些是硬底线要换地方放。和今天的十条分类练习完全对得上。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/o9-NIQF9tNw>，原视频：<https://www.youtube.com/watch?v=o9-NIQF9tNw>
   - 配套图文课：[Writing a CLAUDE.md that Claude actually follows（Claude Code in action）](https://academy.claude.com/courses/claude-code-in-action/a-claude-md-that-follows)，官方标注 7 分钟

2. **官方文档 · [How Claude remembers your project](https://code.claude.com/docs/en/memory)**（Claude Code文档，预留 10 分钟）
   - 看哪里：「How CLAUDE.md files load」
   - 为什么看：几层文件怎么一起加载，这一节就是标准答案的来源。
   - 打开方式：点链接到官网看，免费
