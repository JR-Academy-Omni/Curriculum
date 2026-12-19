# 官方考点对照表

考点来自 `SYLLABUS_OFFICIAL.md` 第三节。页码是课件里的页数，每个考点列出主要讲它的页。考纲里的考点都已经在课上讲到；课后小测只用来练，不算讲过。

## 域 1 Agents and Workflows（17%）

| 考点 | 在哪里讲 |
|---|---|
| 用 workflow 还是 agent：业务需求、容错、审计 | Day 6 第 2-7 页；Day 6 第 8-11 页 |
| orchestrator 与 subagent 怎么拆 | Day 7 第 2-9 页；Day 14 第 7 页 |
| 自己写循环、Agent SDK、Managed Agents 怎么选 | Day 7 第 10-13 页 |
| Agent SDK 定义、自己写循环、harness | Day 5 第 2-10 页；Day 5 第 14 页；Day 7 第 9-11 页 |
| hook 配置，必须执行的动作 | Day 8 第 2-10 页 |
| 从 trace 看出缺哪个模式：循环终止、隔离、记忆、上下文 | Day 5 第 11-12 页；Day 8 第 11-18 页 |

## 域 2 Applications and Integration（20%）

| 考点 | 在哪里讲 |
|---|---|
| 消息结构、content blocks、vision | Day 3 第 2-12 页；Day 10 第 15 页 |
| tool use 往返 | Day 5 第 3-7 页；Day 4 第 8 页 |
| streaming | Day 9 第 3-15 页 |
| thinking | Day 3 第 5-10 页；Day 13 第 9-11 页 |
| prompt caching | Day 15 第 5-14 页 |
| structured output | Day 18 第 4-9 页 |
| stop reason | Day 4 第 3-14 页 |
| 实时还是批处理 | Day 10 第 12-14 页 |
| 不同界面怎么理解指令、应用边界、schema 和会话设计 | Day 11 第 2-13 页 |
| CLAUDE.md、settings.json | Day 12 第 2-7 页 |
| 模型版本锁定 | Day 12 第 11 页；Day 14 第 11-13 页 |
| prompt 版本管理 | Day 12 第 12 页 |
| plugin 依赖 | Day 12 第 13 页；Day 25 第 11-15 页 |
| CI 集成；一处改动影响谁 | Day 12 第 8-10 页；Day 24 第 12-16 页 |
| 流式事件和终止事件处理错 | Day 9 第 5-14 页；Day 10 第 11 页 |
| 按错误类型重试、降级 | Day 10 第 3-11 页 |
| Files API，多种文件格式 | Day 10 第 15 页 |

## 域 3 Claude Code（8%）

| 考点 | 在哪里讲 |
|---|---|
| CLI、桌面、IDE、网页、手机 | Day 24 第 2 页 |
| 会话管理、内建命令 | Day 24 第 3-4 页 |
| CLAUDE.md 层级、settings.json | Day 12 第 2-7 页；Day 24 第 10 页 |
| 权限模式 | Day 24 第 5-11 页 |
| headless 和 streaming 输出 | Day 24 第 12-16 页 |
| Skill、plugin、Rules、hook、subagent、slash command 怎么选 | Day 25 第 2-10 页 |
| 打包、分发 | Day 25 第 11-15 页 |

## 域 4 Eval, Testing, and Debugging（10%）

| 考点 | 在哪里讲 |
|---|---|
| golden set | Day 26 第 3-4 页 |
| 校准过的 LLM-as-judge | Day 26 第 7-9 页 |
| 回归测试 | Day 26 第 11 页；Day 17 第 12-13 页 |
| 行为检查 | Day 26 第 10 页 |
| 选站得住的指标 | Day 26 第 2 页；Day 26 第 12-14 页 |
| 幻觉、拒答、该做不做、上下文丢失、格式漂移、输出不一致 | Day 27 第 2-4 页 |
| 分清集成层还是模型输出 | Day 27 第 5-13 页 |

## 域 5 Model Selection and Optimization（12%）

