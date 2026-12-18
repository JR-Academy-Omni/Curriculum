# Day 27 · 政策缺口还是培训缺口

- **所属段**：第 26–30 天 · 守住数据与合规，冲刺考场
- **对应考点**：Domain 6 · Responsible Use, Data Protection, and Governance（17%）· Policy, Ethics, and Diligence
- **学完能做到**：对照组织 AI 政策找合规缺口、偏见与透明度风险和 Diligence 疏漏，分清政策缺口和培训缺口并给出纠正动作
- **今天的小练习**：读 4 个事故小故事，每个判是哪种缺口、该谁做什么。每个故事写三行：出了什么问题（违规、偏见或透明度、Diligence 疏漏）、是政策缺口还是培训缺口、纠正动作和负责的人。四个故事都写完算完成。
- **时长**：约 15 分钟

## 旁白剧本

> 讲者：小飞老师

### 1. 开场 · welcome

昨天我们讲了数据怎么处理在前、上传在后。今天往上走一层：公司有 AI 规定，人没照做，或者公司根本没规定，出了事，你怎么判断、怎么纠正。

这一课你学完，手里会有一个很好用的分叉：规定有没有？有，是培训的事；没有，是制度的事。听着简单，考场上却是丢分大户，很多人会选反。

我们今天就把这个分叉练熟。

### 2. 讲解 · idea

#### 三种问题，先认出来

考题给你一段公司 AI 政策，再给你一个员工的做法，让你找问题。问题大致三类。

第一类，违反规定。政策写了“客户数据必须脱敏才能用 AI 工具”，员工原样传了。这是明明白白的合规缺口。

第二类，伦理风险。比如用 Claude 筛简历，结果对某一类人不利；又比如对外发的内容是 AI 写的，公司要求说明，员工没说。前一个是偏见，后一个是透明度。

第三类，Diligence 疏漏。Diligence 说白了就是“尽责”，用 AI 做的东西，你要负责到底。没核实就交了，错了还说“是 AI 写的”，就是这一类。

#### 偏见：你看不见，才最要紧

HR 同事用 Claude 把两百份简历先筛一遍，让它给每份打个“匹配度”。听着挺高效。

问题在哪？如果简历里有姓名、年龄、照片、毕业年份，这些信息可能悄悄影响结果。你没有让它看年龄，但“毕业二十年”它看得见。

这种用法不是一刀切地不能做。更常见的答案是：加防护后可以做。去掉姓名、年龄、照片这些信息再筛，筛出来只当初稿，最后的结论由招聘负责人复核。注意这句，结论由人来做。

#### 透明：规定要求说，你就说

有些公司、有些行业要求：用了 AI，要说明。对外报告、客户方案、课程材料，都可能有这条。

你自己觉得“我改了很多，算我写的”，没用。规定怎么写，你就怎么做。考题里看到“政策要求披露 AI 参与，员工没披露”，这就是缺口，要纠正。

#### 负责：交上去的人负全责

一份调研摘要里有个数字对不上，同事问你，你说“是 Claude 写的”。这句话在考场上永远是错的。

谁提交，谁负责。核实是你的事，不是 Claude 的事。

还有一种情况：你发现自己已经违规了，比如不小心把不该传的数据传了。这时候正确做法是按公司流程上报。悄悄删掉，当没发生，是最糟的选项。

再讲一个很日常的情境，帮你把“Diligence”这个词落地。你是运营，给老板做一份竞品简报，Claude 帮你起草。里面有一句“某竞品上季度用户增长了三成”，你看着挺顺，没有核实就放进去了。老板拿去开会，对面的人一句“数据哪来的”，当场冷场。

这件事里，错的不是 Claude，是你没有在交出去之前做那一步核实。考纲的意思是：AI 可以帮你做，责任仍然在你手里。

#### 重点来了：政策缺口还是培训缺口

找到问题以后，要决定怎么纠正。这是新版考纲特别写出来的区分。

政策缺口：公司根本没规定这种情况该怎么办。纠正动作是找负责的人，把规则定下来。定下来之前，先按谨慎的方式处理。

培训缺口：规定是有的，员工不知道，或者不会用。纠正动作是培训、提醒，把规定放到好找的地方。

你可以问自己一句：这条规定，现在存在吗？

