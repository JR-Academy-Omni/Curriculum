# Day 12 · 配置分层：一处改动影响谁

- 域：2 Applications and Integration（20%）· Configuration and SDLC Integration
- 学完能做到：讲清 CLAUDE.md 的叠加加载和按需加载、settings 的优先级和清单合并；判断一处改动影响本机、团队、CI 还是全公司；查出“本地好好的，CI 不行”的原因；锁定模型、prompt、plugin 的版本
- 小练习：做一张「改了什么 → 影响谁」的表，检查自己项目用的是具体模型 ID 还是别名
- 时长：约 22 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

昨天讲边界，提到 CLAUDE.md 不会被 API 自动加载。今天把 Claude Code 里的配置讲完整。

先看一场复盘会。投影仪上是一行日志：昨晚的 CI 里，Claude Code 把数据库迁移命令跑了一遍。三个人各说一句。阿宁说：「我明明在自己的设置里，把迁移命令禁掉了。」老周说：「我这边明明只让 CI 跑测试。」米娜说：「我在 CLAUDE.md 里写了不许碰迁移。」

三个人说的都是真话，三句话写在三个不同的地方。今天学完，你能说出每一处管到谁、管不管得住。下课时把这场会重开一遍，由你来说该改哪个文件。

### 今天做完你手里会有什么

一张「改了什么 → 影响谁」的对照表，和你项目里模型 ID 的一次体检结果。

---

## 讲解 · CLAUDE.md：叠加，而且只是说明

### 四张纸叠在一起

CLAUDE.md 是写给 Claude 的说明书，每次开会话都会读。它有四个位置，按读的顺序从范围大到具体：

- 组织管理的：放在系统目录里（macOS 是 `/Library/Application Support/ClaudeCode/CLAUDE.md`），由管理员统一下发。
- 用户的：你主目录下的 `~/.claude/CLAUDE.md`，所有项目都读。
- 项目的：仓库里的 `./CLAUDE.md` 或 `./.claude/CLAUDE.md`，提交进仓库，全组共享。
- 本地的：`./CLAUDE.local.md`，不提交，只管你在这个项目里的私人习惯。

这些文件拼接在一起，全部读进上下文，不是后面的盖住前面的。越靠近你启动目录的越晚读；同一个目录里，CLAUDE.local.md 排在 CLAUDE.md 后面。

两句话互相矛盾时，官方的说法是 Claude 可能随便挑一句。读在后面，不等于说了算。所以要定期把这几张纸摆在一起读，删掉互相打架的。官方还建议每份 CLAUDE.md 控制在 200 行以内，太长会占上下文，遵守程度也会下降。

### 启动时读，和走到才读

- 启动时读：当前目录和它上面各级目录里的 CLAUDE.md 和 CLAUDE.local.md；`.claude/rules/` 里没有写 `paths` 的规则文件。
- 走到才读：子目录里的 CLAUDE.md，要等 Claude 读写那个目录里的文件时才加载；写了 `paths` 的规则文件，只在 Claude 处理匹配的文件时加载。
- AGENTS.md：如果工作目录或上层有 CLAUDE.md，Claude 默认只读 CLAUDE.md，不读 AGENTS.md。想共用，在 CLAUDE.md 里写一行 `@AGENTS.md` 把它引进来。

### CLAUDE.md 不是强制

CLAUDE.md 的内容是作为一条用户消息，放在 system prompt 后面交给模型的。模型会尽量照做，官方明说不保证严格遵守，写得含糊或前后矛盾时更没保证。

假如说明里写着「别改 legacy 目录里的文件」，大多数时候它照办，但某次重构它可能觉得里面的旧函数该顺手改掉。要绝对改不了，用客户端自己执行的东西：settings 里的 deny 权限规则；要在固定时机一定发生的事（比如每次改完文件都格式化），写成 hook。

---

## 讲解 · settings：五层优先级，清单会合并

### 同一项设置，听最高的

settings 管权限、hook、环境变量、模型这些。同一个键写在好几个地方，取最高一层的值。从高到低：

