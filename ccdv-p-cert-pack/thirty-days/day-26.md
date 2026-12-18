# Day 26 · 一队编码 agent 同时开工

| 项 | 内容 |
|---|---|
| 阶段 | 第 26–30 天 · 编码 agent 集群，然后上考场 |
| 考纲 | 域 8 Agent Fleet Operations for Software Delivery（10%）· 考点 8.1 Parallel Agent Orchestration for Engineering Work、8.2 Verification and AI Code Review Operations |
| 学完能做到 | 先切边界再并行（隔离 worktree、拆任务、合并与冲突策略）；从集群遥测诊断集群层面的故障；生成快过审查时，AI 代码审查先影子运行、对人工审查校准后再做合并门禁；人工监督怎么设计 |
| 今天的小练习 | 把一个需求拆给三个 agent 的任务单，加一份 AI 审查从影子到门禁的上线计划 |
| 讲课时长 | 约 15 分钟 |
| 老师 | 小飞老师 |
| 底稿 | public/outline.json L15（8.1、8.2 部分） |

## 旁白剧本

### 开场 · welcome

**welcome-01 · 接上昨天**
昨天我们把每个 agent 的身份理清楚了：谁用哪个身份调什么，日志记哪些字段，谁能看。到这里，域 7 就收尾了。今天换一个视角。前面二十五天，我们讲的都是「你的应用里有一个 agent」。从今天起，是「你的团队里有一队 agent，在帮你写代码」。这是域 8，Agent Fleet Operations for Software Delivery，占 10%。

**welcome-02 · 今天做完手里有什么**
别小看 10%。这个域和前面七个域的味道差别最大，它考的不是某个 API 怎么调，而是你怎么带一队编码 agent 干工程活。今天讲前两个考点：并行怎么切，生成快过审查的时候怎么验。讲完你手里会多两样东西：一份拆给三个 agent 的任务单，和一份 AI 代码审查从影子运行到合并门禁的上线计划。

### 讲解 · idea — 并行之前，先切边界

**idea-01 · 多开几个 agent 不难**
说白了，同时开五个 agent 不难，难的是它们别互相踩。你可能会想：我有五个任务，开五个 agent，速度不就是五倍吗？这里很多人会卡住。并行快不快，取决于任务之间有多独立。

假设你们组要把服务里的日志库从旧版迁到新版。一共六个互不相关的模块，再加一个被所有模块共用的日志封装层。六个模块各改各的目录，这是适合并行的。但那个封装层，所有模块都要调它。如果六个 agent 同时动它，一定打架。

所以第一条判断规则：改动范围不重叠的，才能并行。两个任务都要改同一个接口定义，要么排成先后，要么先由人把接口定下来，再让它们各自去实现。放到这个迁移里，顺序就出来了：先让一个 agent，或者你自己，把封装层做完、合并，然后六个模块再并行铺开。

**idea-02 · 一个小判断：该不该并行**
给你一个快速的检验。拿到一堆任务，先问两个问题：它们要改的文件有没有交集？它们有没有共用同一个没写下来的约定，比如同一个配置键、同一个数据表结构？两个答案都是没有，放心并行。只要有一个是有，就先排顺序，或者由人把那个约定写下来。这个检验花你两分钟，能省掉后面一下午的冲突。

**idea-03 · 隔离、任务书和合并**
第二条是工作区要隔离。每个 agent 一份独立的检出。Git worktree 是常用做法：同一个仓库，每个 agent 有自己的目录和分支，互不覆盖。

但这里有个坑，考试里爱考。worktree 只隔离文件，不隔离权限。凭据、网络、数据库，还是大家共用的。两个 agent 的集成测试连同一个数据库、占同一个端口，并行跑一样会互相干扰。所以隔离不是「开了 worktree 就完事」，凭据和测试环境要另外设边界。

第三条是任务书要写全。每个 agent 只知道你交给它的内容，它不会读你的心。任务书里要有五样东西：目标、范围、基线、验收方式、什么情况下停下来报告。范围要写清哪些目录能改、哪些不能碰。基线是从哪个提交开始。验收方式是跑哪些测试、交回什么。

**idea-04 · 合并是人的检查点**
第四条，合并是人的检查点。六个 agent 各自的测试都通过了，不代表合在一起能工作。合并后要跑集成测试。如果发现冲突，别急着手工解，先回头问：是不是任务切分有问题？通常的原因是，两个任务偷偷共享了一个没写进任务书的约定。

最后一条是成本。N 个 agent 就是 N 份 token 开销，再加上协调和审查的人力。任务很小，或者互相耦合很紧的时候，一个 agent 顺序做反而更省。并行不是越多越好，这也是一个常考的判断。

