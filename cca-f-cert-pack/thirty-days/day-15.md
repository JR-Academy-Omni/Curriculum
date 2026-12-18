# Day 15 · 关卡 · 把 Claude Code 放进 CI/CD

| 项 | 内容 |
|---|---|
| 所属阶段 | 第 11–15 天 · MCP 落地，配好 Claude Code（关卡日） |
| 考纲对应 | 3.6 把 Claude Code 集成进 CI/CD 流水线（官方考纲 v1.2，Domain 3，含 v1.2 新增的轮数与花费上限、system prompt 参数、`REVIEW.md`） |
| 学完能做到 | 说清非交互运行、`--max-turns` 与 `--max-budget-usd`、`--append-system-prompt` 与 `--system-prompt`、`REVIEW.md` 各管什么；会设计一条少误报的 PR 自动 review；把第 11–15 天的判据收成自己的一段话 |
| 今天的小练习 | 设计一条 PR 自动 review 流水线：用哪些参数、怎么控制花费、规则写在哪；写下本段（第 11–15 天）的判据；再做本段 5 题自测 |
| 旁白 | 约 3,300 字，一个人讲 15 分钟左右 |
| 素材 | 本包 L08「第四层：把 Claude Code 放进流水线」和「再练一步：无人值守的夜间任务」；`../SYLLABUS_OFFICIAL.md` 第五节 3.6 |

---

## 开场 · 开场

### welcome-01 · 欢迎回来

你好，我是小飞老师。欢迎来到第十五天，这一段的关卡日。

昨天我们讲了两件看着朴素、其实很考判断的事：改动大不大，决定先出计划还是直接动手；结果不对的时候，靠例子、测试、反向提问往下磨，而不是把措辞写得越来越狠。

到现在为止，我们讲的 Claude Code 旁边基本都坐着一个人。今天讲的是没人看着的时候，它怎么跑。流水线里没有你，它卡住了没人帮它点一下，它跑飞了也没人替它喊停。所以今天讲的每一个参数，本质上都在回答一个问题：人不在场，怎么让它自己停得下来、自己守规矩。

### welcome-02 · 今天怎么走

今天先讲五个要点：非交互运行、结构化输出、轮数和花费的上限、system prompt 怎么加、REVIEW.md 放什么。再演示一条少误报的 PR 自动 review。因为是关卡日，你还要把第十一天到第十五天的判据收成几句话，写进自己的判据卡。

### welcome-03 · 今天下课你手里有什么

今天下课，你手里有三样东西：一份 PR 自动 review 的设计，一段这五天的判据，还有五道自测题的结果。

好，我们开始。

## 讲解 · 让它在没人的地方自己跑

### idea-01 · 非交互运行和结构化输出

先讲两个最基础的参数。

第一个，`-p`，也写作 `--print`，就是非交互运行。你不加它，Claude Code 启动以后会等你输入，在流水线里它就这么一直等下去，整个 job 卡死。所以只要是 CI 里调用它，第一件事就是 `-p`。

第二个，输出要让程序能读。流水线里的下一步，不是人在看，是脚本在读。你要把 review 的结论自动贴成 PR 上的行内评论，就得让它交回结构化的结果。所以加上 `--output-format json`，再配 `--json-schema`，规定好每条发现长什么样：哪个文件、哪一行、什么问题。这样下一步的脚本就能直接解析，逐条贴到 PR 里。

### idea-02 · 轮数和花费：让它自己停

再讲这一课最容易考的一块，v1.2 新增的，怎么防止它跑飞。

设想一条夜里跑的流水线，修 lint 错误。有个文件怎么都修不好，它就一轮又一轮地重试，早上一看账单，吓一跳。出这种事，改什么？

考试给你四个选项的时候，有两个听着很合理，其实都是错的。一个是把 job 的超时调短，比如从三小时调到一小时。超时是从外部把进程掐掉，可这一个小时里，它照样在烧钱。另一个是在 prompt 里加一句“最多试五次”。这只是一句请求，没有任何东西在执行它。

