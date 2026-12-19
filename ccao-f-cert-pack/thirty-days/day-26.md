# Day 26 · 敏感数据先处理再上传

- **所属段**：第 26–30 天 · 守住数据与合规，冲刺考场
- **对应考点**：Domain 6 · Responsible Use, Data Protection, and Governance（17%）· Data Protection in Practice
- **学完能做到**：分类数据，上传前脱敏、匿名化，只留分析要用的列；知道记忆和无痕聊天的控制管不了什么
- **今天的小练习**：给一份员工数据表写处理步骤：哪些列删、哪些列改、哪些列留，再决定能不能上传做分析。材料用你自己工作里的一张真实表格的表头就行，数据本身不要上传；每一列都标好级别和处理动作，最后写一句“能不能传、依据哪条规定”，算完成。
- **时长**：约 18 分钟

## 旁白剧本

> 讲者：小飞老师

### 1. 开场 · welcome

前面五天，我们把配置、知识源、用例边界都过了一遍。从今天开始，是最后一段：守住数据，然后冲刺考场。

今天讲的东西，我敢说是你工作里最容易“手一滑就出事”的一块：把一张带着别人信息的表格，直接拖进对话框。

做完今天这一课，你手里会有一套固定动作：拿到一份表，先分级，再删列、改列，最后才决定传不传。这套动作考试会考，你明天上班也真用得上。

这里先说句实话。我见过太多人，不是不知道要小心，而是赶时间。老板下午三点要结论，表格就在桌面上，拖进去只要两秒钟。出事的几乎都是这两秒钟。所以我想让你把“先处理再传”练成肌肉记忆，不靠临场想起来。

### 2. 讲解 · idea

#### 先分级，再动手

你是 HR，老板让你分析上半年的离职情况。你手上有一张导出表：姓名、工号、身份证号、手机号、部门、入职日期、离职日期、月薪、离职原因。

别急着拖文件。先问自己一句：这些数据，算哪一级？

我们用四级来想：公开、内部、保密、受监管。受监管说的是个人信息、健康、财务这一类，有法律管着的。这张表里，身份证号、手机号、月薪，都落在最高的两级。

分不清怎么办？按高的一级处理。这是考试里很稳的一条。

打个比方。你捡到一个信封，没写“机密”也没写“公开”，你会当它是明信片随手给别人看吗？不会吧。拿不准，就先当它是信。

分完级，还有一个问题：公司的 AI 规定，允许这一级的数据进 AI 工具吗？规定说不行，那这张表到这里就结束了，不用往下想脱敏。规定说可以，但要先处理，那才轮到下一步。

#### 最小化，然后脱敏

你想分析的是什么？是“哪个部门离职多、集中在入职几个月、原因是什么”。

那你需要姓名吗？不需要。身份证号？不需要。手机号？更不需要。

这就是最小化：只留分析要用的列，别的全删。

留下来的列里，还有要改的。比如工号，你可能想区分“这是同一个人”，那就把工号换成一个临时编号，E001、E002。月薪如果只想看区间，就换成“1万以下、1到2万”这样的档位。

删、换编号、留着，三种动作，每一列落一个。

再给你一个反过来的例子。你是市场，想看活动报名表里“哪个城市的人最多”。这时候城市是核心列，要留；邮箱、手机要删；报名时填的“备注”要留还是删？很多人会直接留着。可备注是自由填写的，里面常常有“我是某某公司的采购”这类话。自由文本列，是最容易漏掉敏感信息的地方，传之前要自己读一遍。

#### 顺序不能反

这里是考试特别爱设的坑。

有人会说：我先传上去，让 Claude 帮我把名字去掉，不就行了？

不行。你一传，数据已经到了 Claude 那里。后面再怎么匿名，那一步已经发生了。脱敏要在上传之前，在你自己的电脑上做。

还有一个很多人没想到的：让 Claude 用代码帮你算表格，也是上传。代码执行分析，说白了就是 Claude 在对话里帮你跑代码处理文件，文件得先到它那里才能算。所以“我只是让它算个数，没让它看内容”，这个想法不成立。

#### 无痕聊天和记忆，管的是另一件事

无痕聊天，是这段对话不留历史，也不进记忆。它不解决的是：数据已经发出去了这件事。

所以“我开个无痕聊天，就可以传敏感表格了”，是错的。你可以这样记：无痕是“不留痕迹”，不是“没有发生”。无痕管的是“留不留”，规定管的是“能不能传”，这是两个问题。

