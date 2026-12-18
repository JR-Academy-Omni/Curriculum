# Day 05 · 接着改、重开，还是换方法

- **所属段**：第 1–5 天 · 起步 & 把任务交代清楚
- **对应考点**：Domain 1 · Task Definition and Prompting（15%）· Prompt Diagnosis and Iteration（收尾）· Domain 1 小结
- **学完能做到**：判断什么时候在原对话里迭代、什么时候开新对话、什么时候换成 Project 或代码执行；做完 Domain 1 小结
- **今天的小练习**：给 3 个卡住的对话各选一条路，并写出理由；做 Domain 1 的 5 道回顾题。做到什么算完成：三个场景各有“接着改 / 重开 / 换办法”的选择和一句理由，五道回顾题做完并给每个错项写一句“它错在哪”。
- **时长**：约 15 分钟

## 旁白剧本

> 讲者：小飞老师

### 1. 开场 · welcome

昨天你学会了先诊断，再动手。今天是域 1 的最后一天，我们收一个尾：诊断完以后，路有三条。接着在这个对话里改，开一个新对话，或者干脆换办法。

这三条路选错了，就是你“改了半天越改越糟”的原因。选对了，常常一两轮就好。

今天做完，你会有三个卡住的场景，每个选好了路，写好了理由。然后做五道域 1 的回顾题，给这五天做个小结。

### 2. 讲解 · idea

#### 第一条路：在原对话里接着改

什么时候适合接着改？当方向是对的，只差一点点。

比如你让 Claude 写一段产品介绍，整体都对，就是第二段太长。你说“第二段压缩到两句”，它改完，OK。这种情况，对话里的上下文是帮你的：它知道你要什么，知道前面写了什么。

判断办法：你要改的东西，能不能用一句话说完？能，而且和前面的要求不冲突，就接着改。

#### 第二条路：开一个新对话

什么时候重开？当对话已经被你说乱了。

你想想这个过程：第一轮你说“正式一点”，第二轮你说“不对，轻松一点”，第三轮“再加点数据”，第四轮“数据太多了，少一点”，第五轮“还是回到第二轮的那个感觉”。这个对话里，每一条你说过的话都还在。早先被你否掉的要求，没有消失，它们还躺在上下文里。

Claude 会在新旧要求之间摇摆。你越改，它越拿不准你到底要什么。

这时候最快的办法，是开一个新对话，把你现在真正要的东西，一次写清楚。你经过前面五轮，其实已经知道自己要什么了，这个“知道”才是最值钱的。把它写成一份完整的请求，用昨天和前天的办法：背景、任务、读者、约束、材料、格式。

#### 第三条路：换办法

有些事，怎么问都不行。这不是问法的问题，是办法的问题。

举几个常见的。

要精确计算，别靠对话里心算，让 Claude 在对话里帮你跑代码算，再抽查。

同一类任务你每周都做，每次都要把背景资料重新贴一遍，说同样的话，这时候该考虑把它放进 Project，把指令和资料固定下来。这一块我们在后面域 5 会专门讲怎么配。

任务太大，一个对话装不下，那就拆成步骤，每一步一个对话，用摘要传递结论。

#### 怎么选，一张口诀

我给你三句话，你照着判断。

方向对、只差一点，接着改。

越改越乱、要求互相打架，重开。

问法怎么改都不行、或者每次都重复同样的事，换办法。

#### 域 1 的小结

这一周你学了三样东西。

写完整：目标、读者、约束、材料、格式，补上 Claude 默认不知道的上下文。

拆步骤：大活拆小，检查点放在出错成本最高又最早能发现的地方。

会诊断：空泛补材料，跑题补任务，啰嗦补约束，算数换办法，越改越乱就重开。

这三样，加起来就是域 1 的 Prompt Construction、Task Decomposition and Sequencing、Prompt Diagnosis and Iteration 这三个考点。

### 3. 课堂提问 · check

出一道。一位 HR 在同一个对话里，让 Claude 写一份面试邀请邮件。她改了七八轮：先要正式，再要亲切，然后要短，又要加上公司介绍，最后又说“还是第一版的感觉”。现在输出前后矛盾，一会儿很长，一会儿很短。最好的做法是？

