# 官方考纲事实表 · Claude Certified Architect – Professional（CCAR-P）

> **来源**：Anthropic 官方《Claude Certified Architect – Professional Exam Guide》**Version 1.1 · Effective December 7, 2026**。v1.0（July 2026，63 题）已被取代；旧原件 `curriculum/_cert-official-guides/CCAR-P_Architect-Professional_v1.0_Jul2026.pdf` 只作历史对照。
>
> **五门证共用的报名链路、考试政策、合规红线不在本文件里** —— 见 [`../CLAUDE_CERT_FAMILY.md`](../CLAUDE_CERT_FAMILY.md)。本文件只写 CCAR-P 独有的事实。
>
> 本文件是**事实真相源**；`DESIGN.md` 是**话术真相源**。冲突以本文件为准。

---

## 一、Exam Details（官方原表）

| 项 | 官方值 |
|---|---|
| Credential | Claude Certified Architect – Professional |
| **Exam code** | **CCAR-P** |
| Number of items | **70**，其中 60 题计分、10 题不计分（不计分题不标明，不影响成绩） |
| Item format | 情景式选择题（Scenario-based multiple-choice）；每题标明该选几个 |
| Time limit | **120 分钟** |
| Delivery | 监考制：线上监考 和/或 考场 |
| Prerequisites | **None**。建议（但不要求）先备考 Claude Certified Architect – Foundations；只按考试表现授予 |
| Passing score | 100–1,000 量表分，**720** 及格 |
| **Exam fee** | **$175 USD**（和 CCDV-P 并列最贵） |
| Validity period | 自授予日起 **12 个月** |
| Result reporting | 通过/不通过 + 量表分；成绩单附各 domain 答对百分比 |

**无场景抽题结构**（那是 CCAR-F 独有的）。

🚨 **无前置要求，但 CCAR-F 的考点被当作已知。** 官方原文：CCAR-F 证书 "is recommended, but not required, preparation"；备考建议里写明 "the scope of that certification is assumed knowledge for this exam"。对外**禁止**宣传"必须先考 Foundations 才能考 Professional"，但可以如实说"官方把 Foundations 的知识当作前提"。

**70 题 / 120 分钟 = 每题约 1.7 分钟**，比 v1.0（63 题）更紧。

---

## 二、Blueprint（官方七域权重，v1.1）

| Domain | Content Domain | Weight |
|---|---|---|
| 1 | Solution Design and Architecture | 18% |
| 2 | Claude Models, Prompting, and Context Engineering | 13% |
| 3 | **Integration** | **21%** ← 权重最高 |
| 4 | Evaluation, Testing, and Optimization | 17% |
| 5 | Governance, Safety, and Risk Management | 16% |
| 6 | Stakeholder Communication and Lifecycle Management | 7% |
| 7 | Developer Productivity and Operational Enablement | 8% |

**和 v1.0 比**：域名里的 "&" 改成 "and"，七个域不变。权重变化：Integration 19% → 21%，Solution Design 17% → 18%，Evaluation 16% → 17%，Governance 14% → 16%，**Stakeholder Communication 14% → 7%（砍半）**，Developer Productivity 7% → 8%。v1.0 点名的 GDPR / HIPAA / FedRAMP、A/B 测试、chunking 在 v1.1 里都没有了，换成"把合规义务落到架构控制""对比两种配置的实验设计""检索架构选择与 contextual retrieval"。

**v1.1 的命题方向**：每个考点都写成"给你一份材料（架构图、配置、日志与 trace、评估结果、需求记录、ADR、交接包），判断哪里不满足约束、该怎么改"。官方备考建议专门加了一条：练习审阅别人做的产物。

### 与 CCAR-F 的关系

| | CCAR-F（Foundations，v1.2） | CCAR-P（Professional，v1.1） |
|---|---|---|
| 主轴 | 怎么**造**（agentic loop、工具设计、Claude Code 配置、prompt、上下文） | 怎么**决策与交付**（架构选型、集成、评估、治理、交付文档） |
| 权重最高 | Agentic Architecture & Orchestration 27% | Integration 21% |
| Claude Code | 20%（一整个域） | 8%（Domain 7，侧重团队打包分发与权限配置） |
| Prompt | 20%（一整个域） | 13%（与模型选型、上下文工程合并） |
| 部署面 | — | Anthropic API、Amazon Bedrock、Google Vertex AI、Microsoft Foundry 与 agent 运行时怎么选（Domain 1） |
| 检索 | — | RAG 流水线、agentic search、全量上下文怎么选（Domain 3） |
| 合规与风险 | — | 数据驻留、零数据保留、PII 脱敏、审计日志、租户隔离（Domain 5） |
| 交付文档 | — | 需求与 SLA 里做不到的承诺、ADR、运维交接包（Domain 6） |

