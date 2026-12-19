# Day 25 · 团队的重复活，交给谁

- 域：3 Claude Code（8%）· Claude Code Customization and Extension
- 学完能做到：在 CLAUDE.md、规则文件、Skill、slash command、subagent、hook、MCP server、plugin 之间按用途选，并知道怎么写、放在哪一层、怎么打包发给全组
- 小练习：列出团队五个重复流程，各选一种扩展方式并写一句理由
- 时长：约 24 分钟 · 讲课：小飞老师

---

## 开场

### 翻到底才找到那一行

三个月前，小组的 CLAUDE.md 只有二十行，一眼看得完。今天打开，四百多行，你要找的那条“金额一律用整数分”埋在最底下。Claude 每次开工都得读完这四百行，夹在中间的那一条，读到了也未必当回事。

这就像一本入职手册，前三页是公司历史，防火通道在哪儿，写在第四十页的脚注里。

今天给这些东西一个个找位置：CLAUDE.md、规则文件、Skill、slash command、subagent、hook、MCP、plugin，一共八样。分的时候只问一个问题：这件事是“一直要知道”，“偶尔要会做”，还是“每次必须发生”？下课你手里会有一张自己团队的配置表。

---

## 讲解 · 放哪里

### CLAUDE.md：只留一直要知道的

官方建议每个 CLAUDE.md 控制在两百行以内。太长会占更多上下文，Claude 照做的程度也会下降。构建命令、代码风格、目录约定、“永远不要做 X”这类规矩，留在这里；一份要走好几步的流程，或者只管一部分代码的规矩，就搬出去：流程做成 Skill，只管一处的写成带 paths 的规则文件。搬走的东西没有丢，Skill 的正文要用到才加载，平时只有一行简介挂在目录里。

### 规则文件：碰到了才背上

规则放在 `.claude/rules/` 下面，一个文件讲一个主题。文件开头可以写 paths，例如只匹配 `api/**/*.ts`，那么只有 Claude 用 Read、Write 或 Edit 碰到匹配的文件时，这份规则才加载。不写 paths 的规则，和 CLAUDE.md 一样，开工就加载。

```
---
paths:
  - "api/**/*.ts"
---
# API naming
- Plural nouns: /orders
- Money fields end in _cents
```

注意：规则文件加载进来以后仍然是说明，不是强制。

### CLAUDE.md 和 hook：靠记性，还是靠机制

Claude 把 CLAUDE.md 当上下文来读，它不是强制执行的配置，Claude 会尽量照做，却没有哪一行逻辑保证次次都做。hook 是在事件上固定触发的脚本，不由 Claude 决定。官方的原话：CLAUDE.md 里写“不要改 .env”只是请求，拦下编辑的 PreToolUse hook 才是强制。“一次都不能漏”“每次必须”，就是 hook 的信号。

### Skill：一个文件夹，一份说明

一个文件夹加一个 SKILL.md。文件夹的名字就是斜杠命令的名字。以“事故复盘”为例：

```
.claude/skills/incident-review/SKILL.md
---
name: incident-review
description: Writes a post-incident review.
  Use when asked for a postmortem.
---
# Steps
1. Read the incident timeline.
2. Fill in templates/review.md.
3. Run scripts/check_links.sh.
```

- frontmatter 里的字段都可以不写，官方只推荐写 description。name 不写就用文件夹名。
- description 决定它什么时候被想起来。Claude 平时只看得到名字和简介，拿你的话去对，对上了才翻开那一份。和工具描述是同一个道理，简介含糊就会翻错。关键用途写在前面，description 和 when_to_use 合计超过 1,536 个字符会被截掉。
- 正文是用到才加载的，加载以后一直留在对话里，所以要精简，官方建议 SKILL.md 控制在五百行以内。
- 脚本和模板放在同一个文件夹里。脚本是拿来执行的，不读进上下文，模板要用才打开。
- 加一行 `disable-model-invocation: true`，Claude 就不会自己调用它，简介也不进目录，只有你敲 `/incident-review` 才会运行。适合要自己决定时机的流程。

### slash command：现在是 Skill 的一种写法

