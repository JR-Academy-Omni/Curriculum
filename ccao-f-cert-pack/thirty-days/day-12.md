# Day 12 · 模型档位和 effort 怎么选

- **所属段**：第 11–15 天 · 选对能力、模型和上下文
- **对应考点**：Domain 3 · Capability, Model, and Context Selection（15%）· Model and Effort Selection
- **学完能做到**：先定质量要求再看速度和成本；分清调 effort 和换模型；说得出什么时候更快更便宜才是对的
- **今天的小练习**：给 5 个任务选档位和 effort，每个写一句理由。做法：用你自己工作里的 5 个任务，每个写“档位 + effort 高/低 + 一句理由”；再挑其中一个简单任务，用快而省的档位真跑一次，看质量是否够用，够用就算完成。
- **时长**：约 15 分钟

## 旁白剧本

> 讲者：小飞老师

### 1. 开场 · welcome

昨天你给自己的五件工作配了功能组合。今天往下走一层：功能选好了，背后跑的模型，你要不要管？

很多人的习惯是“有最强的，就用最强的”。听上去稳妥，对吧？但考场上，这恰恰是个经典的错法。

今天做完，你手里会有一份“五个任务的档位表”：每个任务用哪一档、effort 调多少、一句话理由。以后别人问你“这个为什么不用最强的”，你答得上来。

### 2. 讲解 · idea

#### 档位：不是越强越对

Claude 有不同档位的模型。我不讲具体型号，型号会换，考试也不考。你只要记住大致三种：能力最强的、比较均衡的、最快最省的。

怎么选？顺序很重要，我说两遍。第一步，先定质量要求：这件事需要多强的推理？第二步，在够用的档位里，选更快、更便宜的那个。

注意，是“够用里选最省的”，不是“先选最省的”，也不是“先选最强的”。

举几个场景。运营每周要给 500 条用户反馈贴标签：好评、投诉、建议。任务简单，量又大，用最强的档位是浪费，快而省的档位就对了。日常写作、总结、改稿，用均衡档位，质量够，速度也够。要做复杂的多步分析，或者在一份很长的合同里找前后矛盾，这时候才上最强的档位，或者调高 effort。

#### effort 是什么，和档位有什么区别

这里最容易混。档位是“换哪个模型”，effort 是“同一个模型在这件事上花多少功夫”。

打个比方。档位像选人：派资深顾问，还是派熟练的助理。effort 像给这个人多少时间：让他快速扫一遍，还是让他坐下来想透。

同一个均衡档位的模型，effort 调高，它会想得更久、更仔细，答案可能更好，但更慢。换成最强档位，则是换了一个更有能力的“人”。两个旋钮，互不相同，别用错。

#### “更快更便宜”什么时候才是对的

这是考纲写明的点：你要能说出，什么时候更快更便宜的选项才是对的。

三个信号。第一，任务本身简单，比如分类、提取、改格式。第二，量很大，一天几百几千次，慢一点和贵一点会被放大。第三，你需要及时反馈，比如在对话里边聊边改，慢半拍就打断思路。

说理由的时候，三个词：质量已经够、速度更快、成本更低。“简单任务用小档位”不是偷懒，只要你能说清“质量已经够”，它就是正确答案。

#### 考场上这类题怎么认

题干里一般有三种线索。第一种是“简单、量大、要快”，答案往快而省的档位走。第二种是“复杂、多步、后果大”，往最强档位或高 effort 走。第三种是“输出不好”，先别急着选模型，看看题干有没有透露请求缺信息、资料过期。

选项里要小心几类。“一律用最强的，保险”，看着稳，其实没有理由。“换更强的模型再试一次”，不对症。“让 Claude 自己决定用哪个档位”，也没有依据。这些都是看着积极、实际没做诊断的动作。

#### 速度和成本，到底影响谁

再说一句现实的。你一个人聊天，快一点慢一点差别不大。但如果是团队每天几百次地跑同一个流程，差别就会被放大：每次慢十秒，一天下来是一大块时间，每次多花一点，一个月也是一笔账。所以“更快更便宜”在批量任务里，分量比你想的重。

