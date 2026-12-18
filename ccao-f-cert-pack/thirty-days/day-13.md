# Day 13 · 长任务不跑偏

- **所属段**：第 11–15 天 · 选对能力、模型和上下文
- **对应考点**：Domain 3 · Capability, Model, and Context Selection（15%）· Context and Memory Management
- **学完能做到**：判断长任务、多次会话里什么时候重开、摘要、存进 Project、靠记忆
- **今天的小练习**：给一段跑了很久已经变乱的对话写一份交接摘要，带进新对话接着做。做法：找一段你真聊过很久的对话（没有就用一个真实任务聊二十轮左右），让 Claude 写摘要，你自己改一遍，贴进新对话，新对话能接着做、不再翻旧账，就算完成。
- **时长**：约 15 分钟

## 旁白剧本

> 讲者：小飞老师

### 1. 开场 · welcome

昨天你学会了选档位。今天讲一个更日常的毛病：对话聊着聊着，Claude 好像变笨了。

你有没有碰到过？开头定好“全部用简体中文、不要用感叹号”，聊到第三十轮，它突然冒出一句感叹号。或者你早就否掉的方案，它又拿出来了。别怀疑它偷懒，这是长对话本身带来的毛病。

今天学完，你会拿到一份自己写的交接摘要，还有一套判断：什么时候重开、什么时候做摘要、什么时候把东西存进 Project、什么时候靠记忆。

### 2. 讲解 · idea

#### 为什么长对话会跑偏

对话越长，早先的内容越容易被冲淡。你一开始定的要求，被后面几十轮压在下面。更麻烦的是，你中途否掉的想法、改了又改的要求，都还留在对话里。Claude 在新旧要求之间来回摇摆，输出就越来越乱。

很多人遇到这个情况，第一反应是继续追加指令：“再强调一遍，用简体中文！”结果对话更长，要求更多，更乱。这个动作看着认真，其实往坑里又填了一铲土。

#### 四种做法，各有各的时机

我给你一张判断表，用耳朵听，用笔记。

话题换了，开新对话。你刚聊完周报，现在要写招聘启事，这是两件事，不要混在一个对话里。

同一个任务聊了很久，开始跑偏，让 Claude 总结到目前为止的结论和待办，带着摘要开新对话。这是今天的重点。

这些背景以后每次都要用，存进 Project 的指令或知识里。比如“我们公司的品牌语气”“这个客户的行业背景”，不用每个对话重讲。

只是关于你个人的偏好，交给记忆。比如你习惯先看结论再看细节。

四种做法，对应四种情况。考场上这类题，就是给你一个情况，问你选哪种。

#### 一份好的交接摘要长什么样

摘要不是把对话缩短一半，是只留“新对话需要的东西”。我建议写四块：

第一块，目标。这个任务到底要产出什么，给谁看。

第二块，已经定下来的结论。哪些方案选了，哪些数据确认了。

第三块，明确否掉的东西。写进去，不然新对话里它可能又捡回来。

第四块，待办和下一步。接下来要做什么，卡在哪里。

摘要生成之后，你必须自己看一遍。Claude 写的摘要可能漏掉你认为关键的约束，也可能把“讨论过”写成“已确定”。这一步你不能省，它和你在 Domain 2 学的核实是一回事：别人写的东西，交出去之前要自己过目。

#### 什么时候不用重开

也别矫枉过正，一有点小问题就重开。如果对话不长，Claude 只是漏了一条要求，你直接补一句就行。比如它忘了字数限制，你说一句“控制在 300 字以内”，它马上改，这种小修小补没必要重开。

重开的信号是：改了三四轮还越改越乱；你发现它在新旧要求之间摇摆；或者话题已经换了。看到这些信号，再动手。

#### 举个具体的场景

比如你是项目经理，在一个对话里写项目复盘。聊到后面，你补了十几条背景，改了三次结构，还否决了两个结论。这时候你要重开。你让 Claude 写交接摘要：目标是“给管理层的复盘，两页以内”；已确定的是“延期的三个原因”；否掉的是“把延期归因给外包团队”；待办是“补一页改进建议”。四块一贴，新对话从干净的地方继续，比在旧对话里挣扎快得多。

