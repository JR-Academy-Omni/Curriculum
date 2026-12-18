# Claude 官方免费资源目录

五门 Claude 认证 30 天课共用的官方资源清单：有什么、在哪、能怎么用。考试政策和合规红线看 [CLAUDE_CERT_FAMILY.md](./CLAUDE_CERT_FAMILY.md)。核对日期 2026-12-19。

## 一、先看结论

| 类别 | 能怎么用 | 有多少 | 举两个 |
|---|---|---|---|
| ① 开源许可 | 下载放进课程，带许可证和来源 | 8 个仓库，已下载 31 份学习文件 | claude-cookbooks（MIT）、anthropics/skills（Apache-2.0） |
| ② YouTube 官方视频 | 用 YouTube 播放器嵌入，不下载 | 167 个视频，用了 53 个 | Claude Code 101、Building more effective AI agents |
| ③ 只放链接 | 链接加一句话说明，不下载、不抄原文 | 30 门 Academy 课、4 个仓库、课里另外用到的 86 个页面 | Claude 101、Claude Code 文档 |

每天用了哪几项，看各门课 `thirty-days/day-XX.md` 最后的「今天配套的官方内容」。

### 收费课里放视频，要先过这一关

YouTube 允许嵌入，但[开发者政策](https://developers.google.com/youtube/terms/developer-policies)另有一条：不得向用户收费才让看嵌入的视频（原文：“must not charge users to watch content in an embedded YouTube player”）。这五门课是收费课，所以：

- 付费墙后面的页面，放“去 YouTube 看”的原视频链接，这样最稳。
- 要嵌播放器，就放在不付费也能打开的页面。
- 不遮挡播放器，不去掉 YouTube 标志，不下载、不转存视频。

课文里两种地址都写了。正式接到网页前，由 owner 定用哪种。

## 二、授权依据

| 来源 | 原文要点 | 出处 | 归类 |
|---|---|---|---|
| Claude Academy | “we don’t offer content licensing or provide courses to host internally. You’re welcome to link to Claude Academy courses from your own site or learning platform instead.” | [Academy FAQ](https://academy.claude.com/help/faq) | ③ |
| Academy 的 10 门 AI Fluency 类课程 | 页面标明 CC BY-NC-SA 4.0，禁止商业用途；我们的课收费 | 各课程页 | ③ |
| YouTube | “You may also show YouTube videos through the embeddable YouTube player”；不得下载 | [YouTube 条款](https://www.youtube.com/t/terms) | ② |
| Claude 文档、官网文章、帮助和隐私中心 | 没有给出转载许可；条款写明保留全部权利，也不许抓取 | [Consumer Terms](https://www.anthropic.com/legal/consumer-terms) | ③ |
| 考试指南和官方样题 | Anthropic 版权材料，本目录一律只给链接 | [CLAUDE_CERT_FAMILY.md](./CLAUDE_CERT_FAMILY.md) | ③ |

### GitHub 仓库

| 仓库 | 许可证 | 归类 | 说明 |
|---|---|---|---|
| [claude-cookbooks](https://github.com/anthropics/claude-cookbooks) | MIT，© 2023 Anthropic | ① | 已下载；旧名 anthropic-cookbook 会跳到这里。`misc/data` 里有第三方 PDF，不要下载 |
| [claude-agent-sdk-python](https://github.com/anthropics/claude-agent-sdk-python) | MIT，© 2025 Anthropic, PBC | ① | 已下载 |
| [claude-code-action](https://github.com/anthropics/claude-code-action) | MIT | ① | 已下载 |
| [skills](https://github.com/anthropics/skills) | 已下载的 3 个 skill 都自带 Apache-2.0 许可证 | ① | 根目录没有总许可证，逐个 skill 看；没有 Apache 许可证的不要下载 |
| [claude-code-security-review](https://github.com/anthropics/claude-code-security-review) | MIT | ① | 没下载 |
| [claude-quickstarts](https://github.com/anthropics/claude-quickstarts) | MIT | ① | 没下载 |
| [claude-plugins-official](https://github.com/anthropics/claude-plugins-official) | Apache-2.0 | ① | 没下载；收录的第三方插件要另看各自许可证 |
| [anthropic-sdk-python](https://github.com/anthropics/anthropic-sdk-python) | Apache-2.0 | ① | 没下载 |
| [courses](https://github.com/anthropics/courses) | CC BY-NC 4.0，禁止商业用途 | ③ | 已归档 |
| [prompt-eng-interactive-tutorial](https://github.com/anthropics/prompt-eng-interactive-tutorial) | 没有许可证 | ③ | 没许可证就是不许转载 |
| [claude-code](https://github.com/anthropics/claude-code) | “All rights reserved”，按商业条款 | ③ | |
| [claude-agent-sdk-demos](https://github.com/anthropics/claude-agent-sdk-demos) | README 写 MIT，没有许可证文件 | ③ | 拿不准，按③处理 |

## 三、①类：已下载的文件

放在各门课的 `official/<来源>/`，内容没有改动，旁边有许可证全文和 `SOURCE.md`（写明原文件地址和下载时的提交）。代码运行要的小文件也一起放了，没列在下面。

| 文件 | 来源 | 许可证 | 用在哪门 |
|---|---|---|---|
| `capabilities/contextual-embeddings/guide.ipynb` | claude-cookbooks | MIT | CCDV-P、CCAR-P |
| `managed_agents/CMA_agent_security_review.ipynb` | claude-cookbooks | MIT | CCDV-P、CCAR-P |
| `managed_agents/CMA_gate_human_in_the_loop.ipynb` | claude-cookbooks | MIT | CCAR-F、CCDV-P、CCAR-P |
| `managed_agents/CMA_operate_in_production.ipynb` | claude-cookbooks | MIT | CCAR-P |
| `managed_agents/CMA_prompt_versioning_and_rollback.ipynb` | claude-cookbooks | MIT | CCDV-P |
| `managed_agents/CMA_verify_with_outcome_grader.ipynb` | claude-cookbooks | MIT | CCDV-P |
| `misc/batch_processing.ipynb` | claude-cookbooks | MIT | CCAR-F、CCDV-F |
| `misc/building_evals.ipynb` | claude-cookbooks | MIT | CCDV-F、CCDV-P、CCAR-P |
| `misc/prompt_caching.ipynb` | claude-cookbooks | MIT | CCDV-F、CCAR-P |
| `misc/using_citations.ipynb` | claude-cookbooks | MIT | CCDV-F |
| `observability/opentelemetry_tracing.ipynb` | claude-cookbooks | MIT | CCDV-P、CCAR-P |
| `observability/usage_cost_api.ipynb` | claude-cookbooks | MIT | CCDV-P、CCAR-P |
| `patterns/agents/basic_workflows.ipynb` | claude-cookbooks | MIT | CCDV-F、CCAR-P |
| `patterns/agents/evaluator_optimizer.ipynb` | claude-cookbooks | MIT | CCAR-F |
| `patterns/agents/orchestrator_workers.ipynb` | claude-cookbooks | MIT | CCAR-F、CCDV-P |
| `patterns/agents/prompts/citations_agent.md` | claude-cookbooks | MIT | CCAR-F |
| `patterns/agents/prompts/research_lead_agent.md` | claude-cookbooks | MIT | CCAR-F |
| `tool_use/automatic-context-compaction.ipynb` | claude-cookbooks | MIT | CCAR-F、CCDV-F、CCAR-P |
| `tool_use/customer_service_agent.ipynb` | claude-cookbooks | MIT | CCAR-F、CCDV-F |
| `tool_use/extracting_structured_json.ipynb` | claude-cookbooks | MIT | CCAR-F、CCDV-F |
| `tool_use/tool_choice.ipynb` | claude-cookbooks | MIT | CCAR-F |
| `examples/hooks.py` | claude-agent-sdk-python | MIT | CCAR-F、CCDV-F |
| `examples/max_budget_usd.py` | claude-agent-sdk-python | MIT | CCDV-P |
| `examples/plugin_example.py` | claude-agent-sdk-python | MIT | CCAR-P |
| `examples/tool_permission_callback.py` | claude-agent-sdk-python | MIT | CCAR-P |
| `skills/discernment-nudge/SKILL.md` | anthropics-skills | Apache-2.0 | CCAO-F |
| `skills/internal-comms/SKILL.md` | anthropics-skills | Apache-2.0 | CCAO-F |
| `skills/skill-creator/SKILL.md` | anthropics-skills | Apache-2.0 | CCAR-F |
| `claude-wif.yml` | claude-code-action | MIT | CCDV-P |
| `claude.yml` | claude-code-action | MIT | CCDV-F |
| `pr-review-comprehensive.yml` | claude-code-action | MIT | CCAR-F |

另外 5 个 cookbook Notebook 许可证允许下载，但文件大，课文直接链到 GitHub。

运行 Notebook 和代码要用自己的 API key，会产生费用；读代码和已保存的输出不花钱。

## 四、②类：YouTube 官方视频

下面 167 个都逐个核对过：上传者是 Anthropic 或 Claude 官方频道，允许嵌入。“能搜到”写“否”的，是官方没公开列出、但放在频道公开播放列表里的视频，官方以后可能调整，上线前再点开看一遍。

嵌入代码（把 `VIDEO_ID` 换掉，`start` 是从第几秒开始）：

```html
<iframe width="560" height="315" src="https://www.youtube-nocookie.com/embed/VIDEO_ID?start=0" title="视频标题" allow="encrypted-media; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
```

### Introduction to evals（@claude）

播放列表：<https://www.youtube.com/playlist?list=PLE4xREkAv7ZY>

| 视频 | 时长 | 视频 ID | 能搜到 | 用在哪门 |
|---|---|---|---|---|
| [When to use what model](https://www.youtube.com/watch?v=FWtxyIlkIGc) | 4:46 | `FWtxyIlkIGc` | 否 | CCDV-F、CCAR-P |
| [Build a minimum viable eval](https://www.youtube.com/watch?v=UiC4gbDGnoU) | 4:44 | `UiC4gbDGnoU` | 否 | CCDV-F、CCDV-P、CCAR-P |
| [Iterate the prompt before you upgrade the model](https://www.youtube.com/watch?v=4czF_ac02ic) | 3:25 | `4czF_ac02ic` | 否 | CCDV-F |
| [Evals in production: CI, batch, and drift](https://www.youtube.com/watch?v=qpSyAg0_lHY) | 3:00 | `qpSyAg0_lHY` | 否 | CCDV-P、CCAR-P |

### Tool use with the Messages API（@claude）

播放列表：<https://www.youtube.com/playlist?list=PLJq-PtGLqOjg>

| 视频 | 时长 | 视频 ID | 能搜到 | 用在哪门 |
|---|---|---|---|---|
| [Creating tools that Claude picks](https://www.youtube.com/watch?v=GqHhQGou3sE) | 3:17 | `GqHhQGou3sE` | 否 | CCAR-F、CCDV-F |
| [Strict tool use: Stop rejecting your own calls](https://www.youtube.com/watch?v=iX5OdlZnmec) | 4:33 | `iX5OdlZnmec` | 否 | CCAR-F |
| [Parallel tool calling: Cut the latency](https://www.youtube.com/watch?v=ZzI3hwXsnPA) | 3:23 | `ZzI3hwXsnPA` | 否 | — |
| [Streaming tool calls: No more frozen spinners](https://www.youtube.com/watch?v=S1LrVAQ96nU) | 3:24 | `S1LrVAQ96nU` | 否 | CCDV-F |
| [Code execution: Claude runs the code it writes](https://www.youtube.com/watch?v=PQ8jjGKfP5o) | 3:26 | `PQ8jjGKfP5o` | 否 | — |
| [Web search: Dynamic filtering and citations](https://www.youtube.com/watch?v=JPDMo4M3kME) | 3:57 | `JPDMo4M3kME` | 否 | — |
| [Cut the cost of tool-heavy workflows](https://www.youtube.com/watch?v=gccCX7-qkvk) | 3:45 | `gccCX7-qkvk` | 否 | CCDV-P |

### Claude Code in Action（@claude）

播放列表：<https://www.youtube.com/playlist?list=PLDM4zut-OsZ0>

| 视频 | 时长 | 视频 ID | 能搜到 | 用在哪门 |
|---|---|---|---|---|
| [Steering Claude Code Through Hours-Long Sessions: Plan Mode, Compact, Rewind, Goals](https://www.youtube.com/watch?v=RWH3Z0ROCVc) | 3:45 | `RWH3Z0ROCVc` | 否 | CCAR-F |
| [Writing a CLAUDE.md That Claude Actually Follows](https://www.youtube.com/watch?v=o9-NIQF9tNw) | 2:40 | `o9-NIQF9tNw` | 否 | CCAR-F |
| [Build a Verification Skill So Claude Checks Its Own Work](https://www.youtube.com/watch?v=rJOmCMeYTuo) | 1:48 | `rJOmCMeYTuo` | 否 | — |
| [Claude Code Permission Modes: When to Run Hands-Off with Auto Mode](https://www.youtube.com/watch?v=IS6larFJBK8) | 2:41 | `IS6larFJBK8` | 否 | CCDV-F |
| [Claude Code Hooks: Turn "Usually Follows" Into "Cannot Skip"](https://www.youtube.com/watch?v=1m0huCacWPs) | 3:24 | `1m0huCacWPs` | 否 | CCAR-F |
| [Automate Claude Code with Routines and Headless Mode](https://www.youtube.com/watch?v=7u366zBuUTM) | 3:08 | `7u366zBuUTM` | 否 | CCDV-F |
| [Claude Code on Every Pull Request: Code Review and the GitHub Action](https://www.youtube.com/watch?v=nVGcWczH8fk) | 3:16 | `nVGcWczH8fk` | 否 | CCAR-F |
| [How to Trust a Claude Code Run You Did Not Watch](https://www.youtube.com/watch?v=sXonYL7kAoc) | 2:15 | `sXonYL7kAoc` | 否 | — |
| [Claude Code Plugins: Package a Setup and Ship It to Your Team](https://www.youtube.com/watch?v=DJNaTOFIQPs) | 3:09 | `DJNaTOFIQPs` | 否 | CCDV-F |

### Claude Code 101（@claude）

播放列表：<https://www.youtube.com/playlist?list=PLmWCw1CzcFilebjK89WLb5cAvM8K0cLB3>

| 视频 | 时长 | 视频 ID | 能搜到 | 用在哪门 |
|---|---|---|---|---|
| [What is Claude Code?](https://www.youtube.com/watch?v=fl1DSmwQKKY) | 2:55 | `fl1DSmwQKKY` | 是 | — |
| [Installing Claude Code](https://www.youtube.com/watch?v=0kILa02vKuI) | 3:01 | `0kILa02vKuI` | 是 | — |
| [How Claude Code Works](https://www.youtube.com/watch?v=6bs5b4FltCU) | 2:50 | `6bs5b4FltCU` | 是 | CCAR-F、CCAR-P |
| [Your first Claude Code prompt](https://www.youtube.com/watch?v=gbetp6D7J_Q) | 2:27 | `gbetp6D7J_Q` | 是 | — |
| [The CLAUDE.md file](https://www.youtube.com/watch?v=O0FGCxkHM-U) | 3:01 | `O0FGCxkHM-U` | 是 | CCDV-F |
| [The Explore → Plan → Code → Commit workflow in Claude Code](https://www.youtube.com/watch?v=xJQuF02NAK8) | 3:11 | `xJQuF02NAK8` | 是 | CCAR-F |
| [Context Management in Claude Code](https://www.youtube.com/watch?v=eW3oTyfeWZ0) | 3:30 | `eW3oTyfeWZ0` | 是 | CCAR-F |
| [MCP in Claude Code](https://www.youtube.com/watch?v=kkBFmwkDzdo) | 3:37 | `kkBFmwkDzdo` | 是 | CCAR-F |
| [Hooks in Claude Code](https://www.youtube.com/watch?v=IkaPHiMDazM) | 3:21 | `IkaPHiMDazM` | 是 | CCDV-F |

### Agent Skills（@claude）

播放列表：<https://www.youtube.com/playlist?list=PLmWCw1CzcFim_hkruZSlABOUOAAQ5JMyo>

| 视频 | 时长 | 视频 ID | 能搜到 | 用在哪门 |
|---|---|---|---|---|
| [What are skills?](https://www.youtube.com/watch?v=bjdBVZa66oU) | 2:54 | `bjdBVZa66oU` | 是 | CCAO-F |
| [Troubleshooting skills](https://www.youtube.com/watch?v=YBa1cwaG7is) | 3:37 | `YBa1cwaG7is` | 否 | CCAO-F |
| [Sharing skills](https://www.youtube.com/watch?v=OCBi3eScNLk) | 3:53 | `OCBi3eScNLk` | 否 | — |
| [How skills compare to other Claude Code features](https://www.youtube.com/watch?v=IgNN4v0BJdU) | 3:01 | `IgNN4v0BJdU` | 否 | CCAR-F、CCDV-F |
| [Configuration and multi-file skills](https://www.youtube.com/watch?v=98KaK_rn5rQ) | 4:04 | `98KaK_rn5rQ` | 否 | — |
| [Creating your first skill](https://www.youtube.com/watch?v=Wx6_vjFFyHM) | 3:47 | `Wx6_vjFFyHM` | 否 | — |

### Building with Claude（@claude）

播放列表：<https://www.youtube.com/playlist?list=PLMJIStFoD_1c>

| 视频 | 时长 | 视频 ID | 能搜到 | 用在哪门 |
|---|---|---|---|---|
| [Hill climbing with Claude Code](https://www.youtube.com/watch?v=rjI-Xieb9v8) | 5:58 | `rjI-Xieb9v8` | 是 | CCDV-P、CCAR-P |
| [Claude Code Review, explained](https://www.youtube.com/watch?v=ghg9q7ptPtg) | 6:57 | `ghg9q7ptPtg` | 是 | CCAR-F |
| [Fable 5.2 or Opus? When to use each model in Claude Code](https://www.youtube.com/watch?v=C33hJGt-ySg) | 3:28 | `C33hJGt-ySg` | 是 | — |
| [Coding on the go with Claude Code](https://www.youtube.com/watch?v=-OH1y7CjIew) | 4:02 | `-OH1y7CjIew` | 是 | — |
| [Getting started with Claude Code Projects](https://www.youtube.com/watch?v=omihvjf0A2k) | 4:33 | `omihvjf0A2k` | 是 | — |
| [Mods in Claude Code: change how Claude Code works](https://www.youtube.com/watch?v=yUuFvL1lK4k) | 3:21 | `yUuFvL1lK4k` | 是 | — |
| [Building verification loops in Claude Code](https://www.youtube.com/watch?v=mQZB0l-rhxE) | 3:08 | `mQZB0l-rhxE` | 是 | CCAR-F |
| [Using Claude Opus 5.5 as your daily driver](https://www.youtube.com/watch?v=jKRl_CSVxyI) | 3:33 | `jKRl_CSVxyI` | 是 | — |
| [Which Claude model should you use?](https://www.youtube.com/watch?v=71-8fJIGi34) | 3:45 | `71-8fJIGi34` | 是 | CCAO-F |
| [Projects are now a conversation with Claude](https://www.youtube.com/watch?v=5qt_aGyAsKk) | 1:23 | `5qt_aGyAsKk` | 是 | CCAO-F |
| [How auto mode works with Claude Code](https://www.youtube.com/watch?v=b8SV4U6fEIc) | 5:42 | `b8SV4U6fEIc` | 是 | CCDV-P、CCAR-P |

### In conversation（@claude）

播放列表：<https://www.youtube.com/playlist?list=PLHfy8mSAC18s>

| 视频 | 时长 | 视频 ID | 能搜到 | 用在哪门 |
|---|---|---|---|---|
| [Migrating the Messages API from Python to Rust](https://www.youtube.com/watch?v=fTWF6Z_CdyA) | 14:00 | `fTWF6Z_CdyA` | 是 | — |
| [Lessons from building agents on the Claude Platform](https://www.youtube.com/watch?v=8Aoq6mJeAXI) | 16:28 | `8Aoq6mJeAXI` | 是 | — |
| [Building the Claude API for the frontier](https://www.youtube.com/watch?v=p2xvJAbF-i4) | 18:29 | `p2xvJAbF-i4` | 是 | — |
| [How the Claude Code team uses Claude Code](https://www.youtube.com/watch?v=S-sYlFiGFv8) | 22:23 | `S-sYlFiGFv8` | 是 | — |
| [Building the future of agentic infrastructure](https://www.youtube.com/watch?v=ksfm6jeTg3Q) | 16:33 | `ksfm6jeTg3Q` | 是 | CCDV-P |
| [The future of work with @Claude](https://www.youtube.com/watch?v=MhfnicQVkgY) | 11:26 | `MhfnicQVkgY` | 是 | — |
| [Reflecting on a year of Claude Code](https://www.youtube.com/watch?v=Hth_tLaC2j8) | 18:07 | `Hth_tLaC2j8` | 是 | CCAR-F |

### How Anthropic uses Claude（@claude）

播放列表：<https://www.youtube.com/playlist?list=PLmWCw1CzcFinE9w1AEkweLcGasG_IRiyW>

| 视频 | 时长 | 视频 ID | 能搜到 | 用在哪门 |
|---|---|---|---|---|
| [How Anthropic uses Claude in GTM Engineering](https://www.youtube.com/watch?v=n4ZxEznNaIY) | 2:23 | `n4ZxEznNaIY` | 是 | — |
| [Claude Cowork for legal teams](https://www.youtube.com/watch?v=EPUg9pmfPk0) | 2:59 | `EPUg9pmfPk0` | 是 | — |
| [Claude Cowork for sales](https://www.youtube.com/watch?v=dDg7vhvtbEE) | 3:32 | `dDg7vhvtbEE` | 是 | — |
| [How Anthropic uses Claude in Product Engineering](https://www.youtube.com/watch?v=ma7oe_5h0ag) | 2:57 | `ma7oe_5h0ag` | 是 | — |
| [How Anthropic uses Claude in Product Management](https://www.youtube.com/watch?v=91AJ0cpgLlQ) | 2:57 | `91AJ0cpgLlQ` | 是 | — |

### Code with Claude 2026 旧金山（@claude）

播放列表：<https://www.youtube.com/playlist?list=PLmWCw1CzcFim2obQ-w3ohbULOfwp5lApR>

| 视频 | 时长 | 视频 ID | 能搜到 | 用在哪门 |
|---|---|---|---|---|
| [Code with Claude 2026: Opening Keynote](https://www.youtube.com/watch?v=GMIWm5y90xA) | 47:29 | `GMIWm5y90xA` | 是 | — |
| [A conversation with Dario Amodei & Daniela Amodei](https://www.youtube.com/watch?v=7xco5Qd2Oo8) | 33:10 | `7xco5Qd2Oo8` | 是 | — |
| [What's new in Claude Code](https://www.youtube.com/watch?v=IMZa42k6L6M) | 24:56 | `IMZa42k6L6M` | 是 | — |
| [Live coding session with Boris Cherny and Jarred Sumner](https://www.youtube.com/watch?v=DlTCu_pNDHE) | 32:00 | `DlTCu_pNDHE` | 是 | — |
| [Caching, harnesses, and advisors: Building on Claude at GitHub scale](https://www.youtube.com/watch?v=y5TmF_6o6xk) | 26:15 | `y5TmF_6o6xk` | 是 | CCAR-P |
| [How to get to production faster with Claude Managed Agents](https://www.youtube.com/watch?v=E9gaQHrw_rg) | 17:25 | `E9gaQHrw_rg` | 是 | — |
| [Building AI-native: Inside the stacks powering Cognition, Gamma, and Harvey](https://www.youtube.com/watch?v=OFDm3T7pVlc) | 28:15 | `OFDm3T7pVlc` | 是 | — |
| [Getting more out of the Claude Platform](https://www.youtube.com/watch?v=7oO37GRhwGk) | 28:15 | `7oO37GRhwGk` | 是 | — |
| [How Datadog built a universal machine tool for Claude Code](https://www.youtube.com/watch?v=EdmuYPBt_EM) | 30:50 | `EdmuYPBt_EM` | 是 | — |
| [The capability curve](https://www.youtube.com/watch?v=tP4MGcJ80Y0) | 15:05 | `tP4MGcJ80Y0` | 是 | — |
| [Architecting for model step-changes: A fireside with Vercel's Guillermo Rauch](https://www.youtube.com/watch?v=bJKdXhnw7NU) | 27:15 | `bJKdXhnw7NU` | 是 | CCDV-P、CCAR-P |
| [Building with Claude Managed Agents and Asana AI teammates](https://www.youtube.com/watch?v=BrpB-h1e--k) | 24:57 | `BrpB-h1e--k` | 是 | — |
| [Running an AI-native engineering org](https://www.youtube.com/watch?v=igO8iyca2_g) | 28:38 | `igO8iyca2_g` | 是 | — |
| [The thinking lever](https://www.youtube.com/watch?v=OXJO4LldSnc) | 24:02 | `OXJO4LldSnc` | 是 | — |
| [Building with Claude on Google Cloud](https://www.youtube.com/watch?v=SqHsS737CeA) | 26:29 | `SqHsS737CeA` | 是 | — |
| [Evaluating and improving Replit Agent at scale](https://www.youtube.com/watch?v=snroDwX1-JU) | 27:42 | `snroDwX1-JU` | 是 | CCDV-P |
| [Giving coding agents their own computers: How Cursor built cloud agents](https://www.youtube.com/watch?v=BbYSGxtsMic) | 14:35 | `BbYSGxtsMic` | 是 | CCDV-P |
| [Memory and dreaming for self-learning agents](https://www.youtube.com/watch?v=RtywqDFBYnQ) | 24:28 | `RtywqDFBYnQ` | 是 | — |
| [The expanding toolkit](https://www.youtube.com/watch?v=KLCuxMDZSDg) | 21:22 | `KLCuxMDZSDg` | 是 | — |

### Code with Claude 2026 伦敦（@claude）

播放列表：<https://www.youtube.com/playlist?list=PLmWCw1CzcFilPJdvw6scjHjbBripZWFps>

| 视频 | 时长 | 视频 ID | 能搜到 | 用在哪门 |
|---|---|---|---|---|
| [Code with Claude London 2026: Opening Keynote](https://www.youtube.com/watch?v=6amLO7I9xdg) | 46:27 | `6amLO7I9xdg` | 是 | — |
| [Beyond the basics with Claude Code](https://www.youtube.com/watch?v=tuY2ChJIx48) | 47:19 | `tuY2ChJIx48` | 是 | — |
| [Running an AI-native engineering org](https://www.youtube.com/watch?v=IA5LWIGqnyM) | 26:38 | `IA5LWIGqnyM` | 是 | CCAR-P |
| [Getting more out of the Claude Platform](https://www.youtube.com/watch?v=QIriO1-vHYw) | 26:41 | `QIriO1-vHYw` | 是 | — |
| [The prompting playbook](https://www.youtube.com/watch?v=G2B0YWuJUgI) | 33:49 | `G2B0YWuJUgI` | 是 | CCAR-P |
| [The capability curve](https://www.youtube.com/watch?v=DNRddIEoH3c) | 26:25 | `DNRddIEoH3c` | 是 | — |
| [Designing with Claude: From prompt to production](https://www.youtube.com/watch?v=Uvl-tRga98g) | 28:00 | `Uvl-tRga98g` | 是 | — |
| [Building with Claude on Google Cloud](https://www.youtube.com/watch?v=l8fxVYIP4HQ) | 24:38 | `l8fxVYIP4HQ` | 是 | — |
| [Building signals that trade themselves](https://www.youtube.com/watch?v=EOg4gY0Yln0) | 20:45 | `EOg4gY0Yln0` | 是 | — |
| [Picking the right model](https://www.youtube.com/watch?v=P0uMXS6emHA) | 31:39 | `P0uMXS6emHA` | 是 | CCAR-P |
| [Memory and dreaming for self learning agents](https://www.youtube.com/watch?v=IGo225tfF2I) | 21:34 | `IGo225tfF2I` | 是 | — |
| [What legal agents inherit from coding agents: Lessons from Legora](https://www.youtube.com/watch?v=nho1YAEPuwA) | 28:43 | `nho1YAEPuwA` | 是 | — |
| [How to get to production faster with Claude Managed Agents](https://www.youtube.com/watch?v=zenIB7XLZxQ) | 29:04 | `zenIB7XLZxQ` | 是 | — |
| [Build a production-ready agent with Claude Managed Agents](https://www.youtube.com/watch?v=jWWsLe4Gh5Y) | 27:23 | `jWWsLe4Gh5Y` | 是 | — |
| [The thinking lever](https://www.youtube.com/watch?v=T7KqH7kYnE4) | 21:17 | `T7KqH7kYnE4` | 是 | CCAR-P |
| [How Lovable vibecodes production software at scale](https://www.youtube.com/watch?v=mhW-XXnDFSU) | 31:10 | `mhW-XXnDFSU` | 是 | — |
| [Building AI-native at enterprise scale: monday.com, Doctolib, and Delivery Hero](https://www.youtube.com/watch?v=XFaeIbL-lvE) | 29:10 | `XFaeIbL-lvE` | 是 | — |
| [From one person to 80: Scaling a hypergrowth engineering org with Claude Code](https://www.youtube.com/watch?v=VueeyKcquoA) | 23:58 | `VueeyKcquoA` | 是 | — |
| [Build a proactive agent workflow with Claude Code](https://www.youtube.com/watch?v=eSP7PLTXNy8) | 22:03 | `eSP7PLTXNy8` | 是 | — |
| [Build AI agents using Claude in Microsoft Foundry](https://www.youtube.com/watch?v=TQd_YQvydVg) | 34:16 | `TQd_YQvydVg` | 是 | — |
| [Coding is no longer the constraint: Scaling devex to teams and agents at Spotify](https://www.youtube.com/watch?v=zFslvuvYifQ) | 27:36 | `zFslvuvYifQ` | 是 | — |
| [AI with Claude on AWS: From code to orchestration](https://www.youtube.com/watch?v=5YHIrTYxM3w) | 19:42 | `5YHIrTYxM3w` | 是 | — |
| [Stop babysitting your agents](https://www.youtube.com/watch?v=wI0ptqCSL0I) | 37:07 | `wI0ptqCSL0I` | 是 | — |
| [What's new in Claude Code](https://www.youtube.com/watch?v=sRvUXLquiRg) | 32:04 | `sRvUXLquiRg` | 是 | — |
| [Ship your first Managed Agent](https://www.youtube.com/watch?v=19HDQ9HppOA) | 37:09 | `19HDQ9HppOA` | 是 | — |
| [Tool, skill, or subagent? Decomposing an agent that outgrew its prompt](https://www.youtube.com/watch?v=mWvtOHlZM-I) | 45:06 | `mWvtOHlZM-I` | 是 | CCDV-P、CCAR-P |
| [Agent Battle: Mine the most diamonds in 45 minutes](https://www.youtube.com/watch?v=dxqX_6ciVQA) | 8:45 | `dxqX_6ciVQA` | 是 | — |
| [Evals for taste: Hill-climbing a slide-generation agent](https://www.youtube.com/watch?v=v9FTCvkV_a0) | 39:16 | `v9FTCvkV_a0` | 是 | — |
| [Agents that remember](https://www.youtube.com/watch?v=geUv4CjPpxI) | 28:42 | `geUv4CjPpxI` | 是 | — |
| [How we Claude Code](https://www.youtube.com/watch?v=IlqJqcl8ONE) | 31:43 | `IlqJqcl8ONE` | 是 | — |
| [Making agentic workflows trustworthy and verifiable with a custom DSL](https://www.youtube.com/watch?v=qOjleN2-50c) | 29:39 | `qOjleN2-50c` | 是 | — |
| [Fighting financial crime with Claude Cowork](https://www.youtube.com/watch?v=tUoO4ucrNc0) | 27:52 | `tUoO4ucrNc0` | 是 | — |
| [Where code meets court: AI at the legal-technical frontier](https://www.youtube.com/watch?v=T8N0MED3IJo) | 32:15 | `T8N0MED3IJo` | 是 | — |
| [How AirOps chases friction to build AI products with Claude](https://www.youtube.com/watch?v=M5uwBawBDpw) | 26:47 | `M5uwBawBDpw` | 是 | — |
| [How Metaview built self-improving prompts for application review](https://www.youtube.com/watch?v=A3rmSUp6Dxg) | 16:46 | `A3rmSUp6Dxg` | 是 | — |
| [Teaching agents to learn from your team](https://www.youtube.com/watch?v=uGroRwlC9y4) | 28:29 | `uGroRwlC9y4` | 是 | — |
| [Building the best agentic analytics harness: Powered by Claude, built with Claude Code](https://www.youtube.com/watch?v=K4-flzsPraE) | 26:46 | `K4-flzsPraE` | 是 | — |

### 其他（@anthropic-ai，含 AI Fluency 整套和 Code w/ Claude 2025）

| 视频 | 时长 | 视频 ID | 能搜到 | 用在哪门 |
|---|---|---|---|---|
| [AI Fluency: Framework & Foundations Course Trailer](https://www.youtube.com/watch?v=-UN9sNqQ0t4) | 1:08 | `-UN9sNqQ0t4` | 是 | — |
| [AI prompt engineering: A deep dive](https://www.youtube.com/watch?v=T9aRN5JkmL8) | 76:42 | `T9aRN5JkmL8` | 是 | — |
| [Building AI agents with Claude in Amazon Bedrock · Code w/ Claude](https://www.youtube.com/watch?v=8gTpgWru0Wg) | 27:16 | `8gTpgWru0Wg` | 是 | — |
| [Building AI agents with Claude in Google Cloud's Vertex AI · Code w/ Claude](https://www.youtube.com/watch?v=TUysIAtxyrQ) | 30:22 | `TUysIAtxyrQ` | 是 | — |
| [Building Blocks for Tomorrow’s AI Agents](https://www.youtube.com/watch?v=oDks2gVHu4k) | 29:06 | `oDks2gVHu4k` | 是 | — |
| [Building headless automation with Claude Code · Code w/ Claude](https://www.youtube.com/watch?v=dRsjO-88nBs) | 20:58 | `dRsjO-88nBs` | 是 | CCAR-F |
| [Building more effective AI agents](https://www.youtube.com/watch?v=uhJJgc-0iTQ) | 18:58 | `uhJJgc-0iTQ` | 是 | CCAR-F、CCDV-F、CCDV-P |
| [Building the future of agents with Claude](https://www.youtube.com/watch?v=XuvKFsktX0Q) | 22:11 | `XuvKFsktX0Q` | 是 | — |
| [Building with MCP and the Claude API](https://www.youtube.com/watch?v=aZLr962R6Ag) | 25:59 | `aZLr962R6Ag` | 是 | CCAR-P |
| [Claude Code best practices · Code w/ Claude](https://www.youtube.com/watch?v=gv0WHhKelSE) | 25:53 | `gv0WHhKelSE` | 是 | — |
| [Claude Code updates: When to use Haiku 4.5, Claude Code on web, and more.](https://www.youtube.com/watch?v=CBneTpXF1CQ) | 5:14 | `CBneTpXF1CQ` | 是 | — |
| [Creating custom Skills with Claude](https://www.youtube.com/watch?v=kS1MJFZWMq4) | 0:47 | `kS1MJFZWMq4` | 是 | — |
| [Designing Claude Code](https://www.youtube.com/watch?v=vLIDHi-1PVU) | 12:03 | `vLIDHi-1PVU` | 是 | — |
| [Evaluate prompts in the Anthropic Console](https://www.youtube.com/watch?v=KIGBsQqZcNA) | 3:20 | `KIGBsQqZcNA` | 是 | — |
| [Getting started with connectors in Claude.ai](https://www.youtube.com/watch?v=_jjSS0qGFbI) | 3:43 | `_jjSS0qGFbI` | 是 | CCAO-F |
| [Introducing Cowork: Claude Code for the rest of your work](https://www.youtube.com/watch?v=UAmKyyZ-b9E) | 1:09 | `UAmKyyZ-b9E` | 是 | — |
| [Lesson 10: A closer look at Diligence · AI Fluency: Framework & Foundations Course](https://www.youtube.com/watch?v=QbLf2zb3oPc) | 6:51 | `QbLf2zb3oPc` | 是 | CCAO-F |
| [Lesson 11: Conclusion · AI Fluency: Framework & Foundations Course](https://www.youtube.com/watch?v=ytEN_iAk09c) | 5:51 | `ytEN_iAk09c` | 是 | — |
| [Lesson 1: Introduction to AI Fluency · AI Fluency: Framework & Foundations Course ·](https://www.youtube.com/watch?v=JpGtOfSgR-c) | 4:22 | `JpGtOfSgR-c` | 是 | — |
| [Lesson 2A: Why do we need AI Fluency? · AI Fluency: Framework & Foundations Course](https://www.youtube.com/watch?v=4szRHy_CT7s) | 6:22 | `4szRHy_CT7s` | 是 | — |
| [Lesson 2B: The 4D Framework · AI Fluency: Framework & Foundations Course](https://www.youtube.com/watch?v=W4Ua6XFfX9w) | 5:20 | `W4Ua6XFfX9w` | 是 | CCAO-F |
| [Lesson 3A: What is generative AI? (Deep Dive) · AI Fluency: Framework & Foundations Course](https://www.youtube.com/watch?v=RyvXxApfHkk) | 6:21 | `RyvXxApfHkk` | 是 | — |
| [Lesson 3B: Capabilities & limitations · AI Fluency: Framework & Foundations Course](https://www.youtube.com/watch?v=W5cga7xipRI) | 7:20 | `W5cga7xipRI` | 是 | CCAO-F |
| [Lesson 4: A closer look at Delegation · AI Fluency: Framework & Foundations Course](https://www.youtube.com/watch?v=EljzyfdYkrc) | 5:49 | `EljzyfdYkrc` | 是 | CCAO-F |
| [Lesson 6: A closer look at Description · AI Fluency: Framework & Foundations Course](https://www.youtube.com/watch?v=DmgujoZ1mmk) | 4:21 | `DmgujoZ1mmk` | 是 | CCAO-F |
| [Lesson 7: Effective prompting techniques (Deep Dive) · AI Fluency: Framework & Foundations Course](https://www.youtube.com/watch?v=2YCaBqP8muw) | 11:54 | `2YCaBqP8muw` | 是 | CCAO-F |
| [Lesson 8: A closer look at Discernment · AI Fluency: Framework & Foundations Course](https://www.youtube.com/watch?v=Y0KidGr9Z2Y) | 5:23 | `Y0KidGr9Z2Y` | 是 | CCAO-F |
| [Let Claude handle work in your browser](https://www.youtube.com/watch?v=rBJnWMD0Pho) | 1:35 | `rBJnWMD0Pho` | 是 | — |
| [MCP 201 · Code w/ Claude](https://www.youtube.com/watch?v=HNzH5Us1Rvg) | 26:31 | `HNzH5Us1Rvg` | 是 | — |
| [Mastering Claude Code in 30 minutes](https://www.youtube.com/watch?v=6eBSHbLKuN0) | 28:07 | `6eBSHbLKuN0` | 是 | — |
| [Prompting 101 · Code w/ Claude](https://www.youtube.com/watch?v=ysPbXH0LpIE) | 24:52 | `ysPbXH0LpIE` | 是 | — |
| [Prompting for Agents · Code w/ Claude](https://www.youtube.com/watch?v=XSZP9GhhuAc) | 29:27 | `XSZP9GhhuAc` | 是 | — |
| [The Model Context Protocol (MCP)](https://www.youtube.com/watch?v=CQywdSdi5iA) | 19:35 | `CQywdSdi5iA` | 是 | — |
| [The different levels of how Claude thinks](https://www.youtube.com/watch?v=rKV5JcALQoQ) | 5:27 | `rKV5JcALQoQ` | 是 | — |
| [The future of agentic coding with Claude Code](https://www.youtube.com/watch?v=iF9iV4xponk) | 20:20 | `iF9iV4xponk` | 是 | — |
| [Tips for building AI agents](https://www.youtube.com/watch?v=LP5OCa20Zpg) | 18:19 | `LP5OCa20Zpg` | 是 | — |
| [Translating Claude’s thoughts into language](https://www.youtube.com/watch?v=j2knrqAzYVY) | 3:16 | `j2knrqAzYVY` | 是 | — |
| [Vibe coding in prod · Code w/ Claude](https://www.youtube.com/watch?v=fHWFF_pnqDk) | 31:17 | `fHWFF_pnqDk` | 是 | — |
| [What is sycophancy in AI models?](https://www.youtube.com/watch?v=nvbq39yVYRk) | 6:08 | `nvbq39yVYRk` | 是 | CCAO-F |
| [Why we built—and donated—the Model Context Protocol (MCP)](https://www.youtube.com/watch?v=PLyCki2K0Lg) | 35:32 | `PLyCki2K0Lg` | 是 | — |
| [Your tools are now interactive in Claude](https://www.youtube.com/watch?v=bluAmTHoEow) | 0:54 | `bluAmTHoEow` | 是 | — |

### 其他（@claude）

| 视频 | 时长 | 视频 ID | 能搜到 | 用在哪门 |
|---|---|---|---|---|
| [DoorDash gave every employee Claude Code](https://www.youtube.com/watch?v=hyqLNX3VExQ) | 25:11 | `hyqLNX3VExQ` | 是 | — |
| [How Ramp engineers work with AI agents at every step](https://www.youtube.com/watch?v=i4odXOmgMLw) | 21:59 | `i4odXOmgMLw` | 是 | — |
| [How Salesforce uses Claude Code](https://www.youtube.com/watch?v=4ZsVR-6YOzs) | 16:17 | `4ZsVR-6YOzs` | 是 | — |
| [How Spotify runs agents across 20M+ lines of code, with Niklas Gustavsson](https://www.youtube.com/watch?v=9DHZLw5653E) | 26:11 | `9DHZLw5653E` | 是 | — |
| [Inside Shopify's AI strategy with CTO Mikhail Parakhin](https://www.youtube.com/watch?v=9GtcbnmldcY) | 12:19 | `9GtcbnmldcY` | 是 | — |
| [Patrick Collison on Claude Code at Stripe](https://www.youtube.com/watch?v=S_lzYIvtEaQ) | 17:50 | `S_lzYIvtEaQ` | 是 | — |
| [The Problem Solvers · Anton Osika at Lovable](https://www.youtube.com/watch?v=rjSvJYrVY2k) | 2:40 | `rjSvJYrVY2k` | 是 | — |
| [The Problem Solvers · Max Junestrand at Legora](https://www.youtube.com/watch?v=bjrmYsFae_g) | 2:43 | `bjrmYsFae_g` | 是 | — |
| [The Problem Solvers · Michael Truell at Cursor](https://www.youtube.com/watch?v=8NVZMRyCrn4) | 2:36 | `8NVZMRyCrn4` | 是 | — |
| [The Problem Solvers: Kay Zhu at Genspark](https://www.youtube.com/watch?v=MyYe6C4NVu0) | 2:07 | `MyYe6C4NVu0` | 是 | — |
| [The Problem Solvers: Michele Catasta at Replit](https://www.youtube.com/watch?v=kUQD5ZElyB4) | 2:29 | `kUQD5ZElyB4` | 是 | — |
| [The Problem Solvers: Scott Wu at Cognition](https://www.youtube.com/watch?v=_kSAptN8TAY) | 2:40 | `_kSAptN8TAY` | 是 | — |

还有 9 个没能核对，课里没用：`lsufr1i6ACY`、`FPPTnI88RR8`、`Jp83_JMK74o`、`OfUn6HjwXhI`、`GJ5jTgcbRHA`、`0vZ_UVLhSQQ`、`BaNXYqcfDyo`、`QTfoYDzqXn0`、`fGKNUvivvnc`。

## 五、③类：Claude Academy 全部课程

[Claude Academy](https://academy.claude.com) 取代了原来的 anthropic.skilljar.com。公开课 30 门，共 525 个课节页，另有 146 篇教程。

- **要登录吗**：看课不用登录。登录免费的 Claude 账号，才会保存进度和徽章。
- **视频放在哪**：页面里的播放器是动态加载的，没查到视频文件放在哪个平台。Claude Code 101、Claude Code in Action、Introduction to evals、Tool use、Agent Skills 和 AI Fluency 的视频，官方 YouTube 上也有，要嵌入就用 YouTube 那份。
- Academy 可能还有不对外公开的课，这里只列公开的。

| 课程 | 课节 | 官方标注时长 | 视频 | 授权 | 用在哪门 |
|---|---|---|---|---|---|
| [AI capabilities and limitations](https://academy.claude.com/courses/ai-capabilities-and-limitations) | 14 | 3.5 小时 | 9 节有 | 只许链接 | CCAO-F |
| [AI Fluency for builders](https://academy.claude.com/courses/ai-fluency-for-builders) | 10 | 16 分钟 | 9 节有 | CC BY-NC-SA 4.0，禁商用 | — |
| [AI Fluency for creative work](https://academy.claude.com/courses/ai-fluency-for-creative-work) | 9 | 15 分钟 | 8 节有 | CC BY-NC-SA 4.0，禁商用 | — |
| [AI Fluency for educators](https://academy.claude.com/courses/ai-fluency-for-educators) | 5 | 17 分钟 | 4 节有 | CC BY-NC-SA 4.0，禁商用 | — |
| [AI Fluency for pK–12 educators](https://academy.claude.com/courses/ai-fluency-for-k-12-educators) | 11 | 1 分钟 | 8 节有 | CC BY-NC-SA 4.0，禁商用 | — |
| [AI Fluency for nonprofits](https://academy.claude.com/courses/ai-fluency-for-nonprofits) | 10 | 16 分钟 | 9 节有 | CC BY-NC-SA 4.0，禁商用 | — |
| [AI Fluency for pK-12 Train the Trainer](https://academy.claude.com/courses/ai-fluency-for-pk-12-train-the-trainer) | 4 | 2 分钟 | 没看到 | CC BY-NC-SA 4.0，禁商用 | — |
| [AI Fluency for Scientists (beta)](https://academy.claude.com/courses/ai-fluency-for-scientists) | 40 | 2 分钟 | 没看到 | 只许链接 | — |
| [AI Fluency for small businesses](https://academy.claude.com/courses/ai-fluency-for-small-businesses) | 9 | 28 分钟 | 8 节有 | CC BY-NC-SA 4.0，禁商用 | — |
| [AI Fluency for students](https://academy.claude.com/courses/ai-fluency-for-students) | 6 | 3 分钟 | 5 节有 | CC BY-NC-SA 4.0，禁商用 | — |
| [AI Fluency: Framework and foundations](https://academy.claude.com/courses/ai-fluency-framework-foundations) | 15 | 4 小时 | 11 节有 | CC BY-NC-SA 4.0，禁商用 | CCAO-F、CCAR-P |
| [The AI-native SDLC playbook](https://academy.claude.com/courses/ai-native-sdlc-playbook) | 14 | 3 分钟 | 没看到 | 只许链接 | CCAR-F、CCDV-P、CCAR-P |
| [Building effective human-agent teams (beta)](https://academy.claude.com/courses/building-effective-human-agent-teams) | 6 | 45 分钟 | 没看到 | 只许链接 | CCAR-P |
| [Building with the Claude API](https://academy.claude.com/courses/building-with-the-claude-api) | 75 | 9 小时 | 没看到 | 只许链接 | CCAR-F、CCDV-F、CCDV-P |
| [Claude 101](https://academy.claude.com/courses/claude-101) | 14 | 2.5 小时 | 5 节有 | 只许链接 | CCAO-F |
| [Claude Code 101](https://academy.claude.com/courses/claude-code-101) | 13 | 1.5 小时 | 11 节有 | 只许链接 | — |
| [Claude Code in action](https://academy.claude.com/courses/claude-code-in-action) | 10 | 6 分钟 | 9 节有 | 只许链接 | CCAR-F |
| [Claude Platform 101](https://academy.claude.com/courses/claude-platform-101) | 14 | 6 分钟 | 12 节有 | 只许链接 | CCDV-F、CCDV-P |
| [Claude with Amazon Bedrock](https://academy.claude.com/courses/claude-with-amazon-bedrock) | 73 | 8 小时 | 没看到 | 只许链接 | — |
| [Claude on Google Cloud](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai) | 75 | 8.5 小时 | 没看到 | 只许链接 | — |
| [Deploying Claude Enterprise with confidence: The five decisions that shape your rollout](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence) | 15 | 2.5 小时 | 没看到 | 只许链接 | CCAO-F、CCAR-P |
| [Introduction to agent skills](https://academy.claude.com/courses/introduction-to-agent-skills) | 6 | 9 分钟 | 6 节有 | 只许链接 | — |
| [Introduction to Claude Cowork](https://academy.claude.com/courses/introduction-to-claude-cowork) | 15 | 2.5 小时 | 6 节有 | 只许链接 | CCAO-F |
| [Introduction to Claude Tag](https://academy.claude.com/courses/introduction-to-claude-tag) | 12 | 2.5 小时 | 没看到 | 只许链接 | — |
| [Introduction to evals](https://academy.claude.com/courses/introduction-to-evals) | 5 | 12 分钟 | 4 节有 | 只许链接 | CCDV-P、CCAR-P |
| [Introduction to Model Context Protocol](https://academy.claude.com/courses/introduction-to-model-context-protocol) | 11 | 1 小时 | 没看到 | 只许链接 | CCAR-F、CCDV-F、CCAR-P |
| [Introduction to subagents](https://academy.claude.com/courses/introduction-to-subagents) | 4 | 5 分钟 | 4 节有 | 只许链接 | CCAR-F、CCDV-F |
| [Model Context Protocol: Advanced topics](https://academy.claude.com/courses/model-context-protocol-advanced-topics) | 12 | 1.5 小时 | 没看到 | 只许链接 | CCDV-F |
| [Teaching AI Fluency](https://academy.claude.com/courses/teaching-ai-fluency) | 8 | 32 分钟 | 7 节有 | CC BY-NC-SA 4.0，禁商用 | — |
| [Tool use with the Messages API](https://academy.claude.com/courses/tool-use-with-the-messages-api) | 10 | 9 分钟 | 7 节有 | 只许链接 | CCDV-P |

“用在哪门”只算直接链到课程的；视频配套的图文课没算进去。各课章节见文末附录。

### 课里用到的 Academy 教程（17 篇）

全部教程：<https://academy.claude.com/tutorials>

| 内容 | 用在哪门 |
|---|---|
| [Anthropic Education Report: How people check Claude's work](https://academy.claude.com/tutorials/discernment-toolkit) | CCAO-F |
| [Can you trust what AI tells you?](https://academy.claude.com/tutorials/can-you-trust-what-ai-tells-you) | CCAO-F |
| [Choosing a Claude model for work](https://academy.claude.com/tutorials/choosing-a-claude-model-for-work) | CCAO-F |
| [Choosing between Claude Cowork or Chat](https://academy.claude.com/tutorials/choosing-between-claude-cowork-or-chat) | CCAO-F |
| [Claude for Nonprofits: Data handling and your AI use policy](https://academy.claude.com/tutorials/claude-for-nonprofits-data-handling-and-your-ai-use-policy) | CCAO-F |
| [Create and edit files with Claude to eliminate hours of busy work](https://academy.claude.com/tutorials/create-and-edit-files-with-claude-to-eliminate-hours-of-busy-work) | CCAO-F |
| [How to select the right effort setting in Claude](https://academy.claude.com/tutorials/how-to-select-the-right-effort-setting-for-claude-cowork-and-chat) | CCAO-F |
| [Intro to Projects](https://academy.claude.com/tutorials/intro-to-projects) | CCAO-F |
| [One request, a workflow, or an agent](https://academy.claude.com/tutorials/one-request-a-workflow-or-an-agent) | CCDV-F、CCDV-P |
| [Teach Claude your way of working using skills](https://academy.claude.com/tutorials/teach-claude-your-way-of-working-using-skills) | CCAO-F |
| [Tokens: why some inputs cost more than others](https://academy.claude.com/tutorials/tokens-and-embeddings) | CCDV-F |
| [Using Research](https://academy.claude.com/tutorials/using-research) | CCAO-F |
| [What happens when you talk to AI?](https://academy.claude.com/tutorials/what-happens-when-you-talk-to-ai) | CCAO-F、CCDV-F |
| [Why do AI models hallucinate?](https://academy.claude.com/tutorials/why-do-ai-models-hallucinate) | CCAO-F |
| [Why does bias exist in AI models?](https://academy.claude.com/tutorials/why-does-bias-exist-in-ai-models) | CCAO-F、CCAR-P |
| [Write a prompt your app can ship](https://academy.claude.com/tutorials/write-a-prompt-your-app-can-ship) | CCDV-F |
| [Writing an AI diligence statement](https://academy.claude.com/tutorials/writing-an-ai-diligence-statement) | CCAO-F |

## 六、③类：课里用到的文档、文章和页面

### 官方文档（55 页）

完整目录：[Claude 平台文档](https://platform.claude.com/docs/en/home)、[Claude Code 文档](https://code.claude.com/docs/en/overview)

| 内容 | 用在哪门 |
|---|---|
| [Admin API](https://platform.claude.com/docs/en/manage-claude/admin-api) | CCDV-F |
| [Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview) | CCDV-F |
| [API and data retention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention) | CCAR-P |
| [API overview](https://platform.claude.com/docs/en/api/overview) | CCDV-P |
| [Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing) | CCAR-F |
| [Best practices for Claude Code](https://code.claude.com/docs/en/best-practices) | CCAR-F |
| [Choosing the right model](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model) | CCDV-F、CCAR-P |
| [Citations](https://platform.claude.com/docs/en/build-with-claude/citations) | CCAR-F |
| [Claude API errors](https://platform.claude.com/docs/en/api/errors) | CCDV-F、CCDV-P、CCAR-P |
| [Claude Managed Agents overview](https://platform.claude.com/docs/en/managed-agents/overview) | CCAR-P |
| [Code Review](https://code.claude.com/docs/en/code-review) | CCAR-F |
| [Configure permissions](https://code.claude.com/docs/en/agent-sdk/permissions) | CCDV-P、CCAR-P |
| [Connect Claude Code to tools via MCP](https://code.claude.com/docs/en/mcp) | CCAR-F |
| [Context editing](https://platform.claude.com/docs/en/build-with-claude/context-editing) | CCDV-F、CCDV-P、CCAR-P |
| [Data residency](https://platform.claude.com/docs/en/manage-claude/data-residency) | CCAR-P |
| [Define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests) | CCAR-P |
| [Define tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools) | CCAR-F |
| [Deploy managed settings](https://code.claude.com/docs/en/managed-settings) | CCDV-P |
| [Effort](https://platform.claude.com/docs/en/build-with-claude/effort) | CCDV-F |
| [Enterprise deployment overview](https://code.claude.com/docs/en/third-party-integrations) | CCAR-P |
| [Extend Claude Code](https://code.claude.com/docs/en/features-overview) | CCAR-F、CCDV-F |
| [Handle approvals and user input](https://code.claude.com/docs/en/agent-sdk/user-input) | CCAR-F |
| [Handle tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls) | CCAR-F |
| [Hooks reference](https://code.claude.com/docs/en/hooks) | CCAR-F |
| [Hosting the Agent SDK](https://code.claude.com/docs/en/agent-sdk/hosting) | CCDV-P |
| [How Claude remembers your project](https://code.claude.com/docs/en/memory) | CCAR-F |
| [How the agent loop works](https://code.claude.com/docs/en/agent-sdk/agent-loop) | CCAR-P |
| [How tool use works](https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works) | CCAR-F、CCDV-F |
| [MCP connector](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector) | CCDV-P |
| [Memory tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool) | CCDV-P |
| [Mitigate jailbreaks and prompt injections](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks) | CCDV-F、CCDV-P、CCAR-P |
| [Model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations) | CCDV-F、CCAR-P |
| [Monitoring](https://code.claude.com/docs/en/monitoring-usage) | CCDV-P |
| [Observability with OpenTelemetry](https://code.claude.com/docs/en/agent-sdk/observability) | CCDV-F、CCDV-P |
| [Pricing](https://platform.claude.com/docs/en/about-claude/pricing) | CCAR-P |
| [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) | CCDV-F、CCAR-P |
| [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) | CCAR-F、CCAO-F、CCAR-P |
| [Rate limits](https://platform.claude.com/docs/en/api/rate-limits) | CCDV-F、CCDV-P、CCAR-P |
| [Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations) | CCDV-F |
| [Reducing latency](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency) | CCDV-P |
| [Refusals and fallback](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback) | CCDV-P、CCAR-P |
| [Run Claude Code programmatically](https://code.claude.com/docs/en/headless) | CCAR-F |
| [Run parallel sessions with worktrees](https://code.claude.com/docs/en/worktrees) | CCDV-P |
| [Securely deploying AI agents](https://code.claude.com/docs/en/agent-sdk/secure-deployment) | CCDV-F、CCDV-P、CCAR-P |
| [Security](https://code.claude.com/docs/en/security) | CCAR-P |
| [Set up Claude Code for your organization](https://code.claude.com/docs/en/admin-setup) | CCAR-P |
| [Settings files and precedence](https://code.claude.com/docs/en/settings) | CCDV-F |
| [Stop reasons and fallback](https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons) | CCAR-F、CCDV-F、CCDV-P |
| [Streaming messages](https://platform.claude.com/docs/en/build-with-claude/streaming) | CCDV-F |
| [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) | CCAR-F、CCDV-F |
| [Subagents in the SDK](https://code.claude.com/docs/en/agent-sdk/subagents) | CCAR-F |
| [Tool search tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool) | CCAR-P |
| [Using the Messages API](https://platform.claude.com/docs/en/build-with-claude/working-with-messages) | CCDV-F |
| [Work with sessions](https://code.claude.com/docs/en/agent-sdk/sessions) | CCAR-F |
| [Workload Identity Federation](https://platform.claude.com/docs/en/manage-claude/workload-identity-federation) | CCDV-P、CCAR-P |

### 工程博客（7 篇）

| 内容 | 用在哪门 |
|---|---|
| [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) | CCAR-F、CCAR-P |
| [Demystifying evals for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) | CCDV-P、CCAR-P |
| [Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) | CCAR-F、CCAR-P |
| [Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) | CCDV-P |
| [How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system) | CCAR-F、CCDV-P |
| [Introducing Contextual Retrieval](https://www.anthropic.com/engineering/contextual-retrieval) | CCDV-P、CCAR-P |
| [Writing effective tools for agents — with agents](https://www.anthropic.com/engineering/writing-tools-for-agents) | CCAR-F、CCDV-F |

### 考试、政策和帮助页面（7 页）

| 内容 | 用在哪门 |
|---|---|
| [Claude 认证考试页（Pearson VUE）](https://www.pearsonvue.com/us/en/anthropic.html) | CCAR-F、CCAO-F、CCDV-F、CCDV-P、CCAR-P |
| [How can I create and manage projects?（Claude 帮助中心）](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects) | CCAO-F |
| [Is my data used for model training?（Anthropic 隐私中心）](https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training) | CCAO-F |
| [Usage Policy（Anthropic 使用政策）](https://www.anthropic.com/legal/aup) | CCAO-F |
| [Use Claude’s chat search and memory to build on previous context（Claude 帮助中心）](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context) | CCAO-F |
| [Use incognito chats（Claude 帮助中心）](https://support.claude.com/en/articles/12260368-use-incognito-chats) | CCAO-F |
| [认证常见问题（Anthropic Partner Academy）](https://anthropic-partners.skilljar.com/page/faq-certifications) | CCAR-F、CCAO-F、CCDV-F、CCDV-P、CCAR-P |

## 七、拿不准、等 owner 定的

1. 收费课里嵌 YouTube 播放器，可能碰到“不得收费观看”那条。见第一节。
2. AI Fluency 类课程和 anthropics/courses 都是“禁止商业用途”。想在收费课里直接用原文，要先拿到 Anthropic 书面同意。官方 YouTube 上的 AI Fluency 视频说明里也写着同一个许可，课里只用原视频链接和官方播放器，没有下载。
3. claude-agent-sdk-demos 只有 README 写了 MIT，没有许可证文件，先只放链接。
4. 没公开列出的 YouTube 视频（上面“能搜到”为“否”的 25 个），官方可能随时改成不能看。

## 附录：30 门 Academy 课程的章节

### AI capabilities and limitations

<https://academy.claude.com/courses/ai-capabilities-and-limitations>

1. [Intro to AI Capabilities and Limitations](https://academy.claude.com/courses/ai-capabilities-and-limitations/intro-to-ai-capabilities-and-limitations)（15 分钟，有视频）
2. [What We Mean by AI](https://academy.claude.com/courses/ai-capabilities-and-limitations/what-we-mean-by-ai)（15 分钟，有视频）
3. [How AI Gets Its Character](https://academy.claude.com/courses/ai-capabilities-and-limitations/how-ai-gets-its-character)（20 分钟，有视频）
4. [Next Token Prediction](https://academy.claude.com/courses/ai-capabilities-and-limitations/next-token-prediction)（20 分钟，有视频）
5. [Try It Out: Next Token Prediction](https://academy.claude.com/courses/ai-capabilities-and-limitations/try-it-out)（5 分钟）
6. [Knowledge](https://academy.claude.com/courses/ai-capabilities-and-limitations/knowledge)（25 分钟，有视频）
7. [Try It Out: Knowledge](https://academy.claude.com/courses/ai-capabilities-and-limitations/try-it-out-31vzkl2dgi907)（5 分钟）
8. [Working Memory](https://academy.claude.com/courses/ai-capabilities-and-limitations/working-memory)（25 分钟，有视频）
9. [Try It Out: Working Memory](https://academy.claude.com/courses/ai-capabilities-and-limitations/try-it-out-q7hdjm9twcbt)（10 分钟）
10. [Steerability](https://academy.claude.com/courses/ai-capabilities-and-limitations/steerability)（25 分钟，有视频）
11. [Try It Out: Steerability](https://academy.claude.com/courses/ai-capabilities-and-limitations/try-it-out-y02xgkpa6wa7)（5 分钟）
12. [When Properties Collide](https://academy.claude.com/courses/ai-capabilities-and-limitations/when-properties-collide)（20 分钟，有视频）
13. [Next Steps](https://academy.claude.com/courses/ai-capabilities-and-limitations/next-steps)（15 分钟，有视频）
14. [Course Quiz](https://academy.claude.com/courses/ai-capabilities-and-limitations/course-quiz)（8 分钟）

### AI Fluency for builders

<https://academy.claude.com/courses/ai-fluency-for-builders>

1. [Welcome to AI Fluency for builders](https://academy.claude.com/courses/ai-fluency-for-builders/ai-fluency-for-builders)（15 分钟，有视频）
2. [Delegation & the builder's toolkit](https://academy.claude.com/courses/ai-fluency-for-builders/delegation-the-builder-s-toolkit)（15 分钟，有视频）
3. [Discernment for code](https://academy.claude.com/courses/ai-fluency-for-builders/discernment-for-code)（30 分钟，有视频）
4. [Stand behind what you build](https://academy.claude.com/courses/ai-fluency-for-builders/stand-behind-what-you-build)（15 分钟，有视频）
5. [The 4D Framework](https://academy.claude.com/courses/ai-fluency-for-builders/the-4d-framework)（20 分钟，有视频）
6. [AI capabilities & limitations](https://academy.claude.com/courses/ai-fluency-for-builders/ai-capabilities-and-limitations)（25 分钟，有视频）
7. [Description & building great things](https://academy.claude.com/courses/ai-fluency-for-builders/description-building-great-things)（15 分钟，有视频）
8. [Discernment for user experience](https://academy.claude.com/courses/ai-fluency-for-builders/discernment-for-user-experience)（15 分钟，有视频）
9. [Closure & looking forward](https://academy.claude.com/courses/ai-fluency-for-builders/closure-looking-forward)（15 分钟，有视频）
10. [Course quiz](https://academy.claude.com/courses/ai-fluency-for-builders/course-quiz)（6 分钟）

### AI Fluency for creative work

<https://academy.claude.com/courses/ai-fluency-for-creative-work>

1. [Welcome to AI Fluency for creative work](https://academy.claude.com/courses/ai-fluency-for-creative-work/welcome-to-ai-fluency-for-creative-work)（15 分钟，有视频）
2. [The 4D Framework](https://academy.claude.com/courses/ai-fluency-for-creative-work/the-4d-framework)（25 分钟，有视频）
3. [Delegation and Diligence](https://academy.claude.com/courses/ai-fluency-for-creative-work/delegation-and-diligence)（45 分钟，有视频）
4. [Putting it all together](https://academy.claude.com/courses/ai-fluency-for-creative-work/putting-it-all-together)（1 小时，有视频）
5. [The creative value lens](https://academy.claude.com/courses/ai-fluency-for-creative-work/the-creative-value-lens)（30 分钟，有视频）
6. [The production lens](https://academy.claude.com/courses/ai-fluency-for-creative-work/the-production-lens)（45 分钟，有视频）
7. [Description and Discernment](https://academy.claude.com/courses/ai-fluency-for-creative-work/description-and-discernment)（1 小时，有视频）
8. [AI roles as Delegation outcomes](https://academy.claude.com/courses/ai-fluency-for-creative-work/ai-roles-as-delegation-outcomes)（30 分钟，有视频）
9. [Course quiz](https://academy.claude.com/courses/ai-fluency-for-creative-work/course-quiz)（6 分钟）

### AI Fluency for educators

<https://academy.claude.com/courses/ai-fluency-for-educators>

1. [Introduction to AI Fluency for Educators](https://academy.claude.com/courses/ai-fluency-for-educators/introduction-to-ai-fluency-for-educators)（15 分钟，有视频）
2. [AI Fluency Framework review](https://academy.claude.com/courses/ai-fluency-for-educators/ai-fluency-framework-review)（10 分钟，有视频）
3. [Applying AI Fluency to course design and learning outcomes](https://academy.claude.com/courses/ai-fluency-for-educators/applying-ai-fluency-to-course-design-and-learning-outcomes)（20 分钟，有视频）
4. [Applying AI Fluency to learning materials and assignments](https://academy.claude.com/courses/ai-fluency-for-educators/applying-ai-fluency-to-learning-materials-and-assignments)（25 分钟，有视频）
5. [Course quiz](https://academy.claude.com/courses/ai-fluency-for-educators/certificate-of-completion)（5 分钟）

### AI Fluency for pK–12 educators

<https://academy.claude.com/courses/ai-fluency-for-k-12-educators>

1. [How this course was made](https://academy.claude.com/courses/ai-fluency-for-k-12-educators/how-this-course-was-made)（1 分钟）
2. [AI capabilities and limitations](https://academy.claude.com/courses/ai-fluency-for-k-12-educators/ai-capabilities-and-limitations)（25 分钟，有视频）
3. [Creating high quality AI outputs](https://academy.claude.com/courses/ai-fluency-for-k-12-educators/creating-high-quality-ai-outputs-in-your-teaching-practice)（25 分钟，有视频）
4. [Tying it all together](https://academy.claude.com/courses/ai-fluency-for-k-12-educators/tying-it-all-together)（20 分钟，有视频）
5. [Welcome to AI Fluency for educators](https://academy.claude.com/courses/ai-fluency-for-k-12-educators/welcome-to-ai-fluency-for-k-12-educators)（15 分钟，有视频）
6. [The 4D Framework](https://academy.claude.com/courses/ai-fluency-for-k-12-educators/the-4d-framework)（20 分钟，有视频）
7. [Explore!](https://academy.claude.com/courses/ai-fluency-for-k-12-educators/explore)（1 分钟）
8. [Ethics & responsible AI use](https://academy.claude.com/courses/ai-fluency-for-k-12-educators/ethics-responsible-use)（25 分钟，有视频）
9. [AI's constitution, pedagogy, and you](https://academy.claude.com/courses/ai-fluency-for-k-12-educators/ai-s-constitution-pedagogy-and-you)（20 分钟，有视频）
10. [Closure and enrichment](https://academy.claude.com/courses/ai-fluency-for-k-12-educators/closure-and-enrichment)（15 分钟，有视频）
11. [Course Quiz](https://academy.claude.com/courses/ai-fluency-for-k-12-educators/course-quiz)（6 分钟）

### AI Fluency for nonprofits

<https://academy.claude.com/courses/ai-fluency-for-nonprofits>

1. [Welcome to AI Fluency for nonprofits](https://academy.claude.com/courses/ai-fluency-for-nonprofits/welcome-to-ai-fluency-for-nonprofits)（15 分钟，有视频）
2. [Researching with AI](https://academy.claude.com/courses/ai-fluency-for-nonprofits/researching-with-ai)（30 分钟，有视频）
3. [Understanding privacy and data](https://academy.claude.com/courses/ai-fluency-for-nonprofits/understanding-privacy-and-data)（30 分钟，有视频）
4. [Workflow augmentation](https://academy.claude.com/courses/ai-fluency-for-nonprofits/workflow-augmentation)（45 分钟，有视频）
5. [The 4D Framework](https://academy.claude.com/courses/ai-fluency-for-nonprofits/the-4d-framework)（30 分钟，有视频）
6. [Writing with AI](https://academy.claude.com/courses/ai-fluency-for-nonprofits/writing-with-ai)（30 分钟，有视频）
7. [Data analysis with AI](https://academy.claude.com/courses/ai-fluency-for-nonprofits/data-analysis-with-ai)（45 分钟，有视频）
8. [Integration](https://academy.claude.com/courses/ai-fluency-for-nonprofits/integration)（20 分钟，有视频）
9. [Next steps](https://academy.claude.com/courses/ai-fluency-for-nonprofits/next-steps)（6 分钟，有视频）
10. [Course Quiz](https://academy.claude.com/courses/ai-fluency-for-nonprofits/course-quiz)（8 分钟）

### AI Fluency for pK-12 Train the Trainer

<https://academy.claude.com/courses/ai-fluency-for-pk-12-train-the-trainer>

1. [Introduction: From learner to trainer](https://academy.claude.com/courses/ai-fluency-for-pk-12-train-the-trainer/introduction-from-learner-to-trainer)（2 分钟）
2. [How to use the kit](https://academy.claude.com/courses/ai-fluency-for-pk-12-train-the-trainer/how-to-use-the-kit)（1 分钟）
3. [Deck and facilitator guide](https://academy.claude.com/courses/ai-fluency-for-pk-12-train-the-trainer/deck-and-facilitator-guide)（30 分钟）
4. [Learner workbook](https://academy.claude.com/courses/ai-fluency-for-pk-12-train-the-trainer/learner-workbook)（15 分钟）

### AI Fluency for Scientists (beta)

<https://academy.claude.com/courses/ai-fluency-for-scientists>

1. [Set a daily reminder](https://academy.claude.com/courses/ai-fluency-for-scientists/set-a-daily-reminder)（2 分钟）
2. [Treat the first output as a draft](https://academy.claude.com/courses/ai-fluency-for-scientists/treat-the-first-output-as-a-draft)（5 分钟）
3. [Learn what a skill is](https://academy.claude.com/courses/ai-fluency-for-scientists/learn-what-a-skill-is)（5 分钟）
4. [Find the limit: try something you expect to fail](https://academy.claude.com/courses/ai-fluency-for-scientists/find-the-limit)（5 分钟）
5. [See how scientists are using AI](https://academy.claude.com/courses/ai-fluency-for-scientists/see-how-scientists-use-ai)（3 分钟）
6. [Come up with starting use cases for AI](https://academy.claude.com/courses/ai-fluency-for-scientists/come-up-with-use-cases)（5 分钟）
7. [Read your AI tool’s privacy policy](https://academy.claude.com/courses/ai-fluency-for-scientists/read-the-privacy-policy)（3 分钟）
8. [Decide what data you can share with AI](https://academy.claude.com/courses/ai-fluency-for-scientists/decide-what-data-to-share)（5 分钟）
9. [Check whether your team can get verified for life sciences work](https://academy.claude.com/courses/ai-fluency-for-scientists/check-life-sciences-verification)（3 分钟）
10. [Give the AI the right context](https://academy.claude.com/courses/ai-fluency-for-scientists/give-the-right-context)（5 分钟）
11. [Set a clear goal for you and for the AI](https://academy.claude.com/courses/ai-fluency-for-scientists/set-a-clear-goal)（5 分钟）
12. [Change how you ask questions to get answers you can validate](https://academy.claude.com/courses/ai-fluency-for-scientists/ask-for-answers-you-can-validate)（5 分钟）
13. [Give Claude persistent context](https://academy.claude.com/courses/ai-fluency-for-scientists/give-claude-persistent-context)（7 分钟）
14. [Learn how Claude’s memory works](https://academy.claude.com/courses/ai-fluency-for-scientists/learn-how-memory-works)（3 分钟）
15. [Give Claude a space to work](https://academy.claude.com/courses/ai-fluency-for-scientists/give-claude-a-space-to-work)（3 分钟）
16. [Let Claude interview you](https://academy.claude.com/courses/ai-fluency-for-scientists/let-claude-interview-you)（7 分钟）
17. [Learn from other scientists: what they use AI for](https://academy.claude.com/courses/ai-fluency-for-scientists/what-other-scientists-use-ai-for)（2 分钟）
18. [Break a workflow down into steps](https://academy.claude.com/courses/ai-fluency-for-scientists/break-a-workflow-into-steps)（5 分钟）
19. [Decide roles for you and the AI](https://academy.claude.com/courses/ai-fluency-for-scientists/decide-roles-for-you-and-the-ai)（7 分钟）
20. [Try speaking out loud](https://academy.claude.com/courses/ai-fluency-for-scientists/try-speaking-out-loud)（5 分钟）
21. [Use AI to model decisions, not to decide](https://academy.claude.com/courses/ai-fluency-for-scientists/use-ai-to-model-decisions)（5 分钟）
22. [Write with AI, and stay accountable for what you send](https://academy.claude.com/courses/ai-fluency-for-scientists/write-with-ai)（7 分钟）
23. [Find out what you have to disclose](https://academy.claude.com/courses/ai-fluency-for-scientists/find-out-what-to-disclose)（3 分钟）
24. [Learn from other scientists: their top lessons](https://academy.claude.com/courses/ai-fluency-for-scientists/other-scientists-top-lessons)（2 分钟）
25. [Do the work, then ask for the skill](https://academy.claude.com/courses/ai-fluency-for-scientists/do-the-work-then-ask-for-the-skill)（5 分钟）
26. [Scope a skill for your own work](https://academy.claude.com/courses/ai-fluency-for-scientists/scope-a-skill)（5 分钟）
27. [Test your skill and make one improvement](https://academy.claude.com/courses/ai-fluency-for-scientists/test-your-skill)（5 分钟）
28. [Write an eval for your skill](https://academy.claude.com/courses/ai-fluency-for-scientists/write-an-eval-for-your-skill)（5 分钟）
29. [Give Claude an outcome, not instructions](https://academy.claude.com/courses/ai-fluency-for-scientists/give-claude-an-outcome)（3 分钟）
30. [Learn what an agent is](https://academy.claude.com/courses/ai-fluency-for-scientists/learn-what-an-agent-is)（7 分钟）
31. [Learn from other scientists: their favorite skills and agents](https://academy.claude.com/courses/ai-fluency-for-scientists/other-scientists-skills-and-agents)（2 分钟）
32. [Think more ambitiously: level up your ideas](https://academy.claude.com/courses/ai-fluency-for-scientists/think-more-ambitiously)（2 分钟）
33. [Push the visualization capabilities: ask what it can show you](https://academy.claude.com/courses/ai-fluency-for-scientists/push-visualization)（5 分钟）
34. [Push the data capabilities: bring your data together](https://academy.claude.com/courses/ai-fluency-for-scientists/push-data)（3 分钟）
35. [Learn from other scientists: how they push the limits](https://academy.claude.com/courses/ai-fluency-for-scientists/how-other-scientists-push-the-limits)（2 分钟）
36. [Learn what a benchmark is](https://academy.claude.com/courses/ai-fluency-for-scientists/learn-what-a-benchmark-is)（3 分钟）
37. [Build a small benchmark from your own work](https://academy.claude.com/courses/ai-fluency-for-scientists/build-a-small-benchmark)（7 分钟）
38. [Run it twice](https://academy.claude.com/courses/ai-fluency-for-scientists/run-your-benchmark-twice)（3 分钟）
39. [Decide what each score would change](https://academy.claude.com/courses/ai-fluency-for-scientists/decide-what-each-score-would-change)（3 分钟）
40. [Learn from other scientists: the benchmarks they built](https://academy.claude.com/courses/ai-fluency-for-scientists/benchmarks-other-scientists-built)（2 分钟）

### AI Fluency for small businesses

<https://academy.claude.com/courses/ai-fluency-for-small-businesses>

1. [AI Fluency for small businesses](https://academy.claude.com/courses/ai-fluency-for-small-businesses/ai-fluency-for-small-businesses)（30 分钟，有视频）
2. [Refining with AI](https://academy.claude.com/courses/ai-fluency-for-small-businesses/researching-with-ai)（30 分钟，有视频）
3. [Transparent AI use](https://academy.claude.com/courses/ai-fluency-for-small-businesses/using-data-with-ai)（45 分钟，有视频）
4. [Tying it all together](https://academy.claude.com/courses/ai-fluency-for-small-businesses/tying-it-all-together)（45 分钟，有视频）
5. [The 4D Framework](https://academy.claude.com/courses/ai-fluency-for-small-businesses/the-4d-framework)（20 分钟，有视频）
6. [AI capabilities and limitations](https://academy.claude.com/courses/ai-fluency-for-small-businesses/ai-capabilities-and-limits)（25 分钟，有视频）
7. [Human in the loop](https://academy.claude.com/courses/ai-fluency-for-small-businesses/human-in-the-loop)（15 分钟，有视频）
8. [Closure and looking forward](https://academy.claude.com/courses/ai-fluency-for-small-businesses/closure-and-looking-forward)（15 分钟，有视频）
9. [Course quiz](https://academy.claude.com/courses/ai-fluency-for-small-businesses/course-quiz)（5 分钟）

### AI Fluency for students

<https://academy.claude.com/courses/ai-fluency-for-students>

1. [Welcome to AI Fluency for students](https://academy.claude.com/courses/ai-fluency-for-students/welcome-to-ai-fluency-for-students)（3 分钟，有视频）
2. [AI as a learning partner](https://academy.claude.com/courses/ai-fluency-for-students/ai-as-a-learning-partner)（45 分钟，有视频）
3. [AI in career planning](https://academy.claude.com/courses/ai-fluency-for-students/ai-in-career-planning)（45 分钟，有视频）
4. [Being the human in the loop](https://academy.claude.com/courses/ai-fluency-for-students/being-the-human-in-the-loop)（45 分钟，有视频）
5. [AI Fluency Framework](https://academy.claude.com/courses/ai-fluency-for-students/ai-fluency-framework)（45 分钟，有视频）
6. [Course quiz](https://academy.claude.com/courses/ai-fluency-for-students/certificate-of-completion)（6 分钟）

### AI Fluency: Framework and foundations

<https://academy.claude.com/courses/ai-fluency-framework-foundations>

1. [Introduction to AI Fluency](https://academy.claude.com/courses/ai-fluency-framework-foundations/introduction-to-ai-fluency)（15 分钟，有视频）
2. [Why do we need AI Fluency?](https://academy.claude.com/courses/ai-fluency-framework-foundations/why-do-we-need-ai-fluency)（7 分钟，有视频）
3. [The 4D Framework](https://academy.claude.com/courses/ai-fluency-framework-foundations/the-4d-framework)（45 分钟，有视频）
4. [Generative AI fundamentals](https://academy.claude.com/courses/ai-fluency-framework-foundations/generative-ai-fundamentals)（6 分钟，有视频）
5. [Capabilities & limitations](https://academy.claude.com/courses/ai-fluency-framework-foundations/capabilities-limitations)（9 分钟，有视频）
6. [A closer look at Delegation](https://academy.claude.com/courses/ai-fluency-framework-foundations/a-closer-look-at-delegation)（20 分钟，有视频）
7. [Project planning and Delegation](https://academy.claude.com/courses/ai-fluency-framework-foundations/project-planning-and-delegation)（3 分钟）
8. [A closer look at Description](https://academy.claude.com/courses/ai-fluency-framework-foundations/a-closer-look-at-description)（15 分钟，有视频）
9. [Effective prompting techniques](https://academy.claude.com/courses/ai-fluency-framework-foundations/effective-prompting-techniques)（15 分钟，有视频）
10. [A closer look at Discernment](https://academy.claude.com/courses/ai-fluency-framework-foundations/a-closer-look-at-discernment)（20 分钟，有视频）
11. [The Description-Discernment loop](https://academy.claude.com/courses/ai-fluency-framework-foundations/the-description-discernment-loop)（10 分钟）
12. [A closer look at Diligence](https://academy.claude.com/courses/ai-fluency-framework-foundations/a-closer-look-at-diligence)（20 分钟，有视频）
13. [Conclusion](https://academy.claude.com/courses/ai-fluency-framework-foundations/conclusion)（30 分钟，有视频）
14. [Course quiz](https://academy.claude.com/courses/ai-fluency-framework-foundations/certificate-of-completion)（8 分钟）
15. [Additional activities](https://academy.claude.com/courses/ai-fluency-framework-foundations/additional-activities)（5 分钟）

### The AI-native SDLC playbook

<https://academy.claude.com/courses/ai-native-sdlc-playbook>

1. [What changes and where to start](https://academy.claude.com/courses/ai-native-sdlc-playbook/introduction)（3 分钟）
2. [Claude Code plan mode as the default starting point](https://academy.claude.com/courses/ai-native-sdlc-playbook/plan-mode)（6 分钟）
3. [Give Claude a feedback loop](https://academy.claude.com/courses/ai-native-sdlc-playbook/give-claude-a-feedback-loop)（4 分钟）
4. [AI in the PR review loop](https://academy.claude.com/courses/ai-native-sdlc-playbook/ai-in-the-pr-review-loop)（5 分钟）
5. [Capture as intent.md](https://academy.claude.com/courses/ai-native-sdlc-playbook/capture-intent)（4 分钟）
6. [Requirements and design](https://academy.claude.com/courses/ai-native-sdlc-playbook/requirements-and-design)（5 分钟）
7. [The CLAUDE.md](https://academy.claude.com/courses/ai-native-sdlc-playbook/claude-md)（3 分钟）
8. [Skills as institutional knowledge](https://academy.claude.com/courses/ai-native-sdlc-playbook/skills-as-institutional-knowledge)（5 分钟）
9. [Parallel sessions and subagents](https://academy.claude.com/courses/ai-native-sdlc-playbook/parallel-sessions-and-subagents)（4 分钟）
10. [Continuous evals in CI](https://academy.claude.com/courses/ai-native-sdlc-playbook/continuous-evals-in-ci)（5 分钟）
11. [Hooks as approval gates](https://academy.claude.com/courses/ai-native-sdlc-playbook/hooks-as-approval-gates)（15 分钟）
12. [CI/CD integration and deployment](https://academy.claude.com/courses/ai-native-sdlc-playbook/ci-cd-integration-and-deployment)（6 分钟）
13. [Closing the loop on metrics](https://academy.claude.com/courses/ai-native-sdlc-playbook/closing-the-loop-on-metrics)（9 分钟）
14. [Closing thoughts and resources](https://academy.claude.com/courses/ai-native-sdlc-playbook/closing-thoughts-and-resources)（2 分钟）

### Building effective human-agent teams (beta)

<https://academy.claude.com/courses/building-effective-human-agent-teams>

1. [Why multiplayer AI matters](https://academy.claude.com/courses/building-effective-human-agent-teams/why-multiplayer-ai-matters)（7 分钟）
2. [How is a multiplayer agent different from traditional AI tools?](https://academy.claude.com/courses/building-effective-human-agent-teams/how-multiplayer-agents-differ)（8 分钟）
3. [What a strong human-agent team looks like](https://academy.claude.com/courses/building-effective-human-agent-teams/what-a-strong-team-looks-like)（8 分钟）
4. [Organizational checklist](https://academy.claude.com/courses/building-effective-human-agent-teams/organizational-checklist)（8 分钟）
5. [Some practical ways to get started](https://academy.claude.com/courses/building-effective-human-agent-teams/practical-ways-to-get-started)（4 分钟）
6. [Course quiz](https://academy.claude.com/courses/building-effective-human-agent-teams/course-quiz)（4 分钟）

### Building with the Claude API

<https://academy.claude.com/courses/building-with-the-claude-api>

1. [Accessing the API](https://academy.claude.com/courses/building-with-the-claude-api/accessing-the-api)（3 分钟）
2. [Getting an API key](https://academy.claude.com/courses/building-with-the-claude-api/getting-an-api-key)（1 分钟）
3. [Making a request](https://academy.claude.com/courses/building-with-the-claude-api/making-a-request)（15 分钟）
4. [Multi-Turn conversations](https://academy.claude.com/courses/building-with-the-claude-api/multi-turn-conversations)（6 分钟）
5. [System prompts](https://academy.claude.com/courses/building-with-the-claude-api/system-prompts)（9 分钟）
6. [Temperature](https://academy.claude.com/courses/building-with-the-claude-api/temperature)（7 分钟）
7. [Response streaming](https://academy.claude.com/courses/building-with-the-claude-api/response-streaming)（9 分钟）
8. [Structured data](https://academy.claude.com/courses/building-with-the-claude-api/structured-data)（15 分钟）
9. [Quiz on accessing Claude with the API](https://academy.claude.com/courses/building-with-the-claude-api/quiz-on-accessing-claude-with-the-api)（6 分钟）
10. [Prompt evaluation](https://academy.claude.com/courses/building-with-the-claude-api/prompt-evaluation)（2 分钟）
11. [A typical eval workflow](https://academy.claude.com/courses/building-with-the-claude-api/a-typical-eval-workflow)（10 分钟）
12. [Generating test datasets](https://academy.claude.com/courses/building-with-the-claude-api/generating-test-datasets)（20 分钟）
13. [Running the eval](https://academy.claude.com/courses/building-with-the-claude-api/running-the-eval)（15 分钟）
14. [Model based grading](https://academy.claude.com/courses/building-with-the-claude-api/model-based-grading)（15 分钟）
15. [Code based grading](https://academy.claude.com/courses/building-with-the-claude-api/code-based-grading)（15 分钟）
16. [Quiz on prompt evaluation](https://academy.claude.com/courses/building-with-the-claude-api/quiz-on-prompt-evaluation)（5 分钟）
17. [Prompt engineering](https://academy.claude.com/courses/building-with-the-claude-api/prompt-engineering)（15 分钟）
18. [Being clear and direct](https://academy.claude.com/courses/building-with-the-claude-api/being-clear-and-direct)（2 分钟）
19. [Being specific](https://academy.claude.com/courses/building-with-the-claude-api/being-specific)（5 分钟）
20. [Structure with XML tags](https://academy.claude.com/courses/building-with-the-claude-api/structure-with-xml-tags)（4 分钟）
21. [Providing examples](https://academy.claude.com/courses/building-with-the-claude-api/providing-examples)（5 分钟）
22. [Quiz on prompt engineering techniques](https://academy.claude.com/courses/building-with-the-claude-api/quiz-on-prompt-engineering-techniques)（4 分钟）
23. [Introducing tool use](https://academy.claude.com/courses/building-with-the-claude-api/introducing-tool-use)（2 分钟）
24. [Project overview](https://academy.claude.com/courses/building-with-the-claude-api/project-overview)（2 分钟）
25. [Tool functions](https://academy.claude.com/courses/building-with-the-claude-api/tool-functions)（7 分钟）
26. [Tool schemas](https://academy.claude.com/courses/building-with-the-claude-api/tool-schemas)（7 分钟）
27. [Handling message blocks](https://academy.claude.com/courses/building-with-the-claude-api/handling-message-blocks)（7 分钟）
28. [Sending tool results](https://academy.claude.com/courses/building-with-the-claude-api/sending-tool-results)（10 分钟）
29. [Multi-turn conversations with tools](https://academy.claude.com/courses/building-with-the-claude-api/multi-turn-conversations-with-tools)（10 分钟）
30. [Implementing multiple turns](https://academy.claude.com/courses/building-with-the-claude-api/implementing-multiple-turns)（15 分钟）
31. [Using multiple tools](https://academy.claude.com/courses/building-with-the-claude-api/using-multiple-tools)（7 分钟）
32. [Fine grained tool calling](https://academy.claude.com/courses/building-with-the-claude-api/fine-grained-tool-calling)（15 分钟）
33. [The text edit tool](https://academy.claude.com/courses/building-with-the-claude-api/the-text-edit-tool)（5 分钟）
34. [The web search tool](https://academy.claude.com/courses/building-with-the-claude-api/the-web-search-tool)（7 分钟）
35. [Quiz on tool use with Claude](https://academy.claude.com/courses/building-with-the-claude-api/quiz-on-tool-use-with-claude)（5 分钟）
36. [Introducing Retrieval Augmented Generation](https://academy.claude.com/courses/building-with-the-claude-api/introducing-retrieval-augmented-generation)（5 分钟）
37. [Text chunking strategies](https://academy.claude.com/courses/building-with-the-claude-api/text-chunking-strategies)（10 分钟）
38. [Text embeddings](https://academy.claude.com/courses/building-with-the-claude-api/text-embeddings)（9 分钟）
39. [The full RAG flow](https://academy.claude.com/courses/building-with-the-claude-api/the-full-rag-flow)（6 分钟）
40. [Implementing the RAG flow](https://academy.claude.com/courses/building-with-the-claude-api/implementing-the-rag-flow)（15 分钟）
41. [BM25 lexical search](https://academy.claude.com/courses/building-with-the-claude-api/bm25-lexical-search)（5 分钟）
42. [A Multi-Index RAG pipeline](https://academy.claude.com/courses/building-with-the-claude-api/a-multi-index-rag-pipeline)（8 分钟）
43. [Extended thinking](https://academy.claude.com/courses/building-with-the-claude-api/extended-thinking)（10 分钟）
44. [Image support](https://academy.claude.com/courses/building-with-the-claude-api/image-support)（10 分钟）
45. [PDF support](https://academy.claude.com/courses/building-with-the-claude-api/pdf-support)（4 分钟）
46. [Citations](https://academy.claude.com/courses/building-with-the-claude-api/citations)（7 分钟）
47. [Prompt caching](https://academy.claude.com/courses/building-with-the-claude-api/prompt-caching)（2 分钟）
48. [Rules of prompt caching](https://academy.claude.com/courses/building-with-the-claude-api/rules-of-prompt-caching)（3 分钟）
49. [Prompt caching in action](https://academy.claude.com/courses/building-with-the-claude-api/prompt-caching-in-action)（7 分钟）
50. [Code execution and the Files API](https://academy.claude.com/courses/building-with-the-claude-api/code-execution-and-the-files-api)（10 分钟）
51. [Quiz on features of Claude](https://academy.claude.com/courses/building-with-the-claude-api/quiz-on-features-of-claude)（5 分钟）
52. [Introducing MCP](https://academy.claude.com/courses/building-with-the-claude-api/introducing-mcp)（2 分钟）
53. [MCP clients](https://academy.claude.com/courses/building-with-the-claude-api/mcp-clients)（2 分钟）
54. [Project setup](https://academy.claude.com/courses/building-with-the-claude-api/project-setup)（5 分钟）
55. [Defining tools with MCP](https://academy.claude.com/courses/building-with-the-claude-api/defining-tools-with-mcp)（10 分钟）
56. [The server inspector](https://academy.claude.com/courses/building-with-the-claude-api/the-server-inspector)（4 分钟）
57. [Implementing a client](https://academy.claude.com/courses/building-with-the-claude-api/implementing-a-client)（10 分钟）
58. [Defining resources](https://academy.claude.com/courses/building-with-the-claude-api/defining-resources)（10 分钟）
59. [Accessing resources](https://academy.claude.com/courses/building-with-the-claude-api/accessing-resources)（10 分钟）
60. [Defining prompts](https://academy.claude.com/courses/building-with-the-claude-api/defining-prompts)（7 分钟）
61. [Prompts in the client](https://academy.claude.com/courses/building-with-the-claude-api/prompts-in-the-client)（9 分钟）
62. [Quiz on Model Context Protocol](https://academy.claude.com/courses/building-with-the-claude-api/quiz-on-model-context-protocol)（5 分钟）
63. [Anthropic apps: Claude Code and computer use](https://academy.claude.com/courses/building-with-the-claude-api/anthropic-apps)（2 分钟）
64. [Claude Code setup](https://academy.claude.com/courses/building-with-the-claude-api/claude-code-setup)（1 分钟）
65. [Claude Code in action](https://academy.claude.com/courses/building-with-the-claude-api/claude-code-in-action)（6 分钟）
66. [Adding MCP servers to Claude Code](https://academy.claude.com/courses/building-with-the-claude-api/enhancements-with-mcp-servers)（7 分钟）
67. [Agents and workflows](https://academy.claude.com/courses/building-with-the-claude-api/agents-and-workflows)（2 分钟）
68. [Parallelization workflows](https://academy.claude.com/courses/building-with-the-claude-api/parallelization-workflows)（3 分钟）
69. [Chaining workflows](https://academy.claude.com/courses/building-with-the-claude-api/chaining-workflows)（3 分钟）
70. [Routing workflows](https://academy.claude.com/courses/building-with-the-claude-api/routing-workflows)（5 分钟）
71. [Agents and tools](https://academy.claude.com/courses/building-with-the-claude-api/agents-and-tools)（3 分钟）
72. [Environment inspection](https://academy.claude.com/courses/building-with-the-claude-api/environment-inspection)（2 分钟）
73. [Workflows vs agents](https://academy.claude.com/courses/building-with-the-claude-api/workflows-vs-agents)（2 分钟）
74. [Quiz on Agents and Workflows](https://academy.claude.com/courses/building-with-the-claude-api/quiz-on-agents-and-workflows)（5 分钟）
75. [Final Assessment](https://academy.claude.com/courses/building-with-the-claude-api/final-assessment)（15 分钟）

### Claude 101

<https://academy.claude.com/courses/claude-101>

1. [What is Claude?](https://academy.claude.com/courses/claude-101/what-is-claude)（5 分钟）
2. [Your first conversation with Claude](https://academy.claude.com/courses/claude-101/your-first-conversation-with-claude)（15 分钟，有视频）
3. [Getting better results](https://academy.claude.com/courses/claude-101/getting-better-results)（10 分钟，有视频）
4. [How you'll work with Claude on your desktop](https://academy.claude.com/courses/claude-101/claude-desktop-app-chat-cowork-code)（10 分钟）
5. [Introduction to projects](https://academy.claude.com/courses/claude-101/introduction-to-projects)（15 分钟，有视频）
6. [Creating with artifacts](https://academy.claude.com/courses/claude-101/creating-with-artifacts)（10 分钟）
7. [Working with skills](https://academy.claude.com/courses/claude-101/working-with-skills)（15 分钟，有视频）
8. [Connecting your tools](https://academy.claude.com/courses/claude-101/connecting-your-tools)（15 分钟）
9. [Enterprise search](https://academy.claude.com/courses/claude-101/enterprise-search)（15 分钟）
10. [Research for deep dives](https://academy.claude.com/courses/claude-101/research-mode-for-deep-dives)（10 分钟）
11. [Claude in action: use-cases by role](https://academy.claude.com/courses/claude-101/claude-in-action-use-cases-by-role)（2 分钟）
12. [Other ways to work with Claude](https://academy.claude.com/courses/claude-101/other-ways-to-work-with-claude)（15 分钟，有视频）
13. [What's next?](https://academy.claude.com/courses/claude-101/what-s-next)（2 分钟）
14. [Course quiz](https://academy.claude.com/courses/claude-101/certificate-of-completion)（8 分钟）

### Claude Code 101

<https://academy.claude.com/courses/claude-code-101>

1. [What is Claude Code?](https://academy.claude.com/courses/claude-code-101/what-is-claude-code)（5 分钟，有视频）
2. [How Claude Code works](https://academy.claude.com/courses/claude-code-101/how-claude-code-works)（5 分钟，有视频）
3. [Installing Claude Code](https://academy.claude.com/courses/claude-code-101/installing-claude-code)（6 分钟，有视频）
4. [Your first prompt](https://academy.claude.com/courses/claude-code-101/your-first-prompt)（6 分钟，有视频）
5. [The explore → plan → code → commit workflow](https://academy.claude.com/courses/claude-code-101/the-explore-plan-code-commit-workflow)（8 分钟，有视频）
6. [Context management](https://academy.claude.com/courses/claude-code-101/context-management)（7 分钟，有视频）
7. [Code review](https://academy.claude.com/courses/claude-code-101/code-review)（10 分钟）
8. [The CLAUDE.md file](https://academy.claude.com/courses/claude-code-101/the-claude-md-file)（10 分钟，有视频）
9. [Subagents](https://academy.claude.com/courses/claude-code-101/subagents)（6 分钟，有视频）
10. [Skills](https://academy.claude.com/courses/claude-code-101/skills)（3 分钟，有视频）
11. [MCP](https://academy.claude.com/courses/claude-code-101/mcp)（6 分钟，有视频）
12. [Hooks](https://academy.claude.com/courses/claude-code-101/hooks)（6 分钟，有视频）
13. [Course quiz](https://academy.claude.com/courses/claude-code-101/course-quiz)（3 分钟）

### Claude Code in action

<https://academy.claude.com/courses/claude-code-in-action>

1. [Steering long sessions](https://academy.claude.com/courses/claude-code-in-action/steering-long-sessions)（6 分钟，有视频）
2. [Writing a CLAUDE.md that Claude actually follows](https://academy.claude.com/courses/claude-code-in-action/a-claude-md-that-follows)（7 分钟，有视频）
3. [Scheduled tasks and headless](https://academy.claude.com/courses/claude-code-in-action/routines-and-headless)（7 分钟，有视频）
4. [Trust it: Verifying unsupervised runs](https://academy.claude.com/courses/claude-code-in-action/trust-it-verifying-unsupervised-runs)（5 分钟，有视频）
5. [Verification skills](https://academy.claude.com/courses/claude-code-in-action/verification-skills)（5 分钟，有视频）
6. [Permission modes](https://academy.claude.com/courses/claude-code-in-action/permission-modes)（5 分钟，有视频）
7. [Hooks](https://academy.claude.com/courses/claude-code-in-action/hooks)（7 分钟，有视频）
8. [GitHub Actions and Code Review](https://academy.claude.com/courses/claude-code-in-action/github-actions-and-code-review)（6 分钟，有视频）
9. [Plugins](https://academy.claude.com/courses/claude-code-in-action/plugins)（7 分钟，有视频）
10. [Course quiz](https://academy.claude.com/courses/claude-code-in-action/course-quiz)（3 分钟）

### Claude Platform 101

<https://academy.claude.com/courses/claude-platform-101>

1. [What is the Claude Platform?](https://academy.claude.com/courses/claude-platform-101/what-is-the-claude-platform)（6 分钟，有视频）
2. [The agent loop explained](https://academy.claude.com/courses/claude-platform-101/the-agent-loop-explained)（7 分钟，有视频）
3. [Built-in tools](https://academy.claude.com/courses/claude-platform-101/built-in-tools)（6 分钟，有视频）
4. [What are managed agents?](https://academy.claude.com/courses/claude-platform-101/what-are-managed-agents)（7 分钟，有视频）
5. [Your first API call](https://academy.claude.com/courses/claude-platform-101/your-first-api-call)（5 分钟，有视频）
6. [Choose the right Claude model for each task](https://academy.claude.com/courses/claude-platform-101/choosing-the-right-model)（5 分钟）
7. [What is tool use?](https://academy.claude.com/courses/claude-platform-101/what-is-tool-use)（8 分钟，有视频）
8. [What is thinking?](https://academy.claude.com/courses/claude-platform-101/what-is-thinking)（5 分钟，有视频）
9. [Skills](https://academy.claude.com/courses/claude-platform-101/skills)（6 分钟，有视频）
10. [MCP](https://academy.claude.com/courses/claude-platform-101/mcp)（6 分钟，有视频）
11. [Context management](https://academy.claude.com/courses/claude-platform-101/context-management)（6 分钟，有视频）
12. [Building your first managed agent](https://academy.claude.com/courses/claude-platform-101/building-your-first-managed-agent)（8 分钟，有视频）
13. [Building with Claude Code](https://academy.claude.com/courses/claude-platform-101/building-with-claude-code)（5 分钟，有视频）
14. [Claude Platform 101 quiz](https://academy.claude.com/courses/claude-platform-101/claude-platform-101-quiz)（3 分钟）

### Claude with Amazon Bedrock

<https://academy.claude.com/courses/claude-with-amazon-bedrock>

1. [Overview of Claude Models](https://academy.claude.com/courses/claude-with-amazon-bedrock/overview-of-claude-models)（2 分钟）
2. [Accessing the API](https://academy.claude.com/courses/claude-with-amazon-bedrock/accessing-the-api)（1 分钟）
3. [Making a request](https://academy.claude.com/courses/claude-with-amazon-bedrock/making-a-request)（10 分钟）
4. [Multi-Turn conversations](https://academy.claude.com/courses/claude-with-amazon-bedrock/multi-turn-conversations)（7 分钟）
5. [System prompts](https://academy.claude.com/courses/claude-with-amazon-bedrock/system-prompts)（8 分钟）
6. [Temperature](https://academy.claude.com/courses/claude-with-amazon-bedrock/temperature)（5 分钟）
7. [Streaming](https://academy.claude.com/courses/claude-with-amazon-bedrock/streaming)（7 分钟）
8. [Controlling model output](https://academy.claude.com/courses/claude-with-amazon-bedrock/controlling-model-output)（10 分钟）
9. [Structured data](https://academy.claude.com/courses/claude-with-amazon-bedrock/structured-data)（15 分钟）
10. [Quiz on working with the API](https://academy.claude.com/courses/claude-with-amazon-bedrock/quiz-on-working-with-the-api)（3 分钟）
11. [Prompt evaluation](https://academy.claude.com/courses/claude-with-amazon-bedrock/prompt-evaluation)（2 分钟）
12. [A typical eval workflow](https://academy.claude.com/courses/claude-with-amazon-bedrock/a-typical-eval-workflow)（8 分钟）
13. [Generating test datasets](https://academy.claude.com/courses/claude-with-amazon-bedrock/generating-test-datasets)（10 分钟）
14. [Running the eval](https://academy.claude.com/courses/claude-with-amazon-bedrock/running-the-eval)（15 分钟）
15. [Model based grading](https://academy.claude.com/courses/claude-with-amazon-bedrock/model-based-grading)（15 分钟）
16. [Code based grading](https://academy.claude.com/courses/claude-with-amazon-bedrock/code-based-grading)（10 分钟）
17. [Quiz on prompt evaluations](https://academy.claude.com/courses/claude-with-amazon-bedrock/quiz-on-prompt-evaluations)（5 分钟）
18. [Prompt engineering](https://academy.claude.com/courses/claude-with-amazon-bedrock/prompt-engineering)（10 分钟）
19. [Being clear and direct](https://academy.claude.com/courses/claude-with-amazon-bedrock/being-clear-and-direct)（2 分钟）
20. [Being specific](https://academy.claude.com/courses/claude-with-amazon-bedrock/being-specific)（5 分钟）
21. [Structure with XML tags](https://academy.claude.com/courses/claude-with-amazon-bedrock/structure-with-xml-tags)（9 分钟）
22. [Providing examples](https://academy.claude.com/courses/claude-with-amazon-bedrock/providing-examples)（7 分钟）
23. [Quiz on prompt engineering](https://academy.claude.com/courses/claude-with-amazon-bedrock/quiz-on-prompt-engineering)（3 分钟）
24. [Introducing tool use](https://academy.claude.com/courses/claude-with-amazon-bedrock/introducing-tool-use)（2 分钟）
25. [Tool functions](https://academy.claude.com/courses/claude-with-amazon-bedrock/tool-functions)（5 分钟）
26. [JSON Schema for tools](https://academy.claude.com/courses/claude-with-amazon-bedrock/json-schema-for-tools)（5 分钟）
27. [Handling tool use responses](https://academy.claude.com/courses/claude-with-amazon-bedrock/handling-tool-use-responses)（7 分钟）
28. [Running tool functions](https://academy.claude.com/courses/claude-with-amazon-bedrock/running-tool-functions)（10 分钟）
29. [Sending tool results](https://academy.claude.com/courses/claude-with-amazon-bedrock/sending-tool-results)（7 分钟）
30. [Multi-Turn conversations with tools](https://academy.claude.com/courses/claude-with-amazon-bedrock/multi-turn-conversations-with-tools)（9 分钟）
31. [Adding multiple tools](https://academy.claude.com/courses/claude-with-amazon-bedrock/adding-multiple-tools)（7 分钟）
32. [Batch tool use](https://academy.claude.com/courses/claude-with-amazon-bedrock/batch-tool-use)（9 分钟）
33. [Structured data with tools](https://academy.claude.com/courses/claude-with-amazon-bedrock/structured-data-with-tools)（8 分钟）
34. [Flexible tool extraction](https://academy.claude.com/courses/claude-with-amazon-bedrock/flexible-tool-extraction)（9 分钟）
35. [The text editor tool](https://academy.claude.com/courses/claude-with-amazon-bedrock/the-text-editor-tool)（7 分钟）
36. [Quiz on tool use](https://academy.claude.com/courses/claude-with-amazon-bedrock/quiz-on-tool-use)（3 分钟）
37. [Introducing Retrieval Augmented Generation](https://academy.claude.com/courses/claude-with-amazon-bedrock/introducing-retrieval-augmented-generation)（3 分钟）
38. [Text chunking strategies](https://academy.claude.com/courses/claude-with-amazon-bedrock/text-chunking-strategies)（10 分钟）
39. [Text embeddings](https://academy.claude.com/courses/claude-with-amazon-bedrock/text-embeddings)（5 分钟）
40. [The full RAG flow](https://academy.claude.com/courses/claude-with-amazon-bedrock/the-full-rag-flow)（4 分钟）
41. [Implementing the RAG flow](https://academy.claude.com/courses/claude-with-amazon-bedrock/implementing-the-rag-flow)（15 分钟）
42. [BM25 lexical search](https://academy.claude.com/courses/claude-with-amazon-bedrock/bm25-lexical-search)（5 分钟）
43. [A multi-search RAG pipeline](https://academy.claude.com/courses/claude-with-amazon-bedrock/a-multi-search-rag-pipeline)（7 分钟）
44. [Reranking results](https://academy.claude.com/courses/claude-with-amazon-bedrock/reranking-results)（7 分钟）
45. [Contextual retrieval](https://academy.claude.com/courses/claude-with-amazon-bedrock/contextual-retrieval)（9 分钟）
46. [Quiz on Retrieval Augmented Generation](https://academy.claude.com/courses/claude-with-amazon-bedrock/quiz-on-retrieval-augmented-generation)（4 分钟）
47. [Extended thinking](https://academy.claude.com/courses/claude-with-amazon-bedrock/extended-thinking)（7 分钟）
48. [Image support](https://academy.claude.com/courses/claude-with-amazon-bedrock/image-support)（9 分钟）
49. [PDF support](https://academy.claude.com/courses/claude-with-amazon-bedrock/pdf-support)（6 分钟）
50. [Citations](https://academy.claude.com/courses/claude-with-amazon-bedrock/citations)（4 分钟）
51. [Prompt caching](https://academy.claude.com/courses/claude-with-amazon-bedrock/prompt-caching)（2 分钟）
52. [Rules of prompt caching](https://academy.claude.com/courses/claude-with-amazon-bedrock/rules-of-prompt-caching)（10 分钟）
53. [Quiz on features of Claude](https://academy.claude.com/courses/claude-with-amazon-bedrock/quiz-on-features-of-claude)（3 分钟）
54. [Introducing MCP](https://academy.claude.com/courses/claude-with-amazon-bedrock/introducing-mcp)（2 分钟）
55. [MCP clients](https://academy.claude.com/courses/claude-with-amazon-bedrock/mcp-clients)（2 分钟）
56. [Project setup](https://academy.claude.com/courses/claude-with-amazon-bedrock/project-setup)（1 分钟）
57. [Defining tools with MCP](https://academy.claude.com/courses/claude-with-amazon-bedrock/defining-tools-with-mcp)（9 分钟）
58. [The server inspector](https://academy.claude.com/courses/claude-with-amazon-bedrock/the-server-inspector)（4 分钟）
59. [Implementing a client](https://academy.claude.com/courses/claude-with-amazon-bedrock/implementing-a-client)（10 分钟）
60. [Defining resources](https://academy.claude.com/courses/claude-with-amazon-bedrock/defining-resources)（4 分钟）
61. [Accessing resources](https://academy.claude.com/courses/claude-with-amazon-bedrock/accessing-resources)（9 分钟）
62. [Defining prompts](https://academy.claude.com/courses/claude-with-amazon-bedrock/defining-prompts)（9 分钟）
63. [Prompts in the client](https://academy.claude.com/courses/claude-with-amazon-bedrock/prompts-in-the-client)（7 分钟）
64. [MCP review](https://academy.claude.com/courses/claude-with-amazon-bedrock/mcp-review)（2 分钟）
65. [Quiz on Model Context Protocol](https://academy.claude.com/courses/claude-with-amazon-bedrock/quiz-on-model-context-protocol)（6 分钟）
66. [Claude Code in action](https://academy.claude.com/courses/claude-with-amazon-bedrock/claude-code-in-action)（2 分钟）
67. [Adding MCP servers to Claude Code](https://academy.claude.com/courses/claude-with-amazon-bedrock/enhancements-with-mcp-servers)（5 分钟）
68. [Parallelizing Claude Code](https://academy.claude.com/courses/claude-with-amazon-bedrock/parallelizing-claude-code)（3 分钟）
69. [Automated debugging](https://academy.claude.com/courses/claude-with-amazon-bedrock/automated-debugging)（3 分钟）
70. [Computer Use](https://academy.claude.com/courses/claude-with-amazon-bedrock/computer-use)（3 分钟）
71. [How Computer Use works](https://academy.claude.com/courses/claude-with-amazon-bedrock/how-computer-use-works)（3 分钟）
72. [Qualities of agents](https://academy.claude.com/courses/claude-with-amazon-bedrock/qualities-of-agents)（3 分钟）
73. [Final assessment quiz](https://academy.claude.com/courses/claude-with-amazon-bedrock/final-assessment-quiz)（15 分钟）

### Claude on Google Cloud

<https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai>

1. [Accessing the API](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/accessing-the-api)（3 分钟）
2. [Vertex AI Setup](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/vertex-ai-setup)（6 分钟）
3. [Making a request](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/making-a-request)（10 分钟）
4. [Multi-turn conversations](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/multi-turn-conversations)（7 分钟）
5. [System prompts](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/system-prompts)（9 分钟）
6. [Temperature](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/temperature)（7 分钟）
7. [Response streaming](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/response-streaming)（10 分钟）
8. [Controlling model output](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/controlling-model-output)（7 分钟）
9. [Structured data](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/structured-data)（9 分钟）
10. [Quiz on accessing Claude with the API](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/quiz-on-accessing-claude-with-the-api)（5 分钟）
11. [Prompt evaluation](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/prompt-evaluation)（2 分钟）
12. [A typical eval workflow](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/a-typical-eval-workflow)（8 分钟）
13. [Generating test datasets](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/generating-test-datasets)（15 分钟）
14. [Running the eval](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/running-the-eval)（15 分钟）
15. [Model based grading](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/model-based-grading)（10 分钟）
16. [Code based grading](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/code-based-grading)（15 分钟）
17. [Quiz on prompt evaluation](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/quiz-on-prompt-evaluation)（3 分钟）
18. [Prompt engineering](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/prompt-engineering)（5 分钟）
19. [Being clear and direct](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/being-clear-and-direct)（2 分钟）
20. [Being specific](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/being-specific)（5 分钟）
21. [Structure with XML tags](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/structure-with-xml-tags)（7 分钟）
22. [Providing examples](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/providing-examples)（7 分钟）
23. [Quiz on prompt engineering techniques](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/quiz-on-prompt-engineering-techniques)（5 分钟）
24. [Introducing tool use](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/introducing-tool-use)（2 分钟）
25. [Project overview](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/project-overview)（2 分钟）
26. [Tool functions](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/tool-functions)（7 分钟）
27. [Tool schemas](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/tool-schemas)（7 分钟）
28. [Handling message blocks](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/handling-message-blocks)（7 分钟）
29. [Sending tool results](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/sending-tool-results)（7 分钟）
30. [Multi-turn conversations with tools](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/multi-turn-conversations-with-tools)（10 分钟）
31. [Implementing multiple turns](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/implementing-multiple-turns)（15 分钟）
32. [Using multiple tools](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/using-multiple-tools)（7 分钟）
33. [The batch tool](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/the-batch-tool)（10 分钟）
34. [Tools for structured data](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/tools-for-structured-data)（9 分钟）
35. [The text edit tool](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/the-text-edit-tool)（5 分钟）
36. [The web search tool](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/the-web-search-tool)（7 分钟）
37. [Quiz on tool use with Claude](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/quiz-on-tool-use-with-claude)（5 分钟）
38. [Introducing Retrieval Augmented Generation](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/introducing-retrieval-augmented-generation)（2 分钟）
39. [Text chunking strategies](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/text-chunking-strategies)（10 分钟）
40. [Text embeddings](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/text-embeddings)（7 分钟）
41. [The full RAG flow](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/the-full-rag-flow)（6 分钟）
42. [Implementing the RAG flow](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/implementing-the-rag-flow)（15 分钟）
43. [BM25 lexical search](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/bm25-lexical-search)（5 分钟）
44. [A Multi-index RAG pipeline](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/a-multi-index-rag-pipeline)（8 分钟）
45. [Reranking results](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/reranking-results)（10 分钟）
46. [Contextual retrieval](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/contextual-retrieval)（7 分钟）
47. [Quiz on Retrieval Augmented Generation](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/quiz-on-retrieval-augmented-generation)（6 分钟）
48. [Extended thinking](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/extended-thinking)（10 分钟）
49. [Image support](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/image-support)（10 分钟）
50. [Citations](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/citations)（7 分钟）
51. [Prompt caching](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/prompt-caching)（2 分钟）
52. [Rules of prompt caching](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/rules-of-prompt-caching)（7 分钟）
53. [Prompt caching in action](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/prompt-caching-in-action)（8 分钟）
54. [Quiz on features of Claude](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/quiz-on-features-of-claude)（5 分钟）
55. [Introducing MCP](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/introducing-mcp)（2 分钟）
56. [MCP clients](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/mcp-clients)（2 分钟）
57. [Project setup](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/project-setup)（7 分钟）
58. [Defining tools with MCP](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/defining-tools-with-mcp)（10 分钟）
59. [The server inspector](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/the-server-inspector)（4 分钟）
60. [Implementing a client](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/implementing-a-client)（7 分钟）
61. [Defining resources](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/defining-resources)（5 分钟）
62. [Accessing resources](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/accessing-resources)（9 分钟）
63. [Defining prompts](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/defining-prompts)（9 分钟）
64. [Prompts in the client](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/prompts-in-the-client)（7 分钟）
65. [MCP review](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/mcp-review)（2 分钟）
66. [Quiz on Model Context Protocol](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/quiz-on-model-context-protocol)（5 分钟）
67. [Agents and workflows](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/agents-and-workflows)（2 分钟）
68. [Parallelization workflows](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/parallelization-workflows)（3 分钟）
69. [Chaining workflows](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/chaining-workflows)（3 分钟）
70. [Routing workflows](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/routing-workflows)（2 分钟）
71. [Agents and tools](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/agents-and-tools)（3 分钟）
72. [Environment inspection](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/environment-inspection)（2 分钟）
73. [Workflows vs agents](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/workflows-vs-agents)（2 分钟）
74. [Quiz on agents and workflows](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/quiz-on-agents-and-workflows)（5 分钟）
75. [Final assessment quiz](https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/final-assessment-quiz)（20 分钟）

### Deploying Claude Enterprise with confidence: The five decisions that shape your rollout

<https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence>

1. [Five decisions and the frame](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/five-decisions-and-the-frame)（8 分钟）
2. [Owners and intake](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/owners-and-intake)（6 分钟）
3. [Prerequisites](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/prerequisites)（10 分钟）
4. [One organization or many](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/one-organization-or-many)（7 分钟）
5. [Your groups](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/your-groups)（9 分钟）
6. [Surfaces each group gets](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/surfaces-each-group-gets)（10 分钟）
7. [Connectors](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/connectors)（10 分钟）
8. [Governing customizations](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/governing-customizations)（10 分钟）
9. [Spend caps](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/spend-caps)（9 分钟）
10. [Managing spend](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/managing-spend)（10 分钟）
11. [Visibility: what you can measure](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/visibility-what-you-can-measure)（10 分钟）
12. [Adoption signals](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/adoption-signals)（7 分钟）
13. [How the decisions connect](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/how-the-decisions-connect)（7 分钟）
14. [When a new product arrives](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/when-a-new-product-arrives)（7 分钟）
15. [Course quiz](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/certificate-quiz)（10 分钟）

### Introduction to agent skills

<https://academy.claude.com/courses/introduction-to-agent-skills>

1. [What are skills?](https://academy.claude.com/courses/introduction-to-agent-skills/what-are-skills)（9 分钟，有视频）
2. [Configuration and multi-file skills](https://academy.claude.com/courses/introduction-to-agent-skills/configuration-and-multi-file-skills)（10 分钟，有视频）
3. [Sharing skills](https://academy.claude.com/courses/introduction-to-agent-skills/sharing-skills)（15 分钟，有视频）
4. [Troubleshooting skills](https://academy.claude.com/courses/introduction-to-agent-skills/troubleshooting-skills)（8 分钟，有视频）
5. [Creating your first skill](https://academy.claude.com/courses/introduction-to-agent-skills/creating-your-first-skill)（10 分钟，有视频）
6. [Skills vs. other Claude Code features](https://academy.claude.com/courses/introduction-to-agent-skills/skills-vs-other-claude-code-features)（6 分钟，有视频）

### Introduction to Claude Cowork

<https://academy.claude.com/courses/introduction-to-claude-cowork>

1. [What is Claude Cowork](https://academy.claude.com/courses/introduction-to-claude-cowork/what-is-cowork)（15 分钟，有视频）
2. [Setting up Claude Cowork](https://academy.claude.com/courses/introduction-to-claude-cowork/getting-set-up)（20 分钟）
3. [What Claude Cowork can do for you](https://academy.claude.com/courses/introduction-to-claude-cowork/scheduled-tasks)（10 分钟，有视频）
4. [Hand Claude Cowork your first task](https://academy.claude.com/courses/introduction-to-claude-cowork/the-task-loop)（25 分钟，有视频）
5. [Get better results faster](https://academy.claude.com/courses/introduction-to-claude-cowork/research-analysis-at-scale)（2 分钟）
6. [Standing context: Global instructions and projects](https://academy.claude.com/courses/introduction-to-claude-cowork/giving-cowork-context)（15 分钟）
7. [Skills: Teach Claude Cowork your way](https://academy.claude.com/courses/introduction-to-claude-cowork/file-document-tasks)（10 分钟）
8. [Plugins: Encode your team's expertise](https://academy.claude.com/courses/introduction-to-claude-cowork/plugins-cowork-as-a-specialist)（15 分钟，有视频）
9. [Claude in Chrome](https://academy.claude.com/courses/introduction-to-claude-cowork/claude-in-chrome)（10 分钟，有视频）
10. [Claude for Microsoft 365](https://academy.claude.com/courses/introduction-to-claude-cowork/claude-for-microsoft-365)（5 分钟，有视频）
11. [Best practices for working safely](https://academy.claude.com/courses/introduction-to-claude-cowork/permissions-usage-choosing-your-model)（9 分钟）
12. [Validating skills for plugins](https://academy.claude.com/courses/introduction-to-claude-cowork/validating-skills-for-plugins)（8 分钟）
13. [Share what you build with your team](https://academy.claude.com/courses/introduction-to-claude-cowork/share-what-you-build-with-your-team)（8 分钟）
14. [Wrap up and next steps](https://academy.claude.com/courses/introduction-to-claude-cowork/troubleshooting-next-steps)（2 分钟）
15. [Quiz on Claude Cowork](https://academy.claude.com/courses/introduction-to-claude-cowork/quiz-on-claude-cowork)（8 分钟）

### Introduction to Claude Tag

<https://academy.claude.com/courses/introduction-to-claude-tag>

1. [Tag Claude to see what you can do](https://academy.claude.com/courses/introduction-to-claude-tag/tag-claude-and-see-what-happens)（10 分钟）
2. [Claude in a DM](https://academy.claude.com/courses/introduction-to-claude-tag/claude-in-a-dm)（15 分钟）
3. [Claude in a public channel](https://academy.claude.com/courses/introduction-to-claude-tag/claude-in-a-public-channel)（15 分钟）
4. [Claude in a private channel](https://academy.claude.com/courses/introduction-to-claude-tag/claude-in-a-private-channel)（10 分钟）
5. [Pick the right place for the work](https://academy.claude.com/courses/introduction-to-claude-tag/pick-the-right-place-for-the-work)（10 分钟）
6. [Refine Claude's work through memory and instructions](https://academy.claude.com/courses/introduction-to-claude-tag/refine-claudes-learning-through-feedback)（10 分钟）
7. [Proactivity: let Claude reply without being tagged](https://academy.claude.com/courses/introduction-to-claude-tag/proactivity-let-claude-reply-without-being-tagged)（15 分钟）
8. [Put recurring work on a schedule](https://academy.claude.com/courses/introduction-to-claude-tag/put-recurring-work-on-a-schedule)（10 分钟）
9. [Write a request Claude can work with](https://academy.claude.com/courses/introduction-to-claude-tag/write-a-request-claude-can-work-with)（15 分钟）
10. [Expand what Claude owns](https://academy.claude.com/courses/introduction-to-claude-tag/expand-what-claude-owns)（15 分钟）
11. [Review your team's habits](https://academy.claude.com/courses/introduction-to-claude-tag/review-your-teams-habits)（10 分钟）
12. [Course quiz](https://academy.claude.com/courses/introduction-to-claude-tag/course-quiz)（15 分钟）

### Introduction to evals

<https://academy.claude.com/courses/introduction-to-evals>

1. [When to use what model](https://academy.claude.com/courses/introduction-to-evals/when-to-use-what-model)（10 分钟，有视频）
2. [Build a minimum viable eval](https://academy.claude.com/courses/introduction-to-evals/build-a-minimum-viable-eval)（15 分钟，有视频）
3. [Iterate the prompt before you upgrade the model](https://academy.claude.com/courses/introduction-to-evals/iterate-the-prompt-before-you-upgrade-the-model)（10 分钟，有视频）
4. [Evals in production: CI, batch, and drift](https://academy.claude.com/courses/introduction-to-evals/evals-in-production)（10 分钟，有视频）
5. [Course quiz](https://academy.claude.com/courses/introduction-to-evals/course-quiz)（10 分钟）

### Introduction to Model Context Protocol

<https://academy.claude.com/courses/introduction-to-model-context-protocol>

1. [Introducing MCP](https://academy.claude.com/courses/introduction-to-model-context-protocol/introducing-mcp)（2 分钟）
2. [MCP clients](https://academy.claude.com/courses/introduction-to-model-context-protocol/mcp-clients)（2 分钟）
3. [Defining tools with MCP](https://academy.claude.com/courses/introduction-to-model-context-protocol/defining-tools-with-mcp)（10 分钟）
4. [The server inspector](https://academy.claude.com/courses/introduction-to-model-context-protocol/the-server-inspector)（3 分钟）
5. [Implementing a client](https://academy.claude.com/courses/introduction-to-model-context-protocol/implementing-a-client)（10 分钟）
6. [Defining resources](https://academy.claude.com/courses/introduction-to-model-context-protocol/defining-resources)（8 分钟）
7. [Accessing resources](https://academy.claude.com/courses/introduction-to-model-context-protocol/accessing-resources)（7 分钟）
8. [Defining prompts](https://academy.claude.com/courses/introduction-to-model-context-protocol/defining-prompts)（5 分钟）
9. [Prompts in the client](https://academy.claude.com/courses/introduction-to-model-context-protocol/prompts-in-the-client)（7 分钟）
10. [Final assessment on MCP](https://academy.claude.com/courses/introduction-to-model-context-protocol/final-assessment-on-mcp)（5 分钟）
11. [MCP review](https://academy.claude.com/courses/introduction-to-model-context-protocol/mcp-review)（2 分钟）

### Introduction to subagents

<https://academy.claude.com/courses/introduction-to-subagents>

1. [What are subagents?](https://academy.claude.com/courses/introduction-to-subagents/what-are-subagents)（5 分钟，有视频）
2. [Creating a subagent](https://academy.claude.com/courses/introduction-to-subagents/creating-a-subagent)（10 分钟，有视频）
3. [Designing effective subagents](https://academy.claude.com/courses/introduction-to-subagents/designing-effective-subagents)（10 分钟，有视频）
4. [Using subagents effectively](https://academy.claude.com/courses/introduction-to-subagents/using-subagents-effectively)（10 分钟，有视频）

### Model Context Protocol: Advanced topics

<https://academy.claude.com/courses/model-context-protocol-advanced-topics>

1. [Sampling](https://academy.claude.com/courses/model-context-protocol-advanced-topics/sampling)（9 分钟）
2. [Sampling walkthrough](https://academy.claude.com/courses/model-context-protocol-advanced-topics/sampling-walkthrough)（15 分钟）
3. [Log and progress notifications](https://academy.claude.com/courses/model-context-protocol-advanced-topics/log-and-progress-notifications)（7 分钟）
4. [Notifications walkthrough](https://academy.claude.com/courses/model-context-protocol-advanced-topics/notifications-walkthrough)（15 分钟）
5. [Roots](https://academy.claude.com/courses/model-context-protocol-advanced-topics/roots)（2 分钟）
6. [Roots walkthrough](https://academy.claude.com/courses/model-context-protocol-advanced-topics/roots-walkthrough)（15 分钟）
7. [JSON message types](https://academy.claude.com/courses/model-context-protocol-advanced-topics/json-message-types)（2 分钟）
8. [The STDIO transport](https://academy.claude.com/courses/model-context-protocol-advanced-topics/the-stdio-transport)（2 分钟）
9. [The StreamableHTTP transport](https://academy.claude.com/courses/model-context-protocol-advanced-topics/the-streamablehttp-transport)（2 分钟）
10. [StreamableHTTP in depth](https://academy.claude.com/courses/model-context-protocol-advanced-topics/streamablehttp-in-depth)（2 分钟）
11. [State and the StreamableHTTP transport](https://academy.claude.com/courses/model-context-protocol-advanced-topics/state-and-the-streamablehttp-transport)（2 分钟）
12. [Assessment on MCP concepts](https://academy.claude.com/courses/model-context-protocol-advanced-topics/assessment-on-mcp-concepts)（8 分钟）

### Teaching AI Fluency

<https://academy.claude.com/courses/teaching-ai-fluency>

1. [Welcome & approaches to teaching AI Fluency](https://academy.claude.com/courses/teaching-ai-fluency/welcome-approaches-to-teaching-ai-fluency)（30 分钟，有视频）
2. [The Delegation-Diligence loop](https://academy.claude.com/courses/teaching-ai-fluency/the-delegation-diligence-loop)（30 分钟，有视频）
3. [How do we assess the 4Ds?](https://academy.claude.com/courses/teaching-ai-fluency/how-do-we-assess-the-4ds)（45 分钟，有视频）
4. [AI's impact and your discipline](https://academy.claude.com/courses/teaching-ai-fluency/ai-s-impact-and-your-discipline)（1 小时，有视频）
5. [The Description-Discernment loop](https://academy.claude.com/courses/teaching-ai-fluency/the-description-discernment-loop)（30 分钟，有视频）
6. [Designing assignments for AI Fluency](https://academy.claude.com/courses/teaching-ai-fluency/designing-assignments-for-ai-fluency)（45 分钟，有视频）
7. [Applying discipline expertise to AI Fluency](https://academy.claude.com/courses/teaching-ai-fluency/applying-discipline-expertise-to-ai-fluency)（25 分钟，有视频）
8. [Course quiz](https://academy.claude.com/courses/teaching-ai-fluency/certificate-of-completion)（9 分钟）

### Tool use with the Messages API

<https://academy.claude.com/courses/tool-use-with-the-messages-api>

1. [Creating tools that Claude picks](https://academy.claude.com/courses/tool-use-with-the-messages-api/creating-tools-that-claude-picks)（9 分钟，有视频）
2. [Parallel tool calling: Cut the latency](https://academy.claude.com/courses/tool-use-with-the-messages-api/parallel-tool-calling)（10 分钟，有视频）
3. [Code execution: Claude runs the code it writes](https://academy.claude.com/courses/tool-use-with-the-messages-api/code-execution)（8 分钟，有视频）
4. [Cut the cost of tool-heavy workflows](https://academy.claude.com/courses/tool-use-with-the-messages-api/cut-the-cost-of-tool-heavy-workflows)（15 分钟，有视频）
5. [Strict tool use: Stop rejecting your own calls](https://academy.claude.com/courses/tool-use-with-the-messages-api/strict-tool-use)（10 分钟，有视频）
6. [Streaming tool calls: No more frozen spinners](https://academy.claude.com/courses/tool-use-with-the-messages-api/streaming-tool-calls)（8 分钟，有视频）
7. [Web search: Answers from the sites you trust](https://academy.claude.com/courses/tool-use-with-the-messages-api/web-search)（7 分钟，有视频）
8. [Computer use: Automate desktop software with no API](https://academy.claude.com/courses/tool-use-with-the-messages-api/computer-use)（9 分钟）
9. [Course quiz](https://academy.claude.com/courses/tool-use-with-the-messages-api/course-quiz)（10 分钟）
10. [Start fixing your own tools](https://academy.claude.com/courses/tool-use-with-the-messages-api/next-steps)（2 分钟）
