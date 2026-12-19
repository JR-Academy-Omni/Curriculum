// Day 6: the class question (exam language first) and the links on the last page.

import type { ExamOption } from "./components/cert";

export const QUESTION: { practiceId: string; en: string; zh: string; options: ExamOption[] } = {
  "practiceId": "tighten",
  "en": "A support-ticket assistant runs as a fully autonomous agent. In a month of traces, 94% of tasks follow the same three steps, cost per task swings widely, and nearly all failures occur where the agent picks a knowledge source. What should the team do first?",
  "zh": "一个工单助手以完全自主的 agent 运行。一个月的追踪显示，94% 的任务走同样三步，单个任务的成本波动很大，失败几乎都发生在 agent 选择知识源的那一步。团队首先该做什么？",
  "options": [
    {
      "en": "Make the common path a fixed workflow and keep model choice only where traces justify it.",
      "zh": "把常见的三步固定成工作流，只在追踪支持的地方保留模型的选择。",
      "outcome": "correct"
    },
    {
      "en": "Keep the agent as it is and add a larger token budget so that the cost swings stop mattering.",
      "zh": "agent 不动，加大 token 预算，让成本波动不再是问题。",
      "outcome": "wrong:budget"
    },
    {
      "en": "Replace the whole system with a single model call and drop the policy lookup altogether.",
      "zh": "整个系统换成一次模型调用，去掉政策查询。",
      "outcome": "wrong:single"
    },
    {
      "en": "Add more tools to the agent so that it has more options in the step that keeps failing.",
      "zh": "给 agent 加更多工具，让它在出错的那一步有更多选择。",
      "outcome": "wrong:tools"
    }
  ]
};

export const LINKS = [
  {
    "kind": "官方教程",
    "title": "One request, a workflow, or an agent",
    "note": "从简单往复杂走，官方也这么教",
    "url": "https://academy.claude.com/tutorials/one-request-a-workflow-or-an-agent"
  },
  {
    "kind": "推荐观看 · 看 6:40 到 9:30",
    "title": "Building more effective AI agents",
    "note": "三分钟不到，讲的就是别急着放开",
    "url": "https://www.youtube.com/watch?v=uhJJgc-0iTQ&t=400s"
  }
];
