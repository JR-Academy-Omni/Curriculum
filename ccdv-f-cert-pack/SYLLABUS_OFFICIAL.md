# 官方考纲事实表 · Claude Certified Developer – Foundations（CCDV-F）

> **来源**：Anthropic 官方《Claude Certified Developer – Foundations Exam Guide》**Version 1.1 · Effective December 7, 2026**。v1.0（July 2026，53 题、带 25 项子技能权重）已被取代；旧原件 `curriculum/_cert-official-guides/CCDV-F_Developer-Foundations_v1.0_Jul2026.pdf` 只作历史对照。
>
> **五门证共用的报名链路、考试政策、合规红线不在本文件里** —— 见 [`../CLAUDE_CERT_FAMILY.md`](../CLAUDE_CERT_FAMILY.md)。本文件只写 CCDV-F 独有的事实。
>
> 本文件是**事实真相源**；`DESIGN.md` 是**话术真相源**。冲突以本文件为准。

---

## 一、Exam Details（官方原表）

| 项 | 官方值 |
|---|---|
| Credential | Claude Certified Developer – Foundations |
| **Exam code** | **CCDV-F** |
| Number of items | **70**，其中 60 题计分、10 题不计分（不计分题不标明，不影响成绩） |
| Item format | 情景式选择题（Scenario-based multiple-choice）；每题标明该选几个 |
| Time limit | **120 分钟** |
| Delivery | 监考制：线上监考 和/或 考场 |
| Prerequisites | **None**。只按考试表现授予 |
| Passing score | 100–1,000 量表分，**720** 及格 |
| **Exam fee** | **$125 USD** |
| Validity period | 自授予日起 **12 个月** |
| Result reporting | 通过/不通过 + 量表分；成绩单附各 domain 答对百分比 |

**无场景抽题结构。** 70 题 / 120 分钟 = 每题约 1.7 分钟，比 v1.0（53 题）紧了不少。

---

## 二、Blueprint（官方八域权重，v1.1）

| Domain | Content Domain | Weight |
|---|---|---|
| 1 | Agents and Workflows | 17% |
| 2 | **Applications and Integration** | **20%** ← 权重最高 |
| 3 | Claude Code | 8% |
| 4 | Eval, Testing, and Debugging | 10% |
| 5 | Model Selection and Optimization | 12% |
| 6 | Prompt and Context Engineering | 15% |
| 7 | Security and Safety | 8% |
| 8 | Tools and MCP | 10% |

**和 v1.0 比**：v1.1 只给域级权重，不再给 25 项子技能权重；"Tools and MCPs" 改名 "Tools and MCP"。权重变化最大的四处：Applications and Integration 33.1% → 20%，Claude Code 3.1% → 8%，Eval, Testing, and Debugging 2.6% → 10%，Prompt and Context Engineering 11.0% → 15%。v1.0 点名的第三方 agentic 框架（Strands、LangGraph、PydanticAI）和"Software Engineering Foundations"（REST、JSON、异步、版本控制、重构）在 v1.1 里都没有了。

**v1.1 的命题方向**：多数考点以 "Analyzing a trace / error output / usage data / configuration…" 开头——给你一段 trace、报错、用量数据或配置文件，让你找出问题再选修法。官方 3 道样题全是这种"读材料、找根因、选最直接的修法"。

---

## 三、八个 Domain 的考核目标（据官方 objectives 归纳，非原文转载）

**Domain 1 · Agents and Workflows (17%)**
- *Architecture and Runtime Selection*：按业务需求、容错和审计约束判断用 workflow 还是 agent；定 orchestrator 与 subagent 怎么拆；选自托管 harness 还是托管沙箱运行时（Claude Managed Agents）。
- *Agent SDK Construction and Hooks*：写对、改对 Claude Agent SDK 的 agent 定义、自定义 loop 与 harness、hook 配置，让必须执行的动作确定性执行，而不是看模型心情。
- *Agent Pattern Diagnosis*：从 trace 判断缺了或用错了哪个模式（工具调用循环终止、subagent 隔离、记忆、上下文窗口管理）。

