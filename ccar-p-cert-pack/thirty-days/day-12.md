---
day: 12
title: 凭证暴露和越权
segment: 第 11–15 天 · Integration 上半场（21%，权重最高）
domain: 3 · Integration（21%）
durationMin: 15
teacher: 小飞老师
---

# Day 12 · 凭证暴露和越权

- **学完能做到**：在一份集成设计里找出密钥泄露、权限过宽、代用户越权的地方，并给出缓解。
- **当天小练习**：在一张集成图里圈出 4 处凭证风险，各写一条缓解。

## 开场

欢迎回来。昨天我们给 agent 收了钥匙，今天看钥匙本身放在哪儿、是谁的钥匙。

先说个场面，你可能不陌生。一个团队做了个内部 agent，能查 CRM、能读 Jira、能看日志。为了图方便，三个系统都用了一个管理员账号的 API key，直接写进了 system prompt 里，让模型「需要的时候带上」。上线一周，有人在聊天里问：「你用的是什么 key？」它老老实实地报了出来。

你笑了吧？可这种事真的会发生。今天我们就把这类坑挨个排一遍。

昨天我们审的是工具，今天审的是工具背后的凭证和身份。一个工具权限再小，如果它底层用的是管理员凭证，或者替一个本来没权限的人查了数据，风险照样存在。这一课的问题，在安全评审里一定会被问到，提前想清楚，能省很多返工。

## 讲解 · 第一类：凭证进了上下文

第一条铁律：凭证永远不要进模型的上下文。

不要写在 system prompt 里，不要写在工具描述里，不要作为工具参数让模型去填，也不要出现在工具返回的结果里。

为什么？因为上下文里的任何东西，模型都可能复述出来；被注入攻击诱导的时候，更会主动往外送。还有，上下文会被记日志、会被缓存、可能被拿去做评估，凭证跟着到处流。

正确的做法是：凭证留在你的应用层或工具执行层。模型只说「我要查这个客户的订单」，你的代码在执行工具的时候，从密钥管理服务里取凭证，带上，调接口，把结果里的敏感字段去掉，再交回给模型。模型从头到尾不知道 key 长什么样。

## 讲解 · 第二类：一把万能钥匙

第二类，共用一个高权限的服务账号。

agent 访问所有系统都用同一个管理员身份。这样做的问题是：agent 能做的事，等于管理员能做的事。哪怕你在工具层面限制了，只要底层凭证是管理员的，一旦工具实现有漏洞，或者某个工具参数没校验好，损失就是管理员级别的。

缓解：每个集成用单独的、权限刚好够用的凭证。查 CRM 的只读凭证，就只能读 CRM。凭证要能单独轮换、单独吊销，出了事不用全盘换钥匙。

## 讲解 · 第三类：代用户越权

第三类最隐蔽，也是考题特别爱考的：代用户越权。

场景是这样的：一个企业内部助手，员工 A 问「帮我看一下这个项目的预算文档」。agent 用自己的服务账号去文档系统里查，服务账号什么都能看。可员工 A 本人其实没有这份文档的权限。agent 就把 A 本来看不到的东西给了 A。

这就是越权：agent 的权限比提问的人大，它替人做了这个人自己做不了的事。

缓解：agent 代表用户访问资源的时候，要按用户本人的身份和权限去访问。常见做法是把用户的身份传下去，用用户授权的令牌去调接口，或者在返回结果之前按用户的权限做过滤。原则是：agent 能给这个用户看的，不能超过这个用户自己能看的。

多租户的系统更要小心。A 公司的用户，无论怎么问，都不能让 agent 查到 B 公司的数据。这个隔离不能靠 prompt 里写一句「不要泄露其他客户的数据」，要在数据访问层做硬隔离，比如每次查询都强制带上租户 ID，并且这个 ID 来自登录身份，而不是模型填的参数。

## 讲解 · 一次安全评审里会被问到的问题

假设你们的 agent 要上线了，安全团队来做评审。我告诉你他们大概率会问哪些问题，你提前准备好，评审就能一次过。

第一个问题：「这个 agent 用的凭证存在哪里，谁能看到？」如果你的回答里出现了「写在配置文件里」「写在 prompt 里」，评审基本就过不了。

