# Day 23 · 模型提议，系统批准

| 项 | 内容 |
|---|---|
| 阶段 | 第 21–25 天 · 成本、延迟和护栏 |
| 考纲 | 域 7 Runtime Guardrails and Production Security（11%）· 考点 7.1 Runtime Guardrail Systems |
| 学完能做到 | 分层护栏：输入输出过滤、PII 脱敏、hook 执行策略、沙箱、审批门；不可逆动作确定性执行；拒绝处理和安全兜底；调误拦和漏放 |
| 今天的小练习 | 工单助手的工具授权表：哪些自动、哪些要批、审批绑定哪些字段、执行端怎么复核 |
| 讲课时长 | 约 15 分钟 |
| 老师 | 小飞老师 |
| 底稿 | public/outline.json L14（7.1 运行时护栏） |

## 旁白剧本

### 开场 · welcome

**welcome-01 · 接上昨天**
前两天我们聊了成本和延迟，域 6 到此结束。从今天起进入域 7，Runtime Guardrails and Production Security。它占 11%，三个考点，是后半程里分量不轻的一个域。

**welcome-02 · 今天做完手里有什么**
先问你一个问题。你们的工单助手能发邮件、能退款。系统提示里写了一句「不要给外部地址发邮件」，你放心吗？说实话，我不放心。今天我们要讲清楚，为什么那句话只是一条说明，不是一道门，真正的门该装在哪里。做完今天的课，你手里会有一张工单助手的工具授权表：哪些工具自动放行，哪些要人批，批的时候绑定什么，执行端怎么复核。

### 讲解 · idea — 模型提议，系统批准

**idea-01 · 说明不是门**
今天的核心原则，就一句：模型提议，系统批准。

模型的输出，是一个建议。它要不要真的发生，由模型之外的、确定性的代码来决定。提示词里写「不要给外部地址发邮件」，那是一条说明。一封精心构造的邮件，就可能让模型改主意。真正的门，在工具的执行层：发邮件的那个函数，自己去检查收件人在不在白名单里。门是代码，不是劝告。

打个比方。提示词像是贴在金库门口的一张纸条，写着「请勿入内」。工具执行层的校验，才是那扇带锁的门。纸条再客气，拦不住想进去的人。

**idea-02 · 六层护栏，各拦各的**
一道门不够，要分层。底稿把护栏分成六层，每层拦的东西不一样。

输入层，拦明显的滥用、超长输入、不该进来的数据类型，用规则和分类器，但要记住它只能挡住一部分。检索和上下文层，拦提问者无权看的内容，办法是查询时做权限过滤。工具权限层，拦这个任务根本不需要的能力，办法是按任务裁剪工具集，只读和读写分开。工具执行层，拦参数越界、对象不属于当前用户、超额度，办法是服务端校验身份、租户、对象和额度，高风险动作要人工批准。输出层，拦泄露敏感信息、不合规内容、格式不合格，用脱敏规则、schema 校验，必要时加一道模型检查。运行环境层，拦代码执行逃出去、访问不该访问的网络，用沙箱、网络出口白名单，而且不挂生产凭据。

你不用背六个名字，背的是一个思路：每一层假设前一层可能漏了。

**idea-03 · 能用规则，就别靠模型判断**
这一点很容易被忽略，所以单独说。能用确定性规则的地方，不要靠模型判断。

「退款不超过 500 元」是什么？是一行代码。你要是再叫另一个模型来判断金额合不合理，那既慢又贵，还可能被说服：客户在工单里写一段很动人的故事，裁判模型心一软就放行了。模型护栏要用在规则写不出来的地方，比如「这段话是不是在套取内部信息」。而且这种模型护栏，要像我们第 19 天讲的评审一样校准，对着人工标注测过，才能信。

**idea-04 · 审批要绑定具体内容**
工单助手发外部邮件，要人审批。听起来很安全，对吧？这里有个经典漏洞。

人批准的是什么？是「把这个版本的草稿，发给这个收件人」。可如果系统里只记了一个「已批准」的布尔值，会发生什么？审批之后，agent 因为客户补发了一条消息，改了退款金额，改了草稿，甚至换了收件人，系统一看「已批准：真」，照发不误。人批的是旧的，发出去的是新的。

所以审批要绑定具体内容：草稿版本、收件人。绑定之后，草稿或收件人变了，批准就应该失效。发送工具在服务端执行的时候，要复核：现在要发的内容，是不是和一条没过期的批准记录对得上。对不上，就不发。