对的是 `--max-turns` 管轮数，`--max-budget-usd` 管花费。到了上限，Claude Code 自己停下来。一个管它转多少圈，一个管它花多少钱，是真正在执行的上限，不是请求。口诀就是：要硬上限，用参数，不靠措辞，也不只靠外部超时。

### idea-03 · system prompt：追加，还是整个换掉

接下来是 system prompt 两个参数，也是 v1.2 新增的，名字像，作用差得很远。

`--append-system-prompt` 是在默认的 system prompt 后面追加。`--system-prompt` 是把默认那一份整个换掉。你想在自动 review 里多加几条审查要求，比如“重点看数据库迁移”，用追加。用换掉的那个，你等于把 Claude Code 自带的那一套行为说明全扔了，得自己从零写。考试里问“只想加几条审查要求”，答案就是追加。

## 讲解 · 规则写在哪，审查怎么搭

### read-01 · REVIEW.md 和 CLAUDE.md 的分工

规则写在哪里。v1.2 新增了一个文件：REVIEW.md，放在仓库根目录。

它只给代码审查看。里面写三类东西：什么问题算重要，哪些路径可以跳过，小问题最多报几条。小问题限个数，是在帮你控制噪音。

那 CLAUDE.md 呢？它依然是每个会话都读的那份常驻说明。写代码的时候也要守的规矩，比如命名风格，仍然放 CLAUDE.md。一句话分工：只在审查时才有意义的，进 REVIEW.md；写代码和审代码都要守的，进 CLAUDE.md。别把审查规则塞进 CLAUDE.md，那样写代码的会话也要背着无关的东西。

### read-02 · 审查要另开一个实例

再讲审查本身怎么搭。有一个反直觉的地方：写代码的那个会话，不适合审自己的代码。它带着自己写的时候的思路，容易觉得自己是对的，不容易挑出自己的错。所以审查要另开一个实例，干净的，不背着写代码时的推理。这个思路第二十天会专门讲。

还有两个小招。新提交推上来以后要重跑审查，这次把上次的发现一起交给它，让它只报新的和还没修的。另外，让它补测试的时候，记得把已有的测试文件也交给它，免得重复造。

## 课堂提问 · 考考你

### check-01 · 三句快问

停一下，考你三句。

第一句：流水线里调用 Claude Code，忘了加 `-p`，会怎么样？它会等人输入，job 卡死。

第二句：怕它跑飞，烧太多钱，有两个办法：一个是 prompt 里写“最多试五次”，一个是加 `--max-turns` 和 `--max-budget-usd`。选哪个？后者。前者只是请求，后者是它自己会执行的硬上限。

第三句：只想在默认 system prompt 后面加几条审查要求，用 `--append-system-prompt` 还是 `--system-prompt`？前者，追加。后者是整个换掉。

## 老师演示 · 一条少误报的 PR 自动 review

### demo-01 · 搭骨架

我来演示一下，一条 PR 自动 review，我自己会怎么搭。场景是考试里的一个：团队把 Claude Code 接进 CI/CD，每个 PR 推上来，自动做一遍审查。

骨架很简单。流水线在 PR 触发的时候，起一个干净的 Claude Code 实例，用 `-p` 非交互运行。输出用 `--output-format json` 加 `--json-schema`，每条发现包括文件、行、问题、严重程度。脚本拿到结果，一条条贴成行内评论。

然后是护栏。`--max-turns` 和 `--max-budget-usd` 一定要设，上限按流水线规模定，够用但不奢侈。

### demo-02 · 少报废话

审查工具最怕的，是误报多。开发者看了三次发现全是废话，第四次就不看了，之后报得再准也没人读。所以我要从源头压噪音。

规则放进 REVIEW.md：把什么算重要写清楚，比如会引起数据丢失、安全问题；生成出来的文件，可以跳过的目录写明白；小问题，比如命名风格，最多报几条。要是想在默认行为上加几句话，用 `--append-system-prompt`，不要用 `--system-prompt` 去换掉整份。

