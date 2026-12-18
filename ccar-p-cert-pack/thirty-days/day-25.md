---
day: 25
title: 审需求、ADR 和交接包
segment: 第 21–25 天 · 治理、安全与风险，干系人与交付文档
domain: 6 · Stakeholder Communication and Lifecycle Management（7%）
durationMin: 15
teacher: 小飞老师
---

# Day 25 · 审需求、ADR 和交接包

- **学完能做到**：从需求记录或 SLA 草稿里找出架构做不到的承诺，并给出澄清或调整；审 ADR 是否漏了某个干系人的约束，改成把取舍和剩余风险写明、又不夸大对模型行为的把握；找出交接包里会卡住运维团队的缺失假设、依赖或 runbook。
- **当天小练习**：审一份 SLA 草稿、一份 ADR、一份交接包，各找 2 处缺口。

## 开场

欢迎来到 Domain 6。这个 domain 只占 7%，所以我们只讲一天。但我想说，这一天的内容，可能是你工作里最常用的。

你一定经历过：需求文档上写着「AI 回答准确率 100%」，你当时没吭声，上线三个月后这句话被拿出来追责。或者：你写了一份很漂亮的设计文档，交给运维团队，第一次半夜出事，他们打电话给你，因为文档里根本没写出了事怎么办。

今天讲的三种文档，需求、ADR、交接包，考的都是同一件事：找出里面会在将来出事的那句话，或者那句没写的话。

## 讲解 · 需求和 SLA 里做不到的承诺

第一种，需求记录或者 SLA 草稿。你要找的是：架构做不到的承诺。

最常见的几种。

绝对化的质量承诺：「准确率 100%」「永远不会给出错误信息」「绝不会产生幻觉」。模型的输出有随机性，任何架构都给不了这种保证。改法：改成可测量、有条件的目标，比如「在指定的测试集上，关键字段准确率达到某个阈值，并有人工复核兜底」。

和依赖不匹配的可用性承诺：系统依赖的模型接口、第三方服务本身的可用性承诺是多少，你对外承诺的可用性不能比依赖链更高，除非你有降级方案。

和其他约束冲突的承诺：「所有回答 1 秒内返回」，同时又要求「每次都检索全部资料并深入推理」。两个放在一起做不到，要澄清哪个优先。

这里很多人会卡住：他们觉得指出这些问题会让自己显得不配合。其实恰恰相反，在需求阶段把做不到的承诺澄清掉，是架构师最值钱的工作之一。

## 讲解 · ADR 漏了谁

第二种，ADR，架构决策记录。一份好的 ADR 写清楚：背景、考虑过的选项、最终的决定、取舍和剩余的风险。

审 ADR 的时候，你要问：这个决定影响到的每一个干系人，他们的约束有没有被考虑进去？

常被漏掉的干系人：安全团队的约束，比如数据不能出某个网络；法务和合规的约束，Day 24 讲的那些；运维团队的约束，比如他们只能支持某种部署方式；财务的约束，比如预算上限；最终用户的约束，比如某些用户在弱网环境。

还有一点考纲特别点了：不要夸大对模型行为的把握。ADR 里写「模型会始终遵守输出格式」「模型不会访问敏感数据」，这些是对模型行为的绝对化描述。应该写成：用了什么控制来保证，比如结构化输出、工具层的权限限制，以及剩余的风险是什么，怎么监控。

## 讲解 · 交接包缺什么

第三种，交接包，就是项目交给运维团队时的那一套文档。

审交接包，你要把自己想象成一个从来没参与过这个项目的值班工程师，半夜三点被叫起来。你需要什么？

缺失的假设：这个系统默认了哪些前提？比如默认模型版本是哪个、默认配额是多少、默认某个上游服务一直可用。前提变了系统会怎样？

缺失的依赖：系统依赖哪些外部服务、哪些密钥、哪些配置？密钥什么时候过期，谁来轮换？模型版本什么时候下线？

缺失的 runbook：常见故障怎么处理？比如速率限制错误激增怎么办，模型回答质量突然下降怎么判断，怎么回滚 prompt 的改动，怎么临时切到降级路径。