**Domain 2 · Applications and Integration (20%)**
- *Messages API Mechanics*：消息结构、tool use、streaming、vision、thinking、prompt caching、structured output、stop reason；实时还是批处理。
- *Application Boundary and Surface Behavior*：Claude 在不同界面怎么理解指令、哪些内容跨过应用边界、schema 与 session 设计是否满足要求。
- *Configuration and SDLC Integration*：CLAUDE.md、settings.json、模型版本锁定、prompt 版本管理、plugin 依赖、CI 集成；一次配置改动对每个环境有什么影响。
- *Integration Resilience*：读失败的集成代码和报错找 bug：streaming 事件与终止事件处理错、重试与降级不分 Anthropic 的错误类型（限流、overloaded、invalid request、超时）、Files API 多格式导入出错。

**Domain 3 · Claude Code (8%)**
- *Claude Code Operation*：在 CLI、桌面、IDE、网页、手机上正确使用 Claude Code：会话管理、CLAUDE.md 层级与优先级、settings.json、权限模式、headless 与 streaming 模式、内建命令。
- *Claude Code Customization and Extension*：给团队的重复流程选扩展方式（Skill、plugin、Rules 文件、hook、subagent、slash command），并写好、打包分发。

**Domain 4 · Eval, Testing, and Debugging (10%)**
- *Evaluation Design*：为质量目标设计评估：用人工标注数据校准的 LLM-as-judge、golden set、回归测试、行为检查，选站得住的指标。
- *Failure-Mode Diagnosis*：从 trace 或复现判断失败模式（幻觉、拒答、该做不做、上下文丢失、格式漂移、输出不一致），分清问题出在集成层还是模型输出，修根因而不是症状。

**Domain 5 · Model Selection and Optimization (12%)**
- *Generation Mechanics and Model Options*：token、上下文窗口、采样与非确定性、adaptive thinking 与 effort 档位，用来预测、解释、控制看到的行为。
- *Model Tier Selection and Release Planning*：按质量、延迟、成本和硬约束选模型档位并说出理由；用回归评估应对模型版本升级带来的行为变化。
- *Cost Diagnosis and Optimization*：读用量或成本数据找最大成本来源，选对优化（prompt caching 的单个、分层、滚动断点与位置，批处理，token 预算），并估出效果。

**Domain 6 · Prompt and Context Engineering (15%)**
- *Context Management for Long-Running Sessions*：长会话或 agent 里上下文膨胀、漂移时选处理办法：compaction、裁剪工具输出、subagent 隔离、什么时候开新会话。
- *Prompt Revision*：回归评估暴露出输出偏差后改 prompt：指令清晰度、system 与 user 位置、zero / single / multi-shot 示例、输出约束、输入净化，并保证改好后不再退回去。
- *Structured Output and Defensive Parsing*：严格 schema 校验的结构化输出、响应校验、对自由文本降级结果的防御式解析。
- *Grounding and Source Citation*：让回答基于给定文档、标出来源、文档里没有就回答"找不到"；按语料大小、成本、更新频率决定整份放进上下文还是只检索相关段落。

**Domain 7 · Security and Safety (8%)**
- *Prompt Injection and Jailbreak Defense*：处理不可信内容的 agent 有哪些注入与越狱风险，选分层缓解，既防数据泄露和越权动作，又不把 agent 弄坏。
- *Deterministic Guardrails and Least Privilege*：护栏分层、最小权限、用 hooks 做确定性拦截，让破坏性动作在对抗指令下也执行不了。
- *API Key and Credential Handling*：服务端代理而不是嵌进客户端、workspace 级 key 与 admin key 的区别、环境隔离、轮换、访问监控。

**Domain 8 · Tools and MCP (10%)**
- *Tool Design and Response Shaping*：函数 schema、能让模型正确调用的描述、把返回结果裁成最小可用、错误处理、在哪一侧执行、审批模式，以及工具集怎么组合才快。
- *MCP Server Development and Integration*：写、部署、接入 MCP server（resources、tools、prompts），选 stdio 还是 HTTP，做认证。
- *Capability Mechanism Selection*：内建工具、自定义工具、Skills、MCP server 怎么选：看能力放在哪、谁维护、Claude 怎么发现和调用。