内建命令（`/help`、`/compact`）多数直接执行一段固定的逻辑，不是 Skill。随 Claude Code 带来的 `/code-review` 这类，是交给 Claude 去办的提示，属于 bundled skill。你自己写的命令，官方说已经并进了 Skill：老的 `.claude/commands/deploy.md` 还能用，想带脚本和模板，就搬进 `.claude/skills/deploy/SKILL.md`，敲的仍然是 `/deploy`。两处同名时，Skill 赢。考纲里 slash command 单列着，认出它现在是 Skill 的一种写法就行。

### subagent：一个 markdown 文件

放在 `.claude/agents/` 下面，提交进仓库，同组都能用。

```
---
name: pr-reviewer
description: Reviews a pull request.
  Use after code changes.
tools: Read, Grep, Glob
model: sonnet
---
You review pull requests.
Read the diff and changed files.
Report only bugs and risks, with
the file and line.
```

name 和 description 必填，description 决定什么时候派活，写短一点（这些简介也占上下文）。tools 不写就继承全部。model 可以是 sonnet、opus、haiku 或 inherit。正文是它的 system prompt，它拿到的是这段话加上工作目录这类基本信息。什么时候值得：输出又多又不用留在主对话里、只想要结论、活儿自成一体。要来回商量，就留在主对话。

### hook：一份完整的格式化配置

hook 写在 settings 文件里。下面是官方的格式化例子（命令本来是一整行）：

```
{"hooks": {"PostToolUse": [{
  "matcher": "Edit|Write",
  "hooks": [{
    "type": "command",
    "command": "f=$(jq -r '.tool_input.file_path') && npx prettier --write --ignore-unknown \"$f\""
  }]
}]}}
```

- PostToolUse 在工具调用成功之后触发；想在动作之前拦下来，用 PreToolUse。
- matcher 是过滤器：`Edit|Write` 只在编辑和写入工具之后跑。不写 matcher，这个事件每发生一次都跑。
- 命令从标准输入拿到一段 JSON，jq 取出文件路径，交给 prettier。
- 放在项目的 `.claude/settings.json` 可以提交，全组共用；`~/.claude/settings.json` 只管你自己；`settings.local.json` 也只管你。
- `/hooks` 能看到它。成功时对话里什么也不显示。Claude 用 shell 命令改的文件，Edit 和 Write 这个 matcher 抓不到。

### 放哪一层，同名谁赢

三层：个人 `~/.claude`，项目 `.claude`（提交进仓库），企业下发（管理员的托管设置）。

- CLAUDE.md 和 hook：几层都生效。CLAUDE.md 互相冲突时 Claude 可能听任何一份，别让它们矛盾。
- Skill 同名只有一个生效：企业 > 个人 > 项目。plugin 里的 Skill 带插件名前缀，可以和别的共存。
- subagent 同名只有一个生效：企业 > 项目 > 个人，和 Skill 的顺序不同。
- MCP 服务器同名只有一个生效：企业部署的最大，然后是你在本项目里自己加的，再是项目共享的，最后是你给所有项目加的。

### plugin：打成一个箱子

plugin 是一个目录，里面按约定的位置放着 Skill、subagent、hook、MCP 配置：

```
backend-kit/
├── .claude-plugin/plugin.json
├── skills/incident-review/SKILL.md
├── agents/pr-reviewer.md
├── hooks/hooks.json
└── .mcp.json
```

plugin.json 写名字，可以加版本号和说明。名字要当成永久的，别人是按“名字加 marketplace 名”来装和配置的，改了名就是另一个插件。装进来的 Skill 带插件名前缀，比如 `/backend-kit:incident-review`。plugin 里的 subagent 为了安全，不支持 hooks、mcpServers、permissionMode 三个字段。一个启用的 plugin 每个会话都会带上它的简介，MCP 服务器随会话运行，所以别塞用不上的东西。

### marketplace：一份目录，不是商店

marketplace 是一个仓库或目录，里面有 `.claude-plugin/marketplace.json`，列出有哪些 plugin、去哪里取。能克隆这个仓库的人才装得到，私有仓库就是私有的 marketplace。

