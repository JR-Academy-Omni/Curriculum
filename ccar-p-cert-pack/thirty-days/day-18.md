---
day: 18
title: LLM-as-judge 的偏差
segment: 第 16–20 天 · Integration 收尾，评估、测试与优化
domain: 4 · Evaluation, Testing, and Optimization（17%）
durationMin: 15
teacher: 小飞老师
---

# Day 18 · LLM-as-judge 的偏差

- **学完能做到**：LLM-as-judge 和人工结论不一致时，认出是哪种偏差：位置、啰嗦、自我偏好、评委漂移，并给出修正。
- **当天小练习**：看 20 条评委打分与人工打分的对照，找出偏差类型和修法。

## 开场

欢迎回来。昨天说了，没有标准答案的输出，比如摘要、客服回复，常用 LLM-as-judge，就是让一个模型来当评委打分。

这个方法很香：便宜、快、能跑几千条。但我要给你泼一盆冷水：评委也是模型，它也有偏见。如果你不知道它偏在哪，你的整套评估可能都在一个歪掉的尺子上量。

今天讲四种最常见的偏差。认得它们，就能修。

## 讲解 · 第一种：位置偏差

位置偏差，最常出现在两两比较里。你给评委两个回答，A 和 B，问哪个好。评委倾向于选某个固定位置的那个，比如总是更偏向第一个。

怎么发现？把顺序对调，再问一次。如果对调以后结论跟着变了，说明结论不是因为内容，而是因为位置。

怎么修？每一对都正反两个顺序各评一次，两次一致才算数，不一致就算平局或者交给人工。

## 讲解 · 第二种：啰嗦偏差

啰嗦偏差，就是评委偏爱更长的回答。同样的信息，写得长、铺得多、列点多的那个，分数往往更高。

这里很多人会卡住，因为长回答看起来「更全面」，人第一眼也会觉得更用心。可对用户来说，客服回复写了五段，真正有用的只有一句，那就是差的回复。

怎么修？在评分标准里明确写：简洁是加分项，和问题无关的内容要扣分。也可以把长度作为一个单独的指标监控，看看分数和长度是不是高度相关。如果相关得很厉害，评委多半在按长度打分。

## 讲解 · 第三种：自我偏好

自我偏好，是评委偏爱跟自己风格相近的回答，比如偏爱同一个模型或同一类模型生成的回答。

这在比较两个方案的时候特别危险。比如你在比较两种配置，其中一种用的模型和评委是同一个，评委就可能系统性地偏向它。

怎么修？评委尽量不要跟被评的模型完全一样，或者在关键比较中用多个不同的评委；更重要的是，定期拿人工评审结果去对照，看评委的结论和人有没有系统性的差别。

## 讲解 · 第四种：评委漂移

评委漂移，是评委自己的打分标准随时间变了。最常见的原因：评委模型的版本换了，或者评委的 prompt 被人改过，或者评分标准里有模糊的地方，不同时间解读不一样。

现象是：被评的系统没改，分数却变了。上个月平均 4.2 分，这个月 3.8 分，大家以为系统退步了，查了半天发现是评委换了版本。

怎么修？把评委也当成一个需要版本管理的东西：钉住评委的模型版本和 prompt；准备一组固定的校准样本，人工打好分，每次评估前先让评委跑一遍这组样本，看它和人工的一致率有没有掉。

## 讲解 · 核心方法：用人工校准评委

四种偏差，修法里有一个共同的东西：人工校准。

做法是：抽一批样本，请懂业务的人打分，作为标准。让评委也打一遍。比较两者的一致程度。一致率够高，这个评委可以放心用来跑大批量。一致率不够，就去找差异集中在哪类样本上，对照四种偏差去查原因，改评分标准或者改评委的设置，再测。

这个过程不是一次性的，要定期做。

## 课堂提问

问你一个问题。你用一个评委比较两版客服回复，新版总是赢。后来有人把两个回答在 prompt 里的位置对调，新版赢的比例大幅下降。这是哪种偏差？

