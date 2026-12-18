---
day: 24
title: 合规义务落到架构控制；分组结果有差异
segment: 第 21–25 天 · 治理、安全与风险，干系人与交付文档
domain: 5 · Governance, Safety, and Risk Management（16%）
durationMin: 15
teacher: 小飞老师
---

# Day 24 · 合规义务落到架构控制；分组结果有差异

- **学完能做到**：把数据驻留、保留期与零数据保留、PII 检测与脱敏、审计日志、租户隔离这些合规义务，落到具体的架构控制；分组结果有差异时，判断偏差来自数据、prompt 措辞还是评估设计，并对症缓解。
- **当天小练习**：把一份 6 条义务的清单映射成控制；做 Domain 5 阶段测。

## 开场

欢迎回来。今天是 Domain 5 的最后一天。

先说一个好消息。新版考纲里，合规这一块不再点名具体的法规了。它考的不是你能不能背出哪条法规第几条，而是：法务告诉你一条义务，你能不能把它变成系统里一个具体的控制。

这其实更贴近真实工作。法务不会帮你画架构图，他们只会说：「客户数据不能出境」「通话记录只能保留 30 天」。剩下的是你的事。

## 讲解 · 五类义务，五种控制

我按考纲列的五类，挨个讲义务和控制怎么对上。

数据驻留：数据只能在某个地区处理和存储。控制：选能在该地区提供所需模型的部署面，Day 5 讲过；存储、日志、向量索引、缓存，凡是落数据的地方，都要在同一地区。这里很多人会卡住：模型调用选对了地区，日志却发到了另一个地区的监控服务，一样违规。

保留期与零数据保留：数据只能保留一定时间，或者处理完不能保留。控制：给每一类数据定保留期，自动删除；需要的话申请零数据保留。还记得 Day 5 的那句话吗：零数据保留管的是留不留，管不了在哪儿处理。另外别忘了你自己的系统：对话日志、trace、评估数据集里如果有客户数据，同样受保留期约束。

PII 检测与脱敏：个人身份信息不能随意出现在某些地方。控制：在数据进入模型之前检测并脱敏，模型用不到的敏感字段直接去掉，Day 12 讲的工具层过滤就是一种；日志和 trace 落盘前也要脱敏。

审计日志：要能回答「谁在什么时候让系统做了什么」。控制：记录每次请求的发起人、调用的工具和参数、有副作用的动作和审批人；审计日志本身要防篡改，有访问控制，而且记日志的时候也要遵守脱敏和保留期。

租户隔离：不同客户的数据不能互相看到。控制：Day 12 讲过的，租户身份由应用层注入；检索索引按租户隔离或强制过滤；缓存也不能跨租户共享含有租户数据的内容。

## 讲解 · 一条义务，往往要落到好几个地方

你发现了吗？一条义务往往要落到好几个地方。数据驻留，要管模型调用、存储、日志、索引、缓存。

考题很喜欢设这个陷阱：方案在主链路上满足了义务，但在旁路上漏了，比如日志、trace、评估数据、备份。你审方案的时候，要顺着数据流一路走到底：数据进来后都被复制到了哪里？每一个落脚点都要满足义务。

## 讲解 · 分组结果有差异

第二件事。系统上线后发现，不同群体的结果不一样。比如一个贷款预审助手，对某一类申请人判定「材料不齐」的比例明显更高。

考纲要你判断偏差来自哪里，有三个常见的来源。

数据：检索的资料、few-shot 例子、测试集，本身就不平衡。比如 few-shot 例子里全是某一类申请人的材料，另一类的材料格式不同，模型就更容易误判。

prompt 措辞：prompt 里有些说法隐含了对某类人群的假设。比如要求「材料必须包括工资单」，可某类申请人是自雇的，根本没有工资单，只有其他收入证明。

评估设计：评估本身有偏差。比如测试集里某类人群样本太少，问题根本测不出来；或者评判标准本身对某类人群不公平。

怎么判断？对照分析。拿同样资质、只有群体属性不同的样本去测，看结果差在哪一步。是检索回来的资料不同，是模型对同样的资料判断不同，还是评估标准本身对不同群体不同。