**idea-05 · 从集群数据里看问题**
再来看一个更像值班的场景。一个 agent 的记录，看不出集群层面的毛病。要汇总着看：各任务的完成率和返工率，合并冲突集中在哪些文件，哪类任务轮数特别多，成本怎么分布。

假设你们一周合了 40 个合并请求，其中 9 个有冲突。你一查，这 9 个里有 8 个，冲突都出在日志封装层那同一个文件上。9 除以 40，是 22.5%，听起来不算离谱。但 8 比 9 这个集中度说明，问题不在 agent 笨，在任务切分：封装层根本不该被多个任务同时改。再比如，某一类任务总是轮数异常多、反复失败，那多半是任务书缺东西，或者 agent 缺一个工具。

记住这个思路：冲突总在同一个文件，改切分；某类任务总失败，补任务书或工具。

### 讲解 · steps — 生成比审查快的时候

**steps-01 · 速度不对等**
接着是 8.2。一队 agent 一天产出的代码，比人能认真读完的多得多。如果你的流程是「agent 写，人全读」，瓶颈马上就是人。所以验证必须分层，而且尽量自动化。

第一层，让 agent 自己验证。给它跑测试、类型检查、lint、构建的能力，并且要求它跑完再交。任务书里要写清「完成」的定义。有清晰反馈回路的 agent，质量会高一个档次。

**steps-02 · 测试要独立于实现**
这里有一个很阴的坑：同一个 agent 既写实现又写测试。它很容易写出「恰好能过」的测试。怎么办？测试先写好，或者先由人确认；或者让另一个没看过实现的 agent 来写。

然后是 CI。不管代码是谁写的，都过同一套检查，agent 没有绕过检查的权限。这是硬门禁，不是建议。

**steps-03 · AI 审查做第一道筛**
第三层是 AI 审查。让一个独立的 agent 来审，它拿到的是改动本身和任务要求，不是作者写的结论。为什么？因为如果它先看到作者说「我已经检查过了，没问题」，它大概率只会附和。

它负责找出正确性问题，和违反项目约定的地方。人呢？人审查该人看的部分，按风险分流：涉及认证、支付、数据迁移、权限的改动，必须人审；格式调整、依赖的小版本升级，可以放宽。

**steps-04 · 先影子运行，再当门禁**
重点来了。AI 审查本身也是一个需要运营的系统。新引入的 AI 审查，不要第一天就拦合并。

做法是先影子运行：它在后台对每个改动给出意见，但不阻塞。同时你记录人工审查的结论。攒够样本之后，对比两边。

举个例子，假设影子期间跑了 120 个改动。人工审查认为有问题的有 30 个。AI 审查标出了 45 个有问题，其中 21 个和人一致，另外 24 个人认为没问题。算两个数：它提出的意见里被认可的占 21 除以 45，大约 47%；人发现了问题但它漏掉的，是 30 减 21，9 个。

47% 意味着什么？意味着差不多每两条意见就有一条是噪声。噪声一多，大家会开始无视它，真问题也跟着被忽略。这时候你不能让它当门禁，要去调它的提示词和范围，让它少说、说准。到了你们约定的水平，再让它成为合并前的必过项，并且保留人工复核和申诉的通道。这和第 19 天讲的原则是同一条：评审没校准，不当门禁。

**steps-05 · 人到底盯在哪**
很多人听到「人审」，脑子里是人把每一行都读一遍。不是。人的注意力是整个集群里最贵的东西，要花在刀刃上。怎么花？你按风险给改动分档。碰认证、支付、数据迁移、权限的，一定有人看，而且是有名有姓的人。纯机械的替换、格式整理，靠测试、CI 和 AI 审查兜住就行。

还有一件事：人审的结果要回流。如果同一类问题人审了三次、次次发现，那就别再靠人拦了，把它写进测试，或者写进审查提示词。人盯得越久，越应该变成程序盯。这是监督设计最实在的一条。

**steps-06 · 如实汇报是要求出来的**
最后一点。agent 的报告，和人写的一样，可能过于乐观。所以要求它报告实际跑过的命令和输出，没验证的就写「未验证」。然后你要抽查。这句话不起眼，但它是整个验证链条能成立的前提。

### 课堂提问 · check

**check-01 · 考考你**
来，先别往下听，选一个。假设你们的迁移计划是：六个模块并行，每个 agent 一个 worktree。结果跑下来，几个 agent 的集成测试偶尔互相失败，重跑又好了。你该怎么判断？

