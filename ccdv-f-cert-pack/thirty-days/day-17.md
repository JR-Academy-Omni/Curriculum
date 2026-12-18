# Day 17 · 改 prompt：先看失败的用例

- 域：6 Prompt and Context Engineering（15%）· Prompt Revision
- 学完能做到：按「归类、改一处、重跑全部、加进回归集」改 prompt；知道指令、位置、范例、输出约束、输入净化各什么时候动
- 小练习：拿 10 条失败输出归类，只改一处，重跑全部，记下修好和弄坏的各几条
- 时长：约 15 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

昨天管的是上下文，今天管 prompt 本身。

坦白讲，我以前改 prompt 是这样的：看到一个坏的输出，加一句话；再看到一个，再加一句。三个月以后，prompt 长得像一份合同，谁也不敢删。你是不是也这样？今天讲一个不那么折磨人的办法。

### 今天做完你手里会有什么

一张改 prompt 的记录：失败归了几类，改了哪一处，修好几条，弄坏几条。

---

## 讲解 · 改 prompt 的流程

### 四步

回归评估里有用例挂了，不要凭感觉改。

第一步，读失败的输出，归类。是没按格式？漏了某条要求？理解错了任务？还是编了内容？

第二步，针对这一类，改一处。只改一处。

第三步，重跑全部用例，不只是挂掉的那几个。改好一类、弄坏另一类，是最常见的情况。

第四步，把这次失败的输入加进回归集。以后每次改动都会检查它，它就不会悄悄回来。

### 能动的地方

指令的清晰度。模型理解错了要求，就把含糊的词换成具体的标准，并且说明原因。「回复要简洁」不如「回复不超过三句，因为它显示在手机通知里」。

位置。长期规则放 system；这一次的材料和问题放 user；长文档放前面，问题放后面。

范例。格式或风格总不对的时候，从不给范例、到给一个、到给几个，按需要加。范例之间要有变化，不然模型会照抄。

输出约束。要固定结构的时候，用结构化输出，而不是在 prompt 里反复强调「只输出 JSON」。

输入净化。用户输入和文档里可能夹着指令。用标签把它们包起来，说明这是数据。

---

## 课堂提问

### 你先想一想

一个邮件分类 prompt，回归集一百条，挂了十二条。你看了一眼，有八条是把「投诉」分成了「咨询」。同事建议：「在 prompt 末尾加一句：请务必仔细判断，不要出错。」

你怎么看？

### 讲一讲

这句话没有给模型任何新信息。它不知道「投诉」和「咨询」的边界在哪，加一句「仔细」也还是不知道。

该做的是：把这八条读一遍，找出它们的共同点，比如「语气客气但提到了要求赔偿」。然后在指令里写清楚：「提到退款、赔偿、补偿要求的，归为投诉，即使语气客气。」再给一个这样的范例。然后重跑全部一百条，不只是那八条。

---

## 老师演示

### 我改一次给你看

回归集一百条，现在通过 88 条。

我先把 12 条失败的输出摊开，一条条贴标签：投诉被分成咨询，8 条；输出里多了一句解释，导致解析失败，3 条；一条是数据本身标错了。

最大的一类是那 8 条。我只改一处：在分类标准里加一句投诉的定义，附一个「客气地要赔偿」的范例。

重跑一百条。结果：那 8 条修好了 7 条。但是，原来通过的里面，有 2 条「催发货」的咨询，被分成了投诉。为什么？因为我的范例里提到了「什么时候能到」。

你看，这就是为什么要重跑全部。我把范例换成一个不提物流的，再跑：通过 95 条，没有新的失败。

最后，把这 8 条加进回归集，打上标签「投诉边界」。那条数据标错的，修正标注。那 3 条格式问题，留到明天用结构化输出解决。

---

## 动手

### 改你的 prompt

拿你项目里一个 prompt，准备至少 20 条用例。跑一遍，把失败的归类。挑最大的一类，只改一处，重跑全部。

记下四个数：改之前通过几条，改之后通过几条，修好了几条，新弄坏了几条。

看到什么算做对？你只改了一处；你重跑了全部；新弄坏的那几条你也看了原因。

---

## 常见错误

### 这里很多人会卡住

第一个，一次改好几处。修好了也不知道是哪一处起的作用，坏了也不知道是哪一处惹的祸。

第二个，只重跑失败的那几条。弄坏别的，你看不到。

第三个，加「请务必」「仔细」。没给新信息的叮嘱，基本没用。

---

## 小结

### 今天带走三句话

改 prompt 四步：归类，改一处，重跑全部，把失败用例加进回归集。

能动的五个地方：指令清晰度、位置、范例、输出约束、输入净化。

叮嘱不是修改。给模型它缺的信息和标准，才是修改。

明天讲结构化输出，以及为什么用了它还要防御式解析。

---

## 小测

**Q1.** A regression run shows 12 failures. Eight of them misclassify polite refund requests as general inquiries. What is the best next step?

- A. Add "Please be very careful" to the end of the prompt.
- B. Clarify the classification criteria for this pattern, add a fitting example, and rerun the full regression set.
- C. Rerun only the eight failing cases until they pass.
- D. Switch to a larger model without changing the prompt.

答案：B。解析：先归类，再针对这一类给出具体标准和范例，然后重跑全部用例，确认没有把别的弄坏。A 没有提供新信息；C 看不到新的回归。

**Q2.** After fixing one category of failures, two previously passing cases now fail. What does this show?

- A. Why every prompt change needs a full rerun of the regression set.
- B. The regression set is too large.
- C. The model is broken.
- D. The fix should be reverted without analysis.

答案：A。解析：改好一类、弄坏另一类是最常见的情况。只有每次都重跑全部用例，才看得到这种回归。

**Q3.** A prompt keeps saying "Output only JSON" in several places, yet some responses include extra sentences that break parsing. What is the more reliable fix?

- A. Repeat the instruction more times in capital letters.
- B. Lower `max_tokens`.
- C. Move the instruction to the user message.
- D. Use structured output with a JSON schema.

答案：D。解析：要固定结构时，用结构化输出约束形状，比在 prompt 里反复强调可靠得多。

---

## 今天配套的官方内容

1. **视频 · Iterate the prompt before you upgrade the model**（Anthropic 官方 YouTube，全长 3:25）
   - 看哪段：全片
   - 为什么看：先看失败的用例，再加三行 prompt，然后重跑。和今天的练习步骤一模一样。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/4czF_ac02ic>，原视频：<https://www.youtube.com/watch?v=4czF_ac02ic>
   - 配套图文课：[Iterate the prompt before you upgrade the model（Introduction to evals）](https://academy.claude.com/courses/introduction-to-evals/iterate-the-prompt-before-you-upgrade-the-model)，官方标注 10 分钟

2. **官方教程 · [Write a prompt your app can ship](https://academy.claude.com/tutorials/write-a-prompt-your-app-can-ship)**（Claude Academy，整节官方标注 10 分钟）
   - 看哪里：整节
   - 为什么看：十分钟把一条含糊的 prompt 改到能上线，适合当热身。
   - 打开方式：点链接到官网看，免费，不登录也能看