1. 组织管理的设置：管理员下发，你的任何文件和命令行都盖不过它。
2. 命令行参数：用 `--settings` 传入，只管这一次会话，不写进任何文件。
3. 项目本地设置：`.claude/settings.local.json`，只管你自己、只管这个项目。你在权限提示里选「以后都不再问」，存下的放行规则就落在这里。
4. 项目共享设置：`.claude/settings.json`，提交进仓库，全组拿到同一份。
5. 用户设置：`~/.claude/settings.json`，你的所有项目。

环境变量不算一层。像 `ANTHROPIC_MODEL` 这样有对应变量的键，变量会压过文件里的 `model`。

### 清单类设置会合并，deny 说了算

同一张清单（比如 `permissions.allow`）写在多个文件里时，Claude Code 不挑一份，而是合在一起，每个文件只能添加，盖不掉别人的。层级高低是给单个值用的。

deny 规则在每一种权限模式下都拦，hook 也批准不了被 deny 拒绝的调用，所以放行写得再宽，也盖不掉一条 deny。

还有一个细节：提交进仓库的 allow 规则，要等每个同事信任这个文件夹才生效；deny 和 ask 规则一提交就生效。往仓库里加限制，deny 最稳。

### 怎么查它读了哪几份

- `/status`：Status 页的 `Setting sources` 一行，列出生效的设置来源（空文件会跳过；命令行传入的显示为 Command line arguments）。
- `/context all`：看 `Memory files` 列表，是启动时读入的说明文件。子目录里的 CLAUDE.md 按需加载，不在这里，读到时终端会出现一行 Loaded。
- `claude doctor`：列出被拒绝或跳过的设置条目。

---

## 讲解 · 一处改动，影响谁

### 五种位置，五盏灯

- 项目共享设置、仓库里的 CLAUDE.md：跟着仓库走，同事拉了代码就有，CI 检出仓库也有。CLAUDE.md 只是说明，设置里的权限和 hook 才强制。
- 用户设置、项目本地设置：只有你自己的机器。CI 读不到。
- 组织管理的设置：部署到的每台机器。
- CI 命令行里的参数：只有那条流水线。

### 「我本地好好的，CI 里不行」按顺序查五样

1. 文件提交了吗。点「以后都不再问」存下的放行规则在 `settings.local.json` 里，不进 git，CI 看不到。
2. CI 从哪个目录启动。CLAUDE.md 会往上找父目录，共享的 `settings.json` 只从启动目录读。
3. CI 命令行的参数：`--allowedTools`、`--settings`、`--model`。加了 `--bare` 会跳过 hook、CLAUDE.md、自动记忆这些自动发现的东西，只留设置文件和权限规则。
4. 密钥和环境变量：CI 靠 GitHub Secrets 里的 key 登录，本地的登录身份它没有；环境变量会压过文件里的 `model`。
5. 权限模式：CI 里的 `claude -p` 没有人点同意，需要批准的调用会直接被拒绝，除非有放行规则、hook，或者换了别的权限模式。

另外，设置文件的 JSON 写坏了，`-p` 模式不弹对话框，那份文件整个不生效，里面的权限规则和 hook 全部白写。

### 揭晓开头的事故

- 阿宁的 deny 写在用户设置里，规则没坏，但 CI 是干净的机器，读不到。
- 米娜的 CLAUDE.md 提交进了仓库，CI 读得到，但它只是建议。
- 老周的 CI 参数放行了 `Bash(npm run *)`，迁移命令正好落在范围里。CI 里没有人点同意，调用要么被放行、要么被拒绝，是这条放行让它跑了起来。

三种修法：写进提交到仓库的项目设置加一条 deny（全组和 CI 都管到）；把 CI 的放行收窄成只剩跑测试（只管这条流水线）；写进组织管理的设置（个人和项目文件都改不了，只管部署到的机器，CI 的机器在不在其中要确认）。日常用第一个，红线才上第三个。

---

## 讲解 · 三样要锁住的东西

### 模型版本

