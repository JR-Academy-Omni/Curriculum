# AI Engineer W10 · Harness Engineering for Production AI Agents · 讲义

本课不布置作业。这份讲义给想课后自己看的同学：内容和课上一致，多了完整字段和延伸阅读。动手实现在 W11 实践课 `C7P11`，用那边的正式 starter，这里不另给代码。

一句话：**SDK 给你零件，harness 守住规矩。**

## 一、四个词（本课的划分）

| 术语 | 大白话 | 在客服中心 | 例子 |
|---|---|---|---|
| Agent | 模型自己决定下一步，循环调工具直到做完 | 前台专员自己决定下一张派什么单 | W7 的退款 Agent |
| Agent SDK | 一个库：替你跑 loop、执行工具、管 session | 专员用的工作台软件 | Claude Agent SDK、OpenAI Agents SDK |
| Framework | 用图、节点、状态来编排 Agent，自带运行方式 | 现成的工单流转系统 | LangGraph |
| Harness | 模型以外，让 Agent 跑起来、守住规矩的全部运行时代码 | 客服中心的运营制度 | SDK 给一部分，你补其余 |

“harness” 有两种用法。Anthropic 把运行 agent loop 的那一层叫 harness（Managed Agents 是 “hosted agent harness”）。本课说的**生产 harness = SDK 给的通用部分 + 你自己加的控制**。面试时先说清你用的是哪种意思。

**SDK 给机制，harness 给策略。** 例：`max_turns` 是机制；“查了一晚上该不该停、停了交给谁”是策略。

## 二、六条规矩（不变量）

| # | 规矩 | 大白话 | 靠什么守 |
|---|---|---|---|
| ① | 状态在模型外面 | 进程随时可以死，工单进度表还在 | Run store、checkpoint |
| ② | 模型只看到它该看到的 | 桌上只摊这单要用的资料；资料不是命令 | Context assembly、要点卡、结果注入 |
| ③ | 先批准后执行，批的就是执行的 | 主管签哪张单，就只办哪张单 | Registry、权限、可持久化审批、参数哈希 |
| ④ | 每一步都有上限 | 限时、限额、限次数，到了就体面收手 | Run 级预算账本、终止原因 |
| ⑤ | 副作用最多发生一次 | 崩溃、重试、恢复之后，也只退一次款 | 意图记录、harness 生成的幂等 key、恢复时对账 |
| ⑥ | 每一步都留下记录 | 出事后找得到哪个 run、哪一步、哪个 key | Structured trace、指标、eval hooks |

## 三、Run 的状态

| 状态 | 意思 | 谁触发 |
|---|---|---|
| `created` | 开单 | harness |
| `running` | 一步一步做 | harness |
| `waiting_approval` | 等主管签字（可以存盘、进程可以退出） | harness 切入，人批准后回 `running` |
| `completed` | 做完了 | 模型说完成 |
| `needs_human` | 交给人 | harness |
| `budget_exhausted` | 预算用完 | harness |
| `policy_denied` | 规则拒绝 | harness |
| `failed` | 出错 | 工具 / 系统 |
| `cancelled` | 被取消 | 人 |

受控 loop 的每一步：读状态 → 组装 context → 调模型 → 检查（登记 · 权限 · 预算）→ 执行 → 写 checkpoint 和 trace。每一步都从存储读、写回存储。

## 四、Context：每一轮按这个顺序摆

1. 固定前缀：system prompt + 工具定义（不变，吃 W2 的缓存）
2. 本单要点卡：订单号、金额、客户原话、审批状态（**每轮从 Run store 重新注入**，压缩压不到）
3. 最近几轮对话（会被压缩）
4. 本轮 tool result

压缩的顺序：到阈值 → 先存档原件 → 清旧 tool result、留 ID → 还不够再摘要。

结果上桌前四件事：截断并留引用；结构化 `status / data / error`；标成数据（`trusted: false`）；脱敏。

## 五、Tool registry 字段

