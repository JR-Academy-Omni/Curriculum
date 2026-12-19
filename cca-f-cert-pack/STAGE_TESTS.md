# CCAR-F 直通包 · 阶段测试选题

> 30 天课（`thirty-days/`）的阶段测和两场模考用的是另一套卷子，在 [`thirty-days/exams/`](thirty-days/exams/README.md)。这一页是自学直通包的选题清单。
>
> 两份阶段测试的题目清单。题目全部来自考证匠 CCAR-F 题库里匠人自己出的题（`source: jr-original`），按官方五个域的权重 27 / 18 / 20 / 20 / 15 分配。机器可读版本在同目录的 `stage-tests.json`。
>
> 题库位置：`skills-data/certification-quizzes/ccar-f/`（选题时的版本：origin/main 46ddf287）。题干和选项是英文，解析是中文。

## 选题规则

- 只取 `jr-original`，不取改写自外部资料的题，也不取官方样题。
- 只取四个选项、答案在选项内、题干和选项不含中文、有解析的题。
- 域内按考点标签轮流取，避免同一个考点连出几道。
- 阶段一测试只用难度 2–3 的题（检查域课学完后的基本掌握）；阶段三用难度 2–4。
- 两份测试没有重复的题。
- 题库里域 2、域 4、域 5 的正确答案大多在 A 选项，建测试时必须打开「选项乱序」。

## 阶段一测试（学完五个域之后）

- 所属阶段：Phase 1 — 5 大 Domain 备考路径
- 题数：15
- 参考线：70%
- 同步脚本生成的测验标识：`cca-f-cert-pack-phase-0`

| 域 | 名称 | 权重 | 题数 |
|---|---|---|---|
| 1 | Agentic Architecture & Orchestration | 27% | 4 |
| 2 | Tool Design & MCP Integration | 18% | 3 |
| 3 | Claude Code Configuration & Workflows | 20% | 3 |
| 4 | Prompt Engineering & Structured Output | 20% | 3 |
| 5 | Context Management & Reliability | 15% | 2 |

| # | 题目编号 | 域 | 难度 | 考点 |
|---|---|---|---|---|
| 1 | `ccar-f-agentic-architecture-original-001` | 1 | 3 | Agentic Loop / stop_reason |
| 2 | `ccar-f-agentic-architecture-original-004` | 1 | 3 | Multi-Agent / Context Isolation |
| 3 | `ccar-f-agentic-architecture-original-005` | 1 | 3 | Single vs Multi-Agent / Cost |
| 4 | `ccar-f-agentic-architecture-original-016` | 1 | 2 | — |
| 5 | `ccar-f-tool-design-mcp-original-001` | 2 | 2 | Tool Design / Tool Description |
| 6 | `ccar-f-tool-design-mcp-original-003` | 2 | 3 | Tool Design / Tool Selection |
| 7 | `ccar-f-tool-design-mcp-original-005` | 2 | 3 | Tool Design / Input Schema |
| 8 | `ccar-f-claude-code-configuration-original-001` | 3 | 2 | Claude Code / CLAUDE.md |
| 9 | `ccar-f-claude-code-configuration-original-003` | 3 | 3 | Claude Code / settings.json / permissions |
| 10 | `ccar-f-claude-code-configuration-original-007` | 3 | 3 | Claude Code / hooks / exit code |
| 11 | `ccar-f-prompt-structured-output-original-001` | 4 | 2 | Prompt Engineering / False Positives / Explicit Criteria |
| 12 | `ccar-f-prompt-structured-output-original-003` | 4 | 3 | Prompt Engineering / Precision vs Recall |
| 13 | `ccar-f-prompt-structured-output-original-006` | 4 | 2 | Structured Output / JSON Schema / tool_use |
| 14 | `ccar-f-context-reliability-original-001` | 5 | 2 | Context / Memory |
| 15 | `ccar-f-context-reliability-original-002` | 5 | 3 | Context / Compaction |

## 阶段三测试（考前）

- 所属阶段：Phase 3 — 全真模拟 & 考前冲刺
- 题数：60
- 参考线：72%
- 同步脚本生成的测验标识：`cca-f-cert-pack-phase-1`

