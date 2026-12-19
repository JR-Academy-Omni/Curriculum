// Day 15: the class question (exam language first) and the links on the last page.

import type { ExamOption } from "./components/cert";

export const QUESTION: { practiceId: string; en: string; zh: string; options: ExamOption[] } = {
  "practiceId": "million",
  "en": "A support agent produces about one million traces per day. Thumbs-down feedback has been rising, and you have time to read only a few dozen traces. Which approach is most likely to find the cause?",
  "zh": "一个客服 agent 每天产生约一百万条 trace。点踩一直在增加，而你只来得及读几十条。哪种做法最可能找到原因？",
  "options": [
    {
      "en": "Read the first fifty traces of the day in order, starting from the very first customer request",
      "zh": "按顺序读当天最早的五十条。",
      "outcome": "wrong:first"
    },
    {
      "en": "Take a uniform random sample of fifty traces out of the full million, and read all of them",
      "zh": "从这一百万条里均匀随机抽出五十条，全部读完，这样的样本才最公平，也不会漏掉哪一类。",
      "outcome": "wrong:random"
    },
    {
      "en": "Wait until customers complain in more detail, so that the team knows exactly where to look",
      "zh": "等客户投诉得更具体一些。",
      "outcome": "wrong:wait"
    },
    {
      "en": "Group traces to find the group that differs most, then sample it and keep every problem trace",
      "zh": "先按版本、路由、租户、工具和停止原因分组，找出差别最大的一组，再从里面抽，问题样本全留。",
      "outcome": "correct"
    }
  ]
};

export const LINKS = [
  {
    "kind": "官方 Notebook",
    "title": "The SRE Incident Response Agent",
    "note": "看它查事故时，先看哪些数据",
    "url": "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/claude_agent_sdk/03_The_site_reliability_agent.ipynb"
  },
  {
    "kind": "官方 Notebook",
    "title": "Trace with OpenTelemetry",
    "note": "看怎么读一个 span，先把单条读顺",
    "url": "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/observability/opentelemetry_tracing.ipynb"
  },
  {
    "kind": "官方文档",
    "title": "OpenTelemetry · Sampling",
    "note": "头部抽样和尾部抽样，各自适合什么",
    "url": "https://opentelemetry.io/docs/concepts/sampling/"
  }
];
