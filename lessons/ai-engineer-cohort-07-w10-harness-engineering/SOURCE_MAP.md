# AI Engineer W10 · Harness Engineering · SOURCE_MAP

核验日期：2026-12-01（官方文档当日版本）。上课前一周再核一次 SDK 相关行。

## 课程范围

| 内容 | 来源 |
|---|---|
| W10 理论九块、时长、与 W10/W11 实践课分工 | `ai-engineer-bootcamp/COHORT_07_OUTLINE.md` 第 2 节 W10、W11 行，W10 理论 Live 节 |
| 课程结构、足迹地图、总架构图、主线例子 | `docs/ai-engineer-cohort-07-theory-w5-w12-blueprint.md` 1.1–1.4、W10 节 |
| W7 已讲内容 | `lessons/ai-engineer-cohort-07-w7-agents-react/PRD.md`（origin/main） |
| W8 已讲内容（预算在模型外、routing 留到 W12） | `lessons/ai-engineer-cohort-07-w8-multi-agent/src/components/slides/S30b_ModelRouting.tsx` |
| W9 已讲内容（压缩方式比较，“W3 回顾，W10 实现”） | `lessons/ai-engineer-cohort-07-w9-agent-memory/README.md`、`SPEAKER_NOTES.md` 14′ 节 |
| 六条不变量、事故单、类比映射、review 六问 | 本课教学设计（讲师 2026-12-01 确认），不是某份标准 |

## W7 demo 原文引用（只引用，不修改）

路径：`lessons/ai-engineer-cohort-07-w7-agents-react/demo/`（origin/main，作者 HarrisLaw）。

| 页 | 引用 | 文件 |
|---|---|---|
| 13 | 审批 hook `timeout=600, on_failure="block"` | `agent.py` `agent_options()` |
| 23 | guards.py 做 schema 校验、hook 判断、循环检测 | `README.md` 文件表 |
| 26 | 金额与资格由后台按系统数据核对（`amount_mismatch`、`policy_denied`） | `desk.py` `issue_refund()` |
| 24 | `on_failure="block"` | `agent.py` |
| 25、31、34 | 订单 A9216、A8192、A7168 的场景 | `README.md` 测试订单表 |
| 29 | `has_approval(approval_id, order_id, amount)` | `desk.py` |
| 38 | 任务描述中 `idempotency_key 用 refund-{order_id}`；`updatedInput` 注入 `approval_id` | `agent.py` `task_for()`、`make_gate()` |

## Claude Agent SDK（https://code.claude.com/docs/en/agent-sdk）

| 页 | 事实 | 文档页 |
|---|---|---|
| 8 | Managed Agents 是 “a hosted agent harness that runs the agent loop”；Agent SDK 提供与 Claude Code 相同的 tools、agent loop、context management | `/agent-sdk`（overview，Compare 表） |
| 15 | Client SDK：自己写 tool loop，或用 beta tool runner 驱动 | `/agent-sdk`（overview，Compare 表） |
| 9、32 | `max_turns`、`max_budget_usd` 默认无上限；触发时返回 `error_max_turns` / `error_max_budget_usd` | `/agent-sdk/agent-loop` Turns and budget |
| 32 | `max_budget_usd` 是客户端估算，可能超出；只计本次调用，resume 恢复的累计不算 | `/agent-sdk/python` ClaudeAgentOptions |
| 18 | 自动压缩发出 `compact_boundary`；`PreCompact` hook（trigger 为 manual / auto）可在压缩前存档；持久规则放 CLAUDE.md，每次请求重新注入 | `/agent-sdk/agent-loop` Automatic compaction |
| 24 | 多个 PreToolUse hook 冲突时 deny > defer > ask > allow | `/agent-sdk/hooks` Outputs |
| 24、27 | 权限判断顺序：hooks → deny 规则 → ask 规则 → permission mode → allow 规则 → canUseTool；hook 返回 allow 不跳过 deny / ask 规则 | `/agent-sdk/permissions` How permissions are evaluated |
| 28 | PreToolUse 返回 `defer` → result `stop_reason: "tool_deferred"`，`deferred_tool_use` 含 id、name、input；用同一 session resume。用户可能比进程等得久时，用 defer 而不是在回调里等 | `/agent-sdk/hooks`；`/agent-sdk/user-input` |
| 讲义 | Python 支持的 hook 事件：PreToolUse、PostToolUse、PostToolUseFailure、UserPromptSubmit、Stop、SubagentStop、PreCompact、Notification、SubagentStart、PermissionRequest（TypeScript 更多） | `/agent-sdk/python` HookEvent |
| 讲义 | 文件 checkpoint 只跟踪 Write / Edit / NotebookEdit；不撤销 Bash 改动、远程文件、目录操作 → 外部副作用不能靠它回滚 | `/agent-sdk/file-checkpointing` Limitations |
| 讲义 | `fork_session` 只分叉对话历史，不分叉文件系统 | `/agent-sdk/sessions` |

## Claude API

