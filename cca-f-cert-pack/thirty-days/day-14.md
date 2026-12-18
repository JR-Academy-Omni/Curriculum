# Day 14 · 先出计划还是直接改，结果不对时怎么往下磨

| 项 | 内容 |
|---|---|
| 所属阶段 | 第 11–15 天 · MCP 落地，配好 Claude Code |
| 考纲对应 | 3.4 判断什么时候用 plan mode、什么时候直接执行；3.5 用迭代技巧逐步改进结果（官方考纲 v1.2，Domain 3） |
| 学完能做到 | 能判断一项改动该用 plan mode 还是直接执行；结果不对时，会用例子、测试、反向提问和“一次说全 / 逐个修”来往下磨 |
| 今天的小练习 | 五个改动需求各判一次 plan mode 还是直接做，写一句理由；把一次“改完还是不对”的对话改写成迭代版本 |
| 旁白 | 约 3,300 字，一个人讲 15 分钟左右 |
| 素材 | 本包 L08「第四层：plan mode、迭代方法与 CI/CD」前两小节；`../SYLLABUS_OFFICIAL.md` 第五节 3.4、3.5 |

---

## 开场 · 开场

### welcome-01 · 欢迎回来

你好，我是小飞老师。欢迎来到第十四天。

昨天我们把团队里反复要做的事，装进了自定义命令和 skill，又用 `.claude/rules/` 里带路径的规则，管住了散在几十个目录里的同一种文件。到这里，Claude Code 的“配置”这一块，该放哪、谁生效，你心里应该有一张图了。

今天换一个角度。配置配好了，真到干活的时候，你面前其实有两个更朴素的问题。一个是：这件事，我是让它先出个计划再动手，还是直接让它改？另一个是：它改完了，结果不对，我该怎么往下磨，才不会越磨越偏？这两个问题，就是考纲里的 3.4 和 3.5。

### welcome-02 · 为什么这两条值得单独讲

这两条看着像“用法常识”，考试里却经常出成场景题，因为它们考的是判断，不是背诵。题目会给你一个具体的改动需求，再给你四种做法，问你哪一种最省事、最不容易返工。选错的人，往往不是不懂 plan mode，而是把一件小事想复杂了，或者把一件大事想简单了。

### welcome-03 · 今天下课你手里有什么

今天下课，你手里有两样东西。一张五行的小判断表：五个改动需求，各自该走哪条路，理由是什么。还有一段改写过的对话：把“改完还是不对”的那种来回，换成一个有章法的迭代流程。

好，我们开始。

## 讲解 · 先出计划，还是直接动手

### idea-01 · 一条判断线

先讲 3.4。判断用 plan mode 还是直接执行，我给你一条线：看这个改动有多大、有多少种做法、牵涉多深。

需要先出计划的，是这几种情况。改动大。有好几种合理的做法，你自己也没想好选哪个。牵涉架构层面的决定。要动很多个文件。举个具体的：团队想把整个项目里用的一个库换掉，影响四十五个以上的文件。这种活，你让它上来就改，改到第二十个文件，发现前面选的做法和后面冲突，前面二十个文件白改了。先用 plan mode 看清楚、定好方案，再动手，省的是返工。

直接执行的，是范围清楚的小改动。比如一个单文件的 bug，报错信息明明白白指到了哪一行。或者给一个表单加一个日期校验。这种事，你让它先写一份计划，计划比改动本身还长，纯属多绕一圈。

### idea-02 · 两种模式可以接着用

这里很多人会卡住：以为二选一。其实它们可以接着用。大改动的时候，先用 plan mode 把代码库摸清楚、把方案定下来，方案你点头以后，再切到直接执行，照着方案一路改下去。

还有一个配套的招。探索阶段输出特别多的时候，比如要在几百个文件里找某个库到底用在哪、怎么用的，别让这些输出全灌进主对话。交给 Explore subagent，让它在自己的上下文里翻，翻完只把摘要带回来。主对话干干净净，后面做决定的时候脑子也清楚。这个思路你在第四天讲 subagent 的时候已经见过了：脏活交给隔离的上下文，只收结论。

