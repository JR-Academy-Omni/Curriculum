---
day: 3
title: 哪些交给 Claude，哪些留给人
segment: 第 1–5 天 · 看清这门考试，开始做架构判断
domain: 1 · Solution Design and Architecture（18%）
durationMin: 15
teacher: 小飞老师
---

# Day 3 · 哪些交给 Claude，哪些留给人

- **学完能做到**：按可逆性、风险高低、责任归属三把尺子，给一条业务流程分工。
- **当天小练习**：把保险理赔流程的 8 个步骤分到「Claude 做 / 人做 / 一起做」三栏，每栏写一句理由。

## 开场

欢迎回来。前两天我们看清了考试、补了地基，今天正式进 Domain 1，方案设计与架构，占 18%。

我先讲一个你可能见过的场面。老板开会说：「这个流程，全交给 AI 吧。」你心里咯噔一下。全交？审批也交？打款也交？出了事谁负责？

P 的考题很爱考这个场面。它不会问你 AI 厉不厉害，它问的是：在这条流程里，哪一步交给 Claude，哪一步必须留给人，哪一步让人和 Claude 一起做。今天我给你三把尺子，下课你就能自己量。

## 讲解 · 第一把尺子：做错了能不能撤回

第一把尺子，可逆性。这一步要是做错了，能不能撤回来，撤回来要多大代价。

起草一封邮件，草稿写错了，删掉重写，零成本。这种事放心交给 Claude。给客户打一笔理赔款，钱出去了，要追回来得打电话、走流程，还可能得罪客户。这种不可逆的动作，就不能让 Claude 一个人拍板。

记住一句话：越难撤回，越要有人在最后一步把关。注意是最后一步，不是每一步。Day 21 讲人工审批的时候，你会看到每一步都审有多坑。

## 讲解 · 第二把尺子：出错的后果有多重

第二把尺子，风险高低。同样是可撤回的动作，出错后果也不一样。

给内部同事的周报摘要写漏了一条，同事会来问你，问题不大。给监管机构的报送材料里写错了一个数字，后果就严重了。哪怕能更正，那次错误本身已经造成影响。

所以风险高的步骤，就算能撤回，也通常要让人审一眼，或者让 Claude 只出草稿、人来定稿。

## 讲解 · 第三把尺子：这件事最终谁负责

第三把尺子，责任归属。这一步出了问题，组织里谁要站出来负责？

比如理赔流程里「批不批这一单」，在大多数公司是有授权的理赔专员负责的。这个责任不能转移给模型。模型可以帮他把材料整理好、把疑点标出来、给出建议，但签字的必须是人。

这里很多人会卡住：他们觉得 Claude 判断得比人还准，为什么不让它批？因为考的不是准不准，是责任能不能落到人身上。审计来了，问这一单谁批的，你不能回答「模型批的」。

## 讲解 · 三栏分工

三把尺子量完，每个步骤落进三栏之一。

「Claude 做」：可撤回、风险低、没有特定的人要为单个结果签字。比如把客户上传的材料分类、提取字段、写给客户的进度通知草稿。

「人做」：不可逆、风险高、或者有明确的责任人。比如最终批不批、大额打款、拒赔通知的最终版本。

「一起做」：Claude 先做，人复核，或者人定方向、Claude 执行。比如疑点标注，Claude 把可疑的地方标出来，专员看过再决定要不要调查。

三栏不是固定的。同一个步骤，在金额小、可撤回的场景里可以全交给 Claude；金额一大，就得挪到「一起做」。考题里经常就是改了一个条件，答案跟着变。

## 课堂提问

问你一个问题。一个报销审批流程，金额在 200 元以下的报销，公司规定可以自动通过，事后抽查。这一步你放哪一栏？

可以放「Claude 做」。金额小，事后抽查能发现问题，公司规则本身就允许自动通过，责任落在规则制定者和抽查的人身上。如果同样的流程，金额改成 5 万元，那就要挪到「一起做」甚至「人做」了。条件一变，答案就变，这就是这类题的味道。

