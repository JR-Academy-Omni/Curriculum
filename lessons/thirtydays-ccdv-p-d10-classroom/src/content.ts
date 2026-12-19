// Day 10: the class question (exam language first) and the links on the last page.

import type { ExamOption } from "./components/cert";

export const QUESTION: { practiceId: string; en: string; zh: string; options: ExamOption[] } = {
  "practiceId": "night-batch",
  "en": "A multi-tenant ticket-assistant platform shares one organization-level rate limit. Each night, one large tenant submits a very large backlog of tickets for labeling, and during that time small tenants receive 429 errors on their live replies. The labeling is not time-critical. Which design change addresses both problems best?",
  "zh": "一个多租户工单助手平台共用一份组织级限流额度。每晚有个大租户提交大批积压工单打标签，这段时间里小租户的在线回复收到 429。打标签并不着急。哪种设计改动能同时解决两个问题？",
  "options": [
    {
      "en": "Use the batch interface for labeling, and give each tenant a bucket plus a global one for live traffic.",
      "zh": "标签任务走批处理接口，在线流量给每个租户一个桶，再加一个全局桶。",
      "outcome": "correct"
    },
    {
      "en": "Add exponential backoff and jitter to the clients of the small tenants that are receiving the errors.",
      "zh": "给小租户的客户端加上指数退避和抖动。",
      "outcome": "wrong:backoff"
    },
    {
      "en": "Ask the large tenant to submit its backlog more slowly, by using a longer retry-after value each night.",
      "zh": "请大租户每天夜里提交得慢一点，把 retry-after 的等待时间再设长一些。",
      "outcome": "wrong:slower"
    },
    {
      "en": "Move every tenant on the platform to the largest available model in order to increase the capacity.",
      "zh": "把每个租户都换到最大的模型，提高容量。",
      "outcome": "wrong:bigger"
    }
  ]
};

export const LINKS = [
  {
    "kind": "官方文档",
    "title": "Rate limits",
    "note": "缓存算不算、响应头有哪些",
    "url": "https://platform.claude.com/docs/en/api/rate-limits"
  },
  {
    "kind": "官方文档",
    "title": "Batch processing",
    "note": "时限和结果类型",
    "url": "https://platform.claude.com/docs/en/build-with-claude/batch-processing"
  },
  {
    "kind": "官方文档",
    "title": "Workspaces",
    "note": "分开设限额",
    "url": "https://platform.claude.com/docs/en/manage-claude/workspaces"
  }
];
