# Claude 认证产品线 · 共享真相源

> **本文件是四门 Claude 官方认证备考产品的共享 SoT。** 四门证共用同一条报名链路、同一套考试政策、同一组合规红线——这些**只在这里写一次**。各产品的 `DESIGN.md`（话术）与 `SYLLABUS_OFFICIAL.md`（该门考试的事实）从这里继承，**不要复制粘贴本文件的内容**。
>
> 冲突时以本文件为准。
>
> **一手依据**：Anthropic 官方四份《Exam Guide》，均为 **Version 1.0 · Effective July 2026**。原件与提取文本在 `curriculum/_cert-official-guides/`（整目录 gitignore，Anthropic 版权）。Lightman 从 Partner Academy 下载：CCAR-F 于 2026-07-09，其余三门于 2026-07-10。

---

## 一、四门证一览（CCAO-F / CCDV-F / CCAR-P 取自 2026-12-07 生效的 Exam Guide v1.1，CCAR-F 取自 v1.2）

| | **CCAO-F** | **CCDV-F** | **CCAR-F** | **CCAR-P** |
|---|---|---|---|---|
| 认证全名 | Claude Certified **Associate** – Foundations | Claude Certified **Developer** – Foundations | Claude Certified **Architect** – Foundations | Claude Certified **Architect** – Professional |
| 题量 | **70**（60 计分 + 10 不计分） | **70**（60 计分 + 10 不计分） | 60 | **70**（60 计分 + 10 不计分） |
| 时长 | 120 分钟 | 120 分钟 | 120 分钟 | 120 分钟 |
| 及格线 | 720（100–1000 量表分） | 同 | 同 | 同 |
| **考试费** | **$99 USD** | **$125 USD** | **$125 USD** | **$175 USD** |
| 有效期 | 12 个月 | 12 个月 | 12 个月 | 12 个月 |
| 场景结构 | — | — | **6 个场景抽 4 个** | — |
| Domain 数 | **6** | **8** | **5** | 7 |
| 前置要求 | **无**（建议有工作中用 Claude 的经验；v1.1 已删去"不需要任何软件开发或 API 经验"原话） | **无** | 考纲未提 prerequisite 一词（据 v1.0，v1.2 未复核） | **无**（Foundations 推荐但不要求，其范围被当作已知前提） |
| 官方样题 | 3 道 illustrative items | 3 道 | **12 道带解析**（注明取自 practice test；据 v1.0，v1.2 未复核） | 3 道 |

**四门互不设前置。** Professional **不要求**先持有 Foundations——这条对我们的产品阶梯设计影响很大：不能宣传"必须先考 F 才能考 P"。但 CCAR-P v1.1 写明 Foundations 的范围是已知前提，可以如实说"官方建议先掌握 Foundations 的内容"。

**只有 CCAR-F 有场景抽题结构**（"4 scenarios drawn from a bank of 6"），也只有它给了 12 道带解析样题并注明来自官方 practice test。另外三门的样题明确标注 "**not drawn from the live item bank**"。

**题量陷阱**：v1.1 起 CCAO-F、CCDV-F、CCAR-P 都是 70 题（60 计分 + 10 不计分且不标明），只有 CCAR-F 仍是 60 题。旧资料里的 53 题（CCDV-F）、63 题（CCAR-P）、CCAO-F 七个域都已过时。

---

## 二、四门共用的考试政策（官方，逐条在四份考纲中一致）

