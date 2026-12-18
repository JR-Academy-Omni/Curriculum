# Day 02 · 一个结构完整的 prompt 长什么样

- **所属段**：第 1–5 天 · 起步 & 把任务交代清楚
- **对应考点**：Domain 1 · Task Definition and Prompting（15%）· Prompt Construction
- **学完能做到**：按目标、读者、约束、源材料写出带角色、背景、任务、输出格式的 prompt，补上 Claude 默认不知道的上下文
- **今天的小练习**：拿一句你这周真发过的“一句话 prompt”，改写成结构完整的版本，对比两次输出。做到什么算完成：同一件事有两个对话，一个是原来的一句话，一个是六要素齐全的版本，你能用一句话说出两份输出差在哪个要素上。
- **时长**：约 15 分钟

## 旁白剧本

> 讲者：小飞老师

### 1. 开场 · welcome

昨天你把六个域的地图画好了，报名的准入也发出去了。今天我们正式进域 1，从最基本的一件事开始：一个结构完整的 prompt，到底长什么样。

先说句实话。写 prompt 这件事，在这门考试里只占 15%。但它是后面所有东西的底子。你交代不清楚，后面评估、选工具、搭工作流，全是在给一份“答非所问”的输出收拾残局。

今天做完，你手里会有一对并排的对话：同一件事，一个是你原来的一句话，一个是写完整的版本。你自己亲眼看到差距，比我说一百遍都有用。

### 2. 讲解 · idea

#### Claude 不认识你的公司

有个事实，先放在心里：Claude 不知道你的公司，不知道你的读者，也不知道你上周开会定了什么。

你不说，它就按“最常见的情况”去猜。猜出来的东西，往往流畅、通顺、挑不出错，但放在哪家公司都能用。我管这种输出叫“正确但没用”。

比如你是一家培训公司的运营，你发一句：“帮我写一篇新课程的宣传文案。”Claude 会给你一篇读起来很标准的文案：课程亮点、适合人群、立即报名。可它写的是“一门课程”，不是你的那一门。

#### 六样东西，一样一样补

一个完整的请求，我拆成六样。你不用背，对着自己的请求挨个问就行。

第一，角色和背景。你是谁，在什么处境下要这个东西。比如“我是培训公司的运营，下个月要开一门面向职场新人的 Excel 课”。

第二，任务。具体要产出什么。注意是“产出什么”，不是“做点什么”。比如“写一封发给报名过我们上一门课的学员的邮件”。

第三，读者。给谁看。这条最容易被漏掉。邮件是给三十岁的行政，还是给五十岁的老板，写法完全不同。

第四，约束。不能怎样，必须怎样。比如 200 字以内，不提价格，不用感叹号。

第五，材料。依据什么写。课程大纲、开课日期、讲师介绍，贴上去。这条是官方考点里的“Claude 默认不知道的上下文”。

第六，输出格式。交付成什么样。比如“主题行一句，正文三段，最后一行是报名按钮的文案”。

这六样，不是每次都要写满。一句话能说清的小事，不用硬凑。但是当你发现输出不对劲，第一反应应该是：我是不是少给了其中哪一样。

#### 目标、读者、约束、源材料

考纲里讲 Prompt Construction，说的是“按业务目标、读者、约束和源材料”来写。你把它和刚才的六样对上，其实是一回事。

目标，就是你为什么要这个东西。是让人报名，还是让人看懂，还是让领导点头。读者，决定语气和深度。约束，划出边界。源材料，是 Claude 不能瞎编的那部分依据。

这里有个细节要提醒。你给了源材料，最好告诉它“只用这些材料里的信息，材料里没有的，请直接说没有”。不然它会很热心地帮你补，补出来的东西你未必察觉。

#### 补上它默认不知道的上下文

