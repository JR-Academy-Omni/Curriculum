// Day 9: the class question (exam language first) and the links on the last page.

import type { ExamOption } from "./components/cert";

export const QUESTION: { practiceId: string; en: string; zh: string; options: ExamOption[] } = {
  "practiceId": "backup-all",
  "en": "A team sends every failed request, including responses with stop_reason: \"max_tokens\" and stop_reason: \"refusal\", to a backup model. The dashboard now shows a \"fallback success rate\" of 61%, and the monthly bill has risen. What should the team change?",
  "zh": "某团队把所有失败的请求都送去备用模型，包括 stop_reason 为 \"max_tokens\" 和 \"refusal\" 的响应。仪表盘显示“备用成功率”是 61%，月账单也涨了。该改什么？",
  "options": [
    {
      "en": "Add a second backup model, so that the requests that failed have yet another chance to succeed.",
      "zh": "再加第二个备用模型，让刚才失败的那些请求，都能多得到一次机会。",
      "outcome": "wrong:second"
    },
    {
      "en": "Send only failures that another path could fix, and give truncation and refusal their own paths.",
      "zh": "只把换条路可能会好的失败送过去，截断和拒绝各走各的处理路径。",
      "outcome": "correct"
    },
    {
      "en": "Raise the number of retries on the backup model from two to five for every kind of failure.",
      "zh": "把备用模型上的重试次数从两次加到五次。",
      "outcome": "wrong:more"
    },
    {
      "en": "Remove the dashboard metric, since a rate that low only shows that the backup model is poor.",
      "zh": "把仪表盘上的这个指标删掉，成功率低说明备用模型差。",
      "outcome": "wrong:hide"
    }
  ]
};

export const LINKS = [
  {
    "kind": "官方文档",
    "title": "Refusals and fallback",
    "note": "拒绝以后换谁接，官方给了选法",
    "url": "https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback"
  },
  {
    "kind": "官方文档",
    "title": "API overview",
    "note": "两边功能不完全一样",
    "url": "https://platform.claude.com/docs/en/api/overview"
  },
  {
    "kind": "官方文档",
    "title": "Claude in Amazon Bedrock",
    "note": "对照表照它的清单列",
    "url": "https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock"
  }
];