---

## 四、目标受众与最低合格考生（MQC）

**受众**：构建 agent 与工作流、把 Claude 集成进应用、交付 Claude 产品的技术人员：软件工程师、AI/ML 工程师、全栈与后端开发者、解决方案工程师，行业横跨医疗、零售、科技、金融科技、企业 SaaS。

**MQC 画像**：负责把技术需求做成能跑的 Claude 应用；熟练 prompt、上下文工程、tool use、结构化输出，会用 Claude Code 交付，懂模型选型（成本、延迟、能力）和能力机制（内建工具、自定义工具、Skills、MCP）之间的取舍。

**建议经验**：
- 1–5 年软件工程经验，至少 6 个月 Claude 实战
- 熟练 Python 和/或 TypeScript，熟悉 REST API、JSON、CLI
- 对 LLM 基础、agent、上下文管理、MCP 有可用的理解
- 日常用 Claude Developer Platform（Messages API、Claude Agent SDK、Claude Managed Agents）、各端 Claude Code、MCP；习惯生产代码库、CI/CD（Git、GitHub Actions）和 IT 管控严格的企业环境

---

## 五、官方备考建议（§6）

"**没有任何一门必修课。Anthropic 不保证任何特定资源能确保你通过。**"

1. 逐条研读第 5 节 blueprint，对着每个目标自评
2. 读官方文档：Claude Developer Platform（Messages API、Agent SDK、Managed Agents）、Claude Code（Skills、plugins、Rules 文件、hooks、subagents）、MCP，以及第一方 API 与云平台部署的差别
3. **搭并上线至少一个会用工具的 Claude agent 或工作流**：用 Agent SDK 或自定义 harness，带自定义工具或 MCP server、结构化输出、prompt caching、一次对 golden set 的评估、确定性护栏
4. 练这些判断：workflow 还是 agent、读写正确的 Messages API 交互、从 trace 和报错诊断集成与 agent 故障、用人工标注校准 LLM-as-judge、放 prompt cache 断点、改一个失败的 prompt、让回答基于给定文档、在工具 / Skills / MCP 之间选
5. 做第 7 节样题熟悉题型

---

## 六、官方样题（§7）

v1.1 附 3 道 illustrative items（出自 Domain 2、5、8），明确标注 "**not drawn from the live item bank**"，附答案与解析。

🚨 **红线**：Anthropic 版权内容。禁止原文或翻译放进我们的模拟考，禁止照抄题干情境、选项措辞、干扰项设计。只可当难度校准样本。

**命题风格观察**（可安全用于教学）：三道题都是"给一段现象，找最直接的修法"。正确答案都修在根因上：streaming 要以真正的终止事件为准并读 stop reason，而不是调大输出上限或改成非流式；prompt cache 断点要按内容变化频率分层放，而不是延长缓存时间或换小模型；工具调错参数要改工具描述和返回的错误格式，而不是在 system prompt 里泛泛叮嘱或强制每轮调用。干扰项的共同点是"减轻症状、不碰根因"。

---

## 七、对我们产品的直接影响

1. **v1.0 时期的备考资料整体过时。** 题量 53 → 70；Claude Code 3.1% → 8%、Eval 2.6% → 10%，这两块不能再一笔带过；v1.0 的子技能权重表不再是官方口径，对外不能再引用。
2. **复习重心从"知识面"转到"读材料找根因"。** trace、报错、usage 数据、配置文件的诊断题要大量练。
3. **v1.1 新写进考点、题库和章节要补的**：Claude Managed Agents 与运行时选择、Integration Resilience（终止事件、按错误类型重试）、Files API、校准过的 LLM-as-judge 与 golden set、分层与滚动 cache 断点、grounding 与"找不到"、workspace key 与 admin key、MCP 的 HTTP 传输与认证。
4. **第三方 agentic 框架（Strands、LangGraph、PydanticAI）已不在考纲里**，不再作为卖点。
5. 分流话术：**"你不写代码 → CCAO-F；你写代码交付应用 → CCDV-F；你做架构决策与取舍 → CCAR-F。"** 五门都没有强制前置。
