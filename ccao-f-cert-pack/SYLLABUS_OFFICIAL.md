# 官方考纲事实表 · Claude Certified Associate – Foundations（CCAO-F）

> **来源**：Anthropic 官方《Claude Certified Associate – Foundations Exam Guide》**Version 1.1 · Effective December 7, 2026**（[官方 PDF](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946609/Claude_Certified_Associate_-_Foundations_Exam_Guide_Updated_Dec_7.pdf)）。v1.0（July 2026，七域 60 题）已被取代；旧原件 `curriculum/_cert-official-guides/CCAO-F_Associate-Foundations_v1.0_Jul2026.pdf` 只作历史对照。
>
> **五门证共用的报名链路、考试政策、合规红线不在本文件里** —— 见 [`../CLAUDE_CERT_FAMILY.md`](../CLAUDE_CERT_FAMILY.md)。本文件只写 CCAO-F 独有的事实。
>
> 本文件是**事实真相源**；`DESIGN.md` 是**话术真相源**。冲突以本文件为准。

---

## 一、Exam Details（官方原表）

| 项 | 官方值 |
|---|---|
| Credential | Claude Certified Associate – Foundations |
| **Exam code** | **CCAO-F** |
| Number of items | **70**，其中 60 题计分、10 题不计分（不计分题不标明，不影响成绩） |
| Item format | 情景式选择题（Scenario-based multiple-choice）；每题标明该选几个 |
| Time limit | **120 分钟** |
| Delivery | 监考制：线上监考 和/或 考场 |
| Prerequisites | **None**。建议在工作中有实际使用 Claude 的经验，但不是必需 |
| Passing score | 100–1,000 量表分，**720** 及格 |
| **Exam fee** | **$99 USD**（五门里最低） |
| Validity period | 自授予日起 **12 个月** |
| Result reporting | 通过/不通过 + 量表分；成绩单附各 domain 答对百分比 |

**无场景抽题结构**（那是 CCAR-F 独有的）。官方写明：题目考的是工作场景里的判断，**不要求记价格、上下文窗口大小、速率限制这类公开数字**。

---

## 二、Blueprint（官方六域权重，v1.1）

| Domain | Content Domain | Weight |
|---|---|---|
| 1 | Task Definition and Prompting | 15% |
| 2 | **Output Evaluation and Quality Control** | **20%** ← 权重最高 |
| 3 | Capability, Model, and Context Selection | 15% |
| 4 | Workflow Design and Integration | 18% |
| 5 | Configuration and Knowledge Management | 15% |
| 6 | Responsible Use, Data Protection, and Governance | 17% |

**和 v1.0 的对应**：Prompting and Task Execution → D1；Output Evaluation and Validation → D2；Product and Model Selection → D3；Workflow Integration and Solution Design → D4；Configuration and Knowledge Management 不变；Governance, Risk, and Responsible Use → D6。v1.0 的 Troubleshooting and Optimization（10%）**不再单独成域**，诊断类考点落在 D1 的 Prompt Diagnosis and Iteration 和 D5 的 Configuration Lifecycle and Degradation。

**这个 blueprint 的重心很反直觉**：最重的不是"怎么写 prompt"（15%），而是"**怎么判断 Claude 的输出靠不靠谱**"（20%）。加上负责任使用与数据保护（17%），"判断力 + 合规"占了 37%。市面上的 AI 通识课几乎全在教前者。

---

## 三、六个 Domain 的考核目标（据官方 objectives 归纳，非原文转载）

**Domain 1 · Task Definition and Prompting (15%)**
Prompt Construction：按业务目标、读者、约束和源材料写出结构完整的 prompt（角色、背景、任务、输出格式，以及 Claude 默认不知道的上下文）。Task Decomposition and Sequencing：把太大的交付物拆成分步 prompt、追问或 Project 工作流，步与步之间设检查点；按任务类型换提示策略。Prompt Diagnosis and Iteration：输出不理想时判断是缺上下文、指令含糊、缺约束还是策略不对，再决定迭代、重开还是换方法。

