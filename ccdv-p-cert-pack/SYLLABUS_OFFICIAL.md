# 官方考纲事实表 · Claude Certified Developer – Professional（CCDV-P）

> **来源**：Anthropic 官方《Claude Certified Developer – Professional Exam Guide》**Version 1.0 · Effective November 2026**。原件：<https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794947325/Claude_Certified_Developer-Professional_Exam_Guide.pdf>
>
> **五门证共用的报名链路、考试政策、合规红线不在本文件里** —— 见 [`../CLAUDE_CERT_FAMILY.md`](../CLAUDE_CERT_FAMILY.md)。本文件只写 CCDV-P 独有的事实。
>
> 本文件是**事实真相源**；`DESIGN.md` 是**话术真相源**。冲突以本文件为准。

---

## 一、Exam Details（官方原表）

| 项 | 官方值 |
|---|---|
| Credential | Claude Certified Developer – Professional |
| **Exam code** | **CCDV-P** |
| Number of items | **70**，其中 60 题计分、10 题不计分（不计分题不标明，不影响成绩） |
| Item format | 情景式单选题与多选题；每题标明该选几个 |
| Time limit | **120 分钟** |
| Delivery | 监考制：线上监考 和/或 考场 |
| Languages | 英文、日文 |
| Prerequisites | **None**。建议（但不要求）先备考 Claude Certified Developer – Foundations |
| Passing score | 100–1,000 量表分，**720** 及格 |
| **Exam fee** | **$175 USD**（和 CCAR-P 并列最高） |
| Validity period | 自授予日起 **12 个月** |
| Result reporting | 通过/不通过 + 量表分；成绩单附各 domain 答对百分比 |

🚨 **无前置要求，但 CCDV-F 的考点被当作已知。** 官方备考建议原文："Review the Claude Certified Developer – Foundations exam guide; the scope of that certification is assumed knowledge for this exam"。对外**禁止**宣传"必须先考 Foundations 才能考 Professional"，可以如实说"官方把 Foundations 的知识当作前提"。

**70 题 / 120 分钟 = 每题约 1 分 43 秒。**

---

## 二、Blueprint（官方八域权重，v1.0）

| Domain | Content Domain | Weight | 考点数 |
|---|---|---|---|
| 1 | Advanced Agent Architecture and Orchestration | 17% | 4 |
| 2 | Production Integration, Reliability, and Knowledge Grounding | 20% | 4 |
| 3 | Observability and Production Monitoring | 12% | 3 |
| 4 | Advanced Debugging and Incident Response | 10% | 2 |
| 5 | Evaluation Engineering and Quality Assurance | 12% | 3 |
| 6 | Cost and Latency Optimization at Scale | 8% | 2 |
| 7 | Runtime Guardrails and Production Security | 11% | 3 |
| 8 | Agent Fleet Operations for Software Delivery | 10% | 4 |
| | 合计 | 100% | 25 |

权重是计分题的近似比例。

---

## 三、25 个考点 → 课时映射

考点编号是本包为了方便引用加的（域号.序号，按官方指南里的出现顺序）；官方指南只给考点名称，不编号。