缓解也要对症。数据问题补数据和例子；prompt 问题改措辞，把隐含的假设去掉；评估问题补样本、改标准。

## 课堂提问

问你一个问题。一个系统的模型调用、存储都在合规要求的地区，但开发团队把完整的 trace，包括客户原始输入，发到了另一个地区的第三方监控服务上。合规吗？

不合规。trace 里有客户数据，落到了另一个地区。数据驻留要管到每一个落脚点，包括日志和 trace。修法：trace 落盘前脱敏，或者监控服务也放在合规地区。

## 老师演示 · 6 条义务映射成控制

场景：一家保险公司的理赔咨询助手。法务给了 6 条义务。

一，客户数据只能在本国处理。控制：选在本国区域可用的部署面；向量索引、日志、trace、缓存全部在本国。

二，通话和对话记录保留期 90 天。控制：对话记录和 trace 设 90 天自动删除；评估数据集如果用了真实对话，先脱敏，并纳入同样的保留规则。

三，身份证号、银行账号不能进入第三方服务。控制：进入模型之前检测并替换成占位标识，工具执行层再换回真实值；日志落盘前脱敏。

四，所有理赔结论相关的建议要可追溯。控制：审计日志记录每次请求的发起人、检索到的条款、调用的工具和结果、最终给出的建议；日志不可篡改。

五，代理人只能看到自己负责的客户。控制：按代理人身份过滤查询，身份由登录注入。

六，不能因为客户的年龄等特征给出不同的处理建议。控制：上线前和定期按群体做对照评估，发现差异就按数据、prompt、评估三个来源查。

## 你来做

两件事。

第一件，课程里有一个跨境电商客服系统的 6 条义务清单，请你逐条映射成控制，每条至少写到两个落脚点。

第二件，做 Domain 5 的阶段测，限时完成，按错因分类记录。

做对的标准：数据驻留那一条，你写到了日志或 trace；PII 那一条，你写了进模型之前和落盘之前两处。

## 常见坑

三个坑。

第一，主链路满足了，旁路漏了：日志、trace、评估数据、缓存、备份。

第二，用零数据保留去解决驻留。这已经是第三次提醒了，考试里真的很常见。

第三，分组有差异，直接怪模型。先查数据、prompt 措辞、评估设计。

## 小结与小测

五类义务各有对应的控制：驻留选部署面加全链路同区域，保留期自动删除，PII 进模型前和落盘前脱敏，审计日志可追溯防篡改，租户隔离由应用层注入。一条义务要落到数据流的每一个落脚点。分组差异按数据、prompt、评估三个来源查。

Domain 5 讲完了。明天讲 Domain 6：审需求、ADR 和交接包。做完小测和阶段测，今天辛苦了。

### 小测（匠人练习题，非官方真题）

**Q1.** A system keeps model calls and storage in the required region, but full traces including raw customer input are sent to a monitoring service in another region. What is the issue?

- A. No issue; only model calls are subject to residency.
- B. Residency applies to every place the data lands, including traces; redact before export or host monitoring in the compliant region.
- C. Enable zero data retention on the monitoring service.
- D. Switch to a lighter model tier.

答案：B。解析：数据驻留要管到每一个落脚点，trace 里有客户数据，同样受约束。

**Q2.** National ID and bank account numbers must not be sent to third-party services. Which control best satisfies this?

- A. Instruct the model not to repeat sensitive numbers.
- B. Detect and replace them with placeholders before data reaches the model, restore real values at the tool-execution layer when needed, and redact logs before they are written.
- C. Use a larger context window.
- D. Delete logs every year.

答案：B。解析：PII 要在进入模型之前脱敏，日志落盘前也要脱敏。prompt 叮嘱不是控制。

**Q3.** A loan pre-screening assistant flags "incomplete documents" far more often for self-employed applicants. The prompt requires payslips. What is the most likely source of the disparity?

- A. Prompt wording that assumes all applicants have payslips.
- B. The model tier is too small.
- C. Latency is too high.
- D. The cache hit rate is low.

答案：A。解析：prompt 措辞隐含了「都有工资单」的假设，自雇申请人只有其他收入证明。改措辞，去掉隐含假设。