## 老师演示 · 量一条理赔流程

我们拿一条车险理赔流程来量，一共 8 步。

第 1 步，接收客户上传的照片和材料。可撤回、低风险，Claude 做。

第 2 步，从材料里提取保单号、出险时间、地点。Claude 做，但要有校验，字段对不上就转人工。

第 3 步，判断材料是否齐全，缺什么。Claude 做，给客户发补件提醒的草稿。

第 4 步，标出疑点，比如出险时间和保单生效时间挨得特别近。一起做：Claude 标，专员看。

第 5 步，估损金额。一起做：Claude 给参考区间，定损员确认。

第 6 步，决定赔还是不赔。人做，理赔专员负责。

第 7 步，打款。人做，或者至少由人在打款前最后批一次，因为钱出去难撤回。

第 8 步，给客户发结果通知。一起做：Claude 起草，拒赔类的通知要人过一遍，因为措辞可能涉及法律后果。

你看，8 步里真正必须留给人的就两三步。不是 AI 不行，是这两三步不可逆、风险高、有明确的责任人。

## 你来做

课程里有一条员工入职流程，8 个步骤，从发 offer 到开通系统权限。

请你用三把尺子量每一步，放进三栏之一，每一栏写一句理由。理由必须点到三把尺子中的至少一把，比如「开通生产数据库权限，权限给错了可能造成数据泄露，风险高，放一起做」。

做对的标准：不可逆和有明确责任人的步骤没有放进「Claude 做」；「人做」那一栏不超过三步，因为全留给人等于没设计。

## 常见坑

三个坑。

第一，一刀切。要么全交给 AI，要么什么都要人审。两种都会被考题判错。全交，出事没人负责；全审，流程慢得没法用。

第二，只看模型准不准。考题里经常有一个选项写「模型的准确率已经达到 98%，所以可以全自动」。准确率高，不代表责任可以转移，也不代表不可逆的动作可以不把关。

第三，把人工审批放在流程最前面。比如每一单进来都先让人看一眼。真正该放审批的是不可逆的那一步，通常在后面，比如打款前。

## 小结与小测

今天的三把尺子：可逆性、风险高低、责任归属。每个步骤落进「Claude 做、人做、一起做」三栏。条件一变，答案就变。

明天我们接着 Domain 1，讲选模式：workflow、agent、augmented LLM、Skills，什么时候该用哪个。做完下面三道题收工。

### 小测（匠人练习题，非官方真题）

**Q1.** An insurer wants Claude to handle a claims workflow end to end, including releasing payments. Which design best fits the reversibility and accountability of each step?

- A. Let Claude release all payments, since its accuracy on test data is 98%.
- B. Let Claude extract, classify, and flag; keep the approve/deny decision with the licensed adjuster; require human approval immediately before payment release.
- C. Require a human to review every step, including document classification.
- D. Let Claude approve claims, and have humans audit logs once a month.

答案：B。解析：可撤回、低风险的步骤交给 Claude；有明确责任人的批赔决定留给专员；不可逆的打款前放人工审批。A 和 D 把责任转给了模型，C 每一步都审，流程走不动。

**Q2.** Which factor is the strongest reason to keep a step with a human, even if Claude performs it accurately?

- A. The step takes longer than one minute.
- B. The step's outcome is irreversible and a named role is accountable for it.
- C. The step involves reading documents.
- D. The step happens early in the workflow.

答案：B。解析：不可逆、且组织里有明确责任人，是留给人的核心理由。准不准不是决定因素。

**Q3.** A company allows expense claims under a small fixed amount to be approved automatically with random post-audits. The amount threshold is raised tenfold. What should the architect reconsider?

- A. Nothing; the workflow already works.
- B. Whether those claims still fit full automation, given the higher risk per decision.
- C. Switching to a larger model tier.
- D. Removing the post-audit to save cost.

答案：B。解析：金额变大，单笔风险变高，原来适合全自动的步骤可能要挪到「人和 Claude 一起做」。条件变了，分工要重新量。
