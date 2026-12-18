# Day 04 · 输出不理想，先诊断再动手

- **所属段**：第 1–5 天 · 起步 & 把任务交代清楚
- **对应考点**：Domain 1 · Task Definition and Prompting（15%）· Prompt Diagnosis and Iteration
- **学完能做到**：分清空泛跑题是缺上下文、指令含糊、缺约束还是策略不对
- **今天的小练习**：给 4 段写坏了的输出判病因，每段写一句修法。做到什么算完成：四段输出各有一个病因标签（缺上下文、指令含糊、缺约束、策略不对）和一句具体的修法，修法里要说出补什么、改什么，不能只写“再问一次”。老师会在旁白里念出四段材料，你也可以换成自己最近遇到的四段。
- **时长**：约 15 分钟

## 旁白剧本

> 讲者：小飞老师

### 1. 开场 · welcome

昨天你把大活拆成了几步，每步有检查点。今天遇到的是另一种情况：检查点上，你发现输出不对。那怎么办？

很多人的第一反应是：再问一遍，换个说法。有时候运气好，有时候越问越歪。

今天我教你一个习惯：先诊断，再动手。做完以后，你手里会有四段写坏了的输出，每段都配着一个病因和一句修法。以后你一眼就能看出，“这是缺了什么”。

### 2. 讲解 · idea

#### 输出不好，先问：是哪种不好

医生看病，不会一上来就开药。先问哪里不舒服，再判断是什么病。Claude 的输出不好也一样。

我给你一张对照，四个病因，加一个“要不要重来”的判断。

第一种，内容空泛，放在哪家公司都能用。病因通常是缺背景和材料。你没告诉它你是谁、读者是谁、手里有什么资料，它只能写最大众的版本。修法是把具体情况和资料补上。

第二种，答的不是你想要的那件事。病因通常是任务说得含糊。你说“帮我看看这份方案”，它到底是要挑错、要总结、还是要改写？不说清楚，它就猜。修法是把“要产出什么”写明白。

第三种，太长、语气不对、格式乱。病因通常是缺约束。你没说多少字，没说什么语气，没说要不要标题。修法是把字数、语气、格式要求加上。

第四种，怎么问都做不好。这件事可能就不适合这样做。比如你要它算一百行数据的平均值和占比，它在对话里“心算”，很容易出错。修法不是换个说法再问，而是换办法：拆步骤、给范例，或者换一种能力，比如让 Claude 在对话里帮你跑代码算数。

#### 为什么要先判断，再改

因为每一种病，药不一样。

空泛的输出，你加一句“请更具体”，没有用。它不知道什么是你的具体。语气不对的输出，你贴一堆背景资料，也没有用，那不是缺资料。

诊断的价值在于：你知道往哪里加东西。这也是考场上这类题的核心。题目会给你一个请求和一份不理想的输出，问你最有效的下一步。答案几乎总是“补上缺的那一样”，而不是“让语气更坚决”“加一句请认真回答”。

#### 一个小口诀

我给你编了个顺口的：空泛补材料，跑题补任务，啰嗦补约束，算数换办法。你不用背，但下次发现输出不对的时候，在心里过一遍。过完这四句，你多半已经知道该往哪里加东西了。

还有一点要提醒。诊断不是为了找借口，说“是我没说清楚”。大多数时候，真的就是我们没说清楚。承认这一点，你才能一次比一次交代得好。

#### 越改越乱，是第五种情况

还有一种情况，我单独拿出来讲，因为它很常见，也很隐蔽。

你在同一个对话里改了三四轮，每次都说“不对，再改”。结果越改越乱，前后矛盾。为什么？因为对话里堆满了你说过的话，包括那些你后来否掉的要求。Claude 要在新旧要求之间摇摆。

这时候，继续改不如开一个新对话，把最终的要求一次写清楚。重开比继续改更快。这点明天会展开讲，今天先记住：迭代不是越多越好。

### 3. 课堂提问 · check

来一道题。一位客服主管让 Claude 写一份面向老客户的服务升级通知。拿到的稿子很流畅，但完全没提到这次升级具体改了什么，读起来像哪家公司都能发。哪个诊断最贴切？

A，指令含糊，不知道要写什么。B，缺约束，字数太长。C，缺背景和材料，没告诉它升级的具体内容。D，策略不对，应该换成代码执行。

（停 3 秒）

答案是 C。通知“放在哪家公司都能用”，说明缺的是具体内容和材料。A 不对，任务本身很清楚，就是写通知。B 没有字数的线索，稿子的问题是空，不是长。D 和代码执行毫无关系。

考场上怎么认？先读输出里的症状：空泛对应缺背景，跑题对应指令含糊，太长或语气不对对应缺约束。把症状和病因对上，选项会清楚很多。

### 4. 老师演示 · demo

我现场看一个。我发给 Claude：

> 帮我看看这份活动方案。

后面我贴了一份三页的活动方案。Claude 回了一大段，先总结了方案内容，然后夸了几点，最后提了两个很泛的建议。

我读完，第一反应不是“再问一遍”。我先诊断：它做的事是总结加点评，而我其实是想挑出预算部分的漏洞。所以病因是：指令含糊。我只说了“看看”，没说看什么。

我重新发：

> 我是活动负责人，这份方案下周要交给财务审批。请只检查预算部分：列出可能被财务追问的三个地方，每个说明为什么，并建议我怎么先准备好回答。

这一次的输出就对了：一个是场地费没写明包含哪些项目，一个是应急预算没单列，一个是人员成本和外包成本有重复。

注意我没有说“请更仔细”。我只是把要产出什么写明白。这就是诊断带来的改变。

### 5. 你来做 · practice

今天的练习，我念四段写坏了的输出，你每段判一个病因，写一句修法。纸和笔准备好。