记忆也一样。你平时聊天里顺口说过的客户名字、项目金额，Claude 可能记下来了。敏感信息不应该待在记忆里。发现有，就去设置里查看，删掉或改掉。

还有一件事要提。如果你发现自己已经传了不该传的东西，别悄悄删掉当没发生。正确做法是按公司流程上报。这一条明天还会再讲，今天先记住：处理数据的最后一环，是出了问题敢说。

### 3. 课堂提问 · check

我问你一个。一家诊所的行政，想分析预约爽约率。表里有患者姓名、电话、预约时间、科室、是否到诊。她想用 Claude 的代码执行分析算各科室的爽约比例。她第一步该做什么？

（停 3 秒）

答案是：先在自己电脑上，把姓名和电话这两列删掉，再按公司规定判断剩下的列能不能传。

为什么？分析只需要科室和是否到诊，姓名电话不在任何计算里。别的选项，比如“传了之后让 Claude 删”“开无痕聊天再传”，前者顺序反了，后者管不了已经发出去的数据。

### 4. 老师演示 · demo

我现在在 claude.ai 里给你演一遍，演的是“写处理方案”，不上传任何真数据。

我发的是：

> 我手上有一张离职记录表，列有：姓名、工号、身份证号、手机号、部门、入职日期、离职日期、月薪、离职原因。我想分析各部门离职集中在入职后几个月。请按“删除、换编号、保留”三类，帮我给每一列写处理建议。我只给了你列名，没有数据。

发出去之前，我多加了一句话，这个小动作很管用。我写的是“你只能根据我给你的列名建议，不要假设里面有什么数据”。这样它不会顺手编一些“这一列通常包含……”的内容糊弄我。

Claude 回来的建议大致是：姓名、身份证号、手机号删除；工号换成编号；月薪建议先不保留，或者换成档位；部门、入职日期、离职日期、离职原因保留。

我怎么判断？先看它有没有把“分析要用的列”留住。再看有没有哪一列我觉得它放得太松。比如离职原因，这一列有时候员工会写很具体的个人情况，甚至带着名字。所以我会自己加一句：这一列在传之前，要人工扫一遍。

注意，我是把列名交给它，没有交数据。这种做法是安全的，因为列名本身一般不算敏感。当然，如果你们的列名里直接带了客户名字，那另当别论。真正的处理，我会在自己电脑的表格软件里做，做完再看公司规定允许不允许传。

### 5. 你来做 · practice

现在轮到你。

材料：你工作里真有的一张表。客户名单、学员名单、员工信息都行。只拿表头出来，数据别动。

第一步，把每一列列出来，在旁边标一个级别：公开、内部、保密、受监管。拿不准的，往高标。

第二步，每列写一个动作：删、换编号、留。问自己一句：我这次分析，到底用不用这一列？

第三步，写一句结论：这张处理后的表，能不能上传。依据是哪一条公司规定？如果你们公司根本没有写这条规定，就写“没有”。这个“没有”很有价值，明天的课会用到。

如果你手边实在没有合适的表，就用我刚才的离职表当材料，照样做满三步。有一点别偷懒：每列写“为什么”。只写“删”不写理由，到了考场上你还是会犹豫。

做对的样子是：每一列都有级别、有动作；删列的理由是“分析用不上”，不是“看着不顺眼”；结论里有依据。

### 6. 这里很多人会卡住 · pitfalls

**卡点一：觉得“只传列名”或“只让它算”不算上传。** 卡在哪？因为没有“发给谁看”的感觉。想法是：我又没让它读内容。但文件到了对话里，内容就到了。怎么想：凡是文件进了对话框，就按“数据已发出”处理。考试里只要选项写着“反正只是让它算一下”，你就多留一个心眼。

**卡点二：以为无痕聊天是万能的。** 卡在哪？名字叫“无痕”，听着像“没留下任何东西”。怎么想：它管的是历史和记忆，不管数据有没有发出去，也不管公司让不让你传。题目里看到“开无痕聊天，然后上传敏感数据”，这个选项基本是干扰项。

**卡点三：把名字删了就当匿名了。** 卡在哪？姓名只是最显眼的一列。部门加入职日期加月薪，在一个五十人的公司里，一样能认出是谁。怎么想：去掉明显标识之后，再问一句：剩下的组合，能不能还原出某个人？能，就继续收窄，比如把入职日期改成“入职年份”，月薪改成档位。

