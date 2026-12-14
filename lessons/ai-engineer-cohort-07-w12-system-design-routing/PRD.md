# AI Engineer W12 · Production AI System Design & Model Routing · PRD

版本：2026-12-13，36 页。依据讲师 Jessie 贴的 W12 课程描述，以及 2026-12-13 在对话里一步步确认的方案：整节课是一轮**项目深挖面试**，CareKind 是学员要讲的项目，学员轮流当面试官和候选人；讲师选了“精简版”（四段 + 完整模拟）。

## 课程定位

第七期 W12 理论 Live，90 分钟，第七期最后一节理论课。W10 讲 harness（怎么跑得稳），W11 讲 governance（能不能上线、谁负责）。W12 把前十一周的方块拼成 CareKind 的 production architecture，讲清 Model Router 在哪、按什么分、坏了怎么兜、怎么评测，并且练会在项目深挖面试里**用证据证明它是工业级**。

两句主线：
- **工业级不是你说的，是你拿得出的证据。**
- **Router 只决定交给谁，不决定能不能做。**

## 学习目标

1. 说出项目深挖轮的流程，以及面试官在判断的五件事；把“做了 / 设计了 / 计划中”分开说。
2. 用五格模板讲 2 分钟 CareKind；能当面试官，从一段介绍里圈出最该追问的句子，写出三层追问。
3. 对着 production architecture 总图，说出每一块是第几周学的、防什么失败。
4. 说出 Model Router 的位置（harness 里，每次调模型之前，model adapter boundary），以及它不能绕过的六件事。
5. 按任务和风险分类，用 capability matrix 先做硬过滤（隐私、data residency、能力底线）再排序（质量、成本、延迟）；区分规则、分类器、cascade、LLM router 四种方式；知道换模型会让 cache 失效。
6. 区分五种失败（timeout、provider 故障、refusal、格式错或低置信、预算用完），说出 fallback 规则和 human escalation。
7. 说出 router 怎么评测（误路由率按切片、每条路线单独 eval、成本-质量曲线、shadow traffic），以及一次 routing decision 要留下哪些证据。
8. 按问题类型在 Prompt、RAG、Tools、Memory、Routing、Fine-Tuning 之间选手段。

完成判据：每段至少交一次答案（聊天框）；完整模拟有一组学员上来做完，或讲师示范一遍。不布置作业；W13 实践课交 release evidence pack 和最终答辩。

## 已确认范围

- **对象**：第七期学员，约 20 人，基础偏弱。**讲师**：Jessie。**时长**：90 分钟，内容压在 88 分钟。**形式**：Zoom，中文讲，术语保留英文。
- **形式（讲师 2026-12-13 确认）**：真实的项目深挖轮。学员**自己扮演两个角色**：先当面试官，想到该追问哪句、追三层；再当候选人，按四步回答。提示一段比一段少：第 1 段给六个追问方向和句子开头，第 2 段只给方向名，第 3 段和完整模拟不给提示。
- **主线例子**：CareKind（学员要讲的“我做过的项目”）。学员对它理解不深，所以先用 3 页讲清产品：流水线、Mrs Smith 一句话变五份草稿、两种角色 + 三级审核 + 四条红线。只用 CareKind 主 PRD 里的设定，其余不讲（CMS 集成、多语言、商业模式）。
- **诚实底线**：做了 / 设计了 / 计划中分开说。页面上的 routing 一律写“我设计了”，数字写“教学示例”或“目标”。
- **类比**：只用一套，来自 CareKind 自己的流程：养老院分诊（Tier 1 交 PCW，Tier 2 交 RN，Tier 3 只能 RN 逐条确认）。只在 routing 的定义页展开。
- **互动**：只用聊天框（“打好别发”，讲师说“发”再一起发）；不分组。完整模拟由讲师随机抽两个编号上来对练，其他人按评分卡在聊天框打勾。
- **复习**：W11 压成 1 页面试题（模型被供应商自动升级）。
- **案例**：全部虚构。事故单接 W11 编号：#15（fallback 出境）、#16（Tier 3 被路由到小模型）。
- **数据纪律**：没有统计数字。capability matrix、成本、准确率、trace 里的数字都是教学示例，页面标出。云厂商区域只讲原则，不点名具体区域和模型。外部资料只引一处：RouteLLM（Ong et al., arXiv:2406.18665），只作“延伸阅读”，不引它的数字。
- **不讲**：薪资、简历、Career Readiness。

## 类比对照表（养老院分诊）

| 概念 | 在养老院里 |
|---|---|
| Model router | 分诊：看一眼，决定这件事交给谁 |
| Routing policy | 墙上贴的分诊规则（有版本号） |
| Capability matrix | 值班表：每个人会什么、有没有资格 |
| Model adapter | 统一格式的交接单 |
| Fallback | 替班：替班的人也要有同样资格 |
| Human escalation | 叫 RN 来 |

## 证据清单（全课主线，第 4 页出现，第 36 页全部打勾）

| # | 证据 | 哪一段补上 |
|---|---|---|
| 1 | 架构图：每一块防什么 | 段 1 |
| 2 | 门槛表：指标 + 线，事先定 | 段 1 / 段 3 |
| 3 | 按切片的 eval 报告 | 段 3 |
| 4 | 路由表 + router 评测 | 段 2 / 段 3 |
| 5 | 故障演练记录 | 段 3 |
| 6 | trace 样例（routing decision） | 段 3 |
| 7 | 风险台账 + 负责人 | 段 3（接 W11） |