> **Question.** A team runs six coding agents in parallel, each in its own git worktree. Each agent's unit tests pass, but integration tests fail intermittently and pass on a rerun. All six agents point at the same test database and use the same local port. What is the most direct fix?
> A. Tell each agent in its task brief to be more careful with tests.
> B. Give each agent its own database instance and port for integration tests.
> C. Add a nightly job that reruns failed integration tests and reports them.
> D. Reduce the number of agents to one for the rest of the project.

**check-02 · 揭晓**
答案是 B。worktree 只隔离文件，不隔离数据库和端口。六个 agent 抢同一个库、同一个端口，当然时好时坏。最直接的办法，是让每个 agent 的集成测试有自己的数据库和端口。

A 是加大力度，让 agent「小心点」，但问题出在环境共用，不是它不小心。C 是事后补救，重跑能让测试变绿，却把真问题藏起来了。D 是换了个更大的刀，一个 agent 当然不冲突，可你是为了速度才并行的，没对准约束。

### 老师演示 · demo

**demo-01 · 把迁移拆成任务单**
我们现场拆一次。需求是前面那个：日志库迁移，六个模块加一个封装层。

第一步，找共享点。封装层被六个模块共用，所以它是任务 0，必须先做，先合并。这一步的基线是当前主干。验收是封装层的测试通过，而且对外接口不变。

第二步，六个模块，各自一个任务单。我只写其中一份，其余照着换模块名。

```text
任务：模块 billing 的日志调用迁移到新封装层
基线：封装层合并后的主干提交
范围：只改 services/billing/ 下的文件；不碰封装层、不碰其他模块
验收：运行 billing 的单元测试和类型检查，贴出命令和输出
停下报告：发现需要改封装层接口时；测试要改断言才能过时
```

你看，最后一行很重要。「发现需要改封装层接口就停」，就是把「偷偷共享约定」这种冲突，提前变成一次人的决定。

第三步，合并顺序。先封装层，再六个模块，一个一个合，每合一个跑一遍集成测试，别六个一起合。

第四步，哪些必须人审。封装层的改动，因为它影响所有模块，必须人审。模块里如果碰到鉴权相关的日志，比如记录令牌或用户标识，也要人审。纯机械的调用替换，可以靠测试加 AI 审查。

### 你来做 · practice

**practice-01 · 给三个 agent 拆任务单**
现在轮到你了。拿你手上的真实项目，或者用工单助手主线案例：要给工单助手加三个互不相关的功能，比如新增一类政策引用格式、给回复草稿加语气检查、把一个旧的重试函数迁到新版。

> **任务**：把这个需求拆给三个 agent。先判断哪些能并行、哪个必须先做。每个 agent 写一份任务单。
> **交付**：三份任务单，每份包含目标、范围、基线、验收命令、何时停下，再加一行合并顺序。
> **检查**：
> - [ ] 每份任务单的范围里，明确写了哪些目录不能碰
> - [ ] 找出了至少一个共享点，并说明是先做还是由人先定
> - [ ] 验收写的是要跑的命令，不是「确认没问题」
> - [ ] 标出了哪些改动必须人审，并说明理由

**practice-02 · AI 审查从影子到门禁**
第二件事，写一份上线计划，让 AI 审查从影子运行走到合并门禁。

> **任务**：写出影子期怎么记录、看哪两个数、达到什么水平才升为门禁。
> **交付**：一页计划，包含影子期时长或样本量、要对比的指标、升级条件、门禁后的人工申诉通道。
> **检查**：
> - [ ] 影子期明确写了「不阻塞合并」
> - [ ] 两个指标都写了：意见被采纳的比例、人发现但它漏掉的数量
> - [ ] 升级条件是你们自己约定的数字，而且写了谁来拍板
> - [ ] 有申诉通道，而且涉及认证、支付的改动仍然必须人审

### 常见的坑 · verify

**verify-01 · 以为开了 worktree 就隔离了**
这里很多人会卡住：把「文件隔离」当成「环境隔离」。worktree 解决的是文件覆盖。数据库、端口、凭据、网络，需要你另外想。考试里看到「并行 agent 之间出现间歇性失败」，先看有没有共享的外部资源。

**verify-02 · 一个 agent 又写实现又写测试**
测试和实现出自同一个脑子，就容易互相迁就。你要的是测试独立于实现。别因为省事让同一个 agent 一把梭。

**verify-03 · 新的 AI 审查第一天就拦合并**
没经过影子运行就上门禁，噪声一多，团队会绕过它，甚至关掉它。这时候你既没有质量保障，又失去了信任。先影子，再校准，再升级。

### 小结 · wrap

