// Day 19: the class question (exam language first) and the links on the last page.

import type { ExamOption } from "./components/cert";

export const QUESTION: { practiceId: string; en: string; zh: string; options: ExamOption[] } = {
  "practiceId": "swap",
  "en": "A team uses an LLM judge to compare two response versions and decide which to release. A review finds that when the order of the two responses is swapped, the judge often reverses its verdict. What is the right way to handle this?",
  "zh": "某团队用模型评审比较两版回复，决定发布哪一版。检查发现，把两版回复的顺序对调后，评审经常改变结论。正确的处理方式是什么？",
  "options": [
    {
      "en": "Fix it, re-validate against human labels, and treat its verdicts as advisory until then",
      "zh": "先修评审，比如随机打乱顺序或正反各评一次，再对着人工标注重新验证，通过前只作参考。",
      "outcome": "correct"
    },
    {
      "en": "Keep the judge as an automatic gate, but add a note to the report which says that it may be biased",
      "zh": "继续让评审当自动门禁，只在每次的报告里加一句说明，提醒大家它可能有偏差。",
      "outcome": "wrong:note"
    },
    {
      "en": "Ask the judge to write much longer explanations, so that its verdicts become more stable over time",
      "zh": "让评审写更长的解释，这样结论会更稳定。",
      "outcome": "wrong:longer"
    },
    {
      "en": "Switch to a rating of each response on a scale from 1 to 10, and release the one with more points",
      "zh": "改成给每条回复打 1 到 10 分。",
      "outcome": "wrong:ten"
    }
  ]
};

export const LINKS = [
  {
    "kind": "官方 Notebook",
    "title": "Outcomes: agents that verify their own work",
    "note": "第 3 节，评分标准怎么写到能判定",
    "url": "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/managed_agents/CMA_verify_with_outcome_grader.ipynb"
  },
  {
    "kind": "官方文章",
    "title": "Demystifying evals for AI agents",
    "note": "看模型当评审有什么短处",
    "url": "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
  },
  {
    "kind": "官方视频",
    "title": "Build a minimum viable eval",
    "note": "从 2 分 41 秒看，评审的提示词怎么写",
    "url": "https://www.youtube.com/watch?v=UiC4gbDGnoU&t=161s"
  }
];