PR 又推了新提交，我重跑审查，把上一次的发现一并给它，让它只报新出现的和还没修的。这样评论区不会每推一次就把旧问题再刷一遍。

这一整条流水线，没有一处靠“在 prompt 里叮嘱一句”来保证。

## 你来做 · 你来做

### practice-01 · 第一件：设计你的 PR review 流水线

现在轮到你。第一件事，写一份你自己的 PR 自动 review 设计，回答四个问题：怎么运行、输出什么格式；轮数和花费怎么封顶；规则哪些写在 CLAUDE.md、哪些写在 REVIEW.md；新提交推上来以后怎么重跑，避免重复报旧问题。

### practice-02 · 第二件：本段回顾，写进你的判据卡

第二件事，因为今天是关卡日，我们把第十一天到第十五天，这五天的内容收一下。拿出你的判据卡，写下这几句：

第十一天，MCP 接进来，作用域有三种，local 只有你自己，project 写进 `.mcp.json` 随仓库给全队，user 管你所有项目；密钥用环境变量，不要明文写进配置。

第十二天，CLAUDE.md 的几层是拼接，不是覆盖；要求按性质放：偏好进 CLAUDE.md，禁令进权限规则，每次必须执行的进 hook。

第十三天，命令和 skill 要全队共用，就放项目级并提交进 git；跨目录的同类文件约定，用 `.claude/rules/` 里带路径的规则。

第十四天，大改动、多种做法、牵涉深，先 plan mode；小改动直接做；结果不对，给例子、写测试、让它反问。

第十五天，流水线里用 `-p`，要程序可读用 json，轮数和花费用参数封顶，追加用 `--append-system-prompt`，审查规则进 `REVIEW.md`，审查另开实例。

别照抄我的，用自己的话改写一遍，考试时才取得出来。写完，再做后面的五道自测。

## 常见错误 · 这里很多人会卡住

### verify-01 · 四个常见的坑

说四个常见的坑。

第一个，用 prompt 或外部超时来防跑飞。“最多试五次”是请求，job 超时是外部掐断，都不是让它自己停的办法。

第二个，把追加和替换搞混。想加几条要求却用了 `--system-prompt`，等于把默认行为整个扔掉。

第三个，把审查规则塞进 CLAUDE.md。它是每个会话都读的，会把写代码的会话也拖累。只给审查看的，放 REVIEW.md。

第四个，让写代码的那个会话顺手审自己。它带着自己的思路，不容易挑出自己的错。审查要另开一个实例。

## 小结与小测 · 小结与小测

### wrap-01 · 今天就记三句

今天就记三句话。一，流水线里 `-p` 非交互运行，要程序读就用 `--output-format json` 加 `--json-schema`。二，防跑飞用 `--max-turns` 和 `--max-budget-usd`，追加要求用 `--append-system-prompt`，整个换掉才用 `--system-prompt`，审查规则放 `REVIEW.md`。三，审查要另开实例，新提交后重跑时带上上次的发现。

第三域到这里就讲完了。接下来五天，我们进入第四域：Prompt Engineering 和结构化输出。明天第十六天，先从一个最常见的毛病开始：你在 prompt 里写“仔细一点”“只报重要的”，为什么没用，怎么改成真正能降低误报的判据。明天见。

### 小测（5 题）

> 匠人自己出的题，不是官方题。题干和选项是英文，解析是中文。

**1.** A pipeline step runs Claude Code to summarise each merged PR, but the job hangs until the runner times out. Locally the same command works. What is the most likely cause?

- A. The command was run without non-interactive mode, so Claude Code is waiting for input.
- B. The JSON schema is missing a required field.
- C. The system prompt was appended instead of replaced.
- D. The PR contains too many files.

答案：A。流水线里没有人输入，不加 `-p`（`--print`）它会一直等人，job 就卡死。B、C、D 都不会让它无限等待。

