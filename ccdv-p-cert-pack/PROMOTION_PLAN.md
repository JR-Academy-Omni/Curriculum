# Claude 官方开发者 Professional 认证（CCDV-P）· 考试直通包 — 推广方案 PROMOTION_PLAN.md

> 单一真相文档。推广的排期、责任、渠道、数据都在这里。
> **话术 / 卖点 / 合规口径不在本文件** —— 见 [`./DESIGN.md`](./DESIGN.md) + [`../CLAUDE_CERT_FAMILY.md`](../CLAUDE_CERT_FAMILY.md)。本文件只管**谁、什么时候、用哪个 skill、做什么**。
> **🎯 目标用户画像见 [`./PERSONAS.md`](./PERSONAS.md)**（init 骨架，ground truth 弱）。§3 渠道矩阵是按受众类型的经验推断，不是 persona 反推。

---

## 0. Meta

| Field | Value |
|-------|-------|
| Course Slug | `ccdv-p-cert-pack` |
| Course 中文名 | Claude 认证开发者 Professional · 考试直通包 |
| Course Type | Type 8 · 认证课 |
| 类型识别理由 | 核心价值 = CPN 报名准入 + 系统备考。官方考试费与 CCAR-P 并列最高、受众窄（负责线上 Claude 系统的资深工程师、平台工程师、SRE）。不打爆款，走搜索长尾 + 技术长文 + 1v1。 |
| **🚧 上线前置条件** | ① owner 定包价和账户管理费（未定）② 课程内容同步到生产（未做）③ 考证匠 CCDV-P 章节与学习计划上线（代码已在 main，未部署）。**三项完成前不启动任何带报名入口的推广。** |
| Launch Date | ⚠️ 待定 |
| Target Enrollment | ⚠️ 待定 |
| Status | `planning` |
| Created | 2026-12-15 |
| Related Docs | [DESIGN.md](./DESIGN.md) / [SYLLABUS_OFFICIAL.md](./SYLLABUS_OFFICIAL.md) / [PERSONAS.md](./PERSONAS.md) / [../CLAUDE_CERT_FAMILY.md](../CLAUDE_CERT_FAMILY.md) |

---

## 1. 课程定位摘要

**一句话**（DESIGN.md）：Foundations 考你能不能把 Claude 应用做出来，Professional 考它上线之后归你管。

**目标人群**：
- P1 — 负责线上 Claude 服务的资深 / staff 工程师（核心）
- P2 — 平台工程师 / SRE，LLM 系统划到自己名下
- P3 — 已考或在考 CCDV-F、想接着升 P 的人
- ❌ 不适合：没在生产跑过 Claude 应用的人（→ CCDV-F）；不写代码的人（→ CCAO-F）

**主推内容角度**（按可信度排序，全部可用官方考纲核对）：
1. 考纲拆解：8 个域、25 个考点、权重 17/20/12/10/12/8/11/10，域 2 最重。
2. F 与 P 的差别：一张对照表。
3. 单个考点的工程短文：「429、529、截断、拒绝，哪个该重试」「缓存命中率为什么突然归零」「评审模型的位置偏差」「三样凑齐就要拆掉一样」。每篇一个可核对的技术点，结尾指向考证匠 CCDV-P 证书页。
4. 报名流程实录：Partner Academy → Pearson。

**不能用的角度**：通过率、学员人数、薪资涨幅（没有数据）；「保过」；官方样题原文。

---

## 2. 时间轴（相对开售日 D0，D0 待定）

| 阶段 | 时间 | 任务 | Skill | 责任人 | 优先级 |
|---|---|---|---|---|---|
| 前置 | D0 之前 | owner 定价；内容同步生产；考证匠页面与学习计划部署并回读 | — | owner / 工程 | P0 |
| 预热 | T-14 → T-1 | 考证匠 CCDV-P 证书页、学习计划页收录情况检查（Search Console）| `/seo-optimizer` | SEO | P0 |
| 预热 | T-14 → T-1 | 2 篇工程短文（角度 3），公众号 + 官网 | `/blog-longform-writer` + `/wechat-article-quality` | 内容 | P1 |
| 预热 | T-7 | 课程专属销售页 | `/course-custom-landing` | 内容 | P1 |
| 开售 | D0 → D+14 | F 与 P 对照长文；LinkedIn 技术帖 2 条 | `/blog-longform-writer` / `linkedin-post` | 内容 | P1 |
| 开售 | D0 → D+30 | 对 CCDV-F 学员和咨询过 CCAR-P 的人做 1v1 跟进 | `/eoi-followup` | 顾问 | P0 |
| 长尾 | D+30 起 | 每月 1 篇工程短文；按 Search Console 查询词补内容 | `/seo-optimizer` | SEO / 内容 | P2 |
| 复盘 | D+30 | 用真实咨询记录刷新 PERSONAS | `/target-user-persona-mapper refresh` | 运营 | P0 |

小红书不作为主渠道：受众是在职资深工程师，话题偏深。如要做，只做「报名流程」「F 与 P 差在哪」两类，先过 `/xhs-topic-picker`。

---

## 3. 渠道矩阵（经验推断，⚠️ 待真实数据替换）

| 渠道 | 作用 | 内容形态 | 备注 |
|---|---|---|---|
| 搜索（考证匠证书页、学习计划页、官网文章）| 主渠道 | 考纲拆解、对照表、考点短文 | 搜索意图明确：「CCDV-P 考什么」「CCDV-P 报名」 |
| 公众号 | 承接与信任 | 工程短文 | 每篇一个技术点 |
| LinkedIn | 触达在职工程师 | 短帖 + 链接 | 英文站受众另议 |
| 1v1（已有学员与咨询者）| 转化 | 对话 | CCDV-F 学员是最近的一批人 |

---

## 4. 数据与复盘

开售后每周记录：证书页与学习计划页的曝光和点击（Search Console）、咨询数、成交数、每个咨询的来源和原话。目标值待 owner 定价和定开售日后再填，不预设。

---

## 5. 风险

| 风险 | 应对 |
|---|---|
| 未定价就被引流到报名入口 | 前置条件未满足前，所有内容只导向考证匠证书页和学习计划页 |
| 官方考纲改版 | 先改 `SYLLABUS_OFFICIAL.md`，再改大纲与正文，推广内容同步核对 |
| 对外内容出现保过、通过率、官方样题原文 | 发布前按 `CLAUDE_CERT_FAMILY.md` 红线逐条核对 |