| 字段 | 意思 |
|---|---|
| `name` · `schema` | 叫什么、收什么参数 |
| `side_effect` | `read` / `reversible` / `irreversible` / `external` |
| `needs_key` | 写操作要不要带幂等 key |
| `timeout` | 最多等多久 |
| `permission` | 谁能调、能动谁的数据 |
| `approval` | 什么情况要人批 |
| `max_result` | 结果最多多长 |
| `owner` | 出了事找谁 |

副作用分级的默认策略：只读 → 自动；可撤销写 → 记录、可撤回；不可撤销写 → 人工审批；对外（动钱、发消息）→ 幂等 key + 执行前重查，超过阈值要审批。

一次调用过七关：登记了吗 → 参数对吗 → 有权限吗 → pre-hooks（策略、审批、预算预检、注入 key）→ 执行（timeout、沙箱）→ post-hooks（核对回执、截断、脱敏、标记）→ trace。前四关任何一关说“不”，或自己出错，都拒绝（fail closed）。

Hooks 三条规矩（Claude Agent SDK 文档）：多个 PreToolUse hook 冲突时 deny > defer > ask > allow；审批 hook 出错要算拒绝（`on_failure="block"`）；hook 返回 allow 也绕不过 deny 规则。

## 六、审批单

| 字段 | 用途 |
|---|---|
| `run_id` · `step` · `tool` | 批的是哪一次、哪一步 |
| `args_hash` | 工具名 + 参数的哈希（不含幂等 key） |
| `amount` | 给主管看的关键数字 |
| `expires_at` | 过期时间 |
| `approver` | 谁批的 |

恢复执行前核对三件事：哈希一致吗（改了任何参数就重批）；过期了吗；外部状态变了吗（订单可能已被别人退过）。

各家现成零件：Claude Agent SDK 的 PreToolUse 返回 `defer`，结果 `stop_reason` 为 `tool_deferred`，之后用同一 session resume；OpenAI Agents SDK 的 `needs_approval` → `interruptions` → `RunState` 序列化存储后 approve 再跑；LangGraph 的 `interrupt()` + 同一个 thread ID + `Command(resume=…)`。

## 七、预算账本

| 字段 | 说明 |
|---|---|
| `tokens` · `cost` | 每次模型调用后累加 |
| `steps_used` · 每个工具的调用次数 | 每一步后累加 |
| `started_at` · `paused_total` | 墙钟时间只算运行时间；等审批的时间不算，由审批有效期管 |

调用前预检，调用后记账；跨 resume、retry、subagent 累计。SDK 的 `max_budget_usd` 是客户端估算、可能超出，只算这次调用，resume 恢复的累计不算，只当内层保险。

终止时交出四样：做了什么；还没做什么；副作用状态（已退 / 未退 / 不确定）；下一步谁来。

## 八、意图记录与恢复

| 字段 | 说明 |
|---|---|
| `run_id` · `step` | 哪一次、哪一步 |
| `idempotency_key` | harness 生成：`run_id + step`，不交给模型 |
| `tool` · `args` | 要做什么 |
| `status` | `pending` → `done` |
| `result` | 回执 |

顺序：先写意图（pending）→ 带 key 执行 → 写结果（done）。恢复时看到 pending：先用同一个 key 查后台；已做就补记结果，没做就用同一个 key 重调。**绝不生成新 key。**

| 情况 | 怎么做 |
|---|---|
| 只读调用失败 | 退避重试 |
| 写操作，有幂等 key | 用同一个 key 重试 |
| 写操作，没有 key | 先查状态；查不到，交给人 |
| 超时，不知道成没成 | 先查，再决定 |
| 模型调用失败 | 可以重试；账本和 trace 不重复记 |

四个词：checkpoint = 每一步结束时存下的状态；retry = 同一步再做一次；resume = 从最后一个 checkpoint 接着做（会动真实世界）；replay = 用录下的模型输出和工具结果重演（不碰真实世界）。

框架提醒：LangGraph 恢复时，节点从头再跑，interrupt 之前的副作用会再执行一次，所以副作用放进 task 或单独的节点。

## 九、Trace 与指标

每个节点记：`run_id`、`step_id`、`tool_call_id`、`idempotency_key`、决定与原因、tokens、cost、耗时。