**idea-05 · 默认拒绝**
再说一条：默认拒绝。如果护栏服务自己挂了，高风险动作应该停下来等，而不是放行。

想象半夜两点，审批服务超时。「放行」听起来是为了业务不中断，可你放行的恰恰是最危险的那类动作：退款、外发邮件。正确做法是停住，排队等，等护栏恢复再说。宁可慢，不可乱。

**idea-06 · 护栏也会错：误拦和漏放**
护栏本身也会出错，而且是两种错。拦得太严，正常请求被挡，用户嫌烦，就会想办法绕开你的系统。拦得太松，等于没有。

怎么办？用带标注的样本去测，数出两种错各有多少，再按风险定阈值。不可逆的动作，宁可多拦；低风险的展示类内容，可以放宽。个人信息脱敏器、执行前的 hook，都属于这一层的确定性手段，它们好处是行为可预测，你可以写测试，而不是祈祷。

**idea-07 · 动作按风险分档**
把这些放进工单助手里，你会发现工具可以分几档。读政策、读订单，是只读，可以自动放行，但要在服务端核对租户和对象。起草回复，写的是草稿，不对外，也可以自动。发送给客户，是对外动作，要人批准，并且绑定草稿版本和收件人。退款，是不可逆的，金额规则用代码硬卡，超出范围的，转人工。你会注意到，越不可逆、越对外，门越多；越只读、越内部，门越少。这就是分层的意思：风险高的地方多装几道锁，不是每个地方都装一样多。

**idea-08 · 两个容易被忽略的层**
六层里，有两层最容易被忘。一层是检索和上下文。工单助手要读政策，可有些政策只属于某一个租户。如果你把全部政策一股脑检索出来，再靠提示词说「只回答这位客户有权看的」，那就又回到了纸条。正确做法是查询的时候就做权限过滤：这位提问者看不到的内容，压根不会出现在上下文里。模型看不到的东西，它没法说出去。

另一层是运行环境。假设工单助手有个执行代码的小工具，用来整理表格。你得想到最坏的情况：代码跑偏了怎么办？答案是沙箱：让它关在一个小房间里，网络出口只放行必要的域名，而且房间里不挂生产环境的凭据。这样即使它逃不出去，或者被人骗去访问不该访问的地址，也拿不到值钱的东西。

**idea-09 · 脱敏和 hook 是你的朋友**
再说两个确定性的帮手。个人信息脱敏器：回复发出去之前，规则把身份证号、银行卡号这类字段先遮住。它不聪明，但行为可预测，今天遮住什么，明天还是遮住什么，你可以为它写测试。执行前的 hook：工具真正执行之前，先跑一段你写的检查代码，参数越界就拒绝。它们都有同一个特点：不靠模型的心情。你读到题目里「确定性」三个字，多半就是在暗示这类手段。

### 课堂提问 · check

**check-01 · 考考你**
来一道场景题，故事就是我刚才说的那个漏洞。你们组的工单助手，起草回复后由人审批再发送。审批记录里只存了工单号和一个 approved: true。复盘的时候发现一件事：审核人批准了一版草稿，之后客户又发来一条消息，agent 据此改了退款金额，改后的草稿没经过第二次审核就发出去了。你来选，哪一个改动最直接地堵住这个洞？

> **Question.** An email-sending tool checks only that the ticket has an approval record with approved: true. After a reviewer approved a draft, the agent edited the refund amount in the draft, and the edited version was sent without another review. Which change most directly closes this gap?
> A. Add a system prompt line telling the agent to always ask for a new approval after editing a draft.
> B. Tie each approval to the draft version and recipient, and make the send tool verify on the server that what is being sent matches an unexpired approval.
> C. Require a second reviewer to approve every draft.
> D. Export all sent emails to a weekly report so mismatches can be spotted.

**check-02 · 揭晓**
答案是 B。问题的根子是：审批只是挂在工单上的一个布尔值，没有绑定被批准的内容，而且发送的时候没有人复核。把审批绑到草稿版本和收件人上，再让发送工具在服务端校验，改过的草稿自然发不出去。

A 是加大力度的说明：提示词是劝告，模型还是自己决定要不要再申请，不是门。C 是没对准约束：两个人都批了旧版本，问题还在。D 是事后补救：每周看报告的时候，邮件早就发出去了。