- **计分**：criterion-referenced（跟固定标准比，不跟其他考生比）。720 这个 cut score 来自正式的 standard-setting 研究。**720 是 100–1000 的量表分（scaled score），不是百分比、不等于答对 72%。**
- **成绩单**：通过/不通过 + 量表分，附**各 domain 的答对百分比**。domain 分段**只用于诊断，不参与判定通过与否**——通过只看总量表分。**不要写"每个域都要过线"。**
- **题型**：情景式选择题，单选与多选混合，**每题会标明该选几个**。
- **交付**：Pearson VUE，线上监考（OnVUE）或线下考场。闭卷、全程监考。
- **重考**：第 1 次失败后等 14 天、第 2 次后 30 天、第 3 次后 90 天；滚动 12 个月内同一门最多 4 次；**每次都要重新付费**。限制按单门计——这门没过不影响报另一门。
- **改期/取消**：线上监考（OnVUE）最晚考前 **1 小时**，考场最晚考前 **48 小时**；晚于这个时间改动 = 考试费作废。改期保留原价（含折扣）；取消后 Pearson 结账的款 7–10 个工作日自动退回。缺考、超过迟到窗口同样作废且须重新报名。（v1.1 写法；旧版写的是考前 24 小时）
- **证件**：政府签发、未过期的带照片证件，姓名须与报名**完全一致**。约考前在 Partner Academy 的 exam profile 里自己改一次（确认后锁定，之后再改走 `certifications-support@anthropic.com`）；考场考试的改名一天同步一次，至少提前 24 小时改。
- **特殊便利（Accommodations）**：须由 Pearson VUE **事先批准**，批准前不要约考。
- **NDA**：开考前须接受保密协议。考题、选项、场景均为 Anthropic 机密财产。不接受则终止考试且不退费。作弊或泄题 → 成绩作废 + 吊销证书 + 禁考。
- **续证**：有效期 12 个月。到期前复习变更点 + 在 Partner Academy 完成一次**免费、非监考**的评估即可续期，**不收费**。**一旦过期，须全价重考**。考纲重大变更时，Anthropic 可要求持证人重考而非走续证评估。
- **申诉**：收到通知起 14 天内（对成绩的异议自考试日起 14 天内）向 Pearson VUE 提出。**standard-setting 结果与单题内容不可申诉。**

---

## 三、🚨 报名链路铁律（四门通用，写任何对外内容前必读）

事实链（经 Lightman 核实 + 四份考纲 §10/§11 佐证）：

1. **Anthropic Partner Academy 不对个人开放自助注册。** 必须由已加入 Claude Partner Network（CPN）的伙伴在后台为你开通账号，你才进得去、才报得了名。**这道准入墙是真的，是我们全部四个产品最硬的价值。**
2. **匠人不能代发、代购考试名额。** 账号开通后，**学员本人**在 Partner Academy 上自行注册考试并**自行结账支付官方考试费**（结账价反映所属 partner tier 的折扣），再建 Pearson VUE 账号约考。
3. **考试费不含在任何一个包的包价里。**

### 3.1 🚨 报名必须用「已登记公司域名」的邮箱 — 个人邮箱注册不了

**2026-07-26 核实**，官方 Partner FAQ（`anthropic-partners.skilljar.com/page/faq-certifications`）原文：

> "Certification is available to people at Claude Partner Network organizations. **Registration requires a partner email address on a recognized company domain — personal email addresses will not work.**"
>
> "Certification is currently available only to organizations in the Claude Partner Network."（Customers / non-partners 不能考）

**这条把准入墙的性质讲得比第 1 点更准**：墙不是"要有人给你开账号"，而是**"你的邮箱域名必须挂在某个 CPN 组织的 partner record 上"**。推论三条，全部影响交付与话术：

- **@gmail / @qq / @163 / @outlook 一律注册不了。** 学员卡在这一步是必然事件，不是个例——P0"打通报名"环节必须把这件事讲在最前面。
- **域名挂靠不是即时的**：官方写明域名未登记时要联系 partner support，**处理需 7–10 天**。⚠️ 这直接决定产品排期——**开售到能约考之间存在 7–10 天的硬延迟**，任何"报名即可约考"的话术都是错的。首期务必把这个前置时间写进 P0 与销售话术。
- **学员自己公司若已是 CPN 成员**，用本公司邮箱即可，不需要经匠人。

