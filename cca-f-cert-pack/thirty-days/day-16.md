# Day 16 · 写明判据，误报才会降

| 项 | 内容 |
|---|---|
| 所属阶段 | 第 16–20 天 · Prompt 与结构化输出 |
| 考纲对应 | 4.1 设计带明确判据的 prompt，提高精度、降低误报（官方考纲 v1.2，Domain 4） |
| 学完能做到 | 把“仔细一点”“只报重要的”这类态度词，改写成能检查的判据：报什么、跳过什么、什么条件下才标；知道误报多时先关掉那一类，再改 prompt |
| 今天的小练习 | 把一段 code review prompt 里的模糊要求改成明确判据，并列出它该报和不该报的各三种情况 |
| 旁白 | 约 3,300 字，一个人讲 15 分钟左右 |
| 素材 | 本包 L09「Step 1 · 生产级 Prompt 设计」中“System prompt：明确判据 > 模糊态度词”一节；`../SYLLABUS_OFFICIAL.md` 第五节 4.1 |

---

## 开场 · 开场

### welcome-01 · 欢迎回来

你好，我是小飞老师。欢迎来到第十六天。

这一段的前面五天，我们把 Claude Code 配好了，昨天还把它放进了 CI/CD：每个 PR 推上来，自动审一遍。我们当时说，审查工具最怕的是误报，开发者看了几次全是废话，就不再看了。今天开始，我们进第四域，Prompt Engineering 和结构化输出，权重百分之二十。第一课就从这个误报讲起：它到底是怎么来的，prompt 里该怎么写，才能把它压下去。

### welcome-02 · 这一域怎么学

先说一句这一域的总思路，因为它能帮你省很多力气。这一域考的不是怎么把一段话写得漂亮，是“遇到什么问题，该用什么手段”。有些问题，用 prompt 解决，而且得写对。有些问题，不管你把 prompt 写得多狠，都不是 prompt 能解决的，得靠 schema、校验、独立实例。今天是第一类里最基础的一课：怎么写明确的判据。

### welcome-03 · 今天下课你手里有什么

今天下课，你手里有一段改好的 code review prompt，还有一张“该报三种、不该报三种”的小清单。

好，我们开始。

## 讲解 · 态度词为什么没用

### idea-01 · 一句话，两个结果

先看一个场景。一个做求职工具的团队，里面有个模块，审一遍简历的措辞专业不专业。prompt 里就写了一句：“标出不专业的措辞。”

你猜会发生什么？同一句“负责端到端交付”，在一份简历里被标成了问题，在另一份里被放过了。不是模型坏了，是你这句话没有给它任何边界。“不专业”是什么意思，由它每次临场去理解。

这类话我们叫态度词，也叫模糊指令：“保守一点”，“只报有把握的”，“用你的最佳判断”。听起来都很负责，可它们没有一个能让你检查：它到底是按什么标准做的决定？标准是空的，结果就是飘的。

### idea-02 · 判据长什么样

那什么叫明确的判据？它有三个部分。

第一，写清楚要标什么。比如：编造的雇主名称，编造的量化数字。第二，写清楚要跳过什么。比如：中英文混排，个人的排版偏好。第三，给触发条件。比如：“只有当描述里的数字，在正文别的地方找不到出处的时候，才标。”

你看，这三部分任何一个人拿来都能检查。一份简历进来，里面有一个“提升销量百分之三百”，正文别处没出处，标。有一个中英混排的标题，跳过。没有一句要靠“专业感”去判断。

这里有个简单的自检方法：把你写的判据递给一个没参与项目的同事，让他拿一份真实的简历去对，他和模型得出的结论应该一样。要是他得先问你“这个算不算”，那条判据就还不够明确。

还有一个细节：校准用的例子，要用具体的样例，不要用散文去描述。“这可能显得不专业”，这句话本身就逼着模型去猜它是什么意思。换成一个具体的反例，歧义就消失了。

## 讲解 · 代码审查里的误报

### read-01 · 考纲最爱考的场景

这个考点，考纲 4.1 最常见的出法，就是代码审查误报多。给你一个 CI 里的自动审查，开发者抱怨它报了一堆没用的东西，问你怎么改。

有三个动作，按顺序记。

第一个动作，写清楚报什么、跳过什么。bug 和安全问题要报，个人风格不报。注意，“保守一点”“只报有把握的”这类话，在这里一点用没有。你要写的是类别：越界访问、没有校验的用户输入、把用户输入直接拼进数据库语句，这些是要报的。变量命名偏好、空行多少，这些不报。

第二个动作，每个严重级别配一段代码例子。你想让它分“严重、一般、建议”三档，就给每一档放一段具体的代码，说明这一段为什么算这一档。光写“严重的问题”四个字，它每次标的“严重”不是同一个东西。有了例子，分级才稳定。