| 域 | 名称 | 权重 | 题数 |
|---|---|---|---|
| 1 | Agentic Architecture & Orchestration | 27% | 16 |
| 2 | Tool Design & MCP Integration | 18% | 11 |
| 3 | Claude Code Configuration & Workflows | 20% | 12 |
| 4 | Prompt Engineering & Structured Output | 20% | 12 |
| 5 | Context Management & Reliability | 15% | 9 |

| # | 题目编号 | 域 | 难度 | 考点 |
|---|---|---|---|---|
| 1 | `ccar-f-agentic-architecture-original-002` | 1 | 4 | Multi-Agent / Task Decomposition |
| 2 | `ccar-f-agentic-architecture-original-003` | 1 | 4 | Reliability / Hook / PreToolUse |
| 3 | `ccar-f-agentic-architecture-original-012` | 1 | 4 | Agentic Loop / tool_use |
| 4 | `ccar-f-agentic-architecture-original-015` | 1 | 3 | stop_reason / model_context_window_exceeded |
| 5 | `ccar-f-agentic-architecture-original-018` | 1 | 3 | orchestrator-worker |
| 6 | `ccar-f-agentic-architecture-original-019` | 1 | 3 | coordinator-subagent |
| 7 | `ccar-f-agentic-architecture-original-020` | 1 | 4 | — |
| 8 | `ccar-f-agentic-architecture-original-021` | 1 | 3 | subagent / spawn prompt |
| 9 | `ccar-f-agentic-architecture-original-022` | 1 | 3 | subagent / allowedTools |
| 10 | `ccar-f-agentic-architecture-original-026` | 1 | 3 | breadth-gap / root cause |
| 11 | `ccar-f-agentic-architecture-original-027` | 1 | 4 | — |
| 12 | `ccar-f-agentic-architecture-original-032` | 1 | 3 | workflow building block / enforcement / gate |
| 13 | `ccar-f-agentic-architecture-original-033` | 1 | 4 | workflow building block / orchestrator-workers / parallelization |
| 14 | `ccar-f-agentic-architecture-original-034` | 1 | 3 | — |
| 15 | `ccar-f-agentic-architecture-original-041` | 1 | 3 | PostToolUse / data normalization / hook |
| 16 | `ccar-f-agentic-architecture-original-044` | 1 | 2 | session / fork / resume |
| 17 | `ccar-f-tool-design-mcp-original-002` | 2 | 3 | Tool Design / Tool Description |
| 18 | `ccar-f-tool-design-mcp-original-004` | 2 | 4 | Tool Design / Tool Granularity |
| 19 | `ccar-f-tool-design-mcp-original-007` | 2 | 2 | Tool Design / Input Schema |
| 20 | `ccar-f-tool-design-mcp-original-008` | 2 | 3 | Tool Design / Error Handling |
| 21 | `ccar-f-tool-design-mcp-original-014` | 2 | 2 | Tool Design / tool_choice |
| 22 | `ccar-f-tool-design-mcp-original-019` | 2 | 2 | MCP / MCP Architecture |
| 23 | `ccar-f-tool-design-mcp-original-020` | 2 | 3 | MCP / Claude Code Config |
| 24 | `ccar-f-tool-design-mcp-original-022` | 2 | 3 | MCP / MCP Primitives |
| 25 | `ccar-f-tool-design-mcp-original-024` | 2 | 3 | MCP / Tool Design |
| 26 | `ccar-f-tool-design-mcp-original-028` | 2 | 4 | Built-in Tools / Context Management |
| 27 | `ccar-f-tool-design-mcp-original-030` | 2 | 4 | Tool Design / Hooks |
| 28 | `ccar-f-claude-code-configuration-original-005` | 3 | 4 | Claude Code / CLAUDE.md / @import |
| 29 | `ccar-f-claude-code-configuration-original-009` | 3 | 3 | Claude Code / hooks |
| 30 | `ccar-f-claude-code-configuration-original-010` | 3 | 2 | Claude Code / skills / slash commands |
| 31 | `ccar-f-claude-code-configuration-original-011` | 3 | 3 | Claude Code / skills / frontmatter |
| 32 | `ccar-f-claude-code-configuration-original-016` | 3 | 2 | Claude Code / path rules / .claude/rules |
| 33 | `ccar-f-claude-code-configuration-original-020` | 3 | 2 | Claude Code / plan mode |
| 34 | `ccar-f-claude-code-configuration-original-021` | 3 | 2 | Claude Code / plan mode |
| 35 | `ccar-f-claude-code-configuration-original-024` | 3 | 3 | Claude Code / subagent / context |
| 36 | `ccar-f-claude-code-configuration-original-025` | 3 | 2 | Claude Code / few-shot |
| 37 | `ccar-f-claude-code-configuration-original-026` | 3 | 3 | Claude Code |
| 38 | `ccar-f-claude-code-configuration-original-028` | 3 | 3 | Claude Code / CI/CD / headless |
| 39 | `ccar-f-claude-code-configuration-original-031` | 3 | 3 | Claude Code / CI/CD / prompt |
| 40 | `ccar-f-prompt-structured-output-original-002` | 4 | 3 | Prompt Engineering / False Positives / Root Cause |
| 41 | `ccar-f-prompt-structured-output-original-004` | 4 | 3 | Prompt Engineering / Explicit Criteria |
| 42 | `ccar-f-prompt-structured-output-original-007` | 4 | 3 | Structured Output / tool_choice |
| 43 | `ccar-f-prompt-structured-output-original-012` | 4 | 2 | Few-Shot / Prompt Engineering |
| 44 | `ccar-f-prompt-structured-output-original-013` | 4 | 3 | Few-Shot / Prompt Engineering |
| 45 | `ccar-f-prompt-structured-output-original-017` | 4 | 3 | Validation / Retry Loop |
| 46 | `ccar-f-prompt-structured-output-original-022` | 4 | 2 | Message Batches / Batch Processing |
| 47 | `ccar-f-prompt-structured-output-original-023` | 4 | 2 | Message Batches / custom_id |
| 48 | `ccar-f-prompt-structured-output-original-027` | 4 | 2 | Multi-Instance Review / Self-Review |
| 49 | `ccar-f-prompt-structured-output-original-031` | 4 | 2 | Reliability / Temperature |
| 50 | `ccar-f-prompt-structured-output-original-032` | 4 | 3 | Evaluation / Prompt Engineering |
| 51 | `ccar-f-prompt-structured-output-original-034` | 4 | 4 | Prompt Engineering / XML Tags / Prompt Injection |
| 52 | `ccar-f-context-reliability-original-003` | 5 | 2 | Context / ContextWindow |
| 53 | `ccar-f-context-reliability-original-004` | 5 | 3 | Context / PositionEffect |
| 54 | `ccar-f-context-reliability-original-005` | 5 | 3 | Context / ContextRot / Retrieval |
| 55 | `ccar-f-context-reliability-original-006` | 5 | 3 | Context / Retrieval |
| 56 | `ccar-f-context-reliability-original-007` | 5 | 2 | Context / ContextEditing |
| 57 | `ccar-f-context-reliability-original-008` | 5 | 3 | Context / CodebaseExploration |
| 58 | `ccar-f-context-reliability-original-010` | 5 | 4 | Context / Distillation |
| 59 | `ccar-f-context-reliability-original-011` | 5 | 3 | Context / Provenance |
| 60 | `ccar-f-context-reliability-original-014` | 5 | 3 | Reliability / Escalation |

## 接到线上之前要处理的三件事

1. **现在线上的两份测验是空的。** 同步脚本（`tools/skills-data-manager/server/bootcamp/create.ts`）建测验时写的是 `questions: []`、`status: draft`，同时把模块设成了「必须通过测验才能继续」。空测验加上强制通过，学员会被卡住。填题并发布之前，应先关掉模块上的强制通过。
2. **测验可能挂错了阶段。** 同一段脚本按「第几份测试」去取「第几个模块」，本包的两份测试在 Phase 1 和 Phase 3，按这个逻辑会挂到 Phase 0 和 Phase 1 上。上线前请在后台核对两份测验实际挂在哪个模块。（这一条是读代码得出的，没有读线上数据核实。）
3. **阶段三测试和两场模考的关系。** L14、L15 已经各有一场 60 题的全真模考（考证匠模考系统）。阶段三这 60 题是另一套固定题目，建议作为考前自查，不设强制通过：自学包里拦住一个已经付了考试费的人，没有好处。是否保留强制通过请 owner 定。