什么叫 Claude 默认不知道的上下文？你想想，一个刚入职的新同事，第一天坐在你旁边，你要他写一份东西。你会告诉他什么？公司的叫法、上次那份的样子、领导不喜欢什么、数据在哪。你告诉他的这些，就是要补给 Claude 的上下文。

判断一条上下文要不要补，我用一个小办法：把这句话发给一个聪明但刚入职的陌生人，他读完能不能直接动手？不能，就是缺东西。

### 3. 课堂提问 · check

来，考场上这类题我给你出一个。一位市场专员发给 Claude：“帮我写一份竞品简报。”拿到的内容全是行业通用的套话。下面哪一个动作最该先做？

A，让 Claude 写得更深入一点。B，换一个更强的模型再发一遍。C，补上要对比的是哪几家、给谁看、要什么格式，再发一次。D，让 Claude 检查一下自己写的有没有问题。

（停 3 秒）

答案是 C。输出是套话，是因为请求里只有任务，没有对象、读者、格式，Claude 只能按最常见的情况写。A 看着积极，但“更深入”没有告诉它往哪深入。B 是换一个更强的脑子，可是缺的是信息，不是脑力。D 让它自己检查自己，它还是不知道你要什么。

认选项有个办法：看到“更深入”“更强的模型”“让它再检查一遍”，先停一下，问自己，这个动作有没有把缺的那样东西补上。没补上，多半就是错的。

### 4. 老师演示 · demo

我来现场做一次。我打开 claude.ai，先发一句很多人发过的话：

> 帮我写一封给学员的课程提醒邮件。

Claude 回了一封很标准的邮件：亲爱的学员，您好，感谢您的参与，课程即将开始，请准时参加。挑不出毛病，但没有一个字是我这门课的。

现在我把六样补上，重新发：

> 我是一家职业培训公司的运营，下周三晚上七点要开一场“Excel 数据透视表入门”的线上直播课，讲师是陈老师。请写一封提醒邮件，读者是已经报名的职场新人，大多是行政和销售助理，没学过透视表。要求：200 字以内，语气像同事提醒，不用感叹号，不提价格。邮件里要有直播时间、需要提前装好 Excel、以及如果错过可以看回放。输出格式：主题行一句，正文两段，最后一行放“加入直播”按钮的文案。

这次的邮件，主题行直接写了直播时间，正文说得很具体，连“提前装好 Excel”都在里面。

我怎么判断它好了？我不是看它“漂亮不漂亮”，我是拿着我写的要求，逐条对一遍：字数、语气、三个要点、格式。四样都对上了，才算数。

### 5. 你来做 · practice

现在轮到你。材料就用你自己这周真发过的一句话 prompt。随便哪一句，写周报、整理纪要、回客户邮件，都行。

第一步，找出那句话，开一个新对话，原样发出去，把输出留着。

第二步，对着六样东西，给这句话打钩：角色背景、任务、读者、约束、材料、输出格式，哪几样有，哪几样缺。大多数人第一次做，会发现只有“任务”。

第三步，把缺的补上，写成一个完整的版本。材料要贴真的，别写“某某资料”。

第四步，开另一个新对话，发完整版。两个对话并排放着看。

怎么算做对？你能用一句话说出：两份输出最大的差别，是哪一样要素带来的。比如“是读者带来的，语气一下就对了”。写下来，这句话就是今天的作业。

### 6. 这里很多人会卡住 · pitfalls

第一个卡点：把 prompt 写成一大段，什么都往里塞，反而更乱。为什么会这样？因为你以为“越长越好”。其实不是长，是每一样都有位置。你可以分成几行，或者加小标题，让 Claude 读起来像一张清单。

第二个卡点：不贴材料，只写“根据我们公司的情况”。Claude 没见过你们公司，这句话对它来说是空的。要么贴，要么说清楚，没有第三条路。

第三个卡点：觉得“请认真回答”“请写得专业一点”能起作用。这类话看着在加力，但没有补任何信息。考场上它们经常以“改善语气”的样子出现在选项里，别被带走。