我再补一句。plan mode 在权限模式里也有一席之地，defaultMode 的取值里就有一个 `plan`，意思是先出计划、不动手。知道它是同一个东西就行，今天不展开。

## 讲解 · 结果不对，怎么往下磨

### read-01 · 四种往下磨的办法

再讲 3.5。结果不对，是常态，不是意外。关键是，下一步怎么走。考纲和我们的课文里，把常见的情形分成了四种，每一种对应一个办法。

第一种，你的文字说明，它总是理解得不一样。你写了三遍“把日期规整一下”，它每次规整出来的样子都不同。这时候别再改措辞了，给它两三组具体的输入和输出。“这条进来，那条出去”，直接示范。文字说明有歧义，例子没有。

第二种，要求多、边界多。比如一个转换函数，要处理十几种输入格式，还有各种缺值的情况。这时候先写测试，把测试跑起来，再把失败的结果贴给它，让它照着失败的地方改。一轮改一批，一轮轮收窄。测试是不会跟你争论的，它只会说红还是绿。

第三种，你自己也没想全的新领域。比如你要给团队做一套缓存，可你对缓存失效、故障处理这些坑并不熟。这时候让它反过来问你问题，这叫 interview pattern。让它先把该问的问出来，缓存多久过期、数据源挂了怎么办，你一边答，一边把自己没想到的坑补上。

第四种，说的是你有好几个问题要它改。如果这几个问题互相影响，改一个会牵动另一个，那就在同一条消息里把它们全说清楚，让它整体考虑。如果几个问题互不相干，就一个一个修，别混在一起，免得它顾此失彼。

### read-02 · 一个完整的小场景

我用一个场景把这四种串一下。设想你们团队有个导入工具，要把客户发来的各种日期写法，统一成一种格式。有人写二〇二六年十二月五号，有人写五号十二月，有人只写月份，有的格子干脆是空的。

你第一次的说明写得很干脆：“统一日期格式”。结果它改出来一种样子，下一次又改成另一种。这是第一种情形，该给例子了：三条真实的输入，各配一条你想要的输出，包括那个空格子该怎么办。

例子给了，大部分对了，可边界还漏：只有月份的怎么处理，两位数的年份怎么处理。这是第二种情形，先写一组测试，覆盖这些边界，跑一遍，红了几条，把失败的贴给它。它改，你再跑，直到全绿。

整个过程里，你没有一次是靠“再强调一遍”解决问题的。你每一步，都是给它更具体的东西：例子、测试、失败信息。这才是迭代的味道。

## 课堂提问 · 考考你

### check-01 · 三句快问

停一下，考你三句。

第一句：一个单文件的 bug，报错信息指到了某一行，你要用 plan mode 吗？不用，直接执行。范围清楚，计划比改动还长。

第二句：要把整个项目的测试框架换掉，影响四十多个文件。该用什么？plan mode，先看清楚再动手。要是想把大量探索的输出挡在主对话外面，探索交给 Explore subagent。

第三句：你对它说了三遍同一个要求，它每次理解得都不一样，第四遍怎么办？别说第四遍了。给两三组具体的输入输出例子。

答对这三句，今天一半的考点你就拿到了。

## 老师演示 · 我怎么带一次大改动

### demo-01 · 从 plan mode 开始

我来演示一下，一次大改动我自己会怎么走。

设想你们的项目里有一个日志库，现在决定换成另一个，调用的地方散在四十多个文件里。我不会上来就说“把日志库换掉”。我先让它进入 plan mode，只做一件事：搞清楚现状。日志库在哪些文件里被用到，用了哪几种调用方式，有没有人包过一层自己的封装。