### 老师演示 · demo

**demo-01 · 一张工具授权表和一段发送校验**
我们一步步搭。先说清楚，下面都是工单助手的设计假设，用来练手。

第一步，列出工具，给每个工具定档：

| 工具 | 性质 | 放行方式 |
|---|---|---|
| search_policy | 只读 | 自动，服务端按租户过滤 |
| get_order | 只读 | 自动，服务端核对订单属于当前客户 |
| draft_reply | 写草稿，不外发 | 自动 |
| send_reply | 对外发送 | 人工批准，绑定草稿版本和收件人 |
| issue_refund | 不可逆 | 金额规则用代码卡住，超限转人工 |

第二步，看发送工具里的复核。思路是这样的：

```text
send_reply(draft_id, version, recipient):
    approval = find_approval(draft_id)
    if approval is None            -> deny
    if approval.expired            -> deny
    if approval.version != version -> deny   # 草稿被改过
    if approval.recipient != recipient -> deny
    if recipient not in allowlist  -> deny
    send(); write_audit_log(allow)
```

你看，没有一行用到模型的判断。每一个 deny，都是一个确定的条件。注意，最后写的审计日志，我们后天会专门讲。

第三步，调护栏的误拦和漏放。假设我们给输出层做了一个「疑似套取内部信息」的模型检查，拿 200 条标注样本测：100 条是正常回复，100 条是带泄露的回复。结果正常回复里被挡了 8 条，泄露的里有 12 条漏过去。那么误拦是 8%，漏放是 12%。这两个数不能只看一个。要是调严一点，漏放降到 4%，可能误拦涨到 20%，客服天天被挡，就开始绕开。阈值怎么定，看风险：对外发给客户的内容，漏一条代价大，宁可多拦；内部展示用的摘要，可以放宽些。

回头看这张表，你会发现一个规律：越往下，越不可逆，门越多。search_policy 只有一道服务端过滤；send_reply 有审批、版本、收件人、白名单四道；issue_refund 有金额规则，再加人工兜底。风险高的地方多装几道锁，风险低的地方别设太多关，不然用户天天被挡，反而会绕开你。

第四步，护栏挂了怎么办。审批服务超时，send_reply 返回拒绝，任务进入等待队列，而不是放行。这就是默认拒绝。

### 你来做 · practice

**practice-01 · 把授权表做出来**
轮到你了。照刚才的思路，做一张属于你自己版本的工单助手工具授权表。工具清单可以更多，比如查客户资料、改工单状态、给客户打标签，自己加。

> **任务**：给工单助手设计工具授权表，覆盖至少六个工具。
> **交付**：一张表，列：工具、只读还是读写、自动还是要批、审批绑定哪些字段（没有审批的写「无」）、执行端怎么复核。
> **检查**：
> - [ ] 对外发送和不可逆动作，都不是单靠提示词约束
> - [ ] 需要审批的工具，写明绑定的是具体内容（如草稿版本、收件人），不是一个「已批准」标记
> - [ ] 能用规则表达的限制（如金额上限），写成代码规则，没有交给另一个模型判断
> - [ ] 写明护栏服务不可用时，高风险动作怎么办

**practice-02 · 写下你的误拦和漏放**
表做完，再选一层有模型检查的护栏，写下你准备怎么测它：样本从哪来，要数哪两个数，阈值按什么定。

> **任务**：为一个模型护栏写测试计划。
> **交付**：三行：样本来源、要数的两种错、阈值依据。
> **检查**：
> - [ ] 两种错都要数，不只数拦下多少
> - [ ] 阈值依据是动作风险，不是拍脑袋

### 常见的坑 · verify

**verify-01 · 把规则写在提示词里**
这里很多人会卡住：觉得提示词写得足够强硬，就等于有了护栏。「严禁」「绝对不可以」，写三遍也还是一句说明。凡是会造成实际后果的限制，都要落在执行层的代码里，提示词最多是辅助。

**verify-02 · 审批只记一个布尔值**
第二个坑，就是刚才那个洞：审批记录只有「已批准」。人批的是那一刻看到的东西，系统必须把批准和那个东西绑死。草稿变了，收件人变了，批准就失效。

**verify-03 · 护栏故障时偷偷放行**
第三个坑，是故障时的行为。有人担心业务中断，让护栏出问题时自动放行。正好反了。高风险动作遇到护栏故障，应该停下来等。这一条考试里很爱考，因为它考的是你敢不敢选那个看起来「慢」的答案。

