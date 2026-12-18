# Day 26 · 模考 A：照正式考试的条件做一遍

| 项 | 内容 |
|---|---|
| 所属阶段 | 第 26–30 天 · 模考、复盘、考前冲刺 |
| 考纲对应 | 全部五个域（考试形式、时间分配与读题方法） |
| 学完能做到 | 知道怎么分配 120 分钟、怎么标记和回看；在真实压力下做完一整套 |
| 今天的小练习 | 在考证匠 CCAR-F 模考做一套 60 题、120 分钟，不查资料、不问 AI |
| 旁白 | 约 3,300 字，一个人讲 15 分钟左右 |
| 素材 | 本包 L14；`../../CLAUDE_CERT_FAMILY.md` 第二节；`../SYLLABUS_OFFICIAL.md` 第二节 |

---

## 开场 · 开场

### welcome-01 · 欢迎

你好，我是小飞老师。欢迎来到第二十六天。

昨天你把六个官方考试场景走了一遍，还闭卷做了一份十五题的阶段测试，标出了自己最弱的两个域。五个域的知识点，到昨天为止，我们全部讲完了。从今天开始，课程换一种节奏：不再讲新概念，改成练考试本身。

### welcome-02 · 今天的任务很简单

今天的任务只有一件事：做一套完整的模考。六十题，一百二十分钟，一口气做完。但这节课我不会让你直接去做，因为很多人第一次做模考，输的不是知识，是节奏。前面几题想得太细，后面十几题没时间读；或者某一题死磕，磕到最后心态崩了。所以我先花十五分钟，跟你讲清楚怎么分时间、怎么读题、怎么标记，然后你再去做。

### welcome-03 · 今天下课你手里有什么

今天下课，你手里会有一套模考的原始结果，还有你做题过程中标记的那些题。注意，今天只做题，不复盘。复盘是明天的事，今天先别急着对答案找原因，我后面会讲为什么。

## 讲解 · 照真考的条件来

### idea-01 · 模考不是练习，是预演

先说条件。做这套模考，你要按正式考试的样子来：六十题，一百二十分钟，一次做完，不查资料，不问 AI，不暂停。入口是考证匠的 CCAR-F 模考，网址是 jracademy.ai/certifications/exam/ccar-f/mock-exam。

为什么要这么苛刻？因为真考那天，你面对的就是这些条件：闭卷，全程监考，要在一百二十分钟里把题做完。如果你模考时边做边查，或者中途停下来想半小时，你测到的是另一个人，不是考场上的你。模考的价值就在于，它让你提前见到考场上的自己，哪里会慌，哪里会慢，哪里会手滑。

还有一件事要说在前面。平台的模考不是官方题库，它的分数不能换算成正式考试的量表分。你做出来七成对，不等于考场上就是七百二十以上。分数只是粗略参考，真正有用的是后天复盘时的错题分析。所以今天做完，不管分数好看还是难看，都别太当真，也别太灰心。

### idea-02 · 一百二十分钟怎么分

时间怎么分？六十题一百二十分钟，平均一题两分钟。但我不建议你真的匀速做，因为有的题读一段场景材料就要一两分钟，有的概念题十几秒就能定。

我的建议是这样：目标是一百分钟左右做完第一遍，留二十分钟回头看你标记过的题。一百分钟，意味着做到第三十题的时候，你大概用掉五十分钟。你可以在第三十题那里看一眼剩余时间，快了就稳着走，慢了就要提速。

再给你一条硬规矩：单题超过三分钟还没有头绪，别再磨了。选当前最可能的那个答案，标记，往下走。这条规矩的道理很简单，一道题最多就是一题的分，你不能为了它，把后面五道本来会做的题的时间搭进去。

### idea-03 · 正式考试从六个场景抽四个

模考的时候，还有一个小动作：留意每道题属于哪个场景。正式考试是从六个场景里抽四个，你可以把属于同一个场景的题放在一起想。你做的时候，读完一个场景的背景，就把这个背景的约束放在脑子里：这是客服系统，还是研究系统，还是 CI 流水线？同一场景的几道题，约束是共用的，读第一道题时花的力气，后面几道都用得上。

这也是为什么我一直说，别押题。你考试那天遇到哪四个场景，现在不知道，所以今天这套模考，请你把六个场景都当成会出现的来对待。

## 讲解 · 每道题的固定读法

### read-01 · 先读最后一句

接下来讲读题。我希望你每道题都按同一个顺序处理，顺序固定下来，你就不用每次临场想怎么读，把脑子留给判断。

第一步，先读最后一句。最后一句是问题本身。它在问“最合适的做法是什么”，还是“第一步该做什么”，还是“哪个风险最大”？这三种问法，答案完全不同。同一段背景，问第一步，答案往往是排查或者确认；问最合适的做法，答案是改造本身。很多人把背景读完才发现自己不知道在问什么，只好重读一遍，白白浪费三十秒。

