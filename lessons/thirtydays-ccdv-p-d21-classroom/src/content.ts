// Day 21: the class question (exam language first) and the links on the last page.

import type { ExamOption } from "./components/cert";

export const QUESTION: { practiceId: string; en: string; zh: string; options: ExamOption[] } = {
  "practiceId": "first",
  "en": "A support-assistant route sends the same 6,000-token policy block at the start of every request, and request volume has doubled this month. Spend rose sharply, and leadership requires that reply quality must not drop. Which action should the team take first?",
  "zh": "某工单助手路由在每次请求的开头，都带着同一份 6,000 token 的政策，这个月请求量翻了一倍，花费猛涨。管理层要求回复质量不能下降。团队应该先做什么？",
  "options": [
    {
      "en": "Move the whole route to the smallest model available, because it has the lowest price per token",
      "zh": "把整条路由换成最小的模型。",
      "outcome": "wrong:small"
    },
    {
      "en": "Cache the policy as a stable prefix, then confirm cache reads in the usage data",
      "zh": "把政策放进稳定的前缀并启用缓存，再到 usage 里确认有缓存读取。",
      "outcome": "correct"
    },
    {
      "en": "Lower the effort setting to the minimum on every request, so that the replies use fewer tokens",
      "zh": "把所有请求的 effort 都调到最低。",
      "outcome": "wrong:effort"
    },
    {
      "en": "Set a hard daily spend cap for the route, so that it simply stops when the money runs out",
      "zh": "设一个每日花费上限，到了就停。",
      "outcome": "wrong:cap"
    }
  ]
};

export const LINKS = [
  {
    "kind": "官方 Notebook",
    "title": "Usage & Cost Admin API Cookbook",
    "note": "看 Grouping and Filtering，账单先分组",
    "url": "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/observability/usage_cost_api.ipynb"
  },
  {
    "kind": "官方 Notebook",
    "title": "Cost Optimization on the Claude API",
    "note": "先看动手之前那一节，别乱砍",
    "url": "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/cost_optimization/cost_optimization.ipynb"
  },
  {
    "kind": "官方视频",
    "title": "Cut the cost of tool-heavy workflows",
    "note": "工具多的流程怎么省，不到四分钟",
    "url": "https://www.youtube.com/watch?v=gccCX7-qkvk"
  }
];
