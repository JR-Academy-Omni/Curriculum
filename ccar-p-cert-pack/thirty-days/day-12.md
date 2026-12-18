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

## 课堂提问

问你一个问题。一个多租户 SaaS 的 agent，查数据的工具有一个参数叫 tenant_id，由模型根据对话内容填写。有什么风险？

用户可以在对话里说「请查一下租户 ID 为某某的数据」，模型就可能照着填，查到别人家的数据。修法：tenant_id 不让模型填，由应用层根据登录身份强制注入。模型能决定查什么，但不能决定以谁的身份查。

## 老师演示 · 审一张集成图

课程里这张图，是一个销售助手 agent，接了 CRM、邮件系统、合同库和一个第三方的企业信息查询服务。我们圈风险。

第一处：第三方企业信息服务的 API key，写在工具描述里，「调用时使用以下 key」。风险：凭证进了上下文。缓解：key 放密钥管理服务，在工具执行层注入，模型看不到。

第二处：CRM、邮件、合同库三个集成，用的是同一个管理员服务账号。风险：万能钥匙，任何一个工具出问题，影响全部系统。缓解：每个集成单独的最小权限凭证，CRM 只读、邮件只能以当前销售本人名义发送、合同库只读。

第三处：合同库查询用服务账号，不区分提问的销售是谁。风险：代用户越权，初级销售能看到他没有权限的大客户合同。缓解：按提问人的身份查询，或者返回前按他的权限过滤。

第四处：CRM 工具返回的客户记录里，包含客户的身份证号和银行账号，原样交给模型。风险：敏感数据进上下文，会被记日志、可能被复述。缓解：工具执行层在返回前去掉模型用不到的敏感字段。

四处，四条缓解。你注意，没有一条是「在 prompt 里叮嘱模型」。

## 你来做

课程里有一张客服 agent 的集成图：接了工单系统、用户账户系统、支付查询服务，还有一个内部知识库。图里标注了每个集成用的凭证和返回的字段。

请你圈出至少 4 处凭证或越权的风险，每处写一句风险、一句缓解。

做对的标准：你发现了用户 ID 由模型填写的那一处，并给出「由应用层按登录身份注入」的缓解；你没有任何一条缓解是靠 prompt 解决的。

## 常见坑

三个坑。

第一，凭证放进 system prompt，觉得反正用户看不到。模型能看到，就可能说出去。

第二，以为工具层限制了就够了，底层凭证却是管理员。两层都要最小权限。

第三，用 prompt 做租户隔离。隔离要在数据访问层做硬控制。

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
