// Day 4: the class question (exam language first) and the links on the last page.

import type { ExamOption } from "./components/cert";

export const QUESTION: { practiceId: string; en: string; zh: string; options: ExamOption[] } = {
  "practiceId": "which-split",
  "en": "A ticket assistant must answer refund questions. Which subtask is the best candidate for a separate sub-agent?",
  "zh": "工单助手要回答退款问题。下面哪个子任务最适合交给单独的子 agent？",
  "options": [
    {
      "en": "Looking up the order, because the next step depends on the plan type that is found there.",
      "zh": "查订单，下一步要根据查到的套餐类型来定。",
      "outcome": "wrong:order"
    },
    {
      "en": "Searching three independent policy repositories and returning a short summary of what applies.",
      "zh": "搜三个互不相关的政策库，只带回适用的条款摘要。",
      "outcome": "correct"
    },
    {
      "en": "Writing the final reply, which needs every detail gathered in all of the earlier steps.",
      "zh": "写最后那份回复，它要用到前面每一步查到的全部细节。",
      "outcome": "wrong:reply"
    },
    {
      "en": "Deciding whether to issue the refund, which depends on all of the earlier results.",
      "zh": "决定要不要退款，取决于前面所有结果。",
      "outcome": "wrong:refund"
    }
  ]
};

export const LINKS = [
  {
    "kind": "官方文章",
    "title": "Our multi-agent research system",
    "note": "多 agent 换来什么、又多花了什么，拆之前先算这笔账",
    "url": "https://www.anthropic.com/engineering/multi-agent-research-system"
  },
  {
    "kind": "官方博客",
    "title": "When to use multi-agent systems",
    "note": "什么时候值得拆，什么时候一个就够",
    "url": "https://claude.com/blog/building-multi-agent-systems-when-and-how-to-use-them"
  },
  {
    "kind": "推荐观看 · 45 分钟",
    "title": "Tool, skill, or subagent?",
    "note": "现场拆一个四百多行的 prompt，看前十分钟也有收获",
    "url": "https://www.youtube.com/watch?v=mWvtOHlZM-I"
  }
];