A，再改一轮，说清楚“请按第一版”。B，换成更强的模型继续在这个对话里改。C，开一个新对话，把现在确定要的所有要求一次写清楚。D，让 Claude 总结一下它觉得她想要什么。

（停 3 秒）

答案是 C。对话里的旧要求互相冲突，重开并一次写清最终要求，最快。A 继续往冲突的上下文里加话。B 换模型并没有清掉上下文。D 让它猜，等于把你已经想清楚的事又交给它去猜。

认题的办法：看到“改了很多轮”“前后矛盾”，几乎就是在暗示重开。看到“更强的模型”“再改一轮”，要警惕。

### 4. 老师演示 · demo

我现场演示一个。我在 claude.ai 里写一份给供应商的付款延期通知。

第一轮我发了一句简单的话，它给了一封偏冷的邮件。我说“语气缓和一点”，它改得不错，这是接着改，方向对，差一点。

第二轮，我又加了一个要求：“再加一段说明我们的现金流情况。”它加了。我读完觉得太暴露，又说：“把现金流那段去掉，但保留表达歉意。”然后我又说：“语气不要太卑微。”再然后我说：“还是加一句说明延期到什么时候。”

到这里，邮件已经改得不对劲了：前一段道歉很重，后一段又很硬，一句话里有两种口气。我停下来，对自己说：这不是再改一轮能解决的，是对话被我说乱了。

我开了一个新对话，一次性写：

> 我是一家小型设计公司的财务负责人，要给合作两年的供应商写邮件，说明本月货款会延期十天，到本月二十五日支付。读者是对方的会计，我们关系不错。语气诚恳但不卑微，表达歉意一次即可，不解释现金流。两段以内，最后一句写明具体付款日期。

这一次，一轮就对了。因为我把前面几轮里想明白的东西，一次性放了进去。

### 5. 你来做 · practice

今天的练习分两部分。先做三个场景，再做五道回顾题。

三个卡住的对话，你各选一条路：接着改、重开、换办法，并写一句理由。

场景一。你让 Claude 帮你写一段会议开场白，它写得不错，就是结尾太像广告。你说“结尾自然一点”。

场景二。你和 Claude 来回改一份招聘启事，改到第十轮，薪资范围一会儿写一会儿删，岗位职责也在变，你自己都记不清最后要什么。

场景三。你每周一都要把上周的五份客户反馈整理成一页纸的周报，每次都要重新贴一遍周报格式、读者说明和注意事项，整理也靠 Claude 重新理解一遍。

你先自己选，选好再往下听。

（停 3 秒）

参考答案。场景一，接着改：方向对，只差结尾，一句话能说完，不冲突。场景二，重开：对话里要求互相打架，你先在纸上写清最终要求，再开新对话。场景三，换办法：这是每周重复做的事，应该考虑放进 Project，把格式、读者说明和注意事项固定下来。

做对的标准：你的理由里要说出“为什么”，而不是只写选了哪条路。

然后是小测里的五道域 1 回顾题。每道做完，给每个错项写一句“它错在哪”。这个办法，我们后面每一天都用。

### 6. 这里很多人会卡住 · pitfalls

第一个卡点：舍不得重开。为什么？因为你觉得“前面聊了那么多，白费了”。其实前面聊的东西，最有价值的部分是你搞清楚了自己要什么，这个在你脑子里，不在对话里。重开不会丢。

第二个卡点：该换办法的时候还在换说法。比如每周的重复任务，你每次都在优化那段 prompt，今天加一句，明天改一句。优化的对象错了，应该优化的是流程，不是句子。

第三个卡点：重开以后又随手写一句话。你重开之后，凭着“这次我懂了”，又只写了一句。结果又缺东西。重开的意义，是写一份完整的、把前面所有教训都装进去的请求。

### 7. 小结 · wrap

今天三句话。一，方向对、只差一点，接着改；越改越乱，重开；怎么问都不行或每次重复，换办法。二，重开的价值，在于你把想明白的东西一次写清。三，域 1 到这里收尾：写完整、拆步骤、会诊断。

明天开始，我们进入权重最高的域 2：输出评估与质量控制。核心问题只有一个，Claude 给了你一份东西，你怎么知道它能不能用。

这五天你从“一句话 prompt”走到了会诊断、会选路。这是个扎实的底子，域 2 会用得上。

## 小测