- Claude Code 里的 `sonnet`、`opus`、`haiku` 是别名，指向官方当前推荐的版本，会随时间更新。要钉住，写完整的模型名（例如 `claude-sonnet-5-5`）。
- 从 4.6 这一代起，模型 ID 不带日期（`claude-sonnet-4-6`）。官方强调它不是别名，而是固定的快照，权重不会改；有新版本会换新 ID。
- 4.5 代的 ID 带日期（`claude-haiku-4-5-20251001`），它另有不带日期的短名（`claude-haiku-4-5`），那才是别名，指向这个小版本最新的快照。
- 每个 ID 有自己的退役时间表，要提前换。模型权重固定，但路由、安全分类器等周边设施偶尔会更新，行为可能有细微差别，所以回归测试要常跑。
- 换版本是一次有意的发布：先跑回归评估，再切。

### prompt 版本

prompt 跟代码一样进仓库，一起走评审，有提交记录，能回滚。每次发布记下三样：哪一版 prompt、哪个模型 ID、评估集跑出的分数。每次只动一样，分数变了才知道该找谁。

### plugin 版本

团队共用的 plugin 来自 marketplace（一个 plugin 目录）。官方安装页教的钉法：添加市场时在地址后加 `#标签`，例如 `/plugin marketplace add your-org/plugins#v1.2.0`。官方市场默认开自动更新，第三方和自建的市场默认关；想自己控制节奏，在 `/plugin` 的 Marketplaces 标签里关掉自动更新。更新要有人点头：`Update now`，或命令行 `claude plugin update`。想统一启用哪些 plugin，写进提交到仓库的 `.claude/settings.json`，升级当成一次发布走评审。

---

## 课堂提问

### 你先想一想

项目共享设置里已经 deny 了 `npm run migrate`。阿宁嫌每次都问太烦，在自己的 `.claude/settings.local.json` 里放行了 `npm run *`，然后让 Claude 跑 `npm run migrate -- --env prod`。会发生什么？

### 讲一讲

被拦下。两份清单合在一起，deny 还在，而且 deny 说了算。本地的放行写得再宽，也推不翻仓库里这条禁令。项目本地比项目共享高，那是单个值的次序，不适用于权限清单。

---

## 老师演示

### 我填一张影响表

我拿自己的项目填四行。

第一行：仓库的 CLAUDE.md 加一句「提交信息用英文」。影响：全组、CI。性质：说明，Claude 尽量遵守。

第二行：我的用户设置里允许跑测试不用问。影响：只有我。

第三行：项目共享设置里加 hook，改完文件就格式化。影响：全组、CI。性质：强制。

第四行：CI 命令行里指定能用的工具。影响：只有 CI。

然后我去搜代码里的模型名，找到两处：一处是具体的模型 ID，好；另一处是会动的别名，在生产的摘要服务里。我把它记进待办：锁成具体 ID，下次换版本先跑回归。

---

## 动手

### 两件事

第一件，给你的项目填一张「改了什么 → 影响谁」的表，至少四行，分别落在用户层、项目共享层、本地层、CI 层。

第二件，全局搜一下你项目里调用模型的地方，把每一处用的模型名抄下来，标出哪些是具体 ID、哪些是别名。

看到什么算做对？每一行的影响范围说得准；生产路径上的别名都被标出来了。

---

## 常见错误

### 这里很多人会卡住

第一个，把团队规则写在自己的用户设置里。只有你自己受约束。

第二个，「绝不许」的事写进 CLAUDE.md，甚至改成大写。那只是说明，要用 deny 权限规则或 hook。

第三个，把 CI 的放行写成 `npm run *` 这样的宽通配。范围里包含了你没想到的命令。

第四个，生产用别名，觉得「自动用最新的更好」。新版本行为会变，先跑回归再切。

---

## 小结

### 今天带走

CLAUDE.md 是叠加的说明，会尽量照做；权限规则和 hook 才强制。

设置按层级取最高的，清单会合并，deny 说了算；改哪一层，就影响哪一层的人。

模型 ID、prompt、plugin 都要锁版本，每次发布记下组合和分数。

域 2 讲完了。明天进入域 5，模型选型和优化，先从生成机制讲起。

---

## 小测

**Q1.** You start Claude Code in the repository root. The repo has a CLAUDE.md in the root and another one in services/billing/. When does the billing file load?