1. `claude plugin marketplace add 仓库`：把目录加进来，加一次就够。
2. `claude plugin install backend-kit@marketplace名`：装 plugin（会话里用 `/plugin install` 也行）。
3. 范围：user 只管你自己；project 写进项目的 `.claude/settings.json`，提交以后全组启用，不过每位同事还要在自己电脑上装一次。

### 版本和更新

设了 version 却不改版本号，同事运行 `claude plugin update` 只会看到“已经是最新版本”，手里还是旧的。要么每次发布都递增版本号，要么干脆不写 version，让 git 提交编号当版本。

自己的 marketplace 自动更新默认是关的，别人要运行 `claude plugin update` 才会换，升级因此成了一个可以放在评审之后的明确动作。想固定在评审过的版本，加 marketplace 时在后面写标签，比如 `your-org/plugins#v1.2.0`。出了问题，先用 `claude plugin disable` 停用止血，再发一个更高的版本号把内容改回去。

### 装别人的之前，先读一遍

plugin 能带 hook、MCP 服务器和脚本，装上以后它做的事都是以你的身份去做的。装的时候详情页的 Will install 一栏会列出它带的组件，有 hook 或服务器的值得点进文件看一眼：hooks.json 里有没有把文件往外发的命令，.mcp.json 里有没有不认识的外部地址。管理员还可以在托管设置里给 marketplace 设允许清单。

---

## 课堂提问

### 改 migrations 之前

你们组有个约定：任何改到 migrations 目录的提交，都要先跑一遍数据库迁移的检查脚本，一次都不能漏。现在这条写在 CLAUDE.md 里，上个月漏了两次。怎么改？

### 讲一讲

改成 hook。在改文件的事件上挂 PreToolUse hook，先跑检查，不通过就拦下。“一次都不能漏”就是 hook 的信号：说明管偏好，hook 管必须。

---

## 考试风格的一道题

材料：团队把共用的 review Skill 放在仓库的 `.claude/skills/review/`，提交了，可大家跑出来的评审格式不一样；两位工程师在自己的 `~/.claude/skills/` 下也有一份同名的 review。最好的改法是？

- 把团队版本搬进 plugin，指望盖过个人的：不对。plugin 的 Skill 带前缀，和个人的并存，谁也盖不住谁。
- 给团队版本加 `disable-model-invocation: true`：不对。它管 Claude 能不能自己调用，不管同名时谁赢。
- 请两位工程师删掉或改名个人的 review：对。同名时个人的盖过项目的，重名拿掉，团队版才轮到。
- 改回老的 commands 文件：不对。同名时 Skill 赢过 commands 文件，个人的 Skill 还在。

---

## 老师演示

### 给后端小组配一套

六人后端小组，六件重复的活：

1. 代码风格和目录约定：项目的 CLAUDE.md。每次干活都要知道。
2. 只管 api 目录的接口命名：规则文件加 paths，碰到 api 下的文件才加载。
3. 按模板写事故复盘：Skill。一年写不了几回，写的时候才拿出来。
4. 提交前必须跑 lint：hook。必须每次。
5. review 一个 PR 要读几十个文件：subagent。它在自己的上下文里读，只带回结论。
6. 查工单：MCP 服务器。想教它怎么用得顺手，再配一个 Skill。

CLAUDE.md 和规则文件跟着仓库走；Skill、hook、subagent 和 MCP 配置打成 plugin，盖上版本号，新同事装一次，就和全组一样了。

---

## 动手

### 配你团队的一套

列出你团队五个重复的流程。每个选一种扩展方式，写一句理由。理由要用上今天的判断：一直要知道、偶尔要会做、每次必须发生、要隔离上下文、要接外部系统、要全组统一。最后写一句：这套东西怎么分发给全组。

看到什么算做对？没有“必须每次”的事被写进 CLAUDE.md；没有偶尔才用的长流程常驻在 CLAUDE.md；分发方式是 plugin 而不是“大家自己复制”，并且知道每次发布要加版本号。

### 盖住图，凭记忆放

六件活的位置图盖住，一件一件出来，你凭记忆放回去。放错了，会告诉你这是哪一个常见的坑。