第一段。你让 Claude 帮你写一份新品发布会的邀请函，它给了你一封开头是“尊敬的嘉宾，您好，我们诚挚邀请您参加我们的发布会”的信，没有时间地点，没有产品名字，读起来像任何一场发布会。

第二段。你说“帮我整理一下上周的客户反馈”，Claude 给了你一份很漂亮的总结，但你要的其实是按问题类型分类的清单，好交给产品部。

第三段。你请 Claude 写一段给同事的内部通知，它写了足足八百字，满是“为了更好地提升协作效率”这类话，你只想要三句。

第四段。你把一张有两百行销售数据的表发给 Claude，让它直接说各区域的占比，它给了一串数字，但你自己抽查两个，发现对不上。

你先别往下听，停一下，自己判。

（停 3 秒）

我给个参考。第一段，缺背景和材料：补上时间地点、产品名字、嘉宾是谁。第二段，指令含糊：写明要“按问题类型分类，每类列出条数和代表性原话”。第三段，缺约束：加上“三句话以内，不用套话，语气像同事之间发消息”。第四段，策略不对：这类精确计算不要靠对话里心算，改成让 Claude 在对话里跑代码算，再让它说明怎么算的。

怎么算你做对？你的修法里要有具体的补充内容，不能只写“再问一次”或“要求它更准确”。如果有余力，换成你自己最近遇到的四段输出，用同样的办法判一遍。

### 6. 这里很多人会卡住 · pitfalls

第一个卡点：把“空泛”和“指令含糊”混在一起。为什么会混？因为两种输出读起来都“没用”。区分办法是看你有没有说清楚要什么。要什么说清楚了，但还是空，那是缺材料。要什么本身没说清，它答偏了，那是指令含糊。

第二个卡点：一看到不对就怪模型不够强。换一个更强的档位，看着像是在解决问题。但缺的是信息，不是脑力。考场上“换成更强的模型”常常出现在选项里，除非题目明确说任务本身需要更强的推理，否则它多半不对症。

第三个卡点：精确计算当成“问法问题”。你把同一个计算问五种问法，每次得数都不一样。这不是问法的问题，是办法的问题。要精确的数字，让 Claude 在对话里帮你跑代码算，别靠心算。

### 7. 小结 · wrap

今天三句话。一，输出不好先判病因：空泛缺背景，跑题是指令含糊，太长或语气不对缺约束，怎么问都不行就换办法。二，对症补东西，别只说“请更好”。三，越改越乱的时候，重开比继续改更快。

明天我们专门讲这最后一点：什么时候在原对话里接着改，什么时候重开，什么时候换成 Project 或者代码执行。做完还有 Domain 1 的五道回顾题。

今天你学的是一个很实用的本事：别急着重问，先问一句“这是哪种不好”。多问这一句，你省下的时间会很可观。

## 小测

> 题干和选项用英文（考试语言），解析用中文。全部为匠人原创练习题。

**1.** A sales operations lead asks Claude to "summarize the Q3 pipeline notes." The reply is a long narrative, but the lead actually needed a table of deals at risk. Which diagnosis fits best?

- A. The request lacked background about the company's industry.
- B. The request was ambiguous about what to produce, and should specify the output as a table of at-risk deals with the columns needed.
- C. The model is not capable enough and should be replaced.
- D. The conversation is too long and should be restarted.

**答案：B**。她要的是“风险商机表”，请求里只写了“总结”，是指令含糊，修法是写明产出和列。A 行业背景不是症结。C 换模型补不上缺失的指令。D 这是第一轮请求，对话并不长。

**2.** A teacher asks Claude to draft feedback comments for 25 student essays. Claude's comments are accurate but each runs to a full paragraph in a formal tone, while the teacher wanted two short, encouraging sentences. What should the teacher add?

- A. A rubric and sample essays so Claude has more background.
- B. A request that Claude be more accurate.
- C. A request to use a more advanced model for the comments.
- D. Constraints on length and tone, such as two sentences, encouraging, and plain language a student would understand.

**答案：D**。症状是太长、语气不对，缺的是约束。A 补背景解决不了长度和语气。B 内容本来就准确。C 更强的模型不会自动知道她要两句话。

**3.** A finance assistant asks Claude to calculate the exact percentage share of each of 180 expense lines in a spreadsheet. Two rewordings of the question produce different totals. What is the most appropriate next step?

- A. Reword the question a third time with more precise language.
- B. Ask Claude to be more careful with the arithmetic.
- C. Switch to a method designed for exact calculation, such as having Claude run the calculation as code in the conversation, and spot-check the result.
- D. Accept the version that appears most often.

**答案：C**。反复得到不同结果，说明在对话里心算不适合精确计算，应换办法，让 Claude 跑代码算再抽查。A 再改措辞治不了计算不稳定。B 提醒认真没有改变方法。D 多数一致不等于正确。

---

## 今天配套的官方内容

1. **官方课程 · [Getting better results（Claude 101）](https://academy.claude.com/courses/claude-101/getting-better-results)**（Claude Academy，整节官方标注 10 分钟）
   - 看哪里：「Common challenges and how to fix them」
   - 为什么看：跑题、空泛、太长，各是什么原因，这里有现成对照。先诊断，再改。
   - 打开方式：点链接到官网看，免费，不登录也能看

2. **官方课程 · [The Description-Discernment loop（AI Fluency: Framework and foundations）](https://academy.claude.com/courses/ai-fluency-framework-foundations/the-description-discernment-loop)**（Claude Academy，整节官方标注 10 分钟）
   - 看哪里：整节
   - 为什么看：说清楚、看结果、再说清楚，十分钟练一轮就明白今天讲的诊断是怎么回事。
   - 打开方式：点链接到官网看，免费，不登录也能看