位置偏差。对调位置结论就变，说明有相当一部分判断来自位置而不是内容。修法：正反顺序各评一次，两次一致才计入结果。

## 老师演示 · 读 20 条对照

课程里给了 20 条客服回复的评分对照，每条有人工打分和评委打分，1 到 5 分，还附了回复的长度。

我挑几条念。

第 3 条，一个三句话的回复，准确解决了问题。人工 5 分，评委 3 分。第 7 条，一个五段的回复，解决了问题，但有三段是通用的客套和无关的建议。人工 3 分，评委 5 分。第 12 条和第 15 条情况类似。

看出来了吗？评委给长回答打高分，给短回答打低分，跟人工正好反着。把 20 条按长度排一下，评委分数和长度几乎是同涨同跌。啰嗦偏差。

修法：评分标准里加上「直接解决问题、没有无关内容」作为核心标准，冗长扣分；改完以后拿这 20 条再跑一遍，看和人工的一致率有没有上来。

另外，对照表里还有一个信息：评委用的模型和新版回复用的模型是同一个。新版在评委那里的平均分比人工高出一截。这里可能还叠加了自我偏好。修法：换一个不同的评委交叉验证，或者在关键结论上以人工抽检为准。

## 你来做

课程里有另一组 20 条对照，是会议纪要的评分。表里有人工分、评委分、纪要长度、两个评估批次的时间，以及这两批之间评委模型版本有没有变化。

请你找出这组数据里的偏差，可能不止一种，每种写出：证据是什么，修法是什么。

做对的标准：你通过两个批次的对比，发现了评委漂移，并且给出了「钉住评委版本、用固定校准集检查一致率」的修法。

## 常见坑

三个坑。

第一，把评委的分数当真相。评委是一把尺子，尺子要先校准。

第二，评委和被评系统用同一个模型，还用它来做两个方案的比较。

第三，分数变了就以为系统变了。先查评委有没有变。

## 小结与小测

四种偏差：位置、啰嗦、自我偏好、评委漂移。位置偏差正反各评一次；啰嗦偏差改评分标准、监控长度相关性；自我偏好换评委交叉验证；评委漂移钉版本、用固定校准集。核心是定期用人工校准。

明天讲两种配置怎么比，每个用例要跑几次，以及怎么从 trace 定位根因。做完小测，今天收工。

### 小测（匠人练习题，非官方真题）

**Q1.** In pairwise comparisons, an LLM judge prefers the new response version. When the two responses are swapped in the prompt, the new version's win rate drops sharply. Which bias is indicated, and what is the fix?

- A. Verbosity bias; shorten all responses.
- B. Position bias; evaluate each pair in both orders and count only consistent judgments.
- C. Judge drift; change the judge model.
- D. Self-preference; remove the rubric.

答案：B。解析：对调位置结论就变，是位置偏差。正反顺序各评一次，一致才计入。

**Q2.** Judge scores correlate strongly with response length, while human reviewers prefer concise answers that resolve the issue. What is the most appropriate correction?

- A. Ask the generating model to write longer responses.
- B. Revise the rubric to reward directly resolving the issue and penalize irrelevant content, then re-check agreement with human labels.
- C. Stop using human reviewers.
- D. Increase the judge's temperature.

答案：B。解析：这是啰嗦偏差。改评分标准，让简洁和解决问题成为核心，再用人工标注检查一致率。

**Q3.** Average judge scores fell from 4.2 to 3.8 between two months, but the evaluated system did not change. The judge's model version was updated in between. What should the team do?

- A. Conclude the system regressed and roll back.
- B. Treat it as likely judge drift: pin the judge model version and prompt, and run a fixed human-labeled calibration set before each evaluation.
- C. Ignore the change.
- D. Switch the evaluated system to the new model version.

答案：B。解析：被评系统没变、评委换了版本，先怀疑评委漂移。钉住评委版本，用固定校准集检查一致率。