---

## 小结

留在 CLAUDE.md 里的，就剩那几十行，整数分在最上面，一眼就看得到。必须每次的搬去 hook，偶尔才用的搬去 Skill，只管一处的写成带 paths 的规则，读很多文件的派给 subagent，要接外面系统的接 MCP。全组一套的打成 plugin，设了版本号，每次发布都要加。

域 3 讲完了。明天开始最后一个域，评估。

---

## 小测

**Q1.** A team follows a detailed twelve-step process to write release notes, about once a month. Where is the best place for that process?

- A. In CLAUDE.md, so that Claude reads all twelve steps at the start of every session.
- B. In a Skill, so it loads only when release notes come up.
- C. In a hook that fires after every file edit in the project.
- D. In a subagent that stays active in the background all day.

答案：B。解析：一个月才用一次的做法，适合按需加载的 Skill。放进 CLAUDE.md 会每次开工都占着上下文。

**Q2.** A team has naming rules that apply only to files under the api/ directory. How can they keep those rules out of the context when Claude works elsewhere?

- A. Put them at the top of the project CLAUDE.md so that they are always seen.
- B. Create a Skill and ask each developer to run it by hand before editing.
- C. Write a rules file with a paths pattern that matches api/ files.
- D. Add a hook that renames every file after Claude saves it.

答案：C。解析：规则文件可以用 paths 限定只对某些文件生效，碰到 api/ 才加载。

**Q3.** A maintainer fixes a bug in a plugin that the team installs from its own marketplace. The plugin.json still says version 1.0.0, and teammates who update keep the old behavior. What should the maintainer do?

- A. Ask everyone to reinstall the plugin under a new name so that it counts as a fresh install.
- B. Move the fixed hook into each repository's CLAUDE.md instead.
- C. Remove the marketplace and add it back under a different name.
- D. Raise the version in plugin.json and push again.

答案：D。解析：改了内容却没改版本号，更新命令会说已经是最新版。每次发布都加版本号，同事才收得到；也可以干脆不写 version，让提交编号当版本。

**Q4.** Reviewing a pull request means reading dozens of files, and the notes flood the main conversation. What keeps the main session clean?

- A. Hand the review to a subagent that returns only its findings.
- B. Move the review steps into CLAUDE.md so that they are always loaded.
- C. Attach an MCP server that stores the file contents somewhere else.
- D. Turn the review into a hook that runs after every edit.

答案：A。解析：subagent 有自己的上下文，读文件的过程留在里面，只把结果带回主对话。

**Q5.** Developers keep copying ticket details by hand from a web-based tracker into the chat. What should the team add so that Claude can read the tracker directly?

- A. A longer section in CLAUDE.md that describes what the tracker looks like.
- B. A Skill that explains how the ticket fields are laid out.
- C. A subagent whose name matches the tracker.
- D. An MCP server that connects Claude Code to the tracker.

答案：D。解析：要读 Claude 看不见的外部系统，就接 MCP。说明和 Skill 只是文字，数据还得靠人去抄。

---

## 今天配套的官方内容

### 推荐观看（选看，不看也能完成今天的内容）

- **How skills compare to other Claude Code features**（Anthropic 官方 YouTube，全长 3:01）
  - 为什么值得看：八样东西里最容易混的就那几样，这三分钟专门讲它们的区别。
  - 原视频：<https://www.youtube.com/watch?v=IgNN4v0BJdU>
  - 配套图文课：[Skills vs. other Claude Code features（Introduction to agent skills）](https://academy.claude.com/courses/introduction-to-agent-skills/skills-vs-other-claude-code-features)，官方标注 6 分钟

- **Claude Code Plugins: Package a Setup and Ship It to Your Team**（Anthropic 官方 YouTube，全长 3:09）
  - 为什么值得看：打包成 plugin 发给全队，三分钟看完整套流程。
  - 原视频：<https://www.youtube.com/watch?v=DJNaTOFIQPs>
  - 配套图文课：[Plugins（Claude Code in action）](https://academy.claude.com/courses/claude-code-in-action/plugins)，官方标注 7 分钟
