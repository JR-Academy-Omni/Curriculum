# Day 14 · 选档位，升级模型当发布

- 域：5 Model Selection and Optimization（12%）· Model Tier Selection and Release Planning
- 学完能做到：按硬约束排除、用自己的用例评估挑选、先调 effort 再换档、按步骤混用不同档位；写出一次完整的模型升级流程，并查对停用日期
- 小练习：一页模型升级计划：锁 ID、跑回归、灰度、回滚、对照停用日期
- 时长：约 23 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

昨天讲完机制，今天讲选择：用哪个档位，什么时候升级。

假设老板在周会上问你：「咱们的客服助手，用的是不是最好的模型？」答「是，最强的」，下一句就是「那账单为什么这么高」。答「不知道」更糟。专业的答法，要从助手的活说起：每次两秒内开口，分三步，分类意图、查订单、写回复。三步难度不同，档位也可以不同。

### 今天做完你手里会有什么

一页模型升级计划，下次新版本出来，照着走就行；还有一段一分钟能讲完的选型理由。

---

## 讲解 · 现在有哪几档

### 四个档位

截至目前，官方的模型总览里是四档，型号和价格会变，以官网为准，考试考的是你怎么选：

| 档位 | 官方定位 | 输入 / 输出价（每百万 token） | 相对延迟 |
|---|---|---|---|
| Claude Fable 5.2 | 要求很高的推理，跑很久的 agent 工作 | $8 / $40 | 中等 |
| Claude Opus 5.5 | 长时间自主写代码，复杂的企业工作；多数工作先从它试 | $4 / $20 | 中等 |
| Claude Sonnet 5.5 | 速度和能力的搭配，目标明确的任务 | $2 / $10 | 快 |
| Claude Haiku 5.5 | 分类、抽取、路由，给大模型打下手的子任务 | 从 $0.10 / 从 $0.50 | 最快 |

四档的上下文窗口都是 100 万 token，最长输出 128K。Claude Mythos 5.2 能力与 Fable 5.2 相同，只对通过 Anthropic 验证项目的组织开放，不是人人都有。

### 六道硬条件

选档位先看硬约束：做不到就不能用，没做到就出局。常见六条，每条都能淘汰候选：

- 延迟：要两秒内开口，实测 2.6 秒的就出局。官方表只给相对快慢，实际速度还看提示词和输出的长度，要自己测。
- 成本：预算只到某个价位，价格更高的直接出局。
- 窗口：现在四档都是 100 万 token，但老型号 Haiku 4.5 只有 20 万，装不下几个月的聊天记录。
- 必须支持的功能：比如要用 effort 参数，就看文档的支持列表。列表里有 Haiku 5.5，没有 Haiku 4.5。
- 数据和合规：数据必须走保证区域的端点。Amazon Bedrock 的全球端点是动态路由，区域端点才保证数据路由在区域内。
- 平台上有没有：公司只批准某个云平台时，去那个平台的模型表里查，不同平台的模型 ID 写法也不同。

---

## 讲解 · 怎么选档位

### 用自己的用例测

过了硬约束的候选，用评估选。官方的说法：先建一套针对你自己用例的测试，用你真实的提示词和数据，比较准确率、回复质量和边界情况的处理，再权衡性能和成本。评测集是整件事里最重要的一步。

做法是同一批用例，每一档各跑一遍，记质量、耗时、每次的花费，在达标的里面挑最便宜的。公开榜单测的是别人的题，你的对话有自己的行话、格式和语气要求，榜单只能帮你决定先测谁。

### 两种起步法

官方给了两种起步法：

- 效率优先：从 Haiku 5.5 开始，测透，达标就不动，不达标才往上加。适合原型、延迟紧、预算紧、量大而活不难的场景。
- 能力优先：先用 Opus 5.5，按官方的提示指南调好提示词，确认做得出来，再试更低的 effort 或更省的模型。适合复杂推理、要求很细、准确比价格重要的场景。用到 xhigh 或 max 还不够，才去 Fable 5.2。

### 先拧 effort，再换档

同一个模型里还有第二个旋钮：effort（low、medium、high、xhigh、max）。官方的说法是，调 effort 往往比换模型更管用。它管回复里所有的 token，包括文字、工具调用和思考；它是行为信号，不是严格的 token 预算。Opus 5.5 和 Haiku 5.5 默认 medium，Fable 5.2 和 Sonnet 5.5 默认 high。顺序是：先在当前档位上调 effort，用同一批用例测，不够再换档。