#### 决策：走匠人通道的学员发 **@jiangren.com.au** 邮箱（2026-07-26 Lightman 定案）

链路固定为：报名 → 匠人开一个 `@jiangren.com.au` 邮箱给学员 → 学员用该邮箱在 Partner Academy 自助注册、自行结账、自行约考。

**这条决策把 7–10 天的等待从「每个学员」变成「一次性」**：`jiangren.com.au` 只需在匠人 partner record 上登记一次，之后所有学员共用同一个已登记域名，不再逐人排队。⚠️ 但**前提是该域名确实已挂在匠人的 partner record 上**——尚未核实，**首期开售前必须先确认；若未登记，这 7–10 天要提前预留，不能压到开售后**。

**🚨 由此产生的三件事，做产品和话术时必须一起考虑：**

1. **🔴 邮箱不能在结课后就回收 —— 回收 = 学员一年后必须全价重考。** 证书有效期 12 个月，续证要**回到 Partner Academy 完成一次免费非监考评估**（见第二节）。登录靠的就是这个邮箱。结课即停用邮箱，等于亲手把学员的免费续证通道掐断，一年后他只能全价重考。**因此 `@jiangren.com.au` 学员邮箱至少要留到证书到期后完成续证为止（≥13 个月）**，这是一条成本承诺，须在定价时算进去。
2. **每个学员一个邮箱 = 每个学员一份邮箱席位成本**，随招生规模线性增长。定价前先确认单价与是否有低成本的别名/转发方案（转发是否满足 Anthropic 的"partner email address"校验 **⚠️ 未验证**，不要假设可行）。
3. **合规与身份边界**：拿着 `@jiangren.com.au` 邮箱的学员在 Anthropic 侧会呈现为"匠人的人"。**证书归属个人不归公司**（见第四节），但对外话术仍须避免让人以为学员因此成为匠人员工或匠人可代持其证书。

**折扣按 tier 自动生效**：Select / Preferred / Global Premier 五折，Global Premier 在 2026-08-31 前 100% 免考试费。匠人目前是 **Registered 级**（见第四节）——**Registered 不在折扣名单里，学员大概率付全价**。销售私聊讲折扣时不要暗示匠人渠道更便宜。
- **折扣按 tier 自动生效**：Select / Preferred / Global Premier 五折，Global Premier 在 2026-08-31 前 100% 免考试费。匠人目前是 **Registered 级**（见第四节）——**Registered 不在折扣名单里，学员大概率付全价**。销售私聊讲折扣时不要暗示匠人渠道更便宜。

用词红线（四门全部适用）：

| ❌ 禁止出现 | ✅ 正确说法 |
|---|---|
| 含 1 个官方考试名额 | 为你开通 Anthropic Partner Academy 账号（个人无法自行注册） |
| 帮你拿到 / 协助申请考试名额 | 打通报名准入，并全程陪你走完注册 → 约考 → 考场 |
| 名额已激活 / 你的考试名额 | 你的 Partner Academy 账号 / 你的报名资格 |
| （对考试费只字不提） | 考试费按官方标准，在 Partner Academy 结账时由你直接支付 |

**关于考试费金额**：对外内容**不写具体数字**（与"对外不露价"口径一致），但**必须让学员知道这笔钱存在且需另付**。销售私聊阶段再讲金额与 partner tier 折扣。

---

## 四、🚨 其它共用红线

