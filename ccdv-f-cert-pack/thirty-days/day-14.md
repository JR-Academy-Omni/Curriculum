# Day 14 · 选档位，升级模型当发布

- 域：5 Model Selection and Optimization（12%）· Model Tier Selection and Release Planning
- 学完能做到：按硬约束排除、用评估挑选、按路由分档；写出一次完整的模型升级流程
- 小练习：一页模型升级计划：锁 ID、跑回归、灰度、回滚、对照停用日期
- 时长：约 15 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

昨天讲完机制，今天讲选择。哪个档位？什么时候升级？

我猜你们组里可能有过这样的对话。一个人说：「新模型出来了，直接换上吧，肯定更强。」另一个人说：「别动，现在跑得好好的。」考试里，这两种说法都是错误选项。今天讲为什么。

### 今天做完你手里会有什么

一页模型升级计划，下次新版本出来，照着走就行。

---

## 讲解 · 怎么选档位

### 三档

Claude 的模型大致分三档：能力最强的，均衡的，最快最便宜的。具体型号和价格会变，以官方的模型页为准。考试不考具体数字，考的是你怎么选。

### 三步选

第一步，看硬约束。延迟上限、成本上限、必须用到的功能。不满足的，直接排除。

第二步，在剩下的里面，用评估选。拿你的 golden set，在每个候选档位上各跑一遍，选质量达标里最便宜的那个。

第三步，按路由分。一个应用里不一定只用一个档位。意图分类这种简单活交给小模型，最后生成回答交给大模型。

### 说理由要说全

题目让你「说出理由」的时候，一个完整的理由有三部分：选了什么，满足了哪条约束，为什么其他选项不行。

这里很多人会卡住，只说「因为它更强」。更强不是理由。满足约束、评估达标、成本最低，才是。

---

## 讲解 · 升级是一次发布

### 新版本会变

模型会出新版本，旧版本会按公布的时间表停用。

新版本通常更强，但行为会变。同一个 prompt，输出可能更长、更短，格式也可能不一样。你的下游代码、你的界面，可能就在这一点变化上出事。

### 稳妥的五步

生产环境锁定具体的模型 ID。

新版本出来，在同一套 golden set 上跑回归，和旧版本对比。

分数掉了的用例，调 prompt，或者接受差异，重建基线。

灰度切换，留好回滚路径。

看着停用日期排计划，别拖到最后一周。

「直接换成最新的」和「永远不升级」，都是错的。前者没测试，后者迟早被停用逼着仓促换。

---

## 课堂提问

### 你先想一想

一个团队的摘要服务，用的是一个永远指向最新版本的别名。新版本发布后，客户反馈摘要明显变长，塞不进界面上固定大小的面板。代码和 prompt 都没改过。

什么做法本可以避免这件事？

### 讲一讲

生产锁定具体的模型 ID，换版本之前先跑回归。这样「摘要变长」会在回归里暴露出来，你可以先调 prompt 再切。

调大 max_tokens 只会让摘要更长；降 effort 是事后补救，没解决「没测试就换模型」这个根本问题。

---

## 老师演示

### 我写一页升级计划

标题：客服回复服务，从当前版本升级到新版本。

第一行，现状：生产锁定的模型 ID 是某某，停用日期是某月某日。我先去官方的停用页面核对了这个日期。

第二行，回归：用现有的 golden set，两百条，新旧版本各跑三遍，比通过率、平均输出长度、平均耗时、平均成本。

第三行，处理差异：通过率掉了的用例逐条看，是 prompt 要调，还是新行为其实更好、要更新期望结果。

第四行，灰度：先切百分之五的流量，看一周的线上指标，再切一半，再全量。

第五行，回滚：配置里保留旧 ID，一个开关就能切回去。

第六行，时间：停用日期前至少一个月完成全量。

就这一页。它让「升级」从一个人的一时兴起，变成一件有步骤、有退路的事。

---

## 动手

### 写你的升级计划

拿你项目里一个用到模型的服务，写这样一页：现状、回归、处理差异、灰度、回滚、时间。

再加一段档位选择：如果这个服务里有一步很简单，比如意图分类，写一句你会不会给它换小一档，要跑什么评估来确认。

看到什么算做对？计划里有具体的模型 ID 而不是别名；有回归和回滚；有一个具体的时间点。

---

## 常见错误

### 这里很多人会卡住

第一个，生产用会自动跟着走的别名。现在新模型的 ID 本身就是固定版本，会跟着变的是少数老型号的别名，还有 Claude Code 里 sonnet 这种简称。用了它们，版本悄悄变了，没人知道。

第二个，选档位只看「谁最强」。要先看硬约束，再用评估选最便宜的达标者。

第三个，等到停用前一周才升级。来不及回归，只能硬切。

---

## 小结

### 今天带走三句话

选档位三步：硬约束排除，评估挑选，按路由分档。

理由要说全：选了什么、满足哪条约束、其他为什么不行。

升级是发布：锁 ID、跑回归、处理差异、灰度、留回滚、看停用日期。

明天讲域 5 最实在的一块：账单。怎么读 usage，怎么放缓存断点。

---

## 小测

**Q1.** A service must respond within two seconds at the lowest cost that still meets a quality bar. How should the team choose a model tier?

- A. Pick the most capable tier, since quality matters most.
- B. Exclude tiers that miss the latency limit, then run the golden set on the remaining tiers and pick the cheapest that meets the bar.
- C. Pick the cheapest tier without testing.
- D. Choose the tier with the largest context window.

答案：B。解析：先用硬约束（两秒延迟）排除，再用评估在剩下的档位里选质量达标中最便宜的。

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

答案：B。解析：一个应用里可以按任务难度分档。简单的分类交给小档位，用评估确认准确率，最终生成仍用大模型。

---

## 今天配套的官方内容

1. **官方文档 · [Choosing the right model](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Decide whether to upgrade or change models」
   - 为什么看：升级模型当发布来做，这一节可以当检查表。
   - 打开方式：点链接到官网看，免费

### 推荐观看（选看，不看也能完成今天的内容）

- **When to use what model**（Anthropic 官方 YouTube，全长 4:46）
  - 为什么值得看：官方拿 50 份项目报告比三个模型，先定准确率底线，再挑最省的。想看选型真跑起来什么样，就看它。
  - 原视频：<https://www.youtube.com/watch?v=FWtxyIlkIGc>
  - 配套图文课：[When to use what model（Introduction to evals）](https://academy.claude.com/courses/introduction-to-evals/when-to-use-what-model)，官方标注 10 分钟