**Domain 2 · Output Evaluation and Quality Control (20%)**
Output Evaluation and Fitness for Purpose：对照需求、源材料或专业标准，判断输出可直接用、需修改还是需人工更正。Hallucination Detection and Verification：识别编造的引用、说得很肯定但其实是编的细节、不一致与偏见，用查源、核引用、独立确认来核实。Review Depth and Escalation：按出错后果、内部草稿还是对外交付，决定要独立核实、更正或升级给人的部分。Output Adaptation and Format Selection：按读者和渠道选输出形态（内联、artifact、结构化数据、要求精确的计算交给代码执行、Skill 生成的文档）。

**Domain 3 · Capability, Model, and Context Selection (15%)**
Capability Selection：在 chat、Projects、Artifacts、research、代码执行分析、Skills、连接器、记忆之间选组合。Model and Effort Selection：按质量、速度、成本选模型档位和 effort，知道什么时候更快更便宜的选项才是对的，并能说出理由。Context and Memory Management：长任务或多次会话里何时重开、摘要、存进 Project 或依赖记忆；通过查看、编辑、删除记忆和无痕聊天维护记忆质量。

**Domain 4 · Workflow Design and Integration (18%)**
End-to-End Deliverable Workflows：用 Claude 走完调研、分析或规划交付物的全过程（需求分析、带引用的调研、代码执行做数据分析、综合成可执行计划）。Delegation and Workflow Redesign：用 Delegation 标准（是否可逆、风险高低、是否需要人的判断或同理心、谁负责）决定每一步交给 AI、留给人还是由人复核，识别过度委托。Repeatable Workflow Design：把手工或随手提示的重复任务做成可复用、可交接的工作流（Projects、Skills、连接器、代码执行步骤）。Capability Communication：向不熟悉 AI 的干系人讲清 Claude 能做什么、不能做什么、保留哪些人工监督。

**Domain 5 · Configuration and Knowledge Management (15%)**
Project Configuration：为固定场景配置 Project（指令、知识源、Skills、限定范围的记忆），决定每项需求放进指令、知识源还是 Skill，并隔离不相关的工作流。Connector and Knowledge Management：连接 Google Drive、Gmail 等来源，权衡上传与连接器，策展上传内容、保持知识新鲜无噪音。Persistent-Instruction Design：持久指令与单次 prompt 的分工。Configuration Lifecycle and Degradation：输出质量变化时，判断是指令、知识过期、Skill 版本还是累积记忆的问题并修复。

**Domain 6 · Responsible Use, Data Protection, and Governance (17%)**
Use-Case Appropriateness：判断用例适合、加防护后适合还是不适合，包括委托边界、第三方 Skills 与连接器能不能信、是否符合 Anthropic Usage Policy。Data Protection in Practice：处理敏感、保密或受监管数据（分类、脱敏与匿名化、代码执行分析前的上传判断、记忆与无痕聊天控制）。Policy, Ethics, and Diligence：对照组织 AI 政策找合规缺口、偏见与透明度等伦理风险、Diligence 疏漏，区分政策缺口和培训缺口并给出纠正动作。

---

## 四、目标受众与最低合格考生（MQC）

**受众**：把 Claude 当核心生产力工具、并在日常工作里搭 Claude Projects 的专业人士：业务分析、项目经理、运营负责人；用 AI 提升产出的市场、传播、HR、教育从业者；在部门或组织里推动 AI 落地的顾问和团队负责人；靠 Claude 做内容、分析、规划和流程支持的知识工作者。既包括维护与优化 AI 工作流的内部员工，也包括做落地实施、用例识别、流程重设计的外部顾问。

**MQC 画像**：已越过基础一问一答，带着目的使用 Claude：把业务目标翻译成结构化交互，评估 AI 输出的准确性、相关性和适当性，为不同读者改写输出，对 AI 辅助的工作负全责，知道什么时候需要人的专业判断、核实或升级。会用 AI Fluency 的四项能力（**Delegation、Description、Discernment、Diligence**），在组织政策和 AI 治理框架内独立判断。