| 考点 | 在哪里讲 |
|---|---|
| token、上下文窗口 | Day 13 第 2-8 页 |
| 采样、非确定性 | Day 13 第 2-4 页 |
| adaptive thinking、effort | Day 13 第 9-12 页 |
| 按质量、延迟、成本、硬约束选档位 | Day 14 第 2-8 页 |
| 模型升级和回归 | Day 14 第 9-15 页 |
| 读 usage 找最大成本 | Day 15 第 2-4 页 |
| 缓存断点：单个、分层、滚动 | Day 15 第 5-14 页 |
| 批处理省多少 | Day 10 第 12-14 页；Day 15 第 3-4 页 |
| token 预算 | Day 13 第 5-12 页；Day 15 第 3-4 页 |

## 域 6 Prompt and Context Engineering（15%）

| 考点 | 在哪里讲 |
|---|---|
| compaction、裁剪工具输出、subagent 隔离、新会话 | Day 16 第 3-14 页 |
| 指令清晰度、system 和 user 位置 | Day 17 第 4-6 页 |
| zero-shot、single-shot、multi-shot 范例 | Day 17 第 7 页 |
| 输出约束 | Day 17 第 8 页 |
| 输入净化 | Day 17 第 9 页 |
| 改好后不再退回去 | Day 17 第 10-13 页 |
| 严格 schema 的结构化输出、响应校验 | Day 18 第 4-11 页 |
| 防御式解析 | Day 18 第 12-13 页 |
| 只根据资料回答、标出处、找不到就说 | Day 19 第 2-8 页 |
| 整份放进上下文还是先检索 | Day 19 第 9-13 页 |

## 域 7 Security and Safety（8%）

| 考点 | 在哪里讲 |
|---|---|
| 直接注入、间接注入、越狱 | Day 22 第 3-5 页 |
| 分层缓解，不把 agent 弄坏 | Day 22 第 6-14 页 |
| 护栏分层、最小权限、hook 拦截 | Day 22 第 10-13 页；Day 8 第 5-7 页 |
| 服务端代理 | Day 23 第 2-4 页 |
| workspace key 和 Admin key | Day 23 第 7-8 页 |
| 环境隔离 | Day 23 第 10 页 |
| 轮换、访问监控 | Day 23 第 11-13 页 |

## 域 8 Tools and MCP（10%）

| 考点 | 在哪里讲 |
|---|---|
| schema、描述 | Day 20 第 3-7 页 |
| 返回裁到够用 | Day 20 第 8 页 |
| 错误处理 | Day 20 第 9-10 页 |
| 在哪一侧执行 | Day 20 第 11 页 |
| 审批 | Day 20 第 14 页 |
| 工具集怎么组合才快 | Day 20 第 13 页；Day 20 第 5 页 |
| MCP 的 tools、resources、prompts | Day 21 第 3-6 页 |
| stdio 还是 HTTP | Day 21 第 7-9 页 |
| 认证 | Day 21 第 10 页 |
| 写、部署、接入 server | Day 21 第 11-13 页 |
| 内建工具、自定义工具、Skills、MCP 怎么选 | Day 21 第 14-17 页 |

## 考试规则

| 考点 | 在哪里讲 |
|---|---|
| 题型、域权重、读题 | Day 1 第 3-9 页 |
| 报名、证件、分数、重考、有效期 | Day 2 第 2-11 页 |
| 考场流程和考前准备 | Day 28 第 2-6 页；Day 30 第 3-13 页 |

## 讲得比较浅的地方

- 第一方 API 和各云平台的差别：只讲了模型 ID、停用日期各有一套（Day 14 第 11、13 页），没有逐个平台讲配置。
- vision：讲了图片怎么放进请求、支持哪些格式（Day 3 第 6 页、Day 10 第 15 页），没有单独讲大图会被缩小、要裁出小字区域。模考 A 有一题考到，解析里写清了。
- OAuth：讲了为什么要登录、token 要签发给这台 server（Day 21 第 10 页），没有走一遍完整授权流程。