- A. At launch, in the same batch as the root file and your user file.
- B. When Claude reads or edits a file inside that subdirectory.
- C. Only when you pass the services/billing folder to the --add-dir flag.
- D. Never, because Claude Code only supports one CLAUDE.md per repository.

答案：B。解析：子目录里的 CLAUDE.md 不在启动时读，要等 Claude 读写那个目录里的文件时才加载。

**Q2.** The user settings allow Bash(npm test) and the shared project settings allow Bash(npm run lint). Both files are loaded. Which allow rules does Claude Code apply?

- A. Only the shared project list, because that file ranks above user settings.
- B. Only the user list, because it is the first file Claude Code loads.
- C. Both, because list settings are combined across files.
- D. Neither, until someone merges the two lists into one file by hand.

答案：C。解析：同一个清单出现在多个文件里会合并，每个文件只能添加，盖不掉别人的。层级高低是给单个值用的。

**Q3.** On a laptop, Claude Code runs npm run lint without asking, because the developer once chose "don't ask again". In CI, claude -p refuses the same call. Why?

- A. The approval was saved in an uncommitted local settings file that CI never sees.
- B. claude -p cannot run Bash commands at all unless a --bare flag is added.
- C. Approvals are stored per model, and the CI job is configured with a different model.
- D. Anything that needs approval is blocked for good in non-interactive runs, whatever you configure.

答案：A。解析：「以后都不再问」存成一条放行规则，写进 settings.local.json，这个文件不进 git。CI 没有它，也没有人点同意，调用就被拒绝。

**Q4.** A production service must keep identical model behavior until the team decides to upgrade. Which value should the model setting use?

- A. The sonnet alias, because it always points at the recommended version.
- B. claude-haiku-4-5, the short name without a date.
- C. The newest model name found in the release notes each month.
- D. claude-sonnet-5-5, a full model ID.

答案：D。解析：完整的模型 ID 是固定的快照。别名和 4.5 代的无日期短名，都会指向更新的快照。

**Q5.** A prompt change shipped on Tuesday and summary quality dropped on Wednesday. Which release record makes the rollback and the comparison easiest?

- A. A team chat message saying that the prompt was improved on Tuesday morning.
- B. The prompt commit, the model ID, and the eval score of each release.
- C. Only the current prompt text, edited directly in a dashboard without history.
- D. Only the model ID, because prompts change less often than models do.

答案：B。解析：回滚要同时知道 prompt 是哪一版、模型是哪个 ID，再用分数确认退回去之后是不是真的变好了。

---

## 今天配套的官方内容

1. **官方文档 · [How Claude remembers your project](https://code.claude.com/docs/en/memory)**（Claude Code 文档，预留 10 分钟）
   - 看哪里：「How CLAUDE.md files load」
   - 为什么看：四个位置怎么叠、子目录什么时候读，今天讲的加载顺序都在这里。
   - 打开方式：点链接到官网看，免费

2. **官方文档 · [Settings files and precedence](https://code.claude.com/docs/en/settings)**（Claude Code 文档，预留 10 分钟）
   - 看哪里：「Settings precedence」和「Lists merge instead of overriding」
   - 为什么看：一处改动影响谁、清单怎么合并，答案就在优先级这一节。做今天那张表时开着它。
   - 打开方式：点链接到官网看，免费

3. **官方文档 · [Model IDs and versioning](https://platform.claude.com/docs/en/about-claude/models/model-ids-and-versions)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Dateless IDs are pinned snapshots」
   - 为什么看：不带日期的 ID 是固定快照还是别名，官方在这里说清楚了。
   - 打开方式：点链接到官网看，免费

### 推荐观看（选看，不看也能完成今天的内容）

- **The CLAUDE.md file**（Anthropic 官方 YouTube，全长 3:01）
  - 为什么值得看：CLAUDE.md 的层级三分钟讲完，和 settings 的规则分开记。
  - 原视频：<https://www.youtube.com/watch?v=O0FGCxkHM-U>
  - 配套图文课：[The CLAUDE.md file（Claude Code 101）](https://academy.claude.com/courses/claude-code-101/the-claude-md-file)，官方标注 10 分钟
