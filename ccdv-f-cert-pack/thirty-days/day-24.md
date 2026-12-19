# Day 24 · Claude Code：会话、权限模式、规则和 headless

- 域：3 Claude Code（8%）· Claude Code Operation
- 学完能做到：说清同一个 agent 在终端、IDE、桌面、网页、手机上的差别；管好会话并查清规矩有没有被读到；按「够用里最小」选权限模式并写 allow、ask、deny 规则；在 CI 里用 headless，配好允许清单、轮数、花费上限和 JSON 输出
- 小练习：在测试仓库里切 plan 模式看方案，再回默认模式执行；写一份 CI 里的 headless 配置清单
- 时长：约 24 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

今天进入域 3，Claude Code，8%。

如果你看过旧攻略，它可能告诉你这块才 3% 多，可以跳。新考纲翻了一倍还多。而且你天天在用，反而可能没仔细想过：权限模式到底有几种，各自放行什么，没人在场的时候又该怎么配。

先想象一个下午：你让它把仓库里所有处理日期的地方换成同一个函数，它改一个文件问你一次，你点一次 yes。点到第八次，它要把网上下载的脚本直接交给 bash，你还是点了。哪几次你其实没细看？确认框一多，这道关就成了摆设。

### 今天做完你手里会有什么

三个场合，各配一条命令：先看方案、没人值守审 PR、隔离容器。还有一份放进 CI 的 headless 配置清单。

---

## 讲解 · 在哪用，怎么管会话

### 同一个 agent，不同的地方

Claude Code 可以在终端、IDE 插件、桌面应用、网页、手机上用。核心是同一个 agent，区别在三样：跑在谁的机器上，能碰到哪些文件，配置从哪里来。

终端、IDE 插件、桌面应用的本地会话，都跑在你自己的电脑上，读同一批设置文件。网页和手机上开的云端会话，跑在云端环境里，拿到的是仓库的一份全新克隆，只有提交进仓库的东西它才看得见。手机也可以遥控你自己电脑上的会话（Remote Control），那时会话仍然跑在你的电脑上。

所以「本地好好的，网页版不行」常见两个原因：放行规则写在 `~/.claude/settings.json`，云端不读它，要写进仓库里提交的 `.claude/settings.json`；个人 skill 放在 `~/.claude/skills`，云端也不读，要放进仓库的 `.claude/skills`。

### 会话的四个按键

`claude --continue` 接上当前目录里最近的一次会话。`claude --resume` 打开选择器，起过名字的会话可以直接 `claude --resume 名字`；起名用 `-n` 或会话里的 `/rename`。

上下文快满了但前面的结论还要用，`/compact` 把历史换成摘要，后面可以写一句话说明多留什么。任务换了，`/clear` 清空重开，旧会话没有丢，用 `/resume` 能找回来。

每次都要守的规矩写进 CLAUDE.md，别指望它「记得上次说过」。`/compact` 以后 Claude 会重新从磁盘读项目根目录的 CLAUDE.md，只在对话里说过的话压缩后可能就没了。

### 它没照做，先查什么

CLAUDE.md 的分层第 12 天讲过：个人的、项目的、本地的、公司统一下发的，几份都会读进来，拼在一起，不是谁覆盖谁。它是上下文，Claude 会尽量照着办，但不是强制执行的配置。

没照做时先敲 `/context all`，看 Memory files 里有没有这份文件；没有，Claude 就看不到它。子目录里的 CLAUDE.md 不在清单里是正常的，要等 Claude 读到那个目录的文件才加载。`/memory` 列出所有记忆文件，选一个就能编辑。加载了还不听，多半是写得含糊或两份文件互相矛盾。每次提交前必须跑的检查，不要靠 CLAUDE.md，写成 hook。

命令总被拦或总被问：看 `/permissions`，它列出当前生效的规则，auto 拦下的动作在 Recently blocked 那一页；`/status` 的 Setting sources 告诉你设置从哪几个文件来。