这一步输出会很多，我让 Explore subagent 去翻，翻完只把摘要带回主对话。摘要里我关心三件事：调用点大概分几类，哪一类最难换，有没有测试盖着。

然后我让它根据摘要出一份计划。我读这份计划，读的时候我问自己：顺序对不对，先换封装再换调用点，还是反过来？哪一步出了问题，能不能单独退回来？计划里有没有哪一块，它其实在猜？有猜的地方，我就回去补信息。

### demo-02 · 计划点头以后

计划我点头以后，才切到直接执行。执行的时候，我让它按计划一类一类地改，每改完一类就跑一遍测试。测试红了，我把失败信息直接贴回去，让它收窄到那一类的问题。

你看，整个流程里，plan mode 和直接执行不是对立的，它们是一前一后。探索和决策在前面，动手和验证在后面。而且“迭代”这件事，在后面一直在发生：不是一次改完，是一类一类地收窄。

## 你来做 · 你来做

### practice-01 · 第一件：五个需求各判一次

现在轮到你。第一件事，下面五个改动需求，每个写一行：plan mode 还是直接做，一句理由。

一，给一个函数补一个明显缺失的空值判断，报错在哪一行写得很清楚。二，把单体仓库里一个共用的数据模型换成新结构，十几个服务都在引用。三，改一个按钮的文案。四，在一个你不熟悉的老模块里，找出为什么导出的报表金额偶尔对不上。五，给一个已有的接口加一个必填参数，调用方分散在几十个文件里。

写的时候别急着套口诀，想想它有多大、有几种做法、牵涉多深。

### practice-02 · 第二件：把一次对话改写成迭代版本

第二件事。回想你最近一次和 Claude Code 来回了三四轮还是不满意的经历。把那段对话，改写成迭代版本：第一步，你该补什么例子；第二步，你该写哪几条测试；第三步，你该让它反过来问你什么。哪怕是凭记忆编的一段场景，也写出来。

写完这两件事，今天就做完了。

## 常见错误 · 这里很多人会卡住

### verify-01 · 四个常见的坑

再说四个常见的坑。

第一个，所有事情都先出计划。小改动也要计划，计划成了仪式，节奏被拖慢。判断线是大小、做法的多少、牵涉的深浅，不是“稳妥”。

第二个，大改动直接上手。第二十个文件才发现方案走偏，前面的活全部要重做。

第三个，结果不对就重复自己的要求，措辞越写越狠，语气越来越重。文字说明有歧义，换措辞不会消除歧义，例子才会。

第四个，把互相影响的问题拆成几条消息一条一条修。它每次只看一个问题，修完这个，那个又坏了。互相牵动的问题，要放进同一条消息里让它统筹；互不相干的才拆开。

## 小结与小测 · 小结与小测

### wrap-01 · 今天就记三句

今天就记三句话。一，改动大、做法多、牵涉深、文件多，先 plan mode；范围清楚的小改动，直接做；两者可以先后接着用，探索输出多就交给 Explore subagent。二，结果不对，别重复措辞：说不清就给两三组例子，边界多就先写测试再贴失败结果，自己没想全就让它反过来问你。三，几个问题互相影响，一条消息说全；互不相干，一个一个修。

明天是这一段的关卡日：我们把 Claude Code 放进 CI/CD。没有人盯着的时候，它怎么跑、怎么停、怎么控制花费、怎么少报废话。明天见。

### 小测（5 题）

> 匠人自己出的题，不是官方题。题干和选项是英文，解析是中文。

**1.** A developer is asked to change the signature of a utility function used by about 50 files across a monorepo. Several designs are possible: add an optional parameter, introduce a new function, or wrap the old one. Which approach is the best fit?

- A. Run in direct execution mode and let Claude edit files one by one, fixing conflicts as they appear.
- B. Use plan mode to explore usage and settle the design first, then execute the agreed plan.
- C. Write a CLAUDE.md rule saying "be careful with signature changes" and proceed directly.
- D. Ask Claude to make the change in five files first, then decide on the design.