**工作环境**：日常在 claude.ai（网页、桌面、手机）里用 chat、Projects、Artifacts、模型选择器，以及 research、代码执行分析、文件和图片上传、预置与审批过的自定义 Skills、连接器（Google Drive、Gmail、日历）、记忆控制（含无痕聊天）。

---

## 五、官方备考建议（§6）

官方开宗明义："**没有任何一门必修课。Anthropic 不保证任何特定资源能确保你通过。**"（这句话是我们"不承诺保过"红线的官方背书。）

建议做法：
1. 逐条研读第 5 节的 blueprint，对着每个目标自评
2. 学 Anthropic 的 AI Fluency Framework 和它定义的四项能力（Delegation、Description、Discernment、Diligence），官方说每个域的考点都以它为基础
3. 读 claude.ai 的官方文档与帮助文章：提示指南、Projects、Artifacts、Skills、research、代码执行分析、连接器、记忆与无痕聊天、Anthropic Usage Policy
4. 在自己的工作里常用 Claude：为一个重复任务配一个带指令、知识源和 Skill 的 Project；接一个工作数据源；查看、编辑、删除记忆
5. 练这几类判断：诊断 prompt 为什么输出空泛或跑题；用之前先核对调研输出里的论断和引用；为任务在 Projects、Skills、research、代码执行分析之间选；决定工作流里哪些步骤可以交给 Claude、哪些必须留给人；按组织政策处理敏感数据集后再分析
6. 做第 7 节的样题熟悉题型

---

## 六、官方样题（§7）

v1.1 附 3 道 illustrative items（分别出自 Domain 2、5、6），明确标注 "**not drawn from the live item bank**"（不取自实际题库），附正确答案与解析。

🚨 **红线**：这些题是 Anthropic 版权内容。禁止原文或翻译放进我们的模拟考，禁止照抄题干情境、选项措辞、干扰项设计。只可当难度与命题风格的校准样本。

**从样题看出的命题风格**（可安全用于教学）：考的是**职业判断**，不是功能记忆。三道题的共同点：正确答案都是"先做那一步能真正降低风险的动作"——对外交付前逐条核对带引用的具体数字，而不是让 Claude 自己确认；Project 输出变差时先查知识源是否过期、记忆是否串了别的客户，而不是改指令或换更强的模型；敏感数据先按政策脱敏再上传，而不是指望无痕聊天或上传后再让 Claude 匿名化。**LLM 自评不可靠**这个考点与 CCAR-F 一致。

---

## 七、对我们产品的直接影响

1. **这是五门里 TAM 最大、也最贴匠人中文站定位的一门。** 考纲里没有写代码或调用 API 的考点，受众是运营、市场、PM、教育、HR、顾问——正是"全球华人学习 AI 第一站"要打的人群。考试费也最低（$99）。
2. **内容重心放在"评估与治理"，不是"prompt 技巧"。** Domain 2（输出评估与质量控制）20% + Domain 6（负责任使用、数据保护与治理）17% = 37%，Domain 1（任务定义与提示）只有 15%。
3. **必须覆盖 Claude 产品功能面**（Projects、Artifacts、research、代码执行分析、Skills、连接器、记忆与无痕聊天、模型档位与 effort）。这是 Domain 3 + Domain 5 共 30% 的考点，非技术学员完全学得会，也最容易做成图文与录屏。
4. **v1.1 新写进考点、题库要补的**：Delegation 标准与过度委托、第三方 Skills 与连接器的信任判断、记忆与无痕聊天、代码执行分析前的数据处理、Diligence 疏漏与"政策缺口 vs 培训缺口"。
5. **不要套用 CCAR-F 的结构**：无场景抽题、无 6 抽 4；70 题、6 个域。
6. 与 CCAR-F 的分流话术：**"你不写代码 → CCAO-F；你写代码 → CCDV-F；你做架构决策 → CCAR-F。"** 五门都没有强制前置，不能宣传"必须先考 Associate"。
