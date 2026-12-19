# Day 12 · 配置分层：一处改动影响谁

- 域：2 Applications and Integration（20%）· Configuration and SDLC Integration
- 学完能做到：讲清 CLAUDE.md 叠加加载、settings 优先级；判断一处改动影响本机、团队、CI 还是全公司；锁定模型版本和 prompt 版本
- 小练习：做一张「改了什么 → 影响谁」的表，检查自己项目用的是具体模型 ID 还是别名
- 时长：约 15 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

昨天讲边界，提到 CLAUDE.md 不会被 API 自动加载。今天把配置这件事讲完整。

我先讲个工作里很常见的事。周一早会，有同事说：「我在自己 settings 里禁了数据库迁移命令，怎么昨晚 CI 里 Claude Code 还是跑了一次迁移？」整个组都看着他。今天学完，你能一眼看出问题在哪。

### 今天做完你手里会有什么

一张「改了什么 → 影响谁」的对照表，和你项目里模型 ID 的一次体检结果。

---

## 讲解 · CLAUDE.md 和 settings

### CLAUDE.md 是叠加的

Claude Code 的说明文件 CLAUDE.md 分层加载，内容是叠在一起的。

组织管理的，放在系统级的管理策略位置，这台机器上的所有人都受影响。

项目的，仓库里的 CLAUDE.md，提交进仓库，团队共享。

用户的，你主目录下的 CLAUDE.md，只有你，所有项目都生效。

本地的，仓库里不提交的本地文件，只有你，只在这个项目。

### settings 有优先级

settings.json 管的是权限、hook、环境变量、模型这些。它也分层，冲突的时候，优先级从高到低：组织管理的设置，命令行参数，项目本地设置，项目共享设置，用户设置。

两个要点。CLAUDE.md 是给模型看的说明，模型会尽量遵守，但不保证；settings 里的权限规则和 hook 是强制执行的。「绝不许」的事放后者。还有，组织管理的设置，个人改不了。公司要统一禁止的东西，放那里。

---

## 讲解 · 一处改动，影响谁

### 四种情况

改了仓库里的 CLAUDE.md 或项目共享设置：所有拉了这个仓库的人，还有 CI。

改了项目本地设置、用户设置：只有你自己的机器，CI 不受影响。

改了组织管理的设置：全公司。

改了 CI 里的环境变量或命令行参数：只有 CI。

「我本地明明好的，CI 里不行」，常见的根因就两个：配置写在本地或用户层，没提交；或者 CI 用了不同的权限模式和工具清单。

### 三样东西要锁住

模型版本。生产环境写具体的模型 ID，不用会自动指向新版本的别名，比如 Claude Code 里的 sonnet。4.6 代以后的模型 ID 不带日期，但它本身就是固定版本，不是别名。换版本是一次有意的发布，先跑回归评估，再切。

Prompt 版本。prompt 跟代码一样进版本管理，改动要评审，能回滚，而且要和评估结果对得上：哪个版本的 prompt，在哪个版本的模型上，跑出了什么分数。

Plugin 和依赖。团队共用的 plugin 要指定版本，升级走评审。不然某个人更新一下，所有人的行为都变了。

---

## 课堂提问

### 你先想一想

回到早会那个同事。他在用户层的 settings 里加了权限规则，禁止 Claude Code 跑数据库迁移命令。一周后，CI 流水线里 Claude Code 还是跑了一次迁移。为什么？

### 讲一讲

因为用户层设置只在他自己的机器上生效，CI 根本读不到。权限规则本身是强制的，没有失效；它只是没在 CI 那台机器上。

要让团队和 CI 都受约束，规则放进提交到仓库的项目设置；要让谁都改不了，放进组织管理的设置。

---

## 老师演示

### 我填一张影响表

我拿自己项目举例，填四行。

第一行：「在仓库 CLAUDE.md 里加了一句：提交信息用英文。」影响：全组、CI。性质：说明，模型尽量遵守。

