# Day 20 · 关卡 · 多实例、多轮 review

| 项 | 内容 |
|---|---|
| 所属阶段 | 第 16–20 天 · Prompt 与结构化输出 |
| 考纲对应 | 考点 4.6（Design multi-instance and multi-pass review architectures）；顺带收束 4.1–4.5 |
| 学完能做到 | 知道为什么让同一个会话自己检查自己不可靠；会设计独立实例复审、按文件分批再汇总的多轮架构 |
| 今天的小练习 | 为一个改了 40 个文件的 PR 设计 review 架构；把第 16–20 天的判据收成几句话写进自己的判据卡；再做本段 5 题自测 |
| 旁白 | 约 3,300 字，一个人讲 15 分钟左右 |
| 素材 | 本包 L09 Step 3、L08 第四层（CI/CD 一节）；`../SYLLABUS_OFFICIAL.md` 第五节 Domain 4 |

---

## 开场 · 开场

### welcome-01 · 欢迎

你好，我是小飞老师。欢迎来到第二十天。

昨天我们讲了校验、重试和批量处理。校验不过，就带着具体的错误再试一次；源文档里压根没有的信息，重试一百次也变不出来；批处理省一半钱，但只给不着急要结果的活。如果你昨天的小练习是认真写了的，今天你手里应该有一条抽取流水线的校验重试环。

### welcome-02 · 今天是 Domain 4 的关卡

今天是第四个域的最后一天，也是一个关卡日。第四个域叫 Prompt Engineering & Structured Output，权重百分之二十，和 Claude Code 那个域并列第二。它一共六条考点，我们前面五天走了 4.1 到 4.5，今天补上最后一条，4.6，多实例和多轮的 review 架构。

补完以后，我们把这五天的判据收成几句话，写进你自己的判据卡。考前你不会有时间翻五天的笔记，你只会翻那一张卡。

## 讲解 · 为什么自己审自己不靠谱

### idea-01 · 同一个会话里，它带着刚才的思路

先看一个很常见的做法。你让 Claude 写了一段代码，或者抽取了一份发票，接着在同一个对话里说：“好，现在请你仔细检查一遍刚才的结果。”

这个检查为什么靠不住？因为它是在同一个会话里。生成的时候那一整段推理，都还留在上下文里。它回头再看，是顺着自己刚才的思路在看，带着一种倾向：确认自己刚才的判断没错。同一个脑子，同一条思路，错的地方它多半会再走一遍。

这里很多人会卡住：觉得那我把检查的指令写得更严厉一点，“请极其仔细地检查，不要放过任何问题”。或者让它在原来的对话里多想一轮。素材里写得很清楚，这两样都改变不了根因。根因不是它不够认真，是它带着生成时的上下文。

### idea-02 · 起一个干净的独立实例

正确的做法，是起一次干净的独立调用来审。新的 messages 里，只放待审的内容，不带生成时那段推理。审的和写的，不是同一条思路。

你可能想到了，这和我们在第一域讲过的 subagent 是同一个道理。每个 subagent 跑在自己独立的 context window 里，不带父对话的历史，干完活把结果交回来。拿来做 review，就是现成的：审查的那个实例，是一张白纸，只看到代码和审查标准。

在 CI 里也是一样。我们第十五天讲过，把 Claude Code 放进流水线做自动 review，审查要另开一个实例。写代码的那个会话带着自己的思路，不容易挑出自己的错。这是官方说的，不是我的经验之谈。

### idea-03 · 新提交以后重跑，怎么不重复报

还有一个细节，是考纲里点到的。开发者看了第一轮 review，改了几处，推了新的提交。这时候审查要重跑。重跑的时候，把上次的发现一起交给审查的那个实例，让它只报两样：新出现的问题，和上次报了但还没修的。

为什么要这样？不这样，审查每次都从零开始，同一个问题每次都重新报一遍，已经修好的也要再看一遍。开发者看到满屏重复的评论，很快就不看了。我们前面讲误报的时候说过，开发者一旦不看，报得再准也白搭。

