---
paths:
  - "**/PERSONAS*.md"
  - "**/FUNNEL_PLAN.md"
  - "**/PROMOTION_PLAN.md"
  - "**/MARKETING_WORKFLOW_*.md"
  - "**/EXECUTION_TIMELINE.md"
  - "**/AUDIT_LOG.md"
  - "**/sops/**"
  - "**/agent-outputs/**"
---

# 课程营销文档

每门课的营销文档直接放 `{slug}/`，admin.jracademy.ai/marketing-dashboard 实时读本仓库 main 分支，没推到 main 就看不到。

- 固定显示 12 份：`DESIGN.md`、`PERSONAS.md`、`PERSONAS-INIT-REPORT.md`、`FUNNEL_PLAN.md`、`PROMOTION_PLAN.md`、`MARKETING_WORKFLOW_MASTER.md`、`EXECUTION_TIMELINE.md`、`MARKETING_WORKFLOW_GAP_AUDIT.md`、`AUDIT_LOG.md`，以及 `sops/` 下的 `STUDENT_OUTPUT_COLLECTION_SOP.md`、`COHORT_GROUP_OPERATIONS_SOP.md`、`ALUMNI_NURTURE_LOOP.md`。侧栏四个状态点看 PERSONAS、FUNNEL_PLAN、PROMOTION_PLAN、AUDIT_LOG。
- 其他输出放 `agent-outputs/AGENT_*.md`，会自动成为一个标签页；它由主仓库 `marketing-agents-runtime/{slug}/run.sh` 同步过来。要新增固定文档，得同时改 `jr-academy-admin/src/pages/MarketingDashboard/data/courseNames.ts` 的 `STATIC_DOCS`。
- `STATE.json` 只在主仓库本地，线上看板显示“未生成”是正常的。