### 按步骤混用

一个应用不必只选一个档位。客服助手三步：判断意图交给 Haiku，查订单用 Sonnet，写回复用测过达标的 Sonnet，费用按输出价粗算只剩三分之一左右。官方还说了两种常见搭配：executor 遇到难题升级给 advisor（先小后大）；orchestrator 把大批量的活派给便宜的 worker（路由分流）。分错了要有兜底：小模型不确定或检查没过，就升一档重答，并监控各档分到的比例。

### 说理由要说全

题目让你「说出理由」，一个完整的理由有三块：选了什么，满足了哪条约束，别的为什么不行。「它更强」「它更新」都不是理由。

---

## 讲解 · 升级是一次发布

### 新版本会变

新版本通常更强，有时还更便宜（Sonnet 4.6 输出 $15，Sonnet 5.5 输出 $10），但习惯会变：回复的长度、格式、语气、什么时候拒答、调用工具的习惯。下游代码和界面可能就在这里出事。比如面板只放得下五行，新模型把三行回复写成七行，关键的一句被切掉。再比如提示词里给旧模型打的补丁（「回答不得超过两句」），到了新模型上反而过头。

参数也会变：temperature、top_p、top_k 在 API 版本 2026-10-21 里已移除，再传就是 400。升级前读官方的迁移指南，里面写着每个模型的破坏性改动。

### 模型的四个状态

官方把模型生命周期分成四个状态：Active（官方全力支持）、Legacy（不再更新，以后可能被弃用）、Deprecated（已宣布退役，官方给出替换模型和退役日期，可靠性可能不如 Active）、Retired（不可用，请求失败；Claude API 的 Messages API 返回 404 not_found_error）。

日期在官方的 model deprecations 页面。Active 的模型写的是「不早于」某一天。公开发布的模型，从公布到退役至少 60 天。这些日期适用于 Anthropic 自己运营的平台；Amazon Bedrock 和 Google 管理的 Claude 模型自己定退役时间表，日期可以不一样，用云平台要去那个平台的页面查。想知道自己在用哪些旧模型，在 Console 的 Usage 页面导出 CSV，按 API key 和模型拆开看。

### 稳妥的五步

1. 锁定具体的模型 ID。现在的模型 ID 本身就是固定快照，官方不改它的权重，新版本换新 ID 发布。旧 ID 和新 ID 同时写进配置。
2. 在同一套用例上，新旧各跑几遍，比通过率、回复长度、耗时和费用。
3. 没通过的用例逐条读：调提示词，或者承认新回复更好、更新标准答案。不要直接删用例。
4. 灰度：先 5%，再一半，再全部，每一段看几天线上指标。
5. 留退路：旧 ID 留在配置里，比例改回零就退回。停用日期记进日历。

「直接换成最新的」和「永远不升级」都是错的：前者没测试，后者迟早被停用逼着仓促换。

### 哪些名字会自己动

从 Claude 4.6 这一代起，不带日期的 ID（claude-sonnet-5-5）本身就是固定快照；带日期的老 ID 也固定。会动的是老型号的别名，比如 claude-haiku-4-5，它指向这个版本最新的日期快照；还有 Claude Code 里 sonnet、opus 这类简称，指向 Claude Code 当下认定的版本。ID 不动，也不代表回复永远一样：路由、安全分类、采样这些服务端组件会更新，偶尔造成小的行为差别，所以回归测试不只在换 ID 时才跑。

---

## 课堂提问

### 你先想一想

客服助手的第一步是意图分类，要求一秒内出结果，团队用例至少 92 分。三个档位的测试结果：Opus 5.5 是 1.4 秒、97 分；Sonnet 5.5 是 0.9 秒、95 分；Haiku 5.5 是 0.5 秒、93 分。选哪一档？

### 讲一讲

Haiku 5.5。Opus 一点四秒，超过一秒，第一道门就没过。Sonnet 和 Haiku 两条都过，Haiku 更便宜，所以在达标的里面选它。

---

## 老师演示

### 我写一页升级计划

标题：客服助手，从 Sonnet 4.6 升级到 Sonnet 5.5。

第一行，现状：生产锁定的是 claude-sonnet-4-6，目标是 claude-sonnet-5-5，停用日期去官方页面核对。

第二行，回归：同一批客服对话，新旧各跑几遍，比通过率、回复长度、耗时和每次的费用，分类、查订单、写回复三步分开记。