官方把 CCAR-F 的考点当作已知：P 不是 F 的重复，但也不是完全另一门——F 的东西默认会，P 在上面考决策与交付。

---

## 三、七个 Domain 的考核目标（据官方 objectives 归纳，非原文转载）

**Domain 1 · Solution Design and Architecture (18%)**
按可逆性、风险高低和责任归属，决定业务流程里哪些交给 Claude、哪些留给人、哪些协作；判断端到端架构是否满足扩展性、可维护性和访问控制要求，找出在给定负载或信任条件下最先失效的组件；在 workflow、agentic、augmented LLM、Skills 几种模式间选择；评估 orchestrator / subagent 拆分在可观测性和错误恢复上会在哪里出问题；在成本或 SLA 上限下选业务价值最大的方案；按数据驻留、合规、模型可用性和运维归属选部署面（Anthropic API、Bedrock、Vertex AI、Microsoft Foundry）和 agent 运行时（Messages API 循环、自托管 Agent SDK 或 headless Claude Code、Claude Managed Agents），并说清代价。

**Domain 2 · Claude Models, Prompting, and Context Engineering (13%)**
选出同时满足延迟、成本、质量约束的模型档位，并说出其他选项为什么不行；诊断 system prompt 哪里没写清楚，改得既收住范围又不卡死正常变化；针对观察到的失败选提示技巧（zero-shot、few-shot、提示推理还是原生 thinking、结构化输出）；按 token 预算和调用量分析上下文组成与缓存；放 cache 断点、用模块化或 Skill 打包，让稳定内容在前、动态内容在后；为长时间运行的 agent 分配推理 effort，选上下文生命周期策略（context editing、memory tool、compaction）。

**Domain 3 · Integration (21%)** ← 权重最高
按最小权限检查 agent 和 subagent 的工具配置，决定删掉、收窄还是换成更省上下文的访问方式；找出集成设计里的凭证暴露和越权风险并给出缓解；系统受准确率或延迟卡住时，在检索深度、模型档位、缓存、调用方式里选最划算的改法；从没被发现的事故倒推缺了哪类监控；按语料特点、查询模式和延迟成本选检索架构（预建 RAG、带工具的 agentic search、全量放进上下文），选了建索引就要配好 contextual retrieval 和兜底；在 MCP、直接 API/CLI、agent-to-agent 交接之间选连接方式；渐进式发现还是一次性全部加载；从错误 trace 或吞吐数据判断该加哪种可靠性控制（限流处理、重试与退避、有副作用工具的幂等、降级路由），并且不能造成重复执行。

**Domain 4 · Evaluation, Testing, and Optimization (17%)**
事故上线后反查评估缺了哪个维度（准确性、groundedness、延迟、成本、safety、security）；从业务流程推出评估和成功标准，配测试方法组合；LLM-as-judge 与人工结论不一致时找出是哪种偏差（位置、啰嗦、自我偏好、评委漂移）并修正；在样本和成本预算内设计能看懂的两种配置对比，算出每个用例要跑几次才能分清配置差异和随机波动；从日志和 trace 定位根因（prompt、检索、幻觉、工具或 subagent 出错、模型不匹配）；读成本与延迟数据（含缓存命中率）找大头；按模型下线时间表和回归结果决定钉版本、重调 prompt、重建评估基线还是推迟。

**Domain 5 · Governance, Safety, and Risk Management (16%)**
针对滥用路径放护栏，不误伤正常用例；检索文档、工具结果、MCP 返回、第三方 Skills 进入上下文时，怎么防止不可信内容被当成指令；按暴露程度给风险排序（攻击面、失败模式、token 与配额耗尽、依赖与供应链）；在不可逆或高风险动作前放人工审批，又不拖住低风险路径；把合规义务落到架构控制（数据驻留与部署面、保留期与零数据保留、PII 检测与脱敏、审计日志、租户隔离）；分组结果有差异时判断偏差来源（数据、prompt 措辞、评估设计）并对症缓解。

**Domain 6 · Stakeholder Communication and Lifecycle Management (7%)**
从需求记录或 SLA 草稿里找出架构做不到的承诺，给出澄清或架构调整；审 ADR 是否漏掉某个干系人约束，改成把取舍和剩余风险写明、又不夸大对模型行为的把握；找出交接包里会卡住运维团队的缺失假设、依赖或 runbook。

**Domain 7 · Developer Productivity and Operational Enablement (8%)**
把一个团队验证过的 Claude Code 工作流推广到全组织：plugin 里放什么（skills、hooks、subagents、commands、MCP 配置）、marketplace、managed settings，哪些控制集中管、哪些留给团队；配置 Agent SDK 或 Claude Code（default、acceptEdits、plan、auto、dontAsk、bypassPermissions 等权限模式，hooks，subagent 定义，headless 或 CI 运行）；团队用 AI 写代码时，怎样的评审流程才能保住人对代码的责任。

