// Day 13: the class question (exam language first) and the links on the last page.

import type { ExamOption } from "./components/cert";

export const QUESTION: { practiceId: string; en: string; zh: string; options: ExamOption[] } = {
  "practiceId": "zdr-log",
  "en": "A multi-tenant support agent serves one customer under a zero data retention agreement. Engineers want to log full prompts and responses for every tenant so that incidents are easier to debug. Which design best fits the constraint?",
  "zh": "一个多租户客服 agent 中，有一位客户签了零数据保留协议。工程师想把所有租户的提示词和回复全文都记进日志，方便排查事故。哪种设计最符合约束？",
  "options": [
    {
      "en": "Log the full text for every tenant, but restrict access so that only on-call engineers can read it",
      "zh": "所有租户都记全文，但只有值班工程师能看。",
      "outcome": "wrong:restrict"
    },
    {
      "en": "Log the full text for every tenant, and delete that one tenant's records after a period of 90 days",
      "zh": "所有租户都照样记录全文，等过了 90 天以后，再把这一个租户的记录单独删掉。",
      "outcome": "wrong:delete"
    },
    {
      "en": "For that tenant, log only metadata and a content-free ID; sample full text elsewhere where allowed",
      "zh": "这个租户只记元数据和不含内容的关联 ID；别的租户在允许时，抽样、受控、短期保留全文。",
      "outcome": "correct"
    },
    {
      "en": "Stop logging for every tenant on the platform, so that this kind of problem can never come up at all",
      "zh": "所有租户都不记日志，这样问题就不会出现。",
      "outcome": "wrong:nothing"
    }
  ]
};

export const LINKS = [
  {
    "kind": "官方 Notebook",
    "title": "Trace with OpenTelemetry",
    "note": "一次请求该记哪些字段，跟着代码看一遍",
    "url": "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/observability/opentelemetry_tracing.ipynb"
  },
  {
    "kind": "官方文档",
    "title": "Observability with OpenTelemetry",
    "note": "看敏感数据那一节，哪些默认不导出",
    "url": "https://code.claude.com/docs/en/agent-sdk/observability"
  }
];
