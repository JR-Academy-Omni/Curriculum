// Day 24: the class question (exam language first) and the links on the last page.

import type { ExamOption } from "./components/cert";

export const QUESTION: { practiceId: string; en: string; zh: string; options: ExamOption[] } = {
  "practiceId": "forum",
  "en": "An agent can read private customer records, summarizes untrusted posts from an external forum, and can publish text to a public knowledge page. Which change most reliably reduces the risk of prompt-injection data exfiltration?",
  "zh": "某 agent 能读取私有客户记录，会总结外部论坛上不可信的帖子，还能往公开知识页面发布文字。哪项改动最可靠地降低提示注入导致数据外泄的风险？",
  "options": [
    {
      "en": "Put a stronger keyword filter on the forum text, and keep the access of the agent as it is today",
      "zh": "给论坛上的文字加一层更强的关键词过滤，agent 现有的工具和数据权限都保持不变，照常使用。",
      "outcome": "wrong:filter"
    },
    {
      "en": "Break the trio: let a tool-less, data-less model summarize posts, and keep private records out",
      "zh": "拆掉三样中的一样：先用没有工具和数据的模型把帖子整理成摘要，并且不让这个任务接触私有记录。",
      "outcome": "correct"
    },
    {
      "en": "Add a line to the system prompt, which reminds the agent never to follow the instructions found in posts",
      "zh": "在系统提示里加一句，提醒它不要听从帖子里的指令。",
      "outcome": "wrong:remind"
    },
    {
      "en": "Review the public page every week, and delete any content that looks suspicious to the reviewer",
      "zh": "每周检查公开页面，删掉可疑内容。",
      "outcome": "wrong:weekly"
    }
  ]
};

export const LINKS = [
  {
    "kind": "官方文档",
    "title": "Mitigate jailbreaks and prompt injections",
    "note": "看 Indirect prompt injection 那一节",
    "url": "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks"
  },
  {
    "kind": "官方文档",
    "title": "Securely deploying AI agents",
    "note": "看 Threat model，外泄是怎么发生的",
    "url": "https://code.claude.com/docs/en/agent-sdk/secure-deployment"
  },
  {
    "kind": "官方 Notebook",
    "title": "Review your agents' sessions for security issues",
    "note": "看它能找到什么，也看它做不到什么",
    "url": "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/managed_agents/CMA_agent_security_review.ipynb"
  }
];