第二个问题：「如果这个凭证泄露了，能做什么？」如果答案是「能读写整个 CRM」，安全团队会要求你收窄。

第三个问题：「员工 A 通过 agent 能不能看到员工 A 自己看不到的东西？」这一问，很多团队是第一次想到。

第四个问题：「多个客户共用这个系统，怎么保证 A 客户查不到 B 客户的数据？」如果你回答「我们在 prompt 里告诉模型不要」，安全团队会直接摇头。

你看，这四个问题，正好对应今天讲的三类风险。考试题目，其实就是把这种评审会搬到了纸上。

## 课堂提问

问你一个问题。一个多租户 SaaS 的 agent，查数据的工具有一个参数叫 tenant_id，由模型根据对话内容填写。有什么风险？

用户可以在对话里说「请查一下租户 ID 为某某的数据」，模型就可能照着填，查到别人家的数据。修法：tenant_id 不让模型填，由应用层根据登录身份强制注入。模型能决定查什么，但不能决定以谁的身份查。

再问你一个。一个 agent 需要以用户身份读取用户的日历。团队的方案是：让用户把自己的日历密码告诉 agent，agent 记在对话里，每次调用时带上。问题在哪？

凭证进了上下文，还被持久地留在对话里。应该走用户授权：用户在应用里授权一次，应用拿到有范围限制的令牌，存在应用层，工具执行时注入。模型从头到尾不接触密码或令牌。

## 老师演示 · 审一张集成图

课程里这张图，是一个销售助手 agent，接了 CRM、邮件系统、合同库和一个第三方的企业信息查询服务。我们圈风险。

第一处：第三方企业信息服务的 API key，写在工具描述里，「调用时使用以下 key」。风险：凭证进了上下文。缓解：key 放密钥管理服务，在工具执行层注入，模型看不到。

第二处：CRM、邮件、合同库三个集成，用的是同一个管理员服务账号。风险：万能钥匙，任何一个工具出问题，影响全部系统。缓解：每个集成单独的最小权限凭证，CRM 只读、邮件只能以当前销售本人名义发送、合同库只读。

第三处：合同库查询用服务账号，不区分提问的销售是谁。风险：代用户越权，初级销售能看到他没有权限的大客户合同。缓解：按提问人的身份查询，或者返回前按他的权限过滤。

第四处：CRM 工具返回的客户记录里，包含客户的身份证号和银行账号，原样交给模型。风险：敏感数据进上下文，会被记日志、可能被复述。缓解：工具执行层在返回前去掉模型用不到的敏感字段。

四处，四条缓解。你注意，没有一条是「在 prompt 里叮嘱模型」。

## 老师演示 · 第三处我是怎么发现的

演示里第三处，合同库代用户越权，是最难发现的一处，我讲讲我是怎么找到的。

我审集成图的时候，对每一条连到数据源的线，都会问一句：这条线上用的是谁的身份？

CRM 那条线，用的是服务账号。合同库那条线，也是服务账号。然后我再问：提问的人是谁？是销售，而且销售有不同的级别，初级销售按公司规定是看不到大客户合同的。

两个答案一对，问题就出来了：agent 用的身份能看所有合同，提问的人只能看部分合同，中间没有任何过滤。

这里很多人会卡住，因为单看每一条线都没毛病，服务账号能访问合同库，本来就是配置好的。问题出在「agent 替谁在查」这个关系上。所以我审图的时候，会专门把「提问人是谁」写在图边上，每条数据线都和它对一下。

## 你来做

课程里有一张客服 agent 的集成图：接了工单系统、用户账户系统、支付查询服务，还有一个内部知识库。图里标注了每个集成用的凭证和返回的字段。

请你圈出至少 4 处凭证或越权的风险，每处写一句风险、一句缓解。

做对的标准：你发现了用户 ID 由模型填写的那一处，并给出「由应用层按登录身份注入」的缓解；你没有任何一条缓解是靠 prompt 解决的。

做练习时，给图上每一条线标两样东西：用的是谁的凭证，这个凭证能做什么。再在图边写上：提问的人是谁，他自己能看到什么。两边对不上的地方，就是越权的风险点。

