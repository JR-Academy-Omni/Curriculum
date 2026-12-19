# Day 6 · Workflow 还是 agent

- 域：1 Agents and Workflows（17%）· Architecture and Runtime Selection
- 学完能做到：按步骤是否固定、出错成本、审计要求判断用 workflow 还是 agent；从简单往复杂选
- 小练习：三个工作里的需求，各写一句选一次调用、workflow 还是 agent，并说出对应的信号
- 时长：约 20 分钟 · 讲课：小飞老师

---

## 开场

### 产品经理的那句话

假如你在一家保险公司做工程，产品经理在群里甩来一句：“都 2026 年了，理赔收件箱怎么还不上 agent？客户来信、传照片，系统自己看、自己判断、自己处理。”

这句话有一半是对的，另一半正是考试最爱设的坑。今天先照这个想法做一遍，把理赔收件箱做成 agent，看会出什么事；再改成 workflow，最后找出里面真正需要 agent 的那一小块。

### 今天做完你手里会有什么

三个你工作里真实的需求，每个旁边一句判断：一次调用、workflow 还是 agent，理由是哪条信号。下课时还会画出理赔系统最后的样子。

---

## 讲解 · 谁来决定下一步

### 一句话分清

Workflow 和 agent 最根本的差别：下一步由谁决定。Workflow，下一步由你的代码决定，路径事先写好。Agent，下一步由模型决定，它看了中间结果，自己选下一步调哪个工具、要不要继续。这就是第 5 天写的那个循环。

用同一笔理赔（车主老周追尾，一封邮件、三张照片、一份维修报价）走三遍：一次调用把材料交给 Claude 写摘要，一步结束；workflow 固定走读材料、查保单、估损、付款；agent 每次自己挑，同一封邮件两次可能走不同的路，有一次甚至没查保单。

### 各自付出什么

Agent：步数不固定，所以花费和时延不固定；出错要翻整条 trace；同一输入两次可能走不同的路，测一次不代表下一次。

Workflow：只认写进去的路，遇到没预料到的情况就卡住。比如收件箱里来了一封手写信的照片，流程里没有这一支。

### 从简单往复杂走

一次调用能解决，就不用 workflow；workflow 能解决，就不用 agent。好处是先有一个能评估的基线，上一级不达标、而且说得出差在哪，才往上走。

- 一次调用：老周的邮件整段交给 Claude，写一句话摘要。
- Workflow：读材料、核保单、估损、按金额分流、付款或转人工，顺序归代码管，每一步里可以调 Claude。
- Agent：照片拍摄时间对不上、修理厂在另一个州的可疑理赔，先查什么要看上一步查到什么。

### workflow 常见的几种走法

- 串起来：读材料、提取字段、写摘要，前一步的输出交给后一步。
- 按条件分流（routing）：来件先分类，车险、医疗险、财产险各走各的流程；分类可以交给 Claude，走哪条路由代码按结果选。
- 并行再汇总：照片估损、保单核对、历史理赔查询互不依赖，同时做，最后合到一起。
- 检查不过就打回改：写完赔付说明，按清单核对，对不上就退回重写，并设次数上限。

这些只是常见的走法，不是全部。

### workflow 里面，放一小块 agent

Workflow 的每一步都可以调模型，也可以在某一步里放一个小 agent。理赔里，外面的路是定死的：读材料、查保单、估损、判断要不要调查、付款。只有被标成可疑的理赔才进“调查”这一步，这里放一个小 agent，自己挑查历史理赔、修理厂报价、照片拍摄信息。它的轮数上限、预算、只读工具，都由外面的代码写死。它只交回一份调查报告，拒赔和付款仍由外面的路来定。

### 题干里的信号

