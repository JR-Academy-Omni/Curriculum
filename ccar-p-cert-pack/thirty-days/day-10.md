---
day: 10
title: 长时间运行的 agent：effort 和上下文生命周期
segment: 第 6–10 天 · 架构审阅收尾，模型与上下文工程
domain: 2 · Claude Models, Prompting, and Context Engineering（13%）
durationMin: 15
teacher: 小飞老师
---

# Day 10 · 长时间运行的 agent：effort 和上下文生命周期

- **学完能做到**：给长时间运行的 agent 分配推理 effort；在 context editing、memory tool、compaction 之间选上下文生命周期策略。
- **当天小练习**：给一个要跑 3 小时的代码迁移 agent 写一页上下文策略；做 Domain 1–2 阶段测。

## 开场

第十天。三分之一了。我想先跟你说一句：如果你前面有哪天落下了，没关系，今天的内容相对独立，跟上就行。

今天讲长时间运行的 agent。你可能遇到过这种情况：一个 agent 开头干得很漂亮，跑到第两个小时，开始忘事，重复做已经做过的步骤，甚至违反一开始给它定的规则。不是模型变笨了，是它的桌子被堆满了。

Day 2 我说过，上下文是一张有限的桌子。今天讲的是，桌子快满的时候怎么收拾。

## 讲解 · 为什么长任务会「失忆」

一个 agent 跑几个小时，会经历几百轮工具调用。每次工具调用的结果，比如读了一个文件、跑了一次测试，都会留在上下文里。

问题有两个。第一，上下文窗口有上限，迟早会满。第二，就算没满，关键信息被大量过时的工具结果埋在中间，模型的注意力也会被稀释。三个小时前读过的一个文件，现在可能已经被改过了，可旧的内容还摆在桌上。

所以长任务的上下文，要有一个生命周期：什么时候清，清什么，重要的东西存到哪里。

## 讲解 · 三种策略

我讲三种，各自解决不同的问题。

第一种，context editing，上下文编辑。把旧的、不再需要的内容从上下文里拿掉，典型的是清理早期的工具结果。比如 agent 两个小时前读过的测试日志，结论已经用上了，原始日志就可以清掉。它适合工具结果多、单个结果用完就没用的任务。

第二种，memory tool，记忆工具。让 agent 把重要信息写到上下文之外的存储里，比如一个记忆文件或目录，需要的时候再读回来。它适合跨很长时间、甚至跨多个会话都要记住的东西：已经完成了哪些模块、踩过哪些坑、团队定的约定。

第三种，compaction，压缩。上下文快满的时候，把之前的对话历史总结成一段较短的摘要，用摘要替换原文，接着干活。它适合需要保持整体连贯、但不需要逐字记住细节的长对话。

这里很多人会卡住：三种策略不是三选一，经常是组合用。考题会给你一个场景，问「最适合的」，你要看场景里最突出的问题是什么。

工具结果堆积，用 context editing。需要跨会话记住进度和决定，用 memory tool。对话太长、要保持连贯，用 compaction。

还要注意一个风险：compaction 是有损的。摘要可能丢掉关键约束，比如「不要修改 payments 目录」这种一开始给的规则。所以重要的约束，不要只靠留在对话历史里，要放在 system prompt 里，或者写进记忆。

## 讲解 · 推理 effort 怎么分配

另一个话题，推理 effort。你可以控制模型在回答前花多少力气思考。花得多，质量可能更高，但更慢、更贵。

长任务里，不是每一步都需要深思。规划整体方案、遇到测试失败要找原因，这种步骤值得多花 effort。读文件、改一个变量名、跑格式化，这种机械性的步骤，低 effort 就够。

如果整个任务所有步骤都用最高 effort，一个跑几个小时的任务，成本和时间都会放大好几倍。

## 课堂提问

问你一个问题。一个 agent 要分好几天，把一个老系统的 300 个模块逐个迁移到新框架。每天开新会话。它需要知道哪些模块已经迁完了、哪些踩过坑。你优先用哪种策略？

memory tool。跨会话记住进度和经验，靠的是上下文之外的存储。compaction 只在一个会话里有用，会话结束摘要就没了。

## 老师演示 · 给代码迁移 agent 写上下文策略

我给你演示一页策略。场景是：一个代码迁移 agent，单次会话要跑 3 小时左右，要改几百个文件，每改一批要跑测试。

第一条，约束放在 system prompt 里：不能改的目录、编码规范、提交规则。不放在对话历史里，防止被压缩掉。

第二条，用 memory tool 维护一份进度文件：已完成的模块列表、每个模块遇到的问题和解法、待办清单。每完成一个模块更新一次。

第三条，用 context editing 清理旧的工具结果：读过的文件内容、跑过的测试输出，在用完之后清掉。

第四条，会话末尾或上下文接近上限时，用 compaction 保持连贯，摘要里要保留当前在做哪个模块、下一步是什么。

第五条，effort 分配：每个模块开始时的迁移方案规划、测试失败后的诊断，用较高 effort；机械性的文件修改用较低 effort。

你看，五条里用到了三种策略，各管各的事。

## 你来做

两件事。

第一件，课程里有一个研究 agent 的场景：它要花一个下午阅读 60 份行业报告，最后写一份综合分析。请你写一页上下文策略，说明用哪些策略、为什么、effort 怎么分。

第二件，做 Domain 1 和 Domain 2 的阶段测，按考试的节奏限时做，不要查资料。做完看解析，把错题按「不会」「读漏了约束」「被干扰项带走」分三类记下来。

## 常见坑

三个坑。

第一，只靠更大的上下文窗口。窗口大只是延后了问题，没有解决关键信息被稀释的问题。

第二，压缩之后丢了关键约束。重要的规则要放在不会被压缩的地方。

第三，所有步骤都用最高 effort。长任务里，这是成本失控最常见的原因之一。

## 小结与小测

长任务的上下文要有生命周期。context editing 清旧的工具结果，memory tool 把进度和经验存到上下文之外，compaction 把长历史压成摘要；常常组合用。关键约束放在不会被压缩的地方。effort 按步骤的难度分配。

Domain 2 讲完了，第二段也结束了。明天进入权重最高的 Domain 3，Integration，一共讲 6 天。先做小测和阶段测，好好睡一觉。

### 小测（匠人练习题，非官方真题）

**Q1.** A migration agent works across multiple days, starting a new session each day. It must remember which modules are done and which pitfalls were found. Which strategy is most appropriate?

- A. Compaction within each session.
- B. A memory tool that persists progress and lessons outside the context window.
- C. A larger context window.
- D. Higher reasoning effort on every step.

答案：B。解析：跨会话的进度和经验要存到上下文之外。compaction 只在一个会话里有效。

**Q2.** After compaction, a long-running agent starts modifying a directory it was told at the start not to touch. What is the most likely cause and fix?

- A. The model ignores rules after an hour; restart it every hour.
- B. The constraint lived only in early conversation history and was lost in the summary; place critical constraints in the system prompt or persistent memory.
- C. The effort level was too low; raise it.
- D. Compaction should never be used.

答案：B。解析：compaction 是有损的，只留在对话历史里的约束可能被摘要丢掉。关键约束要放在不会被压缩的地方。

**Q3.** A long agent accumulates hundreds of large test logs and file reads whose conclusions have already been used. Which strategy most directly addresses this?

- A. Context editing to clear stale tool results.
- B. Memory tool to save every log.
- C. Few-shot examples.
- D. Structured outputs.

答案：A。解析：用完就没用的工具结果堆积，最直接的办法是用 context editing 清掉。