---

## 四、目标受众与最低合格考生（MQC）

**受众**：中高级技术专家——解决方案架构师、AI/ML 工程师、技术负责人、资深软件工程师，工作在业务需求与技术实现的交界处。负责或深度参与 Claude 系统的全生命周期（从 discovery 到部署与运营化），主导架构决策，给客户或内部团队做顾问，和安全、法务、高管讨论攻击面与风险；日常调试复杂系统、分析日志、审阅代码和架构图。行业横跨金融、医疗、零售、科技、教育、政府。

**日常环境**：Claude Developer Platform、Agent Skills、Claude Code 与 Agent SDK、MCP、Claude Managed Agents；清楚 Anthropic API 和 Bedrock、Vertex AI、Microsoft Foundry 的差别；熟悉生产云环境、有数据驻留和审计要求的受监管企业、多租户 SaaS、CI/CD、检索基础设施、可观测性与评估工具、企业身份与密钥管理。

**建议经验**：
- **3+ 年**系统架构或平台工程经验
- 至少 6 个月在生产环境使用 Claude
- 扎实的软件工程基础（模块化设计、关注点分离、可扩展性）

---

## 五、官方备考建议（§6）

"**没有任何一门必修课。Anthropic 不保证任何特定资源能确保你通过。**"

1. 逐条研读第 5 节 blueprint，对着每个目标自评
2. 读 CCAR-F 考纲：它的范围是本考试的已知前提
3. 读官方文档：Claude Developer Platform、Agent Skills、Claude Code 与 Agent SDK、Claude Managed Agents、MCP，以及 Anthropic API、Bedrock、Vertex AI、Microsoft Foundry 在功能和数据处理上的差别
4. **在生产环境设计并交付至少一个端到端 Claude 方案**：模型与部署面选择、prompt 与上下文工程、检索或工具集成、评估套件、可观测性、分层护栏
5. 练这些判断：按约束评估架构和 orchestrator / subagent 拆分；从日志和 trace 诊断 prompt、检索、工具故障；用人工评审校准 LLM-as-judge；为集成选可靠性和安全控制；按可逆性和风险放护栏与人工审批；把合规义务对应到架构控制；审需求、ADR 和交接包里的缺口
6. 练审阅别人做的产物：架构图、配置文件、日志与 trace、评估结果、代码——考题会直接给这些材料
7. 做第 7 节样题熟悉题型

---

## 六、官方样题（§7）

v1.1 附 3 道 illustrative items（出自 Domain 1、3、5），明确标注 "**not drawn from the live item bank**"，附答案与解析。

🚨 **红线**：Anthropic 版权内容。禁止原文或翻译放进我们的模拟考，禁止照抄题干情境、选项措辞、干扰项设计。只可当难度校准样本。

**命题风格观察**（可安全用于教学）：考**找出起决定作用的约束，并接受它带来的代价**。三道题的共同点：数据驻留这种硬约束一旦存在，就决定部署面，代价是功能滞后和自己管运行时，零数据保留解决不了驻留问题；有副作用的工具超时重试会重复执行，修法是幂等键，而不是调超时、少重试或在 prompt 里叮嘱；人工审批只放在不可逆、马上扣钱的那一步，而不是每步都审或全靠事后看日志、靠模型自报的置信度。

---

## 七、对我们产品的直接影响

1. **定位从"另一门考试"改成"在 F 的基础上考决策与交付"。** 官方明说 CCAR-F 的范围是已知前提，课程要给没考过 F 的学员留一节"F 的必备前提速补"，但仍然不能说必须先考 F。
2. **Domain 6 从 14% 砍到 7%。** 旧版"纯软技能是差异化"的话术要降调；v1.1 的 Domain 6 也不再是泛泛的沟通，而是审需求、ADR、交接包里的具体缺口。
3. **GDPR / HIPAA / FedRAMP 不再点名。** 合规考的是把义务落到架构控制（数据驻留、零数据保留、PII 脱敏、审计日志、租户隔离），不是背法规名。
4. **v1.1 新写进考点、题库和章节要补的**：部署面与 agent 运行时选择（含 Microsoft Foundry、Managed Agents）、contextual retrieval、agent-to-agent 交接、有副作用工具的幂等、LLM-as-judge 偏差类型、配置对比的实验设计（每例跑几次）、模型版本迁移、供应链风险、plugin / marketplace / managed settings、权限模式。
5. **单价最高（$175）、受众最窄**，客单价与转介绍价值最高（这批人往往是团队技术决策者）。
6. **70 题 / 120 分钟，每题约 1.7 分钟**，题干又多是长材料，应试策略课（先看问的是什么、再读材料）价值最大。
