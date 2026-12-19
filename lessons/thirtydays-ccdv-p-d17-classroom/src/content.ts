// Day 17: the class question (exam language first) and the links on the last page.

import type { ExamOption } from "./components/cert";

export const QUESTION: { practiceId: string; en: string; zh: string; options: ExamOption[] } = {
  "practiceId": "two-am",
  "en": "At 2 a.m. a customer reports that the ticket assistant sent a reply containing another tenant's order details. The team suspects prompt injection and possible data exfiltration. Three engineers are on call and none has been named incident lead. Which action should come first?",
  "zh": "凌晨两点，一位客户报告，工单助手发出的回复里有另一个租户的订单信息。团队怀疑是提示注入，数据可能已经外泄。三名工程师在值班，没有指定负责人。应该先做什么？",
  "options": [
    {
      "en": "Have all three engineers start reading the logs in parallel, so that the root cause is found quickly",
      "zh": "让三个人同时开始读日志，尽快找到根因。",
      "outcome": "wrong:parallel"
    },
    {
      "en": "Name one lead, revoke and rotate credentials, freeze writes and keep the audit logs",
      "zh": "指定一个指挥，撤销并轮换凭据，冻结写权限，保留审计日志。",
      "outcome": "correct"
    },
    {
      "en": "Wait until the morning, write a full review of the incident, and then decide about the credentials",
      "zh": "等到早上，写一份完整的复盘，再决定怎么处理凭据。",
      "outcome": "wrong:morning"
    },
    {
      "en": "Add a sentence to the system prompt that tells the model never to reveal data of other tenants",
      "zh": "在系统提示里加一句，要求模型永远不要泄露其他租户的数据。",
      "outcome": "wrong:sentence"
    }
  ]
};

export const LINKS = [
  {
    "kind": "官方 Notebook",
    "title": "The SRE Incident Response Agent",
    "note": "看第 5 步，让 agent 动手前先装好护栏",
    "url": "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/claude_agent_sdk/03_The_site_reliability_agent.ipynb"
  },
  {
    "kind": "官方视频",
    "title": "Hill climbing with Claude Code",
    "note": "坏例变成用例，分数一点点往上爬",
    "url": "https://www.youtube.com/watch?v=rjI-Xieb9v8"
  }
];