| 页 | 事实 | 来源 |
|---|---|---|
| 18 | context editing `clear_tool_uses_20250919`：`trigger`（input_tokens 阈值）、`keep`（保留最近 N 个 tool use）、`clear_at_least`、`exclude_tools`；需 beta `context-management-2025-06-27` | https://platform.claude.com/docs/en/build-with-claude/context-editing |

## 其他框架与系统

| 页 | 事实 | 来源 |
|---|---|---|
| 28 | OpenAI Agents SDK：工具 `needs_approval` → `result.interruptions`；`result.to_state()` 可序列化存储，`state.approve()` / `reject()` 后 `Runner.run(agent, state)` 继续；反序列化只信任服务端存储 | https://openai.github.io/openai-agents-python/human_in_the_loop/ ；`ref/run_state` |
| 28、39 | LangGraph：checkpoint 存在 super-step 边界；interrupt 或 retry 后节点从头再跑，之前的副作用会再执行；副作用放进 task 或单独节点；长时间 interrupt 后先重读外部状态再写 | https://docs.langchain.com/oss/python/langgraph/interrupts ；`/graph-api` Re-execution and idempotency；`/functional-api` |
| 37 | Temporal：Activity 至少执行一次；Worker 执行完、上报前崩溃会重试；key 用 Workflow Run ID + Activity ID 组合 | https://docs.temporal.io （best-practices/error-handling） |
| 39 | Anthropic 把 session 设计为上下文窗口之外的只追加事件日志（Scaling Managed Agents，2026-04-08） | 蓝图 W10 节，2026-10-27 核对；上课前复核原文 |
| 讲义 | 《Effective harnesses for long-running agents》（2025-11-26）：进度文件 + git 历史跨 session 接力 | 蓝图 W10 节，2026-10-27 核对 |

## OpenTelemetry GenAI 语义约定（只放讲义）

规范已迁到 https://github.com/open-telemetry/semantic-conventions-genai （`docs/gen-ai/`）；opentelemetry.io 原页面只剩迁移说明。状态均为 **Development**。

| 内容 | 原文 | 文件 |
|---|---|---|
| Agent span | `invoke_agent`，名 `invoke_agent {gen_ai.agent.name}`，kind INTERNAL | `gen-ai-agent-spans.md` |
| 工具 span | `execute_tool {gen_ai.tool.name}`，kind INTERNAL；`gen_ai.tool.name`、`gen_ai.tool.call.id`、`gen_ai.tool.type`；`gen_ai.tool.call.arguments` / `.result` 为 Opt-In | `execute-tool.md` |
| 模型调用 span | 名 `{gen_ai.operation.name} {gen_ai.request.model}`，kind CLIENT；`gen_ai.usage.input_tokens`、`gen_ai.usage.output_tokens`、`gen_ai.usage.cache_read.input_tokens`、`gen_ai.usage.cache_write.input_tokens` | `client-inference.md` |
| 公共属性 | `gen_ai.operation.name`、`gen_ai.provider.name`、`gen_ai.conversation.id`、`error.type` | `README.md`、`gen-ai-agent-spans.md` |
| 内容记录 | 消息内容、system instructions 为 Opt-In，标注可能含 PII | `gen-ai-spans.md` |
| 指标 | `gen_ai.client.inference.duration`、`gen_ai.execute_tool.duration`、`gen_ai.invoke_agent.duration` 等；未找到旧名 `gen_ai.client.token.usage` | `gen-ai-metrics.md`（只读了前 40k 字符） |

## 参考 runtime 输出

第 36、37、43 页的终端节选和第 41 页的答案来自讲师备课用参考 runtime 的真实运行（脚本化模型，离线，Python 3.9 标准库）：

- 位置：`/Users/jessieyu/Developer/Work/jr/w10-harness-reference/`（不在 Curriculum 仓库，不给学员）
- 命令：`python3 demo.py` → `runs/crash-window.txt`；`python3 -m unittest -v test_harness` → 19 条通过（2026-12-01）
- 页面是节选并整理了列对齐；key、refund_id、状态、行数与原输出一致
- 反向检查：去掉对账、预算检查或审批后，对应测试会失败（2026-12-01）

| 页 | 对应测试 |
|---|---|
| 13、28、30 | `Approval.test_waits_survives_restart_and_executes_once` |
| 29 | `Approval.test_args_changed_after_approval_is_denied`、`test_expired_approval_is_denied`、`test_reread_world_before_executing` |
| 32 | `Budget.test_run_level_budget_survives_resumes`、`Approval.test_approval_wait_not_counted_in_time_budget` |
| 19、25 | `Injection.test_injected_note_still_needs_approval` |
| 22、23 | `Registry.*` |
| 36、37、41 | `CrashWindow.*` |
| 17、20 | `Context.test_pinned_facts_and_refs` |
| 39 | `Replay.test_replay_uses_recorded_results_only` |

Logo 使用模板随附官方 SVG。字体 license 随构建复制到 licenses/。