很多交接包写得很漂亮的是架构图和功能说明，缺的恰恰是这些出事时用的东西。

## 课堂提问

问你一个问题。一份 SLA 草稿写着：「AI 客服对所有政策问题的回答 100% 准确。」你怎么改？

改成可测量、有条件的目标：在一套定期更新的政策问题测试集上，准确率达到某个阈值；涉及赔付金额等高风险回答时，转人工确认；并写明测量方法和复核机制。不承诺 100%，因为任何架构都给不了这个保证。

## 老师演示 · 审三份文档

课程里三份文档，同一个项目：一个银行的内部合规问答助手。

SLA 草稿。第一处：「保证回答零错误。」做不到，改成在测试集上的准确率目标，加高风险问题的人工复核。第二处：「可用性 99.99%。」查一下依赖：模型接口和检索服务本身的可用性承诺都没有这么高，系统也没有降级方案。要么降低承诺，要么补降级方案，比如检索不可用时返回「请查阅合规手册」的链接。

ADR，决定用某个云厂商的部署面。第一处：只写了功能和成本的比较，没提数据驻留，可银行有驻留要求。漏了合规这个干系人。第二处：写着「模型不会泄露员工的个人信息」。这是夸大。改成：通过工具层过滤个人字段、输出检测来降低风险，剩余风险是什么，怎么监控。

交接包。第一处：没写模型版本和它的下线时间，运维不知道几个月后要迁移。第二处：没有 runbook，比如回答质量下降时怎么判断是检索索引出了问题还是 prompt 被改了，怎么回滚。

六处缺口，每一处都会在将来某一天变成一个事故或一次扯皮。

## 你来做

课程里有一个电商推荐系统项目的三份文档：一份需求记录、一份 ADR、一份交接包。

每份找出至少 2 处缺口，每处写：缺口是什么，为什么会出问题，怎么改。

做对的标准：需求里你找到了做不到的绝对化承诺；ADR 里你找到了漏掉的干系人，以及对模型行为的夸大描述；交接包里你找到了缺失的 runbook 或依赖。

## 常见坑

三个坑。

第一，在需求阶段不吭声，把做不到的承诺留到上线后。

第二，ADR 里只写技术比较，漏了安全、法务、运维、财务的约束。

第三，交接包只有架构图和功能说明，没有出事时用的东西。

## 小结与小测

三种文档，一个思路：找出将来会出事的那句话，或者那句没写的话。需求和 SLA 找做不到的承诺，改成可测量有条件的目标。ADR 找漏掉的干系人约束，写明取舍和剩余风险，不夸大模型行为。交接包找缺失的假设、依赖和 runbook。

第五段结束了。明天进入最后一段：先讲 Domain 7，然后是模考和冲刺。做完小测，今天收工。

### 小测（匠人练习题，非官方真题）

**Q1.** An SLA draft states: "The AI assistant's answers to all policy questions will be 100% accurate." What is the best revision?

- A. Keep it; it motivates the team.
- B. Replace it with a measurable, conditional target on a maintained test set, plus human review for high-risk answers and a defined measurement method.
- C. Change it to 99.9% accurate with no further detail.
- D. Remove all quality commitments.

答案：B。解析：任何架构都保证不了 100% 准确。改成可测量、有条件的目标，并写明复核机制和测量方法。

**Q2.** An ADR selects a deployment surface based only on features and cost. The organization has a data residency requirement. What is wrong with the ADR?

- A. Nothing; features and cost are sufficient.
- B. It omits a compliance stakeholder's constraint, and should state how residency is met and what residual risk remains.
- C. It is too long.
- D. It should recommend the cheapest option.

答案：B。解析：ADR 漏掉了合规干系人的约束。要写明驻留怎么满足、取舍和剩余风险。

**Q3.** A handoff package to the operations team contains architecture diagrams and feature descriptions only. Which addition is most important?

- A. A marketing summary of the system.
- B. Runbooks for common failures, the pinned model version and its retirement date, dependencies and credential rotation, and rollback steps.
- C. A longer feature list.
- D. Screenshots of the user interface.

答案：B。解析：运维出事时需要的是 runbook、依赖和假设、回滚步骤，这些是交接包最常缺的。