## 讲解 · 一个改了 40 个文件的 PR

### idea-04 · 一口气塞进去，注意力会被摊薄

好，现在来真的。场景是官方六个场景里的 Claude Code 接进 CI/CD：团队有一个自动 review 的流水线，今天来了一个大 PR，改了 40 个文件。

最省事的做法，是把 40 个文件的 diff 一口气全塞给一个审查实例。你在第 21 天会学到的东西，今天先借来用一下：窗口里的 token 越多，模型准确召回信息的能力越往下掉，官方管这个叫 context rot。装得下，不等于注意得到。40 个文件的内容混在一起，某个文件里一个不起眼的问题，很容易就被淹了。

所以大 PR 的思路是拆。按文件分批，每个文件，或者每几个相关的文件，交给一个独立实例，单独审。每个实例的上下文很小，只放自己那一份和审查标准，看得细。

### idea-05 · 拆了以后，要再汇总一轮

可是拆开有个代价。有的问题，只有放在一起才看得出来。比如 A 文件里改了一个函数的参数，B 文件里还按老的参数在调用。每个文件单独看，都没毛病。

所以大 PR 的架构一般是两层。第一层，按文件分批，各自独立审，出各自的发现。第二层，再起一个实例，拿着第一层的发现和必要的上下文，专门看文件之间的关系：接口对不对得上，改动是否前后一致，有没有哪两处发现其实是同一个问题的两面。

我得说一句诚实话。“按文件分批再汇总”这个具体的拆法，是我顺着前面讲的两条原理推出来的设计：独立实例不背生成时的思路，上下文小了看得细。官方考纲这一条的题目叫“设计多实例、多轮 review 架构”，考的就是你能不能拿这两条原理，在一个具体情境里做出合理的取舍。你不用背某一个固定的拆法，要能说清楚每一层为什么这样放。

### idea-06 · 别忘了前面四条判据，在 review 里照样用

还有一点，别把 review 当成一个独立的话题。它里面装的，全是前面几天的东西。

审查标准要写成明确的判据：报什么、跳过什么，bug 和安全问题要报，个人风格不报。某一类误报特别高，就先把这一类关掉，改好 prompt 再开。每个严重级别配一段代码例子，分级才稳。想要程序能读的结果，用 `--output-format json` 加 `--json-schema`，方便自动贴成 PR 的行内评论。写什么算重要、哪些路径跳过、小问题最多报几条，放在仓库根目录的 `REVIEW.md` 里。想让它自己停下来，用 `--max-turns` 管轮数，`--max-budget-usd` 管花费。

你看，这一天你要答的题，十有八九是这些东西的组合。

## 课堂提问 · 考考你

### check-01 · 两道快问

停一下，考你两句。

第一句：同事说，“我在生成代码的那个对话里，加了一句‘请用最严格的标准复查一遍’，应该就够了。”对吗？

不够。同一个会话带着生成时的思路，指令写得再狠，根因没变。要起一个干净的独立实例，只看待审内容。

第二句：大 PR 按文件分批审完了，每个文件都没问题，能直接放行吗？

不一定。跨文件的问题，单个文件看不出来。要再有一轮汇总，专门看文件之间的关系。

## 老师演示 · 我怎么给 40 个文件的 PR 设计 review

### demo-01 · 先定两个问题

我来演示一下，我拿到这个需求，会怎么想。需求是：团队的 PR 偶尔会改几十个文件，现在的 review 流水线把整个 diff 交给一个实例，报告又长又杂，误报多，开发者已经不太看了。

我先问自己两件事。第一，谁来审？不是写代码的那个会话，是独立实例。第二，一次看多少？不是 40 个文件一口气，要拆。

### demo-02 · 画三层

然后我画三层。第一层，按文件分批。每个独立实例拿到的东西很少：这个文件的改动，加上审查标准，也就是我们写好的明确判据，还有几个按严重级别分的例子。它出一份结构化的发现，用 `--json-schema` 约束格式，每条发现带文件、位置、严重级别和理由。