**wrap-01 · 今天就记住这几句**
并行之前先切边界：范围不重叠才能并行，共享的接口先由人定。worktree 隔离文件，不隔离权限和环境。任务书写五样：目标、范围、基线、验收、何时停。合并是人的检查点，冲突总在同一个文件，回去改切分。验证要分层：自验证，测试独立于实现，CI 硬门禁，AI 审查第一道筛，人审按风险。AI 审查先影子运行，对人工校准后再当门禁。

**wrap-02 · 明天见**
今天讲的是人在场的时候。明天看没人盯着的时候：定时任务、事件触发的 agent，凌晨三点 CI 挂了，它能做什么、不能做什么。还有一件事：几十上百个工程师都在用编码 agent，配置到底该放在哪一层。明天交一张配置分层表。

## 课后小测

**Q1.** A team plans to run four coding agents in parallel on a refactor. Two of the four tasks both require changing the same shared interface definition. What should the team do?
A. Let both agents change the interface and resolve conflicts at merge time.
B. Have a person settle the interface first, or order the two tasks one after the other, then let the agents implement against it.
C. Give the two agents the same task brief so they reach the same result.
D. Run all four agents in one shared directory so changes are visible immediately.

- Answer: B
- Explanation: Tasks that touch the same interface are not independent, so they should not run in parallel as-is. Settling the interface first, or ordering the tasks, removes the hidden shared contract. A defers a design conflict to merge time, C duplicates work, and D removes workspace isolation.
- 解析：两个任务都要改同一个接口，就不是互相独立的任务。先由人把接口定下来，或者排成先后，再让 agent 去实现，才能消除偷偷共享的约定。A 是把设计冲突拖到合并时；C 是重复劳动；D 干脆把隔离拿掉了。

**Q2.** Over a week, a team of coding agents produced 40 merge requests, and 9 had merge conflicts. In 8 of those 9, the conflict was in the same shared wrapper file. What is the most likely root cause?
A. The agents are too slow at resolving conflicts.
B. The task split lets several tasks edit the same file at once.
C. The CI system is misconfigured.
D. The agents do not run tests before submitting.

- Answer: B
- Explanation: Conflicts clustered in one file point to the task split, not to individual agent quality. Several tasks are changing the same file, so the shared piece should be done first or assigned to one task.
- 解析：冲突集中在同一个文件，说明问题在任务切分，而不是某个 agent 的水平。多个任务同时改一个文件，应该把共享部分先做掉，或者只交给一个任务。

**Q3.** A team starts an AI code reviewer in shadow mode. After 120 changes, humans flagged 30 as problematic. The AI flagged 45, and 21 of those matched the human flags. Which two conclusions are supported? Select two.
A. About half of the AI's flags were not confirmed by humans, so it is noisy.
B. The AI missed 9 of the changes that humans flagged.
C. The AI is ready to become a required merge gate.
D. Human review of authentication changes can now be dropped.

- Answer: A, B
- Explanation: 21 of 45 flags matched, so a little over half were not confirmed, which indicates noise. Humans flagged 30 and the AI matched 21, so 9 were missed. These numbers do not justify making it a gate yet, and risky changes such as authentication still need human review.
- 解析：45 条里只有 21 条和人一致，过半没有被确认，说明噪声偏大；人标了 30 个，它命中 21 个，漏了 9 个。这个水平还不能直接当门禁，认证相关的改动也仍然必须人审。

---

## 今天配套的官方内容

1. **视频 · Giving coding agents their own computers: How Cursor built cloud agents**（Anthropic 官方 YouTube，全长 14:35）
   - 看哪段：全片
   - 为什么看：很多 agent 同时开工，每个自己一台云端电脑。Cursor 讲他们为什么走到这一步。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/BbYSGxtsMic>，原视频：<https://www.youtube.com/watch?v=BbYSGxtsMic>

2. **官方文档 · [Run parallel sessions with worktrees](https://code.claude.com/docs/en/worktrees)**（Claude Code文档，预留 10 分钟）
   - 看哪里：「Isolate subagents with worktrees」
   - 为什么看：先切边界再并行，最直接的做法在这里。
   - 打开方式：点链接到官网看，免费

3. **官方课程 · [AI in the PR review loop（The AI-native SDLC playbook）](https://academy.claude.com/courses/ai-native-sdlc-playbook/ai-in-the-pr-review-loop)**（Claude Academy，整节官方标注 5 分钟）
   - 看哪里：「Governance considerations」
   - 为什么看：生成快过审查时人怎么管，看这一节。
   - 打开方式：点链接到官网看，免费，不登录也能看