#### 记忆不是万能口袋

有人觉得，既然有记忆，什么都往里放。不行。记忆记的是关于你个人的信息，适合偏好、岗位、常用格式。一个项目的资料、一个客户的背景，放进 Project 更对，因为 Project 有边界，不会串到别的工作里。明天我们会专门讲怎么管记忆。

### 3. 课堂提问 · check

我问你。一个市场专员，用一个对话给客户写了一份方案，聊了四十多轮，改了三版，前两版的想法她都否了。现在 Claude 老是把第一版的方向混进来。她该怎么办？

（停 3 秒）

答案是：让 Claude 总结目前确定的结论、明确否掉的方向和待办，然后带着摘要开新对话。

“继续追加指令，强调不要第一版方向”，看着合理，但旧内容还在对话里，只会越来越乱。“换最强的模型”，也不对症，问题不在模型能力，在对话太长太乱。

这里顺便说一个考场上的认法。题干里如果出现“聊了很久”“越改越乱”“反复出现已经否掉的内容”，答案多半是“摘要后重开”。选项里那些“再强调一遍”“换更强的模型”“让 Claude 自己检查”，都是看着积极、其实不对症的动作。

### 4. 老师演示 · demo

我现在在 claude.ai 里演示一遍。假设我在一个对话里跟 Claude 聊了很久，在帮一家培训公司做秋季招生的推广方案。聊了一堆，方向改过两次。我发一句：

> 这个对话已经很长了。请你为一个新对话写一份交接摘要，分四块：目标、已确定的结论、明确否掉的方向、待办和下一步。每块用短句，不要加你的新建议。

Claude 回来，给了四块。我看到“已确定的结论”里写着“主打线上直播，预算已确认”。我记得预算只是讨论过，没定。这就是我说的，要自己看一遍。我改成“预算待确认”，再把摘要复制出来。

然后我开一个新对话，第一句贴摘要，后面加一句：

> 以上是前面讨论的交接摘要。请先用三句话复述你对目标和限制的理解，我确认后再继续写推广方案的第二部分。

Claude 复述完，我核对一遍，对上了，才往下做。你看，先复述再继续，是一个很实用的小习惯：它能马上暴露摘要里漏了什么。

### 5. 你来做 · practice

轮到你了。找一段你真聊过很久、已经变乱的对话。没有现成的，就用一个真实任务聊二十轮左右，中间故意改一两次主意。

第一步，让 Claude 按四块写交接摘要：目标、已确定、否掉的、待办。

第二步，你自己逐条看。有没有把没定的写成定了？有没有漏了你觉得最关键的限制？改到你满意。

第三步，开新对话，贴上摘要，让 Claude 先复述理解，你确认后再接着做。

做对的标志：新对话里，Claude 没有再提已经否掉的方向，也没有忘记最初的约束。交的东西，就是你改过的那份摘要。

还有一件事，摘要不只用在“跑偏了”的时候。如果一个任务要分好几天做，每天收工前让 Claude 写一份摘要，存在你自己的文档里。第二天开新对话，贴进去就接上了。比起指望它“记得昨天聊了什么”，这样稳得多，也方便交接给同事。你同事拿到这份摘要，就知道这件事做到哪一步了。

做的时候别忘了留意一点：摘要里如果出现客户的真实姓名、合同金额这类内容，要按你们公司的规定处理，这个我们在 Domain 6 会细讲。

### 6. 这里很多人会卡住 · pitfalls

第一个卡点：舍不得开新对话。觉得前面聊了那么多，丢了可惜。其实那些内容对新任务大多没用，真有用的几条，摘要里已经带走了。开新对话不是认输，是让它从干净的地方起步。

第二个卡点：把摘要交给 Claude 之后就直接用。摘要里的错，会被带进新对话，而且你可能很久都发现不了。做完摘要，自己看一遍，这是责任，不是客气。