第二层，汇总实例。它拿第一层所有的发现，再加上必要的上下文，专门看跨文件的问题：接口对不对得上，同一个问题是不是在几个文件里重复出现。同时合并重复的发现，免得评论满屏。

第三层是出口。把结果贴成 PR 的行内评论。开发者推了新提交，重跑的时候，把上一轮的发现带进去，只报新的和没修的。

### demo-03 · 成本这一笔也要算

最后一件事，成本。拆成几十个实例，调用次数多了，花费会涨。所以我会给每个实例用 `--max-turns` 和 `--max-budget-usd` 设上限，让它自己停下来。只调短 job 超时，或者在 prompt 里写“最多试 5 次”，都不对，那不是让 Claude Code 自己收手的办法。

还有，这套多层的架构，不是每个 PR 都要上。改两个文件的小 PR，一个独立实例就够了。官方说的原则一直是同一句：先用最简单能解决的，简单的顶不住再加复杂度。大 PR 才值得拆。

## 你来做 · 你来做

### practice-01 · 第一件：设计 40 个文件的 review

现在轮到你。第一件事，拿一张纸，为一个改了 40 个文件的 PR 设计 review 架构。写清楚四样：谁来审，为什么不能是写代码的会话；怎么拆，每个实例拿到什么；汇总那一层专门看什么；重跑的时候怎么避免重复报。写完对一下，你有没有把“为什么这样放”也写上。写不出理由的地方，就是你还没吃透的地方。

### practice-02 · 第二件：把五天收成判据卡

第二件事，是关卡日的回顾。把第 16 到第 20 天的判据，收成几句话，写进你自己的判据卡的第四个域。我给你一个起点，你用自己的话改。

模糊的态度词，换成能检查的判据：报什么、跳过什么。格式飘，加三到五个覆盖不同边界的例子。要保证结构，用工具加 schema，可能缺的字段设成可空。语法错误靠 schema，语义错误靠校验加带错误的重试，源文档里没有的信息重试没用。能等的批量活走批处理，在线等结果的留同步。自己审自己不可靠，起独立实例；大 PR 拆开审，再汇总。

写完，再去做下面这一段的五道小测。

## 常见错误 · 这里很多人会卡住

### verify-01 · 三个常见的坑

最后说三个坑。

第一个，在同一个对话里让它“再检查一遍”，然后觉得检查过了。检查是做了，只是独立性没有。

第二个，一提到大 PR 就想换更大的窗口。装得下不等于看得细。拆开审，每个实例的上下文小，反而更准。

第三个，拆完了不汇总。每个文件都过了，跨文件的问题没人看。反过来，也不要把小 PR 也搞成三层，那是过度工程，成本和延迟都白搭。

## 小结与小测 · 小结与小测

### wrap-01 · 今天就记三句

今天就记三句话。一，自己审自己不可靠，因为同一个会话带着生成时的思路，要起干净的独立实例，只看待审内容。二，大 PR 按文件分批独立审，再有一轮汇总看跨文件的问题，小 PR 不用。三，重跑 review 时带上上次的发现，只报新的和没修的。

第四个域到这里走完了。明天我们进第五个域，Context Management & Reliability，从最基础的问题讲起：上下文里到底装了什么，长对话怎么不丢关键信息。明天见。

### 小测（5 题）

> 匠人自己出的题，不是官方题。题干和选项是英文，解析是中文。

**1.** A team generates a database migration script with Claude in one conversation, then adds in the same conversation: "Now review the script as strictly as you can." The review keeps approving scripts that later turn out to have errors. What is the most effective change?

- A. Make the review instruction longer and stricter, with a list of everything to check.
- B. Ask Claude to think through the script for one more round in the same conversation before it answers.
- C. Run the review in a fresh, independent instance that sees only the script and the review criteria.
- D. Lower the temperature for the review step.