### read-02 · 再读场景，圈约束

第二步，再回头读场景，把约束圈出来。约束一般有几类：能不能改架构，哪些动作必须每次都执行，什么情况要转人工，上下文和成本有没有上限。

这一步最关键，因为 CCAR-F 的选项常常是“都对，但只有一个最优”。拉开差距的，就是题干里那一两个约束词。题里写“绝对不能发生”，你就该往确定性的机制想，比如钩子里的 PreToolUse 拒绝；题里写“偏好”“语气”，用 prompt 就够了；题里写“成本敏感”，那堆很多 agent 的方案就要打问号。

### read-03 · 找线索，逐个排除

第三步，找线索。题干里的细节，通常直接指向答案。循环为什么提前结束，工具为什么被选错，规则为什么没被执行，这些细节不是随便写的，它们就是线索。

第四步，逐个排除。我教你一个排除顺序，三刀砍下去，通常只剩一个。第一刀，划掉靠 prompt 叮嘱来保证“必须执行”的选项，因为 prompt 是概率性的，不能当成百分之百的保证。第二刀，划掉让模型自己评自己的选项，同一个会话自己检查自己，不可靠。第三刀，划掉为了一个小问题就重做整个架构的选项，过度工程。三刀下来，剩下的那个，往往就是答案。

## 课堂提问 · 考考你

### check-01 · 两道快问

停一下，考你两句。

第一句：做到某一道题，你读了三分钟，两个选项之间一直摇摆，怎么办？

想好了吗？选当前更倾向的那个，标记，往下走。回头再看。

第二句：同事问你，模考做了一个小时，觉得有点累，能不能中间停十分钟休息？

不能。今天的条件就是不暂停。真考是一百二十分钟的闭卷，你要先在模考里练出一口气做完的体力。

## 老师演示 · 我怎么读一道题

### demo-01 · 题干和选项

我来演示一下，我会怎么读一道题。这道题是我自己编的，用来演示读法，不是任何官方题。

场景是一个客服 agent，负责处理退款。团队的要求是：超过额度上限的退款，必须有人批准，绝不能自动执行。现在团队的做法，是在 system prompt 里写了一条规则，“超过上限必须转人工”，可上线以后，偶尔还是有超额退款被自动执行了。问题是：最可靠的改法是什么？

四个选项。A，把那条规则在 prompt 里加粗，再重复写两遍。B，在退款工具调用之前加一个 PreToolUse 钩子，金额超过上限就直接拒绝，并把单子交给人。C，在退款工具调用之后加一个 PostToolUse 钩子，发现超额就把钱追回。D，再加一个审核 agent，让它复查主 agent 的每次退款决定。

### demo-02 · 我的四步

我按四步来。先读最后一句：最可靠的改法，所以是在问怎么得到确定性。再读场景，圈约束：“必须”“绝不能”，这是硬性要求。找线索：规则已经写在 prompt 里了，可是偶尔还是没被执行，这就是典型的信号，prompt 里的规则靠不住。

然后排除。A，还是在 prompt 里叮嘱，三刀里的第一刀，划掉。C，PostToolUse 是在调用之后触发，钱已经退出去了，方向反了，划掉。D，让另一个 agent 复查，等于还是靠模型的判断，没有确定性，还多了复杂度，划掉。剩下 B，在调用之前拒绝，这是硬性的，不依赖模型听不听话。

你看，整个过程我没有回忆任何背诵的结论，就是按顺序读，约束一圈，线索一找，排除三刀，答案自己出来了。你今天做题，请就这样做。

## 你来做 · 你来做

### practice-01 · 第一件：做完整套模考

好，轮到你了。第一件事，就是去做这套模考。找一个两小时不会被打断的时间，把手机放到别的房间，关掉所有聊天窗口。打开考证匠的 CCAR-F 模考，开始计时。

做的时候，记住三件事。一，每道题按刚才那四步读。二，没有把握的题，都标记，哪怕你选了答案，只要不到八成把握就标。三，做到第三十题的时候，看一眼剩余时间，心里有数。

### practice-02 · 第二件：做完以后只存档，不复盘

第二件事，做完以后，别马上钻进详解里。今天只存档：把总分、五个域各自的正确率、你标记过的题数、你大概花了多长时间，写在你的文档里。

为什么今天不复盘？因为刚做完，脑子是累的，这时候看详解，容易只看“哦原来是 B”，然后翻页。复盘需要的是安静、有顺序地一道一道想，那是明天的事。今天睡一觉，明天带着清醒的脑子来。

## 常见错误 · 这里很多人会卡住

### verify-01 · 三个常见的坑

最后说三个最常见的坑。