---

## 讲解 · 权限模式

### 六种

`default`，界面上叫 Manual。读工作目录里的文件直接放行，改文件、跑命令大多先问你。适合陌生代码、敏感操作。

`acceptEdits`：工作目录里的文件编辑，以及 mkdir、touch、mv、cp、sed 这类常见文件命令自动放行。跑 npm test 这类别的命令、受保护路径（`.git`、`.claude` 等）仍要问。适合你盯着、事后用 git diff 看。

`plan`：先研究，再给方案。批准前，通过文件工具改文件一般会被拦；但 plan 不等于只读，它跑的 shell 命令本身可以改文件，auto 可用时由分类器检查，不可用就问你。方案出来后可以选：批准并用 auto、批准但手动确认每处改动、继续规划。

`auto`：分类器审查每个动作，安全的放行，可疑的拦下。默认放行：工作目录里的操作、lock 文件里已有的依赖、读 `.env` 发给对应 API、推到你正在干活的仓库。默认拦下：下载后直接执行的脚本、force push、`git reset --hard` 这类丢弃未提交改动的命令、给别的组织的仓库提 PR。同一类动作连续被拦 3 次或累计 20 次，auto 暂停，回到询问；被拦的动作可在 `/permissions` 的 Recently blocked 里批准。官方的提醒：auto 减少提示，不保证安全。终端和 VS Code 里新开的交互会话默认就是 auto（Claude Code 2.1.283 起），但 `claude -p` 不是，没指定模式时它从 Manual 起步。

`dontAsk`：凡是要询问的一律拒绝。读文件、你写进允许清单的工具照常放行；内置的提问工具也被拒。它不在 Shift+Tab 的循环里，要用 `--permission-mode dontAsk`；云端会话忽略设置文件里的它。适合没人值守的 CI。

`bypassPermissions`：几乎所有确认和安全检查都关了，包括对受保护路径的写入。只应该用在没有网络的隔离容器或虚拟机里。必须在启动时就开启，用 `--permission-mode bypassPermissions` 或 `--dangerously-skip-permissions`；云端会话不认设置文件里的它；Linux 和 macOS 上不能用 root 或 sudo 启动。

### 规则：allow、ask、deny

模式是底色，规则写在 settings.json 的 `permissions` 里：allow 直接放行，ask 一定要问，deny 一定不许。deny 先于 ask，ask 先于 allow。写法例子：`Bash(npm test)` 只放行这一条命令；`Read(./.env)` 写在 deny 里，禁止读 `.env`；`Edit(./src/**)` 预先批准改 src 底下的文件。

deny 规则在每一种模式里都生效，包括 bypass；allow 规则在 bypass 下没有作用。dontAsk 下没匹配任何规则的请求直接拒绝；default 下会询问。真不能碰的东西写 deny，别指望靠选对模式。

### 够用里最小

选的原则：够用里最小的。陌生仓库要大改，plan；自己盯着改一批文件，acceptEdits；在电脑前跑长任务又信得过大方向，auto；CI 里没人，dontAsk；没有网络的一次性容器，bypass。

题目出现「CI 里没人能点确认」，答案是预先配好允许清单，用 dontAsk。不是直接跳过全部检查。流水线里的 Claude Code 一旦被一段恶意提交说动，它能做任何事。

---

## 讲解 · Headless 和 CI

### claude -p

`-p` 不开交互界面，拿到提示就干活，结果打到标准输出然后退出。内容用管道喂进去（管道上限 10MB）：`cat build-error.txt | claude -p "explain the cause" > output.txt`。退出码 0 成功，非零失败；但有些失败（比如没登录）会把原因当结果打在标准输出上，脚本不能只看退出码。没指定权限模式时，`-p` 从 Manual 起步，需要批准的动作直接被拒绝。

### 一条 CI 命令的五样配置