**2.** A nightly job lets Claude Code fix flaky tests unattended. One night it spent hours retrying a single stubborn test. The team wants the run to stop itself when this happens. Which change addresses it directly?

- A. Shorten the CI job timeout.
- B. Add "give up after three attempts" to the prompt.
- C. Switch the job to run only on weekends.
- D. Add `--max-turns` and `--max-budget-usd` to the command.

答案：D。这两个参数让 Claude Code 到了轮数或花费上限就自己停。A 是从外面掐进程，掐断之前照样在烧钱；B 只是一句请求，没有东西执行它；C 没有解决问题，只是换个时间出现。

**3.** A team wants an automated PR reviewer to pay extra attention to database migrations, while keeping everything Claude Code does by default. Which option fits?

- A. Use `--system-prompt` to supply the review instructions.
- B. Use `--append-system-prompt` to add the migration guidance after the default system prompt.
- C. Delete the default system prompt by setting it to an empty string.
- D. Put the instruction in a code comment in the PR.

答案：B。追加是在默认 system prompt 后面补内容，保留默认行为。A 会整个换掉默认 prompt；C 同样是丢掉默认行为；D 把审查要求放到被审的代码里，不合适。

**4.** The team wants rules that only matter during automated code review: what counts as a serious issue, which generated directories to skip, and a cap on minor comments. Where should these live?

- A. In the user-level `~/.claude/CLAUDE.md` of each developer.
- B. In `REVIEW.md` at the repository root.
- C. In a PostToolUse hook that edits the findings.
- D. In the pull request description, written by the author each time.

答案：B。`REVIEW.md` 放在仓库根目录，只给代码审查读：写什么算重要、哪些路径跳过、小问题最多报几条。A 的用户级文件不进仓库，队友拿不到；C 是 hook，管的是工具调用的时点，不是审查标准；D 靠每个作者每次手写，不稳定。

**5.** After a developer pushes a fix to a pull request, the review job runs again and repeats every comment from the previous run, including issues that were already fixed. What should the team change?

- A. Disable the review job on follow-up pushes.
- B. Ask the same session that wrote the code to review its own changes.
- C. Give the new run the findings from the previous review, and ask it to report only new and still-unresolved issues.
- D. Raise the turn limit so the review has more time to deduplicate.

答案：C。重跑审查时把上次的发现一起交给它，让它只报新的和还没修的。A 会让后续提交完全没有审查；B 让写代码的会话审自己，不容易挑出自己的错；D 轮数多少与是否重复报告无关。

---

## 今天配套的官方内容

1. **视频 · Claude Code on Every Pull Request: Code Review and the GitHub Action**（Anthropic 官方 YouTube，全长 3:16）
   - 看哪段：全片
   - 为什么看：让 Claude 看每个 PR 的两条路：托管的 Code Review，或者自己配 GitHub Action。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/nVGcWczH8fk>，原视频：<https://www.youtube.com/watch?v=nVGcWczH8fk>
   - 配套图文课：[GitHub Actions and Code Review（Claude Code in action）](https://academy.claude.com/courses/claude-code-in-action/github-actions-and-code-review)，官方标注 6 分钟

2. **官方 工作流文件 · pr-review-comprehensive.yml**（anthropics/claude-code-action，MIT 许可，预留 10 分钟）
   - 看哪里：整份
   - 为什么看：拿现成的工作流对照你设计的流水线：触发条件、权限、参数各写在哪。
   - 放在哪：[`official/claude-code-action/pr-review-comprehensive.yml`](../official/claude-code-action/pr-review-comprehensive.yml)，原文件：<https://github.com/anthropics/claude-code-action/blob/1fc5034ff1e9c0c71974fbf7459e0f1b4e5f7ac2/examples/pr-review-comprehensive.yml>

3. **官方文档 · [Run Claude Code programmatically](https://code.claude.com/docs/en/headless)**（Claude Code文档，预留 10 分钟）
   - 看哪里：「Examples」
   - 为什么看：非交互运行的参数用法，做段测前扫一遍。
   - 打开方式：点链接到官网看，免费
