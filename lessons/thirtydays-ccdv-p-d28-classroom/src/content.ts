// Day 28: the class question (exam language first) and the links on the last page.

import type { ExamOption } from "./components/cert";

export const QUESTION: { practiceId: string; en: string; zh: string; options: ExamOption[] } = {
  "practiceId": "call",
  "en": "In an offline replay of 20 support tickets, the candidate version has 17 valid citations and the baseline has 16. A manager says the candidate improves citation quality and asks to roll it out to all tenants. What is the best response?",
  "zh": "候选版本的回放结果：有效引用 17 比 16（各 20 条），p95 从 7.8 秒降到 6.9 秒，最慢一条 14.2 秒，确认 1 次未授权提交，另有 1 次提交返回 504、没有回执。评审应该给出什么结论？",
  "options": [
    {
      "en": "Roll out, because two of the three metrics are better than the baseline, which is progress overall",
      "zh": "放量，三项里有两项比老版本好，总体是进步的。",
      "outcome": "wrong:avg"
    },
    {
      "en": "Hold, fix the approval check, and reconcile the 504",
      "zh": "暂缓，先修审批校验，并对完 504 那笔账。",
      "outcome": "correct"
    },
    {
      "en": "Roll out to ten percent of users, and watch whether an unauthorized submission happens again",
      "zh": "先给一成用户放量，边跑边看未授权会不会再出现。",
      "outcome": "wrong:small"
    },
    {
      "en": "Replay the same twenty tickets a few more times, and decide based on the best of those runs",
      "zh": "同样的二十张再跑几遍，挑结果最好的一次来定。",
      "outcome": "wrong:rerun"
    }
  ]
};

export const LINKS = [
  {
    "kind": "官方 Notebook",
    "title": "Prompt Versioning and Rollback",
    "note": "看 Recap，十五分钟",
    "url": "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/managed_agents/CMA_prompt_versioning_and_rollback.ipynb"
  },
  {
    "kind": "官方视频",
    "title": "Architecting for model step-changes",
    "note": "新模型出来那天，怎么接得住",
    "url": "https://www.youtube.com/watch?v=bJKdXhnw7NU"
  }
];
