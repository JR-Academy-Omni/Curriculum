// Day 14: the class question (exam language first) and the links on the last page.

import type { ExamOption } from "./components/cert";

export const QUESTION: { practiceId: string; en: string; zh: string; options: ExamOption[] } = {
  "practiceId": "page",
  "en": "An on-call engineer is paged every night at 3 a.m. by the rule \"more than 100 HTTP 429 responses in an hour\", although traffic is very low at that time and customers are not affected. Which change best fixes the alerting?",
  "zh": "“一小时内 HTTP 429 超过 100 次”这条规则每晚三点都把值班工程师叫醒，而那时流量很低，客户也没有受影响。哪种改法最能修好这个告警？",
  "options": [
    {
      "en": "Use the 429 ratio against a baseline, and page only on a user-facing indicator",
      "zh": "看 429 占总请求的比例并和基线比，再把叫人绑到用户感受得到的指标上。",
      "outcome": "correct"
    },
    {
      "en": "Raise the threshold to 10,000 responses of type 429 per hour, for every hour of the day",
      "zh": "把阈值提高到每小时 10,000 次 429，一天里的每个小时都用同一条线。",
      "outcome": "wrong:raise"
    },
    {
      "en": "Send the alert to a channel that nobody watches, so that nobody is woken up by it any more",
      "zh": "把告警发到一个没人看的频道，这样谁也不会被吵醒。",
      "outcome": "wrong:mute"
    },
    {
      "en": "Replace the alert with a weekly report that lists the total number of 429 responses",
      "zh": "用每周一份的 429 总次数报表代替这个告警。",
      "outcome": "wrong:weekly"
    }
  ]
};

export const LINKS = [
  {
    "kind": "官方文档",
    "title": "Monitoring",
    "note": "看指标和事件那一节，挑几个配告警",
    "url": "https://code.claude.com/docs/en/monitoring-usage"
  },
  {
    "kind": "官方视频",
    "title": "Evals in production: CI, batch, and drift",
    "note": "从 1 分 57 秒看起，怎么从线上抽样抓变差",
    "url": "https://www.youtube.com/watch?v=qpSyAg0_lHY&t=117s"
  }
];