| 编号 | 官方考点名称 | 官方描述要点（转述） | 课时 |
|---|---|---|---|
| 1.1 | Multi-Agent Orchestration | 主管/工人层级、并行派发子 agent、委派与上下文隔离边界、agent 间通信、人工审批流；agent 间的故障 | L06 |
| 1.2 | Durable Execution and State Management | 会话持久化、检查点、可恢复、记忆架构；要扛得住中断、重启和模型版本变更 | L06 |
| 1.3 | Architecture Selection at Scale | 用线上成本、可靠性、质量数据决定系统在工作流和 agent 之间如何演进；团队采用的 agent 运行框架与可复用模式标准 | L07 |
| 1.4 | Context and Memory Architecture | 接近上下文上限或成本上限时的策略：压缩与编辑、持久记忆、不破坏缓存的中途指令变更、让大工具目录不占上下文 | L07 |
| 2.1 | Reliability Engineering for Claude Services | 重试与退避、熔断、降级、跨模型/区域/平台兜底；区分限流、安全拒绝、上下文窗口停止；各平台功能对等 | L08 |
| 2.2 | Scale and Throughput Management | 限流策略、排队与背压、批处理管线、多租户配额与隔离、容量规划；判断瓶颈是限流、token 吞吐还是批处理经济性 | L08 |
| 2.3 | Production MCP and Change Management | 远程 MCP 部署与认证、工具和 schema 版本、迁移测试、平台配置对等与网关/路由架构、提示词版本、渐进发布与回滚 | L09 |
| 2.4 | Retrieval and Knowledge Grounding at Scale | agentic search 与 RAG 取舍、切分与嵌入、混合检索、重排序；来源引用、不确定性声明、置信信号；按阶段诊断检索质量 | L09 |
| 3.1 | Telemetry and Instrumentation | agent 循环与工具调用的分布式追踪、token 与成本指标、缓存性能诊断、溯源与推理可追踪、结构化日志；零数据保留等隐私约束下的内容采集 | L10 |
| 3.2 | Production Monitoring and Alerting | 定义 SLI 与 SLO、告警与仪表盘（含 token 与成本）、发现质量漂移、行为回归、异常用量，包括模型更新后的漂移 | L10 |
| 3.3 | Trace Analysis at Scale | 抽样策略、聚合、失败群体分析，找出单条 trace 看不到的系统性问题 | L10 |
| 4.1 | Complex Failure Diagnosis | 多轮、多 agent、非确定性故障；在模型输出、运行框架、工具、数据之间定位；模型拒绝作为一类故障；检索溯源故障 | L11 |
| 4.2 | Incident Response and Learning Loops | 分级、缓解、回滚、沟通；把事故转成回归评估、监控覆盖和复盘结论 | L11 |
| 5.1 | Evaluation System Design | golden set、回归套件、行为检查、CI/CD 评估门禁、检索精度与有据性指标、发布标准；防污染、见顶和覆盖缺口 | L12 |
| 5.2 | LLM-as-Judge Engineering | 对人工标注校准、评分标准设计、偏差与位置效应、评分者间一致性、跨模型版本的评审漂移 | L12 |
| 5.3 | Online Quality Measurement | 线上流量抽样、A/B 测试、反馈回路、按任务类型选指标 | L12 |
| 6.1 | Cost Architecture at Scale | 成本建模与预测、模型路由与级联、缓存策略与缓存诊断、批处理与实时的经济性、按租户的预算执行 | L13 |
| 6.2 | Latency Engineering | 区分首 token 时间与总延迟；流式、并行工具执行、缓存检查点、effort 调节 | L13 |
| 7.1 | Runtime Guardrail Systems | 输入输出过滤、PII 脱敏、基于 hook 的策略执行、防破坏性动作、沙箱、审批门、拒绝处理与安全兜底、不可逆动作的确定性执行、误拦与漏放的调节 | L14 |
| 7.2 | Threat Defense and Adversarial Testing for Agentic Systems | 提示注入、工具与记忆投毒、数据外泄路径、不安全的自主条件、「私有数据 + 不可信输入 + 对外通信」的高风险组合；纵深防御、红队演练、安全的 MCP 配置；OWASP LLM Top 10、NIST AI RMF 及其生成式 AI 配置文件 | L14 |
| 7.3 | Identity, Secrets, and Audit at Scale | agent 身份、用工作负载身份联合替代静态 key、凭据与密钥管理、最小权限的工具授权、安全相关动作的审计日志 | L14 |
| 8.1 | Parallel Agent Orchestration for Engineering Work | 隔离 worktree 上的并行 agent、任务拆分、合并与冲突策略；从集群遥测诊断集群层面的故障 | L15 |
| 8.2 | Verification and AI Code Review Operations | 生成快过审查时的验证运营：AI 代码审查先影子运行、对人工审查校准后再做合并门禁、人工监督设计 | L15 |
| 8.3 | Unattended and Event-Driven Agent Operations | 朝目标、按计划或由事件触发运行的 agent（如 CI/CD 事故第一响应）；检查点、通知与升级设计 | L15 |
| 8.4 | Organization-Wide Coding Agent Configuration | 托管设置与策略、MCP 允许清单、遥测、网关路由；跨团队共享提示词、Skills、MCP 服务器的质量与安全门槛 | L15 |

L16（发布评审实战）跨域复用 1.2、2.1、3.1、4.1、5.1、6.2、7.1、8.2；L17、L18 两场模考覆盖全部考点。

---

## 四、目标考生（官方第 3 节转述）

- 资深与 staff 级软件工程师、把实践延伸到 LLM 系统的平台工程师和 SRE、对已上线 Claude 应用的可靠性、质量、成本、安全负责的解决方案工程师。
- 他们不止于构建和交付，而是**运行**：对可用性和质量 SLO 负责、响应事故、控制支出、维护评估和护栏，并越来越多地指挥一队编码 agent 完成工程工作。
- 日常使用 Claude API 与 SDK（Messages API、Agent SDK、Claude Managed Agents）、Claude Code、MCP；了解直连 Anthropic API 与通过云平台使用的差别；熟悉可观测性栈、带自动评估门禁的 CI/CD、多租户配额隔离与成本分摊。
- 至少在生产环境构建并部署过一个会用工具的 agent。

---

## 五、官方样题（指南第 7 节）

指南给了 3 道样题，注明不出自正式题库：一道域 2（按停止原因分流处理重试）、一道域 5（评审的位置偏差）、一道域 7（私有数据 + 不可信输入 + 对外通信）。

🚨 **样题是 Anthropic 的版权内容，只可用于了解命题风格。** 本包的自测题全部原创，不照搬、不改写官方样题；对外免费物料里不得出现官方样题原文。

---

## 六、考试政策（CCDV-P 指南第 8–14 节，与其他几门一致的部分以家族文档为准）

- 报名：Partner Academy 认证页 Register → Continue to Pearson 结账。
- 改期/取消：线上监考最晚考前 1 小时，考场最晚考前 48 小时。
- 重考：14 / 30 / 90 天等待；滚动 12 个月内同一门最多 4 次。
- 姓名：考生自己只能改一次；考场预约每天同步一次，至少提前 24 小时改。
- 续证：到期前完成一次免费、非监考的评估；过期须重新认证。

---

## 七、本包未能确认、需要留意的事

- 线上 `examDetails.languages` 目前只写 English，官方指南为英文、日文。线上数据由另一条任务处理。
- 正文里引用的 Anthropic 文档链接指向 platform.claude.com 与 code.claude.com 的现行文档路径，文档结构调整时需要复查。
- 官方考纲可能变更；改版时先更新本文件，再改 `public/outline.json` 和课时正文。