存在，员工不知道，就是培训。不存在，就是政策。

打个比方。公司门口贴着“访客必须登记”，新来的前台没看到，没让访客登记。是门口牌子没贴吗？牌子贴了，是前台不知道，补的是培训。如果公司压根没定过访客要不要登记，那是该先定规矩。

这里有个很典型的错误选项：规定明明有，题目却让你选“起草一份新政策”。或者规定根本没有，却让你选“给大家做培训”。培训没法培一条不存在的规则。

### 3. 课堂提问 · check

我来问你。一家培训公司的 AI 政策里写着：对外发布的课程大纲，凡是 AI 参与起草的，必须在内部审批单上注明。一个新来的课程助理不知道这条，直接把 AI 起草的大纲发给了合作方，没有注明。该怎么纠正？

（停 3 秒）

答案是：这是培训缺口。规定有，她不知道。纠正动作是向她说明这条规定，把它放进新人入职材料或者审批流程里容易看到的地方，并按公司流程补做注明。

为什么不是起草新政策？因为政策已经有了。为什么不是“让她以后小心点”？因为这不是纠正动作，没有具体做什么、谁来做。

### 4. 老师演示 · demo

我在 claude.ai 里演一遍。我把一个情境发给它，让它帮我拆。

我发的是：

> 我们公司的 AI 政策只写了“不得上传客户保密资料”。一位项目经理用 Claude 总结了一份内部会议纪要，里面有同事的绩效评语，然后发在了部门群里。请帮我判断：这是违反规定、伦理风险，还是 Diligence 疏漏？是政策缺口还是培训缺口？

Claude 的回答会说：政策只覆盖了客户资料，没有覆盖“员工绩效信息”，所以这是政策缺口，因为规定里根本没有这一种情况。

我读它的回答，会盯两处。第一，它有没有回到政策原文去对照，而不是凭感觉。第二，它给的纠正动作有没有具体的人。我会补一句追问：“请写出纠正动作，每一条要有负责人。”

它还会顺带建议“把这类情况补进政策”。这个建议我觉得合理，但我不会马上照办，我会先问：这条是不是已经写在别的制度里了，比如员工手册、人事制度？很多时候规定其实有，只是藏在另一份文件里。找到了，纠正动作就换成“把它放到 AI 使用的入口附近”，是培训和提醒的事。

最后一步，是我自己判断。因为公司规定到底写没写，只有我手里有原文。Claude 只能看到我贴给它的那几句。所以涉及“规定有没有”的结论，我一定回到原文自己核一遍。

### 5. 你来做 · practice

今天的练习，是四个小故事，你自己出，用你工作里的场景最好。我给你四个方向，你各写一个短情节，再判断。

一，有人把客户原始名单传给了 Claude，公司规定写了要脱敏。二，有人用 Claude 筛选实习生简历，没有任何人复核。三，有人把 AI 写的行业报告直接发给客户，数字没核，客户发现错了，他说是 AI 的错。四，公司没有任何一条关于“能不能用 Claude 处理员工评价”的规定，一位主管已经这么做了。

每个故事写三行：出了什么问题；政策缺口还是培训缺口；纠正动作，谁来做。

做对的样子：第一个是违规加培训缺口，动作是上报，并培训。第二个是偏见风险加人工复核缺失。第三个是 Diligence 疏漏，动作是自己核实后向客户更正。第四个是政策缺口，动作是找负责人定规则，定之前暂停这种用法。

别急着看我的答案，先写你自己的，再对。

对的时候，重点看两件事。一是“缺口类型”有没有选对，你就问自己：这条规定现在存在吗？二是“纠正动作”够不够具体：谁、做什么、在什么地方。写“加强管理”“提高意识”这种话，在考场上是不会得分的。

### 6. 这里很多人会卡住 · pitfalls

**卡点一：看到问题就想“写新政策”。** 卡在哪？写政策听着像最高级的纠正。可是规定存在的时候，写新的只是重复。怎么想：先问规定有没有。有，选培训、提醒、放到容易找的地方。

**卡点二：只纠正员工，不上报。** 卡在哪？觉得是自己的小失误，改掉就算了。怎么想：已经发生的违规，要按公司流程上报。这是“发现了要说”，也是公司能补上缺口的前提。