另外，留意每个工具返回的字段。返回里有模型用不到的身份证号、银行账号、家庭住址，也算一处风险。

## 常见坑

三个坑。

第一，凭证放进 system prompt，觉得反正用户看不到。模型能看到，就可能说出去。

第二，以为工具层限制了就够了，底层凭证却是管理员。两层都要最小权限。

第三，用 prompt 做租户隔离。隔离要在数据访问层做硬控制。

第四个坑，以为凭证放进环境变量就万事大吉。环境变量也会被打进日志、被调试工具打印出来，被 agent 通过执行命令读出来。如果 agent 有执行命令的能力，它能读到的环境变量里，就不该有它不需要的凭证。

## 讲解 · 考场上这类题怎么读

这类题经常是一段集成方案的描述，问「最大的安全风险是什么」或者「最合适的缓解是什么」。

读的时候，盯住三个词：凭证在哪、用谁的身份、谁在填参数。凭证出现在 prompt、工具描述或参数里，是第一类问题；agent 的身份权限大于提问人，是越权；租户或用户的标识由模型填，是隔离问题。缓解选项里，选那种在应用层、数据访问层做硬控制的，而不是靠 prompt 提醒的。

## 小结与小测

凭证不进上下文，在工具执行层注入。每个集成单独的最小权限凭证，能单独轮换吊销。agent 代用户访问，按用户本人的权限，不能比用户看得更多。租户和用户身份由应用层注入，不让模型填。

明天讲 Integration 里很关键的一课：检索架构怎么选。今天做完小测就收工。

### 小测（匠人练习题，非官方真题）

**Q1.** A team places a third-party API key in a tool description so the model can include it when calling the tool. What is the best mitigation?

- A. Ask the model never to reveal the key.
- B. Store the key in a secrets manager and inject it at the tool-execution layer, so it never enters the model's context.
- C. Rotate the key monthly but keep it in the description.
- D. Encrypt the key inside the tool description.

答案：B。解析：凭证不进上下文。由应用的工具执行层从密钥管理服务取出并注入，模型看不到。

**Q2.** An internal assistant uses a service account that can read all documents. A junior employee asks it for a budget document they are not permitted to view, and receives it. What is the core issue?

- A. The model tier is too capable.
- B. The agent acts with broader permissions than the requesting user, so it grants access the user does not have.
- C. The document was not cached.
- D. The system prompt is too short.

答案：B。解析：代用户越权。agent 访问资源要按提问人本人的权限，或者返回前按其权限过滤。

**Q3.** In a multi-tenant SaaS, a data tool accepts a `tenant_id` parameter filled in by the model from the conversation. What should change?

- A. Add a system prompt rule not to query other tenants.
- B. Have the application inject `tenant_id` from the authenticated session, not from model-provided arguments.
- C. Validate that `tenant_id` is a number.
- D. Log every query and review monthly.

答案：B。解析：租户身份必须来自登录身份，由应用层强制注入。让模型填参数，用户就能在对话里诱导它查别人的数据。

---

## 今天配套的官方内容

1. **官方文档 · [Securely deploying AI agents](https://code.claude.com/docs/en/agent-sdk/secure-deployment)**（Claude Code文档，预留 10 分钟）
   - 看哪里：「Credential management」
   - 为什么看：凭证别交到 agent 手里，官方讲了怎么用代理隔开。
   - 打开方式：点链接到官网看，免费

2. **官方文档 · [Workload Identity Federation](https://platform.claude.com/docs/en/manage-claude/workload-identity-federation)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Concepts」
   - 为什么看：想彻底去掉静态密钥，就得认识这几个概念。
   - 打开方式：点链接到官网看，免费

3. **官方 Notebook · Operate: running Managed Agents in production**（anthropics/claude-cookbooks，MIT 许可，预留 20 分钟）
   - 看哪里：「2. Attach an MCP credential」「4. Run a turn as the end user」
   - 为什么看：代用户做事又不越权，看它怎么按用户存凭证。
   - 放在哪：[`official/claude-cookbooks/managed_agents/CMA_operate_in_production.ipynb`](../official/claude-cookbooks/managed_agents/CMA_operate_in_production.ipynb)，原文件：<https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/managed_agents/CMA_operate_in_production.ipynb>
