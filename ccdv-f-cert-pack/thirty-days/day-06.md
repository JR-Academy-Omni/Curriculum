# Day 6 · Workflow 还是 agent

- 域：1 Agents and Workflows（17%）· Architecture and Runtime Selection
- 学完能做到：按步骤是否固定、出错成本、审计要求判断用 workflow 还是 agent；从简单往复杂选
- 小练习：三个工作里的需求，各写一句选 workflow 还是 agent、为什么
- 时长：约 15 分钟 · 讲课：小飞老师

---

## 开场

### 接上周

上周五你写了一个会调工具的循环。写完是不是有点手痒，想把什么都做成 agent？

先别急。今天这节课，我想帮你踩一脚刹车。考试里有一类题专门考这个：明明一个固定流程就能搞定，你偏要上 agent，那就是选错了。

### 今天做完你手里会有什么

三个你工作里真实的需求，每个旁边一句判断：workflow 还是 agent，理由是什么。

---

## 讲解 · 谁来决定下一步

### 一句话分清

Workflow 和 agent 最根本的差别，就一句话：下一步由谁决定。

Workflow，下一步由你的代码决定。第一步做 A，第二步做 B，第三步按条件走 C 或 D。路径你事先写死了。

Agent，下一步由模型决定。它看了中间结果，自己选下一步调哪个工具、要不要继续。

### 各自的好处和代价

Workflow 可预测、好测试、好审计，成本也稳定。代价是，遇到你没写进流程的情况，它就卡住了。

Agent 灵活，能处理没预料到的情况。代价是成本和时延不固定，出了错也更难查。

### 从简单往复杂走

选的时候有个顺序：一次调用能解决，就不用 workflow；workflow 能解决，就不用 agent。

举个工作里的例子。财务每个月要把几千张发票分类，归到十几个科目里。每张发票的处理步骤都一样：读字段、分类、写回系统。这是 workflow，甚至可能就是一次调用加一个批处理。

再举一个。售后要处理五花八门的客户问题：有人问物流，有人要退款，有人投诉商品质量，还有人一句话里三个问题。每次该查什么、先查哪个，要看前面查到了什么。这才轮得到 agent。

### 考题里的信号词

题干里出现「每一步都要可审计」「出错成本很高」「步骤固定」，答案偏向 workflow。

出现「输入千差万别」「要根据查到的结果决定下一步」，才偏向 agent。

---

## 课堂提问

### 你先想一想

一家保险公司要自动处理理赔。监管要求每一笔都按同一套步骤审核，每一步留痕，任何一步不能跳。产品经理说：「上个 agent 吧，现在都流行这个。」

你怎么判断？

### 讲一讲

这是 workflow 的场景。步骤固定、每一步要审计、出错成本高，三个信号全中。让模型自己决定下一步，就等于允许它在某次运行里跳过某一步，这正是监管最不能接受的。

模型当然可以用在里面，比如在某一步里读理赔材料、提取字段。但整条路径由代码定。

---

## 老师演示

### 我判断三个需求给你听

第一个：「每天早上把昨天的工单按紧急程度打标签。」步骤固定，每张工单一样。我写：workflow，一次调用加批处理就够。

第二个：「研发同学问一个线上故障，帮他去日志、监控、最近的发布记录里查原因。」查哪里、先查哪个，要看前面查到什么。我写：agent，但要给它设最大轮数，工具全是只读的。

第三个：「新员工入职，自动开账号、发欢迎邮件、拉进群。」步骤固定，开账号还有副作用。我写：workflow，不要让模型决定要不要开账号。

你看，我每一句都写了一个理由。考试让你选，其实就是让你说出这个理由。

---

## 动手

### 判断你自己的三个需求

从你手头的工作里挑三个想用 Claude 做的事。每个写一句：workflow 还是 agent，理由是哪条信号。

再加一个挑战：把其中一个你判为 agent 的，试着改写成 workflow，看看卡在哪一步。卡住的那一步，就是它真的需要 agent 的原因。

看到什么算做对？每个判断都对应到了一条具体的信号：步骤是不是固定、出错成本高不高、要不要审计、下一步是不是依赖中间结果。

---

## 常见错误

### 这里很多人会卡住

第一个，觉得 agent 更高级，所以默认选 agent。考试里，能用简单方案的地方选了复杂方案，就是错。

第二个，把「用了模型」等同于「是 agent」。workflow 里每一步都可以调模型，只要路径是代码定的，它就还是 workflow。

第三个，选了 agent 却不设边界。没有轮数上限、没有工具权限限制的 agent，上线就是在赌。

---

## 小结

### 今天带走三句话

Workflow 是代码决定下一步，agent 是模型决定下一步。

从简单往复杂选：一次调用、workflow、agent，能停在哪就停在哪。

步骤固定、要审计、出错贵，偏 workflow；输入千变万化、要看中间结果，才偏 agent。

明天讲两件事：任务大了怎么拆给 subagent，以及这个循环交给谁来跑。

---

## 小测

**Q1.** An insurer must process every claim through the same review steps, record each step for regulators, and never skip a step. Which design fits best?

- A. A single autonomous agent that decides which checks to run per claim.
- B. A multi-agent system where agents vote on each claim.
- C. A chat interface where reviewers ask Claude questions freely.
- D. A workflow where code defines the fixed sequence of steps, with the model used inside individual steps.

答案：D。解析：步骤固定、要审计、不能跳步，路径应该由代码确定。模型可以在单步里读材料、提取字段，但不能决定走不走某一步。

**Q2.** Which situation most clearly calls for an agent rather than a workflow?

- A. Tagging 5,000 invoices into fixed categories every night.
- B. Investigating a production incident where the next data source to check depends on what earlier queries found.
- C. Translating every product description into three languages.
- D. Sending a welcome email to every new user.

答案：B。解析：下一步查什么取决于前面查到了什么，路径事先定不了，这才需要模型来决定。其余三项步骤固定，用 workflow 或单次调用即可。

**Q3.** A team proposes an agent for a task that a single API call already solves reliably. What is the best response?

- A. Keep the single call; add complexity only when a simpler approach falls short.
- B. Use the agent because it can handle future changes.
- C. Use a multi-agent design to improve accuracy.
- D. Use an agent but disable all of its tools.

答案：A。解析：从简单往复杂选：一次调用能解决就不上 workflow，workflow 能解决就不上 agent。多出来的复杂度会带来成本、时延和排查难度。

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