答案：B。改动大、有多种做法、牵涉的文件多，正适合先在 plan mode 里查清调用点、定下方案，再执行，省返工。A 容易改到一半发现方案不对；C 的 CLAUDE.md 只是引导，解决不了“没想好用哪种做法”；D 拿五个文件试水，方案还是没有先定下来。

**2.** A stack trace shows a null pointer on one line of a single file, and the fix is a missing null check. What is the most efficient way to proceed?

- A. Enter plan mode, produce a written plan, then execute it.
- B. Delegate the investigation to an Explore subagent before touching the file.
- C. Ask Claude to interview you about the requirements first.
- D. Execute the fix directly.

答案：D。范围清楚的单文件小改动，直接执行就行。A 的计划会比改动本身还长；B 的 Explore subagent 用来隔离大量探索输出，这里没有探索可言；C 的反向提问适合你自己也没想全的新领域。

**3.** A prompt asking Claude to "normalise customer names to a consistent format" produces a different style each time. Rewording the instruction twice has not helped. What should the developer try next?

- A. Provide two or three concrete input and output pairs showing the target format.
- B. Add emphasis words such as "ALWAYS" and "EXACTLY".
- C. Split the instruction into separate messages, one rule at a time.
- D. Switch to plan mode so Claude can think longer.

答案：A。文字说明有歧义，换措辞消除不了歧义，两三组具体的输入输出例子才能把目标形态示范出来。B 只是加重语气；C 把规则拆开发，并不能让每条规则更清楚；D 的 plan mode 管的是先计划后动手，不管格式理解不一致。

**4.** A team asks Claude Code to build a rate limiter. Nobody on the team has built one before and they do not know which failure cases matter. Which technique best surfaces the missing considerations?

- A. Let Claude interview the team with questions about expiry, bursts and what to do when the backing store is down, then build from the answers.
- B. Ask Claude to copy an implementation from a popular library.
- C. Write one failing test for the happy path only and iterate until it passes.
- D. Write the full implementation first and review it afterwards.

答案：A。自己也没想全的新领域，适合让它反过来问你问题，把边界和故障处理提前问出来。D 先写完再看，缺的考虑会晚发现；B 抄实现不等于理解你们的约束；C 只测正常路径，正好漏掉了没想到的坑。

**5.** After one session, three problems remain. Problem one and problem two both come from the same date-parsing function and fixing one tends to affect the other. Problem three is an unrelated typo in a README. What is the best way to report them?

- A. Send all three in one message, since a single message is always more efficient.
- B. Send each problem in its own message, in any order.
- C. Send problems one and two together in one message, and fix the README typo separately.
- D. Fix the README typo first and ignore the others until it is merged.

答案：C。互相影响的问题放在同一条消息里，让它统筹考虑；互不相干的问题单独处理。A 把无关的也混进来，B 把相互牵动的拆开会顾此失彼，D 没有依据。

---

## 今天配套的官方内容

1. **视频 · The Explore → Plan → Code → Commit workflow in Claude Code**（Anthropic 官方 YouTube，全长 3:11）
   - 看哪段：全片
   - 为什么看：先探索、再计划、再写、再提交。今天五个需求判 plan mode，就拿这条流程当尺子。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/xJQuF02NAK8>，原视频：<https://www.youtube.com/watch?v=xJQuF02NAK8>
   - 配套图文课：[The explore → plan → code → commit workflow（Claude Code 101）](https://academy.claude.com/courses/claude-code-101/the-explore-plan-code-commit-workflow)，官方标注 8 分钟

2. **视频 · Building verification loops in Claude Code**（Anthropic 官方 YouTube，全长 3:08）
   - 看哪段：全片
   - 为什么看：结果不对时光说“再改改”没用，看怎么给 Claude 一个能自己检查的办法。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/mQZB0l-rhxE>，原视频：<https://www.youtube.com/watch?v=mQZB0l-rhxE>