### 7. 小结 · wrap

今天三句话。一，Claude 不知道你的上下文，不说就按最常见的情况猜。二，六样：角色背景、任务、读者、约束、材料、输出格式，输出空泛先问缺了哪一样。三，补信息，比“催它更努力”有用得多。

明天我们讲另一个问题：任务太大怎么办。一份季度汇报，一口气让 Claude 写完，通常每一块都浅。我们学怎么拆，检查点放在哪。

今天你已经能看出自己一句话 prompt 的毛病了。这个眼力，考场上和工作里都用得着。

## 小测

> 题干和选项用英文（考试语言），解析用中文。全部为匠人原创练习题。

**1.** A project coordinator at a logistics company asks Claude: "Draft a status update for the warehouse relocation." The result is polished but reads like a template. Which change to the request is most likely to fix the problem?

- A. Add that the update is for the regional director, list the three milestones reached this month, and ask for a half-page summary with one risk called out.
- B. Add "be thorough and professional" at the end of the request.
- C. Ask Claude to rewrite the update three times and pick the best version.
- D. Ask Claude to explain why the first draft was generic.

**答案：A**。输出像模板，是因为请求缺读者、材料和格式，补这些才对症。B 只是催促，没有补任何信息。C 重复生成不会让 Claude 知道里程碑是什么。D 得到的是解释，不是更好的更新稿。

**2.** A teacher wants Claude to write a parent letter about a new homework policy. Which prompt contains the most useful set of elements for a first attempt?

- A. "Write a parent letter about homework. Make it good."
- B. "I teach Grade 5. Write a letter to parents explaining that homework will now be capped at 30 minutes a night. Use a warm, direct tone, under 150 words, no jargon, and end with a line inviting questions."
- C. "You are an expert educator. Write the best possible letter about our new homework policy."
- D. "Write a letter about homework policy, and make sure it is professional, clear, engaging, and effective."

**答案：B**。B 同时给了角色背景、读者、具体政策内容、语气、字数约束和结尾要求。A 和 D 只有形容词。C 给了一个“专家”身份，但没有给任何政策内容和读者。

**3.** An operations analyst pastes meeting notes into Claude and asks for a summary of decisions. Claude adds two decisions that were never made in the meeting. Which instruction, added to the original request, best reduces this risk?

- A. "Be careful and accurate."
- B. "Write the summary in a more confident tone."
- C. "Use only the content of the notes below. If something is not stated, say it is not stated rather than filling it in."
- D. "Make the summary longer so that nothing is missed."

**答案：C**。明确“只用材料里的内容，没写的就说没写”，才是对源材料划边界。A 是泛泛的提醒，没有给出可执行的边界。B 让语气更肯定，反而可能掩盖编造。D 拉长篇幅会给编造更多空间。

---

## 今天配套的官方内容

1. **视频 · Lesson 7: Effective prompting techniques (Deep Dive) · AI Fluency: Framework & Foundations Course**（Anthropic 官方 YouTube，全长 11:54）
   - 看哪段：全片
   - 为什么看：把背景、例子、步骤、格式这些写法一次讲清，正好用来检查你今天写的 prompt。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/2YCaBqP8muw>，原视频：<https://www.youtube.com/watch?v=2YCaBqP8muw>
   - 配套图文课：[Effective prompting techniques（AI Fluency: Framework and foundations）](https://academy.claude.com/courses/ai-fluency-framework-foundations/effective-prompting-techniques)，官方标注 15 分钟

2. **官方课程 · [Getting better results（Claude 101）](https://academy.claude.com/courses/claude-101/getting-better-results)**（Claude Academy，整节官方标注 10 分钟）
   - 看哪里：整节
   - 为什么看：看“常见问题和解法”那一节，和自己平时的提问对号入座。
   - 打开方式：点链接到官网看，免费，不登录也能看