- 容错：“做错一次赔得很惨”，往 workflow：路径固定，测过就是测过。
- 审计、监管：“每一步留记录”“一步都不能跳”，往 workflow：要的是确定会发生的保证。
- 输入变化大：“来件千奇百怪”，往 agent。
- 依赖中间结果：“下一步取决于刚查到什么”，往 agent。
- 信号冲突时看哪条是硬约束：留痕、不能跳压过输入多样；输入多样的麻烦，在某一步里让 Claude 去读、去分类。

### 日志不等于保证

Agent 也能记日志，但日志能告诉你它跳了哪一步，不能保证它不跳。Workflow 里查保单是代码里的一行，没执行就到不了付款。所以监管要求每笔都走同一套审核时，要选路径本身不给模型跳步机会的 workflow。

### 选了 agent，要一起交四样

终止条件和最大轮数；预算；工具权限（调查只给只读的）；人工确认点（拒赔、大额付款）。评估怎么做也在交付清单上，今天不展开。

---

## 课堂提问

### 你先想一想

保险公司要自动处理理赔。监管要求每一笔都按同一套步骤审核，每一步留痕，任何一步不能跳。产品经理说：“上个 agent 吧，现在都流行这个。”你怎么回？

### 讲一讲

这是 workflow 的场景。步骤固定、每一步要审计、出错成本高，三个信号全中。让模型自己决定下一步，就等于允许它在某次运行里跳过某一步，这正是监管最不能接受的。模型可以用在某一步里读理赔材料、提取字段，但整条路径由代码定。

---

## 老师演示

### 我判断三个需求给你听

每个需求问同样四件事：步骤每次一样吗，出错贵不贵，要不要留痕，下一步要不要看中间结果。

第一个：每天早上把昨天的工单按紧急程度打标签。每张一样，出错也不贵，一次调用加批量就够。

第二个：研发查线上故障，日志、监控、发布记录都可能要看。先看哪个取决于查到什么，用 agent，设最大轮数，工具全部只读。

第三个：新员工入职，开账号、发邮件、拉进群。步骤固定，开账号还有真实后果，用 workflow，不让模型决定要不要开账号；欢迎邮件的措辞可以交给 Claude 写。

### 考试怎么考：划信号词

题干：一家零售商要做每晚运行的系统，取出当天仓库的入库和出库记录，按固定规则和库存账本对账，再给每处差异写一句说明；财务要求每次用同样的检查、同样的顺序。信号词：every night、fixed rules、same checks in the same order；唯一需要语言能力的是 one-line explanation。

选项：单次调用（数据在两个系统里要代码去取，对账是确定的算术，代码更稳）、固定流程（对）、agent（检查固定，用不着临场挑）、多 agent（又叠一层复杂度）。

---

## 动手

### 判断你自己的三个需求

从你手头的工作里挑三个想用 Claude 做的事。每个写一句话，打开它有的信号，再选一次调用、workflow 还是 agent。选的级别要和信号对得上。

再加一个挑战：把其中一个你判为 agent 的，试着改写成 workflow，看卡在哪一步。卡住的那一步，就是它真的需要 agent 的原因。

---

## 常见错误

### 三份设计稿，你批一句

第一份“整个做成 agent，因为 agent 更高级”：高级不是选型理由，能用简单方案却选了复杂方案，考试里就是错。

第二份“每一步都调了 Claude，所以是 agent 系统”：看谁定下一步，路径是代码定的，调十次模型也是 workflow。

第三份“调查是开放任务，不设轮数和预算”：越开放越要设上限，没有边界的 agent 遇到查不出结果的案子会一直查下去。

---

## 小结

### 理赔系统最后的样子

外面是一条 workflow：读来件、分流、查保单、判断是否可疑、付款或转人工。只有“调查可疑理赔”这一小块是 agent，带着轮数、预算、只读工具和人工确认。

选的时候先问：下一步谁来定？固定、留痕、出错贵，让代码来定；要看中间结果才知道往哪走，才交给模型，并把边界一起画好。

明天讲两件事：任务大了怎么拆给 subagent，以及这个循环交给谁来跑。

---