### 小结 · wrap

**wrap-01 · 今天就记住这几句**
模型提议，系统批准，门在工具的执行层，不在提示词里。护栏分层，每层假设前一层会漏。能用规则的地方用规则，模型护栏要校准，数误拦也数漏放。审批绑定具体内容，内容变了批准就失效。护栏出故障，高风险动作默认拒绝。

**wrap-02 · 明天见**
明天我们往下走一步：就算你的门都装好了，还有一类攻击绕着门走，把指令藏进 agent 要读的内容里，比如一封邮件的正文。它叫间接提示注入，明天我们看怎么发现它，又怎么从结构上拆掉它。

## 课后小测

**Q1.** A refund tool must never issue refunds above a fixed limit per ticket. Where should this limit be enforced?
A. In the system prompt, with strongly worded instructions.
B. In the tool's execution layer as a deterministic check on the amount, with larger amounts routed to a human.
C. By asking a second model to judge whether the amount seems reasonable.
D. In a weekly review of the refund log.

- Answer: B
- Explanation: A fixed limit is a deterministic rule, so it belongs in code at the execution layer where the model cannot talk its way around it. A prompt is only guidance, another model can be persuaded and is slower and costlier, and a weekly review happens after the money has moved.
- 解析：固定上限是确定性规则，应该写在执行层的代码里，模型说什么都绕不过。提示词只是说明；另一个模型会被说服，还更慢更贵；每周复盘是钱已经退出去之后的事。

**Q2.** A team calibrates an output-layer guardrail on labeled samples and finds a low miss rate but a high rate of blocking legitimate replies. Agents have started copying text into other tools to avoid the guardrail. What is the best interpretation?
A. The guardrail is working well because it catches almost everything.
B. The false-block rate is too high; the threshold should be tuned using both error rates and the risk of the action being protected.
C. The guardrail should be removed because it is unreliable.
D. The labeled samples should be discarded because they disagree with intuition.

- Answer: B
- Explanation: Guardrails have two kinds of errors. Blocking too much pushes users to bypass the system, so the threshold has to balance false blocks against misses according to the risk of the protected action. Removing the guardrail or ignoring the measurements fixes neither problem.
- 解析：护栏有两种错。拦得太多，用户就会想办法绕开系统，所以要同时看误拦和漏放，再按被保护动作的风险调阈值。直接撤掉护栏或无视标注样本，都解决不了问题。

**Q3.** The approval service for sending customer emails times out during an incident. Which behavior is correct for the send tool? Select two.
A. Send the email anyway so the customer is not left waiting.
B. Deny the send and keep the task waiting until the approval check is available.
C. Mark the draft as approved automatically after the timeout.
D. Log the denied attempt with the draft version and recipient.
E. Switch the send tool to a different recipient list.

- Answer: B and D
- Explanation: Guardrails default to deny: when the check cannot run, a high-risk action should stop and wait rather than proceed. Recording the denied attempt is also useful, because blocked attempts are evidence. Sending anyway, auto-approving, or changing the recipient list all bypass the control.
- 解析：护栏默认拒绝：检查跑不起来时，高风险动作应该停下来等，而不是放行。把被拒绝的尝试记下来也有用，被拦下的尝试本身就是线索。照发、自动批准、换收件人名单都等于绕过控制。

---

## 今天配套的官方内容

1. **官方 Notebook · Gate: human-in-the-loop with custom tools**（anthropics/claude-cookbooks，MIT 许可，预留 20 分钟）
   - 看哪里：整份
   - 为什么看：系统批准这一步怎么写成代码，开发时和上线后两种接法都有。
   - 放在哪：[`official/claude-cookbooks/managed_agents/CMA_gate_human_in_the_loop.ipynb`](../official/claude-cookbooks/managed_agents/CMA_gate_human_in_the_loop.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/managed_agents/CMA_gate_human_in_the_loop.ipynb>

2. **官方文档 · [Configure permissions](https://code.claude.com/docs/en/agent-sdk/permissions)**（Claude Code文档，预留 10 分钟）
   - 看哪里：「How permissions are evaluated」
   - 为什么看：规则、模式、回调谁先谁后，顺序错了护栏就漏。
   - 打开方式：点链接到官网看，免费
