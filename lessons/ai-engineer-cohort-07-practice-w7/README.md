# CareKind W7 Policy RAG 课堂课件

讲师Alex Ou，120分钟，26页。承接W4/W5 RAG理论与W6评估实践，老师演示、学生通过Codex/Claude Code prompts跟做。无独立API模式：本地词汇检索→工具会话生成答案→本地引用验证→人工核原文。

## PowerPoint 版本

交付包中的 W7_Policy_RAG_Final.pptx 可直接打开和编辑。PowerPoint 的备注栏包含逐页讲解及六轮完整提示词。

## 打开网页课件

```bash
npm install
npm run dev -- --host 127.0.0.1 --port 5187
```

浏览器打开http://127.0.0.1:5187。左右键翻页，N讲师备注，P全页打印，F全屏，V摄像头（按需）。Prompt页有查看全文和复制按钮。摄像头非授课必需。

正式构建：npm run build。便携版构建：npm run build -- --base=./，随后用本地HTTP服务打开dist，不直接双击Vite产物的index.html。

## 配套

- BRIEFING.md：前六周讲什么、下一课讲什么。
- RUNSHEET.md：详细讲解、时间表、演示、常见问题。
- PROMPTS.md / WORKSHEET.md：六轮可复制课堂任务。
- student-starter：仅输入、契约和测试；学生通过prompts实现，初始模块缺失是教学起点。
- demo：教师参考实现、15条合成案例与真实离线报告；保留5条教师留出案例。
- SOURCE_MAP.md：来源、数据口径和验收范围；QA.md：验证状态。

本地参考演示无需npm依赖，Node22.18+推荐；见demo/README.md。词汇检索不是神经embedding，模型桥接不是生产自动API；Ragas与真实App接入未宣称验收。

## 仓库与发布

引擎从lessons/_template原样复制，内容层使用仓库JR Craft token。课程登记为Local，未提交、未推送、未部署。当前App有管理端源码，但护士端与真实W6 adapter仍需核实，不把课程大纲当作已实现功能。