OpenTelemetry GenAI 语义约定（**Development 状态，名字还会变**；现在维护在 `github.com/open-telemetry/semantic-conventions-genai`）：

| 用途 | 名字 |
|---|---|
| Agent 运行 span | `invoke_agent {gen_ai.agent.name}` |
| 模型调用 span | `{gen_ai.operation.name} {gen_ai.request.model}`，如 `chat …` |
| 工具调用 span | `execute_tool {gen_ai.tool.name}` |
| 常用属性 | `gen_ai.operation.name`、`gen_ai.provider.name`、`gen_ai.conversation.id`、`gen_ai.tool.name`、`gen_ai.tool.call.id`、`gen_ai.usage.input_tokens`、`gen_ai.usage.output_tokens`、`gen_ai.usage.cache_read.input_tokens`、`error.type` |
| 内容 | 消息内容、system instructions、工具参数和结果都是 Opt-In，默认不记 |

看板四类：结果（完成率、needs_human 比例）；成本（每单 tokens、cost）；可靠性（重试次数、结果不确定的次数、**重复副作用 = 0**）；安全（拒绝、审批、注入拦截次数）。

Eval hooks：在线（post-tool 核对、结束时检查交接单、抽样送人工）；离线（trace → replay → 进 eval set，接回 W5 / W6 的 eval pipeline）。出过事的 run 都应该变成一条 eval case。

Model routing 的插口：每次模型调用之前的 `choose_model(step, run, budget)`。换模型会让 prompt cache 失效（W2）。怎么选、怎么评估在 W12。

## 十、Review 六问

1. 进程这时死了，状态在哪？
2. 模型这一轮看到了什么？哪些只是资料？
3. 这个参数是谁给的？批的是不是它？
4. 上限在哪？到了交给谁？
5. 同一个请求来两次，会怎样？
6. 出事后，能找到哪一步吗？

取舍：只读 Agent 至少要 ②④⑥；会写能撤回的再加 ① ③；动钱、发消息的六条一条不能少。

## 十一、面试准备

“你怎么让 Agent 上生产？”四步、60 秒：一句边界（SDK 给机制，harness 给策略）→ 挑三条规矩各讲一个机制 → 一个真实失败（崩溃窗口）→ 取舍（延迟、成本、复杂度）。

常见追问：

- **用了 LangGraph 还要 harness 吗？** 要。框架给 checkpoint 和 interrupt；副作用幂等、审批规则、预算账本还是你的。恢复时节点会从头再跑。
- **幂等 key 谁生成？** harness，用 run_id + step；先写意图再执行，恢复时对账。不交给模型。
- **checkpoint 不是已经能恢复了吗？** checkpoint 和外部系统不在同一个事务里：副作用执行完、checkpoint 没写时崩溃，恢复后会再做一次。
- **审批为什么不在 hook 里等？** 主管可能明天才回来；run 要能存盘、进程要能退出。用可持久化的暂停（SDK 的 `defer`、`RunState`、`interrupt()`）。
- **SDK 有 `max_budget_usd` 为什么还要账本？** 它是估算、只算这次调用、resume 后不累计。
- **replay 和 resume 的区别？** resume 接着做、会动真实世界；replay 用录音重演、不碰真实世界，用来调试和做回归。

## 十二、一手资料

- Claude Agent SDK：agent loop、hooks、permissions、sessions、user input、file checkpointing（code.claude.com/docs/en/agent-sdk）
- Claude API：context editing（platform.claude.com/docs/en/build-with-claude/context-editing）
- OpenAI Agents SDK：human in the loop（openai.github.io/openai-agents-python/human_in_the_loop）
- LangGraph：interrupts、persistence、fault tolerance（docs.langchain.com/oss/python/langgraph）
- Temporal：Activity idempotency（docs.temporal.io）
- Anthropic Engineering：Building effective agents；Effective harnesses for long-running agents；Scaling Managed Agents
- OpenTelemetry GenAI semantic conventions（github.com/open-telemetry/semantic-conventions-genai）

核对日期：2026-12-01。各 SDK 版本更新很快，以官方文档为准。