## 节奏表

| 部分 | 分钟 | 页码 | 页数 | 学员产出 |
|---|---|---|---|---|
| 开场 | 0–9 | 1–6 | 6 | — |
| 先懂项目 | 9–19 | 7–10 | 4 | 复习题（聊天框） |
| 段 1 · 项目介绍 + 架构 | 19–32 | 11–16 | 6 | 圈句子；追问链 |
| 段 2 · Model routing | 32–53 | 17–24 | 8 | 连线；追问链 |
| 段 3 · 凭什么能上线 | 53–69 | 25–31 | 7 | 两张事故单；追问链 |
| 段 4 · 为什么不微调 | 69–76 | 32–33 | 2 | 六题打字母 |
| 完整模拟 + 收尾 | 76–88 | 34–36 | 3 | 一组对练，全班打分 |

## 逐页规格

| 页 | 文件 | 内容 | 学员动作 |
|---|---|---|---|
| 1 | S01_Cover | 标题 + 讲师 | — |
| 2 | S02_Agenda | 七个部分 | — |
| 3 | S03_Round | 项目深挖轮三步流程；面试官在判断的五件事 | — |
| 4 | S04_Evidence | 证据清单七项（一句说法 → 一份证据） | — |
| 5 | S05_TwoRoles | 两个角色的工具：六个追问方向 + 追三层；答题四步；提示递减 | — |
| 6 | S06_Honest | 做了 / 设计了 / 计划中，三句例句 | — |
| 7 | S07_CareKind | 一句话 + 六步流水线 + PCW / RN | — |
| 8 | S08_OneSentence | Mrs Smith 一句话 → 五份草稿 + SIRS 提示 | — |
| 9 | S09_Rules | 三级审核 + 四条红线 | — |
| 10 | S10_Review | W11 复习：供应商自动升级了模型 | 聊天框 |
| 11 | S11_WeakPitch | 弱介绍；当面试官：圈句子 | 聊天框 |
| 12 | S12_StrongPitch | 五格模板 + 强介绍；面试官会圈的三句和它在测什么（展开） | 聊天框 |
| 13 | S13_Architecture | production architecture 总图，每块标周数，Router 高亮 | — |
| 14 | S14_Trace | Mrs Smith 一句话走一遍：八步，哪些是模型、哪些是规则或人 | — |
| 15 | S15_ArchChain | 当面试官（全提示）：追问链三层（展开） | 聊天框 |
| 16 | S16_ArchAnswer | 当候选人：弱答 vs 强答（四步） | — |
| 17 | S17_RouterTerms | 面试官：“每次都用最强的？” + 六个词（养老院分诊） | — |
| 18 | S18_RouterPosition | Router 位置图 + 路由公式 + 不能绕过的六件事 | — |
| 19 | S19_Taxonomy | CareKind 七个任务：风险、数据、需要什么、交给谁 | — |
| 20 | S20_Matrix | capability matrix（教学示例）+ 先过滤再排序 | — |
| 21 | S21_Methods | 四种路由方式 + 换模型 cache 失效 | — |
| 22 | S22_RouteDrill | 四个任务连档位（展开答案）；风险定地板，预算定天花板 | 聊天框 |
| 23 | S23_RouteChain | 当面试官（只给方向名）：追问链（展开） | 聊天框 |
| 24 | S24_RouteAnswer | 当候选人：强答 + 成本总账 | — |
| 25 | S25_Ticket15 | 事故单 #15：fallback 到境外端点 | 聊天框 |
| 26 | S26_Failures | 五种失败，各怎么处理 | — |
| 27 | S27_Fallback | fallback 四条规则 + 升级阶梯；#15 的正确做法 | — |
| 28 | S28_Ticket16 | 事故单 #16：总分没变，Tier 3 有 3% 被分到小档 | 聊天框 |
| 29 | S29_RouterEval | router 评测四件事 | — |
| 30 | S30_DecisionEvidence | 一条 routing decision 的 trace；改 policy 算重大变更 | — |
| 31 | S31_GateChain | 当面试官（无提示）：“99%，可以上线了”（展开追问链和强答） | 聊天框 |
| 32 | S32_Boundary | Prompt / RAG / Tools / Memory / Routing / Fine-Tuning 选择边界 | — |
| 33 | S33_BoundaryCheck | 六个 CareKind 问题选手段（展开答案） | 聊天框 |
| 34 | S34_MockRound | 完整模拟规则 + 评分卡 | 一组对练，全班打勾 |
| 35 | S35_Closing | 收尾题“重来一次你会改什么”+ 五个扣分点 | — |
| 36 | S36_EvidenceDone | 证据清单全部打勾 → W13 evidence pack | — |

课件上不放讲师指令，不用讲师备注（App.tsx 不传 notes）。讲法、时间、互动指令和完整答案写在本地逐字稿 `jr/w12-system-design-reference/W12-逐字稿.md` / `.pdf`（只给讲师，不进 Curriculum、不部署）。

## 发布范围

2026-12-14 讲师授权部署课件：课件、PRD、RUNSHEET、WORKSHEET、SOURCE_MAP 随 main 发布；讲师逐字稿留在本地，不部署。