> 题干和选项用英文（考试语言），解析用中文。全部为匠人原创练习题。共 5 道，覆盖 Domain 1 的三个考点。

**1.** A training coordinator asks Claude: "Write an agenda for next week's workshop." The agenda is orderly but could be used for any workshop. Which revision is most likely to improve it?

- A. Ask Claude to make the agenda "more creative and unique."
- B. Ask Claude to produce ten alternative agendas and pick the best.
- C. Describe the workshop's topic, the participants' roles, the time available, and the outcome the sponsor expects, then request the agenda again.
- D. Ask Claude to critique its own agenda and rewrite it.

**答案：C**。议程通用，是因为请求没给主题、参与者、时长和目标，补上这些才对症。A 只是催促“更有创意”，没补信息。B 十份通用的议程仍然是通用的。D 自我评审也没有新信息。

**2.** A business analyst must produce a 25-page market-entry assessment for a new region, to be presented to an executive committee. Which approach best fits the Domain 1 guidance on task decomposition?

- A. Ask for an outline and confirm it, then draft section by section with a quick check after each, and finish with a read-through for contradictions.
- B. Provide all the material and request the full document in one pass to keep the writing style consistent.
- C. Ask for the full document in one pass and review only the executive summary.
- D. Draft the final section first, because it contains the recommendation.

**答案：A**。交付物大、对外、出错贵，分步加检查点最稳。B 追求风格一致，但丢了中途检查。C 只看摘要，漏掉正文里的问题。D 先写结论，没有依据。

**3.** A support lead asks Claude: "Look at these customer emails." Claude returns a general summary, though the lead needed the emails grouped by the product area they mention, for handoff to three teams. What is the best diagnosis and fix?

- A. The model lacks capability, so switch to a more capable model.
- B. The conversation is too long, so restart it.
- C. The request lacked constraints on length, so add a word limit.
- D. The task was ambiguous, so state the output needed: group emails by product area, with a count and one representative quote for each group.

**答案：D**。“look at”没说要产出什么，是指令含糊，修法是写明分组、计数和引用。A 能力不是症结。B 这是首轮请求。C 问题不在长度。

**4.** A project manager has revised a status report in one conversation for ten rounds. The tone requests have flipped several times, and Claude now alternates between a formal and a casual voice within the same draft. What is the most efficient next step?

- A. Add a new instruction reminding Claude to keep the tone consistent.
- B. Start a new conversation and write the final requirements in a single, complete request.
- C. Ask Claude to explain which of the previous instructions it followed.
- D. Continue revising for a few more rounds until the draft settles.

**答案：B**。上下文里堆着互相冲突的旧要求，重开并一次写清最终要求最快。A 再加一条只会增加冲突。C 解释不会清掉冲突。D 继续改会更乱。

**5.** An operations coordinator pastes the same team background, report format, and reader notes into a new conversation every Monday before asking Claude to draft the weekly update. What is the best improvement?

- A. Shorten the pasted background so the conversation starts faster.
- B. Keep a document with a perfect prompt and copy it in each Monday.
- C. Move the repeated background, format, and reader notes into a Project so each week starts with them already in place.
- D. Ask Claude each Monday to recall what was discussed last week.

**答案：C**。每周重复的背景和格式，适合放进 Project 固定下来，换的是办法。A 缩短背景会丢信息。B 是手工的版本，每周仍要重复。D 靠 Claude 回忆上周的内容不可靠，该固定的背景要放在明确的位置。

---

## 今天配套的官方内容

1. **视频 · Projects are now a conversation with Claude**（Anthropic 官方 YouTube，全长 1:23）
   - 看哪段：全片
   - 为什么看：现在的 Project 更像一场一直开着的对话。看完你会更清楚：什么活值得放进 Project，什么活新开一个对话就行。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/5qt_aGyAsKk>，原视频：<https://www.youtube.com/watch?v=5qt_aGyAsKk>

2. **官方课程 · [Working Memory（AI capabilities and limitations）](https://academy.claude.com/courses/ai-capabilities-and-limitations/working-memory)**（Claude Academy，整节官方标注 25 分钟）
   - 看哪里：整节
   - 为什么看：为什么聊久了会忘前面说的？弄懂这个，就知道什么时候该重开。
   - 打开方式：点链接到官网看，免费，不登录也能看