**卡点四：把“公司规定”和“我觉得安全”混在一起。** 卡在哪？很多人凭感觉判断，“这张表也没啥”。可规定允许什么，不是你说了算。怎么想：先翻规定，规定没写，就找负责的人问，并且按更谨慎的一级先处理。

### 7. 小结 · wrap

今天三句话：先分级，分不清按高的算；先最小化再脱敏，顺序是传之前；无痕聊天和记忆控制，管的都不是“数据已经发出去”这件事。

明天讲的是另一面：规定有了，人没照做，或者规定根本没有，出了事怎么分清是哪种缺口，怎么纠正。

你今天要是把一张真实表格的每一列都分了级，你已经比大多数人更接近这道题的标准答案了。

## 小测

> 题干和选项用英文（考试语言），解析用中文。全部为匠人原创练习题。

**1.** A school wellbeing coordinator wants to use Claude's code execution analysis to look for patterns in this term's student wellbeing survey. The school's AI policy classifies student records as restricted and says restricted data may be analyzed with AI tools only after the data owner approves the specific use. The data owner has not seen this request yet. What should the coordinator do first?

- A. Delete the student names from the file herself, then upload it, since names are the only sensitive part.
- B. Send the request to the data owner with the purpose and the fields she needs, and wait for approval before uploading anything.
- C. Retype a few typical responses from memory into the chat instead of uploading the file.
- D. Choose the most capable model tier, since it handles sensitive data more safely.

**答案：B**。这份数据已经被政策定为受限数据，而且政策写明要先经数据负责人批准具体用途。第一步是按政策申请，说清目的和要用的字段，批准前什么都不传。A 删姓名是好习惯，但年级、班级加上回答内容照样可能认出是谁，而且跳过了政策要求的审批。C 凭记忆转述既不准确，又绕开了审批。D 模型档位和数据保护无关。

**2.** A consultant checks the memory settings in Claude and finds an entry that includes a client's unreleased revenue figures from an earlier chat. Company policy says confidential client financials should not be stored in AI tools. What is the most appropriate action?

- A. Leave it, because memory only improves answers and is never visible to anyone.
- B. Start every future chat as incognito so the entry stops being used.
- C. Review the entry in the memory settings and delete it, then follow the company's process for reporting the policy deviation.
- D. Ask Claude in a new chat to forget the entry without changing any settings.

**答案：C**。记忆可以在设置里查看、编辑、删除，发现敏感内容就直接删，同时按公司流程上报，因为它已经违反了规定。A 忽略了规定。B 无痕聊天不会清掉已经存在的记忆条目。D 靠对话里一句“忘掉”，不等于设置里的条目被删除，没有可靠的核实。

**3.** An operations lead is unsure whether a supplier contract spreadsheet counts as "confidential" or only "internal" under the company's data classification. The AI policy allows internal data in Claude but not confidential data. What should he do?

- A. Treat it as internal because that is the less restrictive reading and he needs the result today.
- B. Upload it and ask Claude which classification it thinks applies.
- C. Treat it as the higher classification, and ask the data owner or security contact to confirm before uploading anything.
- D. Split the spreadsheet into small pieces so no single upload looks confidential.

**答案：C**。分不清就按高的一级处理，并找负责的人确认，这是风险最小的做法。A 为了赶时间选宽松的解读，等于冒险。B 先传再问，顺序反了，而且分级不是 Claude 能替公司裁定的。D 拆开上传没有改变数据本身的级别，只是在绕规定。

---

## 今天配套的官方内容

1. **官方教程 · [Claude for Nonprofits: Data handling and your AI use policy](https://academy.claude.com/tutorials/claude-for-nonprofits-data-handling-and-your-ai-use-policy)**（Claude Academy，整节官方标注 25 分钟）
   - 看哪里：「1. What data goes into Claude?」
   - 为什么看：写给公益机构的，办法谁都能用：先分清哪些数据会进去，再谈脱敏。
   - 打开方式：点链接到官网看，免费，不登录也能看

2. **官方页面 · [Is my data used for model training?（Anthropic 隐私中心）](https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training)**（预留 5 分钟）
   - 看哪里：整篇
   - 为什么看：你的对话会不会拿去训练模型，个人版和公司版规则不一样，官方说明在这里，别靠猜。
   - 打开方式：点链接到官网看