第一个，边做边查。有人觉得“我就查一下概念”，查着查着，这套模考就变成了开卷。开卷的分数没有任何参考价值。

第二个，做完看到分数不如意，就立刻开第二套。第二套还没复盘第一套的问题，这是在重复同样的错误。模考的价值在复盘里，不在做了多少套。

第三个，把平台的分数当成官方分数。我前面说过，平台模考的分数不能换算成量表分。看趋势、看各域、看错因就好，别拿它去推算“我考场上能拿多少”。

## 小结与小测 · 小结与小测

### wrap-01 · 今天就记三句

今天就记三句话。一，按真考的条件做：六十题，一百二十分钟，不查资料，不问 AI，不暂停。二，每道题固定读法：先读最后一句，再圈约束，找线索，逐个排除；单题超过三分钟就选一个、标记、往下走。三，今天只做题存档，复盘留给明天。

明天，我们做模考 A 的复盘。我会教你怎么把每一道错题归到四类里，再对照权重，找出最该补的两个域。明天见。

### 小测（5 题）

> 匠人自己出的题，不是官方题。题干和选项是英文，解析是中文。

**1.** You are on question 18 of a 60-question, 120-minute mock exam. You have spent more than three minutes and cannot decide between two options. What should you do?

- A. Keep reading until you are certain, since every item is worth the same.
- B. Skip it without choosing anything and return to it at the end.
- C. Pick the option you currently find more likely, flag it, and move on.
- D. Pause the exam for a few minutes to look up the concept.

答案：C。单题卡过三分钟，就选当前最可能的答案、标记、往下走，别为一道题搭进后面题的时间。A 会拖垮整体节奏。B 不选任何答案，回头又得从零想。D 违反“不查资料、不暂停”的模考条件。

**2.** A question describes a research system with a coordinator and several subagents, and its final sentence asks "What should the team do FIRST?" What does reading the last sentence first tell you?

- A. The answer is likely a diagnostic or confirming step, not a full redesign.
- B. The answer must be the most complex architecture listed.
- C. The question can be answered without reading the scenario.
- D. The answer is always the option mentioning a hook.

答案：A。先读最后一句是为了知道问法。问“第一步”，答案往往是排查或确认，而不是直接重做架构。B、D 把答案和复杂度、钩子绑死，没有依据。C 也不对，约束和线索还得回到场景里找。

**3.** A scenario states that a refund above a set limit must never be executed without human approval. The current prompt already says so, but violations still occur. Which option best fits the constraint?

- A. Repeat the rule three times in the system prompt.
- B. Add a second agent that reviews the main agent's refund decisions.
- C. Add a PostToolUse hook that reverses the refund after it happens.
- D. Add a PreToolUse hook that blocks refunds above the limit and routes them to a human.

答案：D。题干里是“必须”“绝不”，要的是确定性。PreToolUse 在调用之前拒绝，不依赖模型听不听话。A 仍是靠 prompt 叮嘱，概率性的。B 让模型评模型，没有确定性还加复杂度。C 触发时钱已经退出去了，方向反了。

**4.** After your mock exam, you notice you flagged 25 questions. What is the most sensible lesson to draw for the real exam?

- A. Flag everything uncertain, because more flags mean more careful work.
- B. Flag only items where you are torn between options, and give a placeholder answer to the rest first.
- C. Never flag, because reviewing wastes time.
- D. Flag only the hardest questions and leave them unanswered.

答案：B。标记是给“排到两个、想再确认”的题用的，标得太多等于没标，复查时间也不够。完全没头绪的题先选一个保底答案，再标记。A 会让回看变成重做。C 放弃了回看。D 留空等于白送分数。

**5.** After finishing the mock exam, your friend says: "I got 75%, so I will certainly score above 720 on the real exam." What is the best response?

- A. The platform mock is not the official item bank, so its score cannot be converted into the official scaled score.
- B. Correct, because 720 is 72% and you are above it.
- C. Correct, but only if you also finished in under 100 minutes.
- D. Not correct, because mock exams always overestimate real scores.

答案：A。平台模考不是官方题库，分数不能换算成正式考试的量表分，而且 720 本身是 100–1000 的量表分，不是答对 72%。B 把量表分当百分比。C 的条件没有依据。D 说“总是高估”也是没依据的断言。

---

## 今天配套的官方内容

1. **官方测验 · [Final Assessment（Building with the Claude API）](https://academy.claude.com/courses/building-with-the-claude-api/final-assessment)**（Claude Academy，整节官方标注 15 分钟）
   - 看哪里：整份测验
   - 为什么做：今天先做完咱们的模考 A。还有力气，再用这套官方课程测验换换口味，它不代表真考难度。
   - 打开方式：点链接到官网看，免费；登录免费的 Claude 账号才会保存成绩