#### 最爱考的错法：输出不好就换更强的

这一条请你记牢。考场上常见的干扰项是：“输出不理想，换成最强的模型再试一次。”它看着积极，但经常不对症。

你想一想。如果输出空泛，是因为你的请求里没写读者和材料，换更强的模型，它照样没有这些信息，只是更流利地泛泛而谈。如果问题是知识库里的资料过期了，换模型也变不出新资料。

所以流程是：先诊断问题出在哪。是请求没说清？资料不对？还是任务本身就需要更深的推理？只有最后一种，换档位或调高 effort 才是对症的。

### 3. 课堂提问 · check

我来问你。一位项目经理要从一份很长的合同里，找出付款条款和交付条款之间有没有互相矛盾的地方。涉及几笔大额付款。她现在用的是最快最省的档位，漏掉过一处矛盾。你觉得怎么调？

（停 3 秒）

这里要上更强的档位，或者把 effort 调高。因为任务是复杂的多步推理，涉及大额付款，质量要求高，速度和成本退到后面。

同时我提醒你，换了更强的模型，她仍然要核对找出来的条款，不能因为用了最强档位就免检。这一点你在 Domain 2 学过。

### 4. 老师演示 · demo

我在 claude.ai 里演示一下“同一件事，两档对比”。我选一个简单任务，把下面这段话发给快而省的档位：

> 下面是 8 条用户留言，请给每条贴一个标签：好评、投诉或建议，每条一行，格式是“编号：标签”。
> 1. 配送太慢了，等了五天。 2. 客服很耐心，谢谢。 3. 希望增加夜间配送。 4. 包装破了，要求退款。……

Claude 很快回来：八条，每条一行，标签基本都对。然后我换成最强的档位，同样的话再发一次。结果几乎一样，只是回得慢一点。

我的判断是：这件事用快而省的就够了，换强的，除了更慢更贵，没得到别的。你看，这就是“质量已经够”。

接着我换一个难一点的：把一份两页的合同条款贴进去，问有没有互相矛盾。这回我会先用均衡档位，看它找得全不全，找不全再调高 effort。你记住这个顺序：从够用的开始，不够再往上加。

### 5. 你来做 · practice

轮到你了。先写下你自己工作里的五个任务，别写大词，写具体：“给 300 份报名表分类”“把一篇 3000 字稿子压缩成 500 字”“分析三份竞品报告里的定价逻辑”。

每个任务写一行：档位，effort 高还是低，一句理由。理由要带上那三个词里的至少一个：质量够不够、速度、成本。

然后挑其中最简单的一个任务，真在 claude.ai 里用快而省的档位跑一次。看输出，问自己：质量够用吗？够，就记下“这件事用这一档就够了”。不够，也记下，看看缺在哪。是请求没写清，还是真的需要更强。

做对的标志有两个：一，五行理由里没有一句是“因为最强的最好”。二，至少有一个任务你选了快而省，并且说得出为什么。

有个小提醒。你试的时候，不要只看第一眼的感觉。把输出和你自己手里的标准对一对：标签有没有贴错，有没有漏条。八条留言你自己十秒就能核一遍，这就是“质量够不够”的判断过程，不是凭感觉。

### 6. 这里很多人会卡住 · pitfalls

第一个卡点：把 effort 和档位当成一回事。题目里写“调高 effort”，有人立刻想成“换更强的模型”。不是。effort 是同一个模型多想一会儿。考场上两个选项如果一个写“换模型”，一个写“提高 effort”，要看题干说的是模型能力不够，还是同一个模型需要更深的推理。

第二个卡点：觉得选便宜的是在省钱凑合。很多人心里有愧疚，觉得选小档位对不起工作。其实质量已经够的时候，选最强的才是浪费。你要能说出理由，理由成立，选择就成立。

第三个卡点：输出不好就换模型。上面讲过，先诊断。你可以给自己一个小规矩：换档位之前，先问三句。请求写清读者和材料了吗？资料是不是旧的？任务本身是不是需要更深的推理？前两个答“不”的话，换模型没用。