第三个卡点：分不清“放 Project”和“靠记忆”。你问一句：这是关于“我这个人”的，还是关于“这类活”的？前者记忆，后者 Project。比如“我喜欢结论先行”是个人偏好，“这个客户的行业术语表”是这类活的资料。

第四个卡点：摘要写得太长。有人让 Claude 把整个对话“详细总结一下”，得到一篇和原对话差不多长的东西，新对话照样被拖重。好的摘要是够新对话用的最小集合，一页以内最好。长了，就让它再压一遍，只留目标、定论、否掉的、待办。

### 7. 小结 · wrap

三句话收住今天。对话太长会冲淡早先的要求，旧想法还会来捣乱。话题换了就重开，同一任务跑偏了就摘要后重开，长期要用的放 Project，个人偏好交给记忆。摘要生成后你一定要自己核对一遍。

明天讲记忆本身：怎么查看、怎么改、怎么删，还有无痕聊天到底解决什么、不解决什么。尤其是后半句，考场上很爱考。

今天你亲手写过一次交接摘要，以后再遇到 Claude “变笨”，你就知道第一步该做什么了。

## 小测

> 题干和选项用英文（考试语言），解析用中文。全部为匠人原创练习题。

**1.** A recruiter has spent 50 turns with Claude drafting a job description. Early on she rejected a "fast-paced startup" tone, but Claude keeps drifting back to it. What is the best next step?

- A. Ask Claude to summarize the confirmed decisions, the rejected tone, and the open items, then continue in a new conversation with that summary.
- B. Keep adding stronger reminders in the same conversation until the tone stops appearing.
- C. Switch to the most capable model and continue in the same conversation.
- D. Delete the rejected tone from memory and continue as is.

**答案：A**。对话太长、旧要求还在上下文里，做摘要后重开最对症。B 继续追加只会让对话更长更乱。C 问题不在模型能力。D 否掉的语气是对话里的内容，不是记忆里的信息。

**2.** A training manager uses Claude every week for different tasks: a weekly newsletter, a hiring plan, and feedback on slide decks. She starts all three in one single long conversation. Which approach is best?

- A. Keep one conversation so that Claude learns all the tasks together.
- B. Put all three tasks into memory so that Claude chooses automatically.
- C. Start a new conversation for each task, because the topics are unrelated.
- D. Ask Claude to answer all three tasks in a single message every time.

**答案：C**。话题不同就开新对话，避免相互干扰。A 把不相关的内容混在一起，会互相冲淡。B 记忆不是放任务的地方。D 把三件事塞进一条消息，更难检查。

**3.** An account manager serves one client for a long engagement. Every conversation about this client needs the same background: industry terms, approved tone and a style guide. Where is the best place to keep it?

- A. At the top of the latest conversation, copied again whenever it gets long.
- B. In a single Project for this client, as instructions and knowledge.
- C. In a personal-preference memory shared across all clients.
- D. In an incognito chat so that it stays private.

**答案：B**。每次都要用的某个客户的背景，放进该客户自己的 Project。A 靠手动复制，容易漏。C 个人偏好记忆跨所有工作，会串到别的客户。D 无痕聊天不会保存，下次用不上。

---

## 今天配套的官方内容

1. **官方课程 · [Working Memory（AI capabilities and limitations）](https://academy.claude.com/courses/ai-capabilities-and-limitations/working-memory)**（Claude Academy，整节官方标注 25 分钟）
   - 看哪里：「Key takeaways」
   - 为什么看：长任务为什么会跑偏，答案在“工作记忆”里。时间紧就先看要点。
   - 打开方式：点链接到官网看，免费，不登录也能看

2. **官方课程 · [Hand Claude Cowork your first task（Introduction to Claude Cowork）](https://academy.claude.com/courses/introduction-to-claude-cowork/the-task-loop)**（Claude Academy，整节官方标注 25 分钟）
   - 看哪里：「Steer mid-task」
   - 为什么看：活干到一半发现方向歪了怎么拉回来，看这一节。
   - 打开方式：点链接到官网看，免费，不登录也能看
