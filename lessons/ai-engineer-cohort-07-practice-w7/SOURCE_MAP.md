# W7 来源与验证范围

核对：2026-12-05。全部课堂政策/人物/代码标签为合成教学数据，不是法律或临床指南。

| 内容 | 来源 | 使用边界 |
|---|---|---|
| 前六周与W7定位 | ai-engineer-bootcamp/COHORT_07_OUTLINE.md、public/outline.json | 课程安排，不等于学生实作完成 |
| RAG先修内容 | W4 rag-fundamentals、W5 rag-quality 的RUNSHEET/WORKSHEET | 只复习关键概念，不复制其模型运行分数 |
| W6当前材料 | practice-w6/PRD、RUNSHEET、WORKSHEET | 当前为placeholder；未找到可运行W6 adapter |
| App当前状态 | meta 3a6ea29、submodule e1d1888、已下载origin/main 66c5f58 | 旧指针与最新管理端分开判断；未启动管理端 |
| 当前网页课件模板 | lessons/_template、engine-manifest | 引擎逐字保留，内容层新增 |
| JR Craft色彩 | lessons/ai-at-work-enterprise-workshop/src/styles/jr-craft.css | 仓库内token副本；品牌完整外部说明未提供 |
| 政策与评估案例 | demo/data/policies.json、cases.json | 全部虚构，10dev+5holdout；不是生产基准 |
| 6/6来源命中、7/10状态、10/10权限过滤 | demo/reports/dev_offline.json | 本次真实离线词汇/摘录基线结果，不是LLM效果或Ragas分数 |
| answer_teacher_example.json | 本次助手根据导出的context生成 | 人工控制的模型桥接示例，不是自动产品API调用 |

## 概念与可替换API接口参考

- [RAG原始论文](https://arxiv.org/abs/2005.11401)：参数记忆与外部检索。不要把本课轻量实现等同于论文训练方法。
- [OpenAI Embeddings](https://developers.openai.com/api/docs/guides/embeddings)：文本向量与cosine检索。本次未调用API。
- [Embeddings接口](https://developers.openai.com/api/reference/resources/embeddings/methods/create)：可选adapter字段。
- [Ragas Faithfulness](https://docs.ragas.io/en/latest/concepts/metrics/available_metrics/faithfulness/)：答案与context的支持关系，不证明来源真实。
- [Ragas Context Precision](https://docs.ragas.io/en/latest/concepts/metrics/available_metrics/context_precision/)：不要把本包source hit@k混称该指标。

本课无独立API模式：本地词汇检索→Code工具会话读context生成→本地引用身份校验→人工claim review。真实语义embedding、自动模型API、Ragas judge、真实W3/W4接入均不声称已验收。