还有一个小习惯：每次要换档位，先写一句“我为什么要换”。如果这句话写不出来，多半是在碰运气，那就先别换。

### 7. 小结 · wrap

三句话收住今天。选档位，先定质量要求，再在够用的里选更快更便宜的。effort 是同一个模型花多少功夫，档位是换哪个模型，别混。输出不好，先诊断，别急着换更强的。

明天讲长任务不跑偏：对话越聊越长，什么时候该重开，什么时候该做摘要。你有没有遇到过聊到后面，Claude 把你一开始的要求忘了？明天就是给它治病。

今天你写的那份档位表，已经比很多人的“一律用最强的”靠谱得多。继续。

## 小测

> 题干和选项用英文（考试语言），解析用中文。全部为匠人原创练习题。

**1.** A customer-support lead needs Claude to tag 800 incoming tickets each morning as "billing", "delivery" or "other". The tags are simple, and the team wants results before the 9 a.m. stand-up. Which choice is best?

- A. Use the most capable tier with high effort, because accuracy always comes first.
- B. Use the fast, low-cost tier, because the task is simple and high-volume and quality is already sufficient.
- C. Use the most capable tier and review every ticket by hand.
- D. Split the tickets into groups and ask Claude to guess which tier each group needs.

**答案：B**。任务简单、量大、要赶时间，质量已经够用，快而省的档位最合适。A 用最强档位加高 effort 是浪费，还会拖慢。C 全部人工复核，把省下的时间又赔进去。D 让 Claude 猜档位没有依据。

**2.** A consultant gets a vague, generic draft strategy memo from Claude. She had asked only "write a growth strategy for our client", without sharing industry, goals, or constraints. A colleague says: "Just switch to the most capable model." What is the best response?

- A. Agree, because a stronger model will fill in the missing details.
- B. Turn effort down so that Claude stops over-thinking.
- C. Ask Claude to guess the client's industry and rewrite.
- D. Add the client's industry, goals and constraints to the request first, then see whether a stronger tier is still needed.

**答案：D**。空泛的原因是请求缺信息，先补背景再看要不要升级。A 更强的模型也没有这些信息。B 调低 effort 只会更浅。C 让 Claude 猜背景，是在编。

**3.** Which statement correctly describes the difference between changing the model tier and changing effort?

- A. Changing the tier picks a different model, while changing effort adjusts how much work the same model puts into the task.
- B. They are two names for the same setting.
- C. Effort selects which connectors Claude may use, while the tier selects the output format.
- D. Raising effort always makes the answer shorter and cheaper.

**答案：A**。档位是换一个模型，effort 是同一个模型花多少功夫。B 把两者当成一回事，正是常见错误。C 说的是别的东西。D 说反了，调高 effort 通常更慢，不是更便宜。

---

## 今天配套的官方内容

1. **视频 · Which Claude model should you use?**（Anthropic 官方 YouTube，全长 3:45）
   - 看哪段：全片
   - 为什么看：最便宜的模型不一定最省钱，这段讲的是“做完一件事”到底花多少。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/71-8fJIGi34>，原视频：<https://www.youtube.com/watch?v=71-8fJIGi34>

2. **官方教程 · [How to select the right effort setting in Claude](https://academy.claude.com/tutorials/how-to-select-the-right-effort-setting-for-claude-cowork-and-chat)**（Claude Academy，整节官方标注 6 分钟）
   - 看哪里：「3. Why adjust effort vs. switch models」
   - 为什么看：调 effort 还是换模型，今天最容易混的一对，官方单独写了一节。
   - 打开方式：点链接到官网看，免费，不登录也能看

3. **官方教程 · [Choosing a Claude model for work](https://academy.claude.com/tutorials/choosing-a-claude-model-for-work)**（Claude Academy，整节官方标注 7 分钟）
   - 看哪里：「2. When to adjust the model or effort」
   - 为什么看：给五个任务选档位时，拿它当参考。
   - 打开方式：点链接到官网看，免费，不登录也能看