第三个动作，某一类误报特别高的时候，先把这一类关掉，改好 prompt 再打开。为什么要这么做？因为误报多的那一类，会拖累大家对其他结论的信任。开发者一旦因为这一类不再看，你报得再准也没人读。先止血，再治病。

还有一点，读题的时候很有用：题干里要是出现“开发者不再看审查意见”“团队开始忽略自动评论”，这几乎是在告诉你，考的是误报和信任。这时候选项里能给出新边界的，才是好答案；只会让语气更重的，往后排。

### read-02 · 为什么不是“再强硬一点”

这一域有一根贯穿的主线，我现在先埋下，后面几天你会反复碰到：“把 system prompt 的指令写得更强硬”，在考场上，极其常见地是错误答案。

它听起来负责任。“我已经明确要求它只报重要的问题了呀。”可强硬的措辞，给的是一种确定的假象。你只是把一句没边界的话，说得更大声。边界还是空的。判据不一样，判据是边界本身。所以看到选项里有“加强语气”“加大写的 MUST”，先停一下，问自己：这个选项有没有给出新的、可检查的标准？没有，多半就是干扰项。

## 课堂提问 · 考考你

### check-01 · 三句快问

停一下，考你三句。

第一句：prompt 里写“只报高置信度的问题”，能降误报吗？不能稳定地降。它没有给出“什么算高置信度”的边界，还是靠模型自己体会。要写类别和触发条件。

第二句：某个类别，比如命名建议，误报特别高，怎么办？先把这一类关掉，改好 prompt，再打开。

第三句：想让分级稳定，除了写“严重”“一般”这些字，还要加什么？每一档配一段具体的代码例子。

## 老师演示 · 把一段含糊的 review prompt 改成判据

### demo-01 · 原来的样子

我来演示一下，我怎么改一段 review prompt。场景是考试里的 CI 自动审查。

原来的 prompt 是这样的：“仔细审查这段代码，只报重要的问题，保守一点，有把握再说。”

我读这句话，问自己三个问题。“重要”是什么，谁来判断？“保守”保守到什么程度？“有把握”，把握是什么，是模型自己觉得对，还是有证据？三个问题，prompt 里一个答案也没有。这就是误报多的根因，不是模型不够仔细。

### demo-02 · 改成什么样

我会这样改。先写要报的：会导致错误行为的 bug，比如循环边界差一位、空值没判断就用；安全问题，比如把用户输入直接拼进查询语句。再写不报的：命名偏好，格式和空行，这些交给格式化工具。再写触发条件：只有当你能指出具体哪一行、会在什么输入下出错，才报；指不出来的，不报。

然后分级。严重级别，我给它放一段“用户输入直接拼进查询语句”的代码；一般级别，放一段“没处理空列表”的代码；建议级别，放一段“可以更简洁但行为正确”的代码。三档各一个，分级就不会飘。

改完以后，我不会直接上线，会拿一批真实的 PR 先跑一遍，对着结果看。要是发现“建议”那一档的发现特别多、开发者基本都不采纳，就先把这一档关了，只留严重和一般，等 prompt 再改好了，再打开它。

再补一条我常加的：对每一类要报的问题，写一句“什么情况下它其实不算问题”。比如空值没判断，但上一行已经保证了不会为空，那就不报。这类“放行条件”写出来，是在帮模型少冤枉好人，误报往往就是从这里降下去的。

你看，整段改写里，没有一个新的形容词。每一句都是一个能检查的条件。

## 你来做 · 你来做

### practice-01 · 第一件：改写 code review prompt

现在轮到你。第一件事，拿下面这段含糊的 prompt：“认真审查这个 PR，只指出重要的问题，不要太啰嗦。”把它改成明确判据。你要写三部分：报什么，跳过什么，触发条件。再单独列两张清单：该报的三种情况，不该报的三种情况，每种情况写一句具体的代码场景。

### practice-02 · 第二件：再改两句态度词

第二件事。再找两句你自己写过的、或者见过的态度词，比如“语气要专业”“只提取重要信息”，各改写一遍：改成报什么、跳过什么、什么条件下才触发。每句改完，问自己：别人拿到它，能不能不问我就检查出对不对？

写完这两件事，今天就做完了。

## 常见错误 · 这里很多人会卡住

### verify-01 · 四个常见的坑

说四个常见的坑。

第一个，加强语气。大写，感叹号，“必须”“绝对”，这是把没有边界的话说得更大声，不是给了边界。

第二个，只写要报的，不写要跳过的。不写跳过什么，它就自己决定，风格问题也会报上来。