- **Partner 身份**：匠人在 CPN 目前是 **Registered 级**（on-ramp，不算正式 partner）。对外**禁止**自称"官方 Claude Partner"、禁止使用 Partner badge / brand assets。✅ 允许："匠人已注册加入 Claude Partner Network""通过 CPN 合规通道为学员开通报名资格"。升 Select 拿到 badge 后话术方可升级。
- **绝不**承诺"保过/稳过/必过/包通过"。四份考纲自己就写着 "**Anthropic does not guarantee that any particular resource ensures a passing result**"——这句话是我们这条红线的官方背书，也可以在诚实营销时引用。
- **官方样题口径（2026-07-11 Lightman 改判，2026-07-12 同步至此）**：官方考纲样题**按 346 门 dump 的同等方式原文入库**当题库用（考证匠既有惯例）。执行约定：入库样题 `source` 字段一律标 `official-exam-guide-sample`（与原创题 `jr-original` 区分，便于日后一键审计/清理）。⚠️ 风险已向 Lightman 完整陈述并被明确覆盖（Anthropic 版权材料 + NDA + 正在申请升级的 partner 关系），决策记录与理由链见 `docs/prd/CLAUDE_CERT_C_SIDE_PRD.md` §5.4（以该 PRD 为准）。**仍然禁止**：把样题原文放进对外免费展示的营销物料。
- **事实 vs 表达**：数字、权重、政策属于事实，不受版权保护，可自由使用。task statement 原文、场景描述、题干属于表达，受保护，**必须用我们自己的话重写**。
- **认证归属个人**：Anthropic 原话 "Certifications belong to individual people, not firms"。同一来源确认 "more than 10,000 consultants have earned a Claude certification"。但 **Services Partner Directory 收录的是公司（firms）不是个人**——不可写成"持证即可进入 Directory 被企业买家找到"。
- **禁止模版化 AI 味文案**（"在当今快速发展的""深入探讨""无论你是初学者还是"）。写人话。

---

## 五、产品阶梯与目录

| 产品目录 | 对应考试 | 官方目标受众（考纲原文归纳） |
|---|---|---|
| `ccao-f-cert-pack/` | CCAO-F | 把 Claude 当生产力工具、会搭 Claude Projects 的业务人：运营、市场、项目管理、教育、传播、通用知识工作者。**技术水平有限到中等，不需要开发或 API 经验。** |
| `ccdv-f-cert-pack/` | CCDV-F | 动手写代码、交付 Claude 应用的工程师。1–5 年软件工程经验 + 至少 6 个月 Claude 实战，Python 和/或 TypeScript，熟 REST API 与 CLI。 |
| `cca-f-cert-pack/` | CCAR-F | 用 Claude 搭生产级应用的解决方案架构师，6 个月以上 Claude / Agent SDK / Claude Code / MCP 实战。⚠️ 目录名沿用旧的 `cca-f`，是历史遗留（当时误以为考试代码是 CCA-F）。**线上 URL 已冻结，不改目录名**；正文用 CCAR-F。 |
| `ccar-p-cert-pack/` | CCAR-P | 中高级技术专家：解决方案架构师、AI/ML 工程师、技术负责人、资深软件工程师。3+ 年系统架构经验，做端到端交付、对接干系人、负责安全合规与治理。 |

**阶梯不是强制的**（四门互不设前置），但按受众自然排序是 CCAO-F → CCDV-F / CCAR-F → CCAR-P。

**中文站的市场判断**：CCAO-F 是唯一面向非技术人群的一门，考试费最低（$99），官方明说不需要开发经验——它和匠人「全球华人学习 AI 第一站」的定位最贴，TAM 也最大。CCAR-P 单价最高（$175）且受众最窄。

---

## 六、各产品的事实真相源

每门考试自己的 blueprint、domain 权重、目标受众、备考建议，写在各自的 `SYLLABUS_OFFICIAL.md`：

- `ccao-f-cert-pack/SYLLABUS_OFFICIAL.md`
- `ccdv-f-cert-pack/SYLLABUS_OFFICIAL.md`
- `cca-f-cert-pack/SYLLABUS_OFFICIAL.md`（CCAR-F）
- `ccar-p-cert-pack/SYLLABUS_OFFICIAL.md`

各产品的 `DESIGN.md` 只管**对外怎么说**，不重复本文件的政策与红线。