**卡点三：觉得“AI 写的，所以不算我的责任”。** 卡在哪？因为内容不是自己一个字一个字敲的，心理上有距离。怎么想：你按了提交，就是你负责。考场上出现“把错误归因于 AI 工具”的选项，基本就是干扰项。

**卡点四：把“偏见”理解成“故意歧视”。** 卡在哪？以为没人有坏心就没事。怎么想：偏见常常是无意的，是输入里带着的信息悄悄影响了结果。纠正是去掉不必要的信息，加人工复核。

### 7. 小结 · wrap

今天三句话。规定有，人不知道或不会用，是培训缺口；规定没有，是政策缺口。偏见和透明度，靠去掉不必要的信息、人工复核和按规定披露。谁提交谁负责，已经违规要上报。

明天开始进入模考。第一套整卷，120 分钟，你要像坐在考场里一样做完它。

今天你要是把四个故事都判对了分叉，说明 Domain 6 里最容易丢分的那个点你已经拿住了。

## 小测

> 题干和选项用英文（考试语言），解析用中文。全部为匠人原创练习题。

**1.** A marketing agency has no written rule about whether employees may paste client call transcripts into Claude. An account manager does so to produce a summary, and a colleague raises concern. What is the best corrective action?

- A. Run a training session reminding everyone of the existing client data policy.
- B. Ask the account manager to apologize to the client and take no further action.
- C. Ask the responsible owner to define a rule for client transcripts, and handle such material cautiously until it is in place.
- D. Block Claude for the whole agency permanently.

**答案：C**。公司根本没有规定，是政策缺口，应由负责的人把规则定下来，定之前按谨慎方式处理。A 要培训的是“现有政策”，但这里没有现有政策。B 没有纠正动作，也没有补缺口。D 反应过度，把工具整个禁掉不是对症的做法。

**2.** A school's AI policy requires teachers to note in the handbook when a parent-facing newsletter was drafted with AI. A new teacher sends an AI-drafted newsletter without any note because she never saw the policy. Which response fits best?

- A. Treat it as a policy gap and write a new AI policy.
- B. Treat it as a training gap: explain the rule to her, make it easy to find, and add the missing note.
- C. Ignore it, since the newsletter content was accurate.
- D. Ask Claude to confirm the newsletter does not need a note.

**答案：B**。规定已经有了，她不知道，属于培训缺口：说明规定、把它放到好找的地方，并补上说明。A 把培训缺口当成政策缺口。C 内容准确不等于满足披露要求。D 让 Claude 来替公司判断自己的规定，对不上症。

**3.** A team lead uses Claude to rank internal candidates for a promotion. The input includes names, ages, and photos, and she plans to send the ranking directly to the director. Which change best addresses the risk?

- A. Remove names, ages, and photos before using Claude, and treat the ranking as a draft that a person reviews against the role criteria.
- B. Ask Claude to confirm that its ranking is unbiased.
- C. Keep the inputs but use a more capable model tier.
- D. Run the same ranking three times and send the most common result.

**答案：A**。去掉与评估无关的信息，把结果只当初稿，并由人对照岗位标准复核，才同时处理了偏见和责任。B 让 Claude 自己确认无偏见，等于没有核实。C 换更强的档位不会消除输入里带来的偏向。D 重复运行只是得到重复的同样偏向。

---

## 今天配套的官方内容

1. **官方教程 · [Claude for Nonprofits: Data handling and your AI use policy](https://academy.claude.com/tutorials/claude-for-nonprofits-data-handling-and-your-ai-use-policy)**（Claude Academy，整节官方标注 25 分钟）
   - 看哪里：整节
   - 为什么看：一步步教你写自己的 AI 使用政策。拿它对照公司现有政策，看缺的是规定还是培训。
   - 打开方式：点链接到官网看，免费，不登录也能看

2. **官方教程 · [Why does bias exist in AI models?](https://academy.claude.com/tutorials/why-does-bias-exist-in-ai-models)**（Claude Academy，整节官方标注 4 分钟）
   - 看哪里：整段短片
   - 为什么看：四分钟讲偏见从哪来，查偏见风险时心里更有数。
   - 打开方式：点链接到官网看，免费，不登录也能看
