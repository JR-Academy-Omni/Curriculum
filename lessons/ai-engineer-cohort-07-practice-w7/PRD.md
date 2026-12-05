# W7 Policy RAG：从检索到可验证的回答

状态：本地教学草稿；未部署。讲师：Alex Ou。120 分钟，老师演示与学生跟做。教学内容按用户已指定的第七期 W7 实践大纲准备。

## 已核实的项目起点

- 本地 CareKind meta repo 3a6ea29；App submodule e1d1888。子模块固定指向旧骨架；已下载的 origin/main 66c5f58 有 TypeScript/NestJS/Prisma 管理端。护士端 W3/W4 流程仍未实现，且 package.json 引用缺失的 ../shared。
- Curriculum 1beb2e91。同一周另有 W7 Agents 理论课；本次是 Policy RAG 实践，不替换理论课。
- W4/W5 已有 RAG 概念与质量理论。W6 实践 RUNSHEET/WORKSHEET/PRD 为 placeholder；本次没有找到可直接运行的原 W6 evaluation adapter。
- 独立 TypeScript/Node 标准库演示用于课堂，不决定 App 的技术栈。离线是 lexical/excerpt baseline；live 使用真实 embedding/生成 API，必须单独联调，不能混称已验证。

## 学习成果

学生能实现并解释 chunk metadata、query/document vectors、top-k、context、citation identity validation、no-answer 和一次固定数据的对照实验。能用证据区分 ingestion/retrieval/assembly/generation/policy failure。政策不能作为实际护理动作已发生的证据。

## 整体节奏表

| 时间 | 内容 | Prompt与产物 |
|---|---|---|
| 0–12 | 前六周衔接、目标与例子 | 问题、来源与验收 |
| 12–20 | 读项目与计划 | Prompt0，只读现状 |
| 20–38 | 切块、metadata、向量概念 | Prompt1，chunk证据 |
| 38–55 | 权限与检索 | Prompt2，context.json |
| 55–60 | 休息 | 保存结果 |
| 60–82 | 模型桥接与引用验证 | Prompt3/4，answer与校验 |
| 82–102 | 拒答、失败与固定评估 | Prompt5，对照报告 |
| 102–115 | 答疑与业务接入边界 | fixture/失败定位 |
| 115–120 | Exit ticket | 三个关键判断 |

## 逐页规范

1. **把政策变成可检查的回答**：Build and Prove Policy RAG from Scratch
2. **把前六周连成一条线**：理论课解释为什么，实践课把能力接进同一个项目。
3. **今天交付一条能复查的证据链**：回答好不好，要能往回追到输入和原文。
4. **一条政策，先问它能证明什么**：以下内容由教师为教学虚构，不是澳洲法律或真实机构政策。
5. **应该做什么，与实际做了什么**：两类来源可以放在同一上下文，作用必须区分。
6. **先读项目，再让 AI 动手**：读 README、契约和测试，只输出小范围计划。
7. **切块先保留条件，再考虑大小**：如果条件与结论分开，模型可能看到半条规则。
8. **Metadata 不是附加装饰**：缺了这些字段，引用、版本和权限都难以核验。
9. **向量表示关系，不验证事实**：同一空间比较 query 与文档；分数不是正确率。
10. **无独立 API，也能检查证据链**：本地程序检索；Code 工具会话读片段生成；程序再校验。
11. **权限先于检索候选集合**：身份由应用提供，用户问题不能修改 role 或 facility。
12. **top-k 是预算，不是答案保证**：排名第一，只说明在当前候选里它最相近。
13. **Prompt 2：实现检索，再比较 top-k**：打开 PROMPTS.md 的完整 prompt，先预测再看结果。
14. **休息五分钟，保存你的证据**：回来继续把检索结果变成可校验的输出。
15. **先看模型实际收到了什么**：相关 chunk 没进入实际 prompt，模型仍然看不到证据。
16. **Prompt 3：只根据片段生成答案**：同一个 Code 工具会话，此轮从编程搭档切换成回答模型。
17. **引用身份由程序解析**：模型提出 source ID；程序只接受本次允许使用的来源。
18. **Prompt 4：让坏引用过不了关**：实现校验器，并用三个坏输入试验它的边界。
19. **没有答案，与系统坏了分开**：失败原因不同，用户提示和工程处理也应不同。
20. **相关，不等于足够回答**：问：completed progress notes 的规定存储温度是多少？
21. **先定失败层，再动参数**：不要在每个失败上都先改 prompt。
22. **用固定契约做评估**：先用开发集改进，留出集最后验收。
23. **找到来源，也可能答得不对**：以下是本包离线基线的一次真实运行，仅作教学。
24. **只做一个可以解释的改变**：固定数据、模型和规则，仅改变 top-k 或 chunk size。
25. **接入 App 时，保留来源的分工**：当前 App main 已有管理端；护士端流程仍需接入。
26. **下课前，用自己的话解释**：代码能跑，只是第一步。

## 范围与验证

不更改 CareKind App、不初始化其框架、不写回临床系统。只新增独立课程文件。复用 _template 引擎；内容层使用 JR Craft token，避免外部旧模板黑边硬阴影。登记 lessons.html 与 CHANGELOG；不触发生产部署。

验证要求：TypeScript 核心边界测试；离线问答和 dev report；前端 typecheck/build；浏览器全页走查、备注和翻页；三种视口检查。无法完成的检查在 QA 中明确写未验证，不能用截图代替真实 API 联调。