答案：C。同一个会话带着生成时的思路，倾向于确认自己刚才的判断。把指令写得更严、在原对话里多想一轮，都改变不了这个根因。要起一个干净的独立实例，只放待审内容和审查标准。降 temperature 管的是随机性，管不了独立性。

**2.** A pull request changes 40 files. The pipeline sends the whole diff to one reviewer instance and the report misses issues buried in the middle of the diff. Which redesign fits best?

- A. Switch to a bigger context window and send the same diff.
- B. Review the files in separate independent passes, then run a final pass that looks at how the changes relate across files.
- C. Ask the same instance to read the diff twice.
- D. Review only the first ten files, which usually carry the main change.

答案：B。窗口里内容越多，召回越差，装得下不等于看得细。按文件分批各自独立审，每个实例上下文小；再用一轮汇总看跨文件的问题。换更大的窗口解决不了注意力被摊薄，读两遍还是同一个实例，只看前十个文件会直接漏掉后面的问题。

**3.** After the first automated review, a developer pushes a fix commit and the review runs again. Developers complain that old comments are repeated. What should the second run receive?

- A. Nothing extra, so that the review stays unbiased.
- B. Only the new commit, without the rest of the diff.
- C. A higher turn limit, so the reviewer can read more.
- D. The previous findings, with an instruction to report only new problems and ones that are still unresolved.

答案：D。重跑时把上次的发现一起给审查实例，让它只报新的和还没修的，才不会满屏重复。什么都不给，每次都会从零报一遍；只给新提交会看不到上下文；轮数上限和重复评论无关。

**4.** The team wants the review output to be pasted automatically as inline PR comments by a script, and to cap how much one review run can spend. Which combination fits?

- A. `--output-format json` with `--json-schema` for the structure, and `--max-budget-usd` for the spending cap.
- B. A prompt line saying "reply in JSON and stop after five attempts".
- C. A shorter CI job timeout and no structured output.
- D. `--system-prompt` to replace the default system prompt, which also caps the cost.

答案：A。`--output-format json` 加 `--json-schema` 让结果能被程序读取，`--max-budget-usd` 让 Claude Code 自己按花费停下。B 和 C 都是靠 prompt 或超时碰运气，不是让它自己收手的办法。`--system-prompt` 是把默认提示整个换掉，和花费上限无关。

**5.** A two-file PR arrives in the same pipeline. The platform lead proposes using the full three-layer architecture (per-file passes, a cross-file pass and a merge step) for every PR "to be safe". What is the best response?

- A. Agree: more passes always give better review quality.
- B. Disagree: use one independent reviewer instance for small PRs, and add layers only when the PR is large enough to need them.
- C. Agree, but only for security-related files.
- D. Disagree: small PRs should skip independent review and be reviewed in the author's session.

答案：B。先用最简单能解决问题的方案，简单方案顶不住再加复杂度。小 PR 一个独立实例就够，三层架构只会增加成本和延迟。小 PR 也不能回到作者的会话里自己审，独立性这一条不能丢。

---

## 今天配套的官方内容

1. **官方文档 · [Code Review](https://code.claude.com/docs/en/code-review)**（Claude Code文档，预留 10 分钟）
   - 看哪里：「How reviews work」
   - 为什么看：看官方的多 agent 复审怎么安排，和今天讲的多实例 review 对照。
   - 打开方式：点链接到官网看，免费

2. **官方 Notebook · Evaluator-Optimizer Workflow**（anthropics/claude-cookbooks，MIT 许可，预留 15 分钟）
   - 看哪里：「When to use this workflow」
   - 为什么看：一个写、一个评、再改。代码不长，能看清“评的人不该是写的人”怎么落地。
   - 放在哪：[`official/claude-cookbooks/patterns/agents/evaluator_optimizer.ipynb`](../official/claude-cookbooks/patterns/agents/evaluator_optimizer.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/patterns/agents/evaluator_optimizer.ipynb>