第三行，处理差异：没通过的用例逐条看，是提示词要调，还是新回复其实更好、要更新标准；回复变长的话，核对固定面板放不放得下。

第四行，灰度：先切 5%，看几天，再一半，再全量；每次放大前看投诉量和转人工的比例。

第五行，退路：旧 ID 留在配置里，值班的人改一个比例就能切回去，不用重新发版。

第六行，时间：停用日期前至少一个月完成全量。

就这一页。它让「升级」从一个人的一时兴起，变成一件有步骤、有退路的事。

---

## 动手

### 写你的升级计划

拿你项目里一个用到模型的服务，写这样一页：现状、回归、处理差异、灰度、回滚、时间。

再加一段档位选择：这个服务里有没有很简单的一步，比如意图分类？写一句你会不会给它换小一档，要跑什么评估来确认。

看到什么算做对？计划里有具体的模型 ID 而不是别名；有回归和回滚；有一个具体的时间点。

---

## 常见错误

### 这里很多人会卡住

第一个，生产用会自己动的名字：老型号的别名，或者 Claude Code 里的简称。版本悄悄变了，没人知道。

第二个，选档位只看「谁最强」。要先看硬约束，再用自己的用例评估，在达标的里面选最便宜的。

第三个，灰度看一天就全量，还把旧 ID 从配置里删了。出了问题退不回去。

第四个，等到停用前一周才升级。来不及回归，只能硬切。

---

## 小结

### 今天带走

选档位：硬条件先筛，用自己的用例测，达标里挑最便宜的；同一个模型先调 effort，再考虑换档；一个应用里简单的步骤给小模型。

理由要说全：选了什么、满足哪条约束、别的为什么不行。

升级是发布：锁 ID、跑回归、处理差异、灰度、留退路、盯停用日期。

明天讲域 5 最实在的一块：账单。怎么读 usage，怎么放缓存断点。

---

## 小测

**Q1.** A service must respond within two seconds at the lowest cost that still meets a quality bar. How should the team choose a model tier?

- A. Pick the most capable tier, since quality matters most.
- B. Exclude tiers that miss the latency limit, then run its own test cases on the remaining tiers and pick the cheapest that meets the bar.
- C. Pick the cheapest tier without testing.
- D. Choose the tier with the largest context window.

答案：B。解析：先用硬约束（两秒延迟）排除，再用自己的用例评估，在剩下的档位里选质量达标中最便宜的。

**Q2.** A new model version is released. What is the safest way to adopt it in production?

- A. Change the model ID to the new version today, because newer is better.
- B. Never upgrade, because the current version works.
- C. Run the regression suite on the new version, address differences, roll it out gradually with a rollback path, and finish before the old version's retirement date.
- D. Wait until the retirement week and switch then.

答案：C。解析：模型升级是一次发布。直接换没有测试；永不升级最终会被停用逼着仓促切；拖到最后一周来不及回归。

**Q3.** An app uses one large model for every step, including a simple intent-classification step. Which change is most likely to cut cost without hurting the final answer?

- A. Remove the classification step.
- B. Route the intent-classification step to a smaller tier, and confirm its accuracy with an evaluation.
- C. Raise `max_tokens` for every step.
- D. Use the large model with a longer system prompt.

答案：B。解析：一个应用里可以按任务难度分档。简单的分类交给小档位，用评估确认准确率，最终生成仍用能达标的档位。

---

## 今天配套的官方内容

1. **官方文档 · [Choosing the right model](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Decide whether to upgrade or change models」
   - 为什么看：升级模型当发布来做，这一节可以当检查表。
   - 打开方式：点链接到官网看，免费

2. **官方文档 · [Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Overview」里四个状态，和最下面的「Model status」表
   - 为什么看：你用的模型什么时候退役，以这张表为准。
   - 打开方式：点链接到官网看，免费

### 推荐观看（选看，不看也能完成今天的内容）

- **When to use what model**（Anthropic 官方 YouTube，全长 4:46）
  - 为什么值得看：官方拿 50 份项目报告比三个模型，先定准确率底线，再挑最省的。想看选型真跑起来什么样，就看它。
  - 原视频：<https://www.youtube.com/watch?v=FWtxyIlkIGc>
  - 配套图文课：[When to use what model（Introduction to evals）](https://academy.claude.com/courses/introduction-to-evals/when-to-use-what-model)，官方标注 10 分钟