第三个，用散文描述标准，不给具体例子。“可能显得不专业”这种话，逼着模型自己解释。换成一个具体反例。

第四个，误报高的那一类留着不管，指望整体慢慢变好。开发者先失去的是信任，你得先把那一类关掉。

## 小结与小测 · 小结与小测

### wrap-01 · 今天就记三句

今天就记三句话。一，态度词没有边界，要换成判据：报什么，跳过什么，什么条件下才标。二，分级要稳定，每一档配一段具体的代码例子；某一类误报特别高，先关掉，改好再开。三，把指令写得更强硬，多半是干扰项。

明天第十七天，我们讲 few-shot：什么时候靠例子，比靠指令更有效，例子该覆盖哪些边界情况，什么时候加例子其实是在治标。明天见。

### 小测（5 题）

> 匠人自己出的题，不是官方题。题干和选项是英文，解析是中文。

**1.** A CI reviewer prompt says "Be conservative and only report issues you are confident about." Developers still complain about noisy comments on naming and spacing. Which change is most likely to reduce false positives?

- A. Replace "conservative" with "very conservative" and capitalise the instruction.
- B. State which categories to report (bugs, security issues), which to skip (naming preferences, formatting), and require a specific line and failing input for every comment.
- C. Lower the model temperature so the output is more stable.
- D. Ask the reviewer to rate its own confidence from 1 to 10 and keep everything above 5.

答案：B。判据要写成可检查的条件：报哪些类别、跳过哪些类别、什么条件下才算数。A 只是加重语气，没有新增边界；C 的 temperature 管随机性，管不了标准；D 的自评分数同样没有给出边界。

**2.** A résumé checker prompt says "flag unprofessional wording". The same phrase, "owned delivery end to end", is flagged in one résumé and ignored in another. What is the best fix?

- A. List what to flag (for example, quantified claims that appear nowhere else in the document), what to skip (for example, mixed-language wording and layout preferences), and add concrete examples of each.
- B. Add "be consistent" to the prompt.
- C. Run each résumé twice and keep only comments that appear both times.
- D. Replace "unprofessional" with "extremely unprofessional".

答案：A。同一句话两种结果，说明“不专业”没有边界。写清要标什么、跳过什么，并用具体样例校准。B、D 都是态度词；C 只是过滤随机波动，没有改变标准本身。

**3.** A reviewer prompt gives the severity labels "critical", "major" and "minor" with a one-line description for each. In practice the labels are applied inconsistently across pull requests. What should be added?

- A. A rule that at most three comments may be critical.
- B. A longer prose description of each label.
- C. A short code example for each severity level showing why it belongs to that level.
- D. An instruction to avoid the word "critical" unless the author asks for it.

答案：C。每个严重级别配一段具体的代码例子，分级才会稳定。A 限制个数，不解决“什么算严重”；B 的散文描述仍然需要模型自己解释；D 避免用词，没有给判据。

**4.** One category of comments, "naming suggestions", produces most of the false positives, and developers have started ignoring the whole review. What should the team do first?

- A. Turn that category off, improve the prompt for it, and re-enable it once its precision is acceptable.
- B. Keep every category on and tell developers to read all comments carefully.
- C. Add "never give naming suggestions" to the top of CLAUDE.md.
- D. Remove the reviewer from the pipeline permanently.

答案：A。误报高的那一类会拖累大家对其他结论的信任。先关掉这一类，改好 prompt 再打开。B 让开发者继续忍受噪音；C 把 CLAUDE.md 当成硬约束并不可靠，而且问题在审查 prompt；D 因噎废食。

**5.** Which instruction gives the model something it can apply and a reviewer can check?

- A. "Flag only the issues a senior engineer would care about."
- B. "Use your best judgement about what matters."
- C. "Be careful and avoid false alarms."
- D. "Report a comment only when you can name the line and an input that triggers the bug; skip style preferences."

答案：D。D 给出了触发条件和跳过范围，任何人拿到都能检查。A、B、C 都是态度词：“资深工程师在意的”“最佳判断”“小心”都需要模型自己去解释。

---

## 今天配套的官方内容

1. **官方文档 · [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Be clear and direct」
   - 为什么看：把“仔细一点”换成能检查的要求，官方的写法对比在这里。
   - 打开方式：点链接到官网看，免费

2. **视频 · Claude Code Review, explained**（Anthropic 官方 YouTube，全长 6:57）
   - 看哪段：全片
   - 为什么看：Anthropic 做 Code Review 的两位负责人讲，怎么让 agent 报出来的问题值得信。听完再改你的 review prompt。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/ghg9q7ptPtg>，原视频：<https://www.youtube.com/watch?v=ghg9q7ptPtg>