## 小测

**Q1.** A payments team must run the same four checks on every refund, in order, and keep a record of each one. The refund requests arrive as free text in many different styles. Which design fits best?

- A. An agent, because the wording of the requests varies so much from one customer to the next.
- B. Two agents that review each other's work, so that one can catch the other's mistakes.
- C. A workflow: code fixes the checks, and Claude reads the free text in the first step.
- D. A single call that decides on its own which checks each refund really needs.

答案：C。解析：两种信号同时出现时，看哪条是硬约束：同样四项、按顺序、要留记录，它压过输入多样。读自由文本的难处，交给第一步里的 Claude，路径仍由代码定。

**Q2.** Which cost comes with choosing an agent over a workflow?

- A. The number of steps, the cost and the latency vary from run to run, and a failure means reading the trace.
- B. Claude can no longer call tools, because tool calls are reserved for workflows.
- C. A human must approve every action before it runs, even read-only lookups.
- D. Structured outputs stop working, so results can only come back as free text.

答案：A。解析：下一步由模型定，所以步数、花费、时延都不固定，也要翻整条 trace 才能找到问题。工具和结构化输出在 agent 里都能用。

**Q3.** A single prompt classifies support emails with accuracy a little below the target. What is the most sensible next step?

- A. Replace it with an agent right away, because agents are always more accurate than a single prompt.
- B. Add three more agents to the pipeline, so that they can vote on the category of each email.
- C. Rebuild the whole thing as a multi-agent design first, and measure the accuracy once it is running.
- D. Measure it on a test set, then add one workflow step where it falls short, such as routing.

答案：D。解析：简单的版本是基线。先量出差在哪，再只在差的地方加一步。直接上 agent 或多 agent，既没有依据，也多了成本。

**Q4.** A claims workflow has one step, investigating suspicious claims, that needs open-ended lookups. How should that step be built?

- A. Turn the whole pipeline into one agent, so that every step is chosen by the model instead of by code.
- B. Run a small agent inside that step with a turn limit and read-only tools, and keep the rest in code.
- C. Hard-code every possible lookup order, even though the next lookup depends on the last result.
- D. Give the agent the payment tool as well, so that it can close the case without waiting for anyone.

答案：B。解析：需要灵活的只是这一小块，所以只在这里放 agent，并由代码画好边界。其余固定的步骤继续由代码管，可测、可审。

**Q5.** An agent's log shows it paid a claim without running the policy check. A teammate argues that logging already makes the system auditable. What is the flaw in that argument?

- A. Agents are not allowed to write logs, so the whole log is invalid evidence.
- B. Logging slows an agent down so much that real claims can never be handled in time.
- C. A log can show that a step was skipped, but it cannot guarantee that the step runs every time.
- D. The model should simply write longer and more detailed log entries, which would fix the problem.

答案：C。解析：日志是事后记录，它能告诉你跳了哪一步，拦不住不跳。要保证每笔都经过检查，得把这一步写进代码里的固定路径。

---

## 今天配套的官方内容

1. **官方教程 · [One request, a workflow, or an agent](https://academy.claude.com/tutorials/one-request-a-workflow-or-an-agent)**（Claude Academy，整节官方标注 10 分钟）
   - 看哪里：整节
   - 为什么看：十分钟，用“下一步谁来定”这一个问题，把三种选择分开。
   - 打开方式：点链接到官网看，免费，不登录也能看

2. **官方 Notebook · Basic Multi-LLM Workflows**（anthropics/claude-cookbooks，MIT 许可，预留 20 分钟）
   - 看哪里：整份
   - 为什么看：串行、并行、分流三种 workflow 的最小代码，读完就知道很多需求根本用不上 agent。
   - 放在哪：[`official/claude-cookbooks/patterns/agents/basic_workflows.ipynb`](../official/claude-cookbooks/patterns/agents/basic_workflows.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/patterns/agents/basic_workflows.ipynb>