`--permission-mode dontAsk`：规矩定死。`--allowedTools "Bash(npm test)"`：只多放开一条命令，读文件本来就不用批。`--max-turns 10`：轮数上限，默认没有。`--max-budget-usd`：花费上限，按客户端估算，可能略微超过，留点余量。`--output-format json`：机器可读。

### 读 JSON 判成败

不要在文字里搜 DONE 这样的词。json 里：`result` 是文字答案，`is_error` 先判它，`total_cost_usd` 是花费估算，`session_id` 用来 `--resume` 接着聊。API 报错（登录失败、限流）时 `is_error` 是 true，而 `subtype` 仍然是 `success`，所以别用 subtype 判成败。要边跑边看用 `stream-json`（加 `--verbose`），找 type 为 result 的那一行。

`--bare` 跳过 hooks、MCP、CLAUDE.md 等自动加载，启动更快，官方建议脚本里使用；它不走订阅登录，要设 `ANTHROPIC_API_KEY`。

### 放进 CI

官方的 GitHub Action 是 `anthropics/claude-code-action`。权限只给 `contents: read`、`pull-requests: read`（默认认证还需要 `id-token: write`）；key 放在 secrets，绝不提交进仓库；PR 里的代码来自外面的人，当作不可信的，只给只读工具、用 dontAsk；公开仓库里 fork 来的 PR 默认拿不到 secrets；用 `--max-turns` 和 workflow 超时防止转个没完。

---

## 课堂提问

### 你先想一想

团队想在每个 PR 上让 Claude Code 自动做一次代码审查，在 CI 里跑，没人值守，PR 来自团队外的人。有人提议用 bypassPermissions，「省得卡住」。你怎么配？

### 讲一讲

用 headless，dontAsk，配只读的允许清单，设最大轮数，输出 JSON，key 放 CI 的密钥管理。bypassPermissions 只该用在隔离的容器里。PR 里的代码是别人写的，可能夹着想说服它的话。

---

## 老师演示

### 切一次 plan 模式

让 Claude Code「把所有日期处理统一换成同一个工具函数」。先切到 plan，它读文件、跑只看不改的命令，给出方案：改七个文件，有两处拿不准。这时工作区没有任何改动。回答那两处并批准方案，它才退出 plan 开始改。改完用 git diff 看一遍。

大改动之前，先 plan。

---

## 动手

### 两件事

第一件，在一个测试仓库里，让 Claude Code 先在 plan 模式下分析一个改动，再批准执行。写一句 plan 和 default 的差别。

第二件，为你团队的一个自动化场景，写一份 headless 配置清单：场景、权限模式、允许的工具、轮数和花费上限、输出格式、密钥位置。再故意让它做一件清单外的事，看它被拒绝（denied）。

看到什么算做对？你亲眼看到 plan 模式没改任何文件、清单外的动作被拒绝；清单里没有 bypassPermissions，允许清单是够用里最小的。

---

## 常见错误

### 这里很多人会卡住

第一个，CI 里图省事用 bypassPermissions。

第二个，一个会话从早用到晚，什么任务都往里塞。任务换了就 `/clear`，想留重点就 `/compact`。

第三个，指望 Claude Code 记住上次说的规矩，或以为 CLAUDE.md 是强制的。写进 CLAUDE.md，查 `/context all`；必须执行的写 hook，必须禁止的写 deny。

第四个，用 subtype 判断流水线成败。看 `is_error`。

---

## 小结

### 今天带走什么

会话：接着、挑一次、压缩、清空；规矩写进 CLAUDE.md，没照做先 `/context all`。

权限：六种模式选够用里最小的；deny 在每种模式里都管用；bypass 只在隔离容器里。

Headless 进 CI：dontAsk、窄清单、轮数和花费上限、JSON 输出，用 `is_error` 判成败，key 放 secrets。

明天讲 Claude Code 怎么扩展：Skill、hook、subagent、plugin，团队的重复流程该用哪一个。

---

## 小测

