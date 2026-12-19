// Day 20: the class question (exam language first) and the links on the last page.

import type { ExamOption } from "./components/cert";

export const QUESTION: { practiceId: string; en: string; zh: string; options: ExamOption[] } = {
  "practiceId": "newmodel",
  "en": "A team wants to evaluate a new model for the ticket assistant on real traffic, without showing its output to customers. The assistant's tools can send emails and issue refunds. Which approach fits best?",
  "zh": "某团队想在真实流量上评估工单助手的新模型，但不把它的输出给客户看。助手的工具能发邮件、能退款。哪种做法最合适？",
  "options": [
    {
      "en": "Route 100% of the traffic to the new model, and then watch the complaint rate closely for a week",
      "zh": "把全部流量切到新模型，然后盯着投诉率。",
      "outcome": "wrong:full"
    },
    {
      "en": "Run the new model in shadow mode with all of its tools enabled, so that its behavior is fully realistic",
      "zh": "影子运行新模型，但把所有工具都开放给它，这样它的行为才算完全真实。",
      "outcome": "wrong:real"
    },
    {
      "en": "Shadow the new model on real requests, score both versions, and block tools with side effects",
      "zh": "让新模型在真实请求上影子运行，和现版本对比打分，不让它执行有副作用的工具。",
      "outcome": "correct"
    },
    {
      "en": "Rely on the existing offline evaluation set only, because testing online is unnecessary",
      "zh": "只靠现有的离线评估集，线上测试没有必要。",
      "outcome": "wrong:offline"
    }
  ]
};

export const LINKS = [
  {
    "kind": "官方图文课",
    "title": "Evals in production: CI, batch, and drift",
    "note": "抽样查漂移，做法很具体",
    "url": "https://academy.claude.com/courses/introduction-to-evals/evals-in-production"
  },
  {
    "kind": "官方视频",
    "title": "Evals in production: CI, batch, and drift",
    "note": "从 1 分 57 秒看，一分钟讲完线上抽查",
    "url": "https://www.youtube.com/watch?v=qpSyAg0_lHY&t=117s"
  },
  {
    "kind": "官方视频",
    "title": "Evaluating and improving Replit Agent at scale",
    "note": "看一个真实团队怎么让评估跟上用户",
    "url": "https://www.youtube.com/watch?v=snroDwX1-JU"
  }
];