第二行：「在我的用户设置里允许了 npm test 不用确认。」影响：只有我。CI 不变。

第三行：「在项目共享设置里加了一个 hook，每次改完文件跑格式化。」影响：全组、CI。性质：强制。

第四行：「在 CI 的命令行参数里指定了允许的工具清单。」影响：只有 CI。

然后我去搜代码里的模型名。找到两处：一处写的是具体的模型 ID，好；另一处写的是一个会自动更新的别名，在生产的摘要服务里。这就是一颗雷。哪天别名指向了新版本，摘要的长度、格式可能悄悄变了，没人知道为什么。我把它记进待办：锁 ID，下次换版本先跑回归。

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

第二个，「绝不许」的事写进 CLAUDE.md。那只是说明，要用权限规则或 hook。

第三个，生产用别名，觉得「自动用最新的更好」。新版本行为会变，要先跑回归再切。

---

## 小结

### 今天带走三句话

CLAUDE.md 是叠加的说明；settings 有优先级，权限和 hook 是强制的，组织管理的最高、个人改不了。

改哪一层，就影响哪一层的人：项目共享层影响全组和 CI，用户层和本地层只影响你。

模型 ID、prompt、plugin 都要锁版本，升级当成一次发布。

域 2 讲完了。明天进入域 5，模型选型和优化，先从生成机制讲起。

---

## 小测

**Q1.** A developer adds a permission rule in their user-level settings to block migration commands. A week later, Claude Code runs a migration in the team's CI pipeline. What is the most likely reason?

- A. User-level settings apply only on that developer's machine, so CI never reads the rule.
- B. Permission rules are only suggestions the model can ignore.
- C. CI always bypasses all permission rules.
- D. The CI model version does not support permission rules.

答案：A。解析：用户层设置只在本机生效。要让团队和 CI 都受约束，规则应放进提交到仓库的项目设置，或组织管理的设置。权限规则本身是强制执行的。

**Q2.** A company wants to make sure no engineer can allow Claude Code to run `rm -rf` in any project. Where should the rule go?

- A. Each project's `CLAUDE.md`.
- B. Each engineer's user settings.
- C. A note in the team wiki.
- D. Organization-managed settings.

答案：D。解析：组织管理的设置优先级最高，个人改不了。CLAUDE.md 只是说明；用户设置个人可以改。

**Q3.** A production summarization service uses a model alias that always points to the newest release. After a new version ships, summaries become longer and break the UI layout. No code changed. Which practice would have prevented this?

- A. Setting a higher `max_tokens`.
- B. Lowering the effort level.
- C. Pinning a specific model ID in production and running the regression suite before switching versions.
- D. Asking users to report layout issues faster.

答案：C。解析：代码没变、行为变了，原因是别名指向了新版本。生产锁定具体模型 ID、换版本前跑回归，就能在上线前发现。

---

## 今天配套的官方内容

1. **官方文档 · [Settings files and precedence](https://code.claude.com/docs/en/settings)**（Claude Code文档，预留 10 分钟）
   - 看哪里：「Settings precedence」
   - 为什么看：一处改动影响谁，答案就是优先级。做今天那张表时开着它。
   - 打开方式：点链接到官网看，免费

2. **官方文档 · [Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Best practices」
   - 为什么看：为什么要锁版本、怎么提前准备，官方给了做法。
   - 打开方式：点链接到官网看，免费

### 推荐观看（选看，不看也能完成今天的内容）

- **The CLAUDE.md file**（Anthropic 官方 YouTube，全长 3:01）
  - 为什么值得看：CLAUDE.md 的层级三分钟讲完，和 settings 的规则分开记。
  - 原视频：<https://www.youtube.com/watch?v=O0FGCxkHM-U>
  - 配套图文课：[The CLAUDE.md file（Claude Code 101）](https://academy.claude.com/courses/claude-code-101/the-claude-md-file)，官方标注 10 分钟