**Q1.** A repository's settings contain a deny rule for Read(./.env). A teammate starts a throwaway container run with --dangerously-skip-permissions, and Claude tries to read .env. What happens?

- A. The read goes through, because bypass mode skips every rule.
- B. The read is still blocked, because deny rules apply in every mode.
- C. The read waits for approval, because bypass turns denials into prompts.
- D. The read goes through, but only when an allow rule names that file.

答案：B。解析：deny 规则在每一种模式里都管用，包括 bypass。真不能碰的东西，写进 deny。

**Q2.** A CI step runs claude -p with --output-format json and hits a rate limit. The script must decide whether the run failed. Which check is reliable?

- A. Check that subtype equals success, because errors always change it.
- B. Check that the result text does not contain the word error.
- C. Check that session_id is present in the JSON output.
- D. Check that is_error is false before reading result.

答案：D。解析：API 报错时，is_error 是 true，subtype 却仍然是 success。先判 is_error，再用 result。

**Q3.** You wrote a rule in CLAUDE.md that says to use formatDate() for every date, but Claude keeps writing its own date code. What is the best first check?

- A. Run /context all and check Memory files for the file.
- B. Restart in bypassPermissions so that the instruction is enforced.
- C. Repeat the sentence in every prompt for the rest of the day.
- D. Raise the effort level so that it reads the file more carefully.

答案：A。解析：先确认文件有没有被读进来。没进清单，Claude 根本看不到它。

**Q4.** A developer added an allow rule for Bash(npm test) to ~/.claude/settings.json. It works on the laptop, but a cloud session on the web still asks for approval. Why?

- A. Cloud sessions ignore allow rules for every Bash command, as a safety default.
- B. The rule should have been written as a deny rule for the cloud.
- C. Cloud sessions never read ~/.claude, so commit the rule to the repo.
- D. Allow rules only work after the session is resumed with --continue.

答案：C。解析：云端会话是仓库的一份全新克隆，不读你电脑上的 ~/.claude。要让规则生效，写进仓库里提交的 .claude/settings.json。

**Q5.** A developer works in auto mode. Which of these actions does the classifier block by default?

- A. Reading .env and sending the key to the API it belongs to
- B. Pushing a commit to a branch of the repository being worked on
- C. Downloading a script with curl and piping it into bash
- D. Installing the dependencies already listed in the lock file

答案：C。解析：下载了就执行，是默认被拦的动作。其余三个，在默认规则里都是放行的。

---

## 今天配套的官方内容

1. **官方 工作流文件 · claude.yml**（anthropics/claude-code-action，MIT 许可，预留 10 分钟）
   - 看哪里：整份
   - 为什么看：真能用的 CI 配置，找一找权限和触发条件写在哪。
   - 放在哪：[`official/claude-code-action/claude.yml`](../official/claude-code-action/claude.yml)，原文件：<https://github.com/anthropics/claude-code-action/blob/1fc5034ff1e9c0c71974fbf7459e0f1b4e5f7ac2/examples/claude.yml>

### 推荐观看（选看，不看也能完成今天的内容）

- **Claude Code Permission Modes: When to Run Hands-Off with Auto Mode**（Anthropic 官方 YouTube，全长 2:41）
  - 为什么值得看：权限模式一个个讲过去，不到三分钟，比光看名字好记。
  - 原视频：<https://www.youtube.com/watch?v=IS6larFJBK8>
  - 配套图文课：[Permission modes（Claude Code in action）](https://academy.claude.com/courses/claude-code-in-action/permission-modes)，官方标注 5 分钟

- **Automate Claude Code with Routines and Headless Mode**（Anthropic 官方 YouTube，全长 3:08）
  - 为什么值得看：headless 和定时任务怎么用，三分钟。
  - 原视频：<https://www.youtube.com/watch?v=7u366zBuUTM>
  - 配套图文课：[Scheduled tasks and headless（Claude Code in action）](https://academy.claude.com/courses/claude-code-in-action/routines-and-headless)，官方标注 7 分钟
