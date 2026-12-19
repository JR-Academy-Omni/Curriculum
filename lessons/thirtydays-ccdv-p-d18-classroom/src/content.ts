// Day 18: the class question (exam language first) and the links on the last page.

import type { ExamOption } from "./components/cert";

export const QUESTION: { practiceId: string; en: string; zh: string; options: ExamOption[] } = {
  "practiceId": "noisy-gate",
  "en": "A release gate blocks any change whose average evaluation score drops by more than 0.1. A change the team believes is neutral is blocked with a drop of 0.15. Re-running the unchanged baseline three times on the 50-item evaluation set gives averages of 4.21, 4.05, and 4.30. What should the team conclude?",
  "zh": "发布门禁规定，评估平均分下降超过 0.1 就拦下改动。团队认为某次改动是中性的，却因下降 0.15 被拦。未改动的基线在 50 条评估集上重跑三次，平均分是 4.21、4.05 和 4.30。团队应得出什么结论？",
  "options": [
    {
      "en": "The change is harmful, so it should be reverted while the gate stays exactly as it is",
      "zh": "这次改动有害，回退它，门禁保持不变。",
      "outcome": "wrong:revert"
    },
    {
      "en": "Remove the evaluation from the release process altogether, because it has proved to be unreliable",
      "zh": "把评估从发布流程里去掉，因为它不可靠。",
      "outcome": "wrong:remove"
    },
    {
      "en": "Lower the threshold to 0.05, so that the gate becomes more sensitive to small changes in quality",
      "zh": "把门禁这条线降到 0.05，这样它对质量上很小的变化，也会变得更加灵敏。",
      "outcome": "wrong:tighter"
    },
    {
      "en": "Run-to-run noise exceeds the gate: measure it, stabilize the evaluation, set the gate above it",
      "zh": "重复运行的波动比门禁线还大，所以先量波动，把评估做大或做稳，再把线定在噪声之上。",
      "outcome": "correct"
    }
  ]
};

export const LINKS = [
  {
    "kind": "官方 Notebook",
    "title": "Building Evals",
    "note": "看打分方式怎么选，代码都给好了",
    "url": "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/misc/building_evals.ipynb"
  },
  {
    "kind": "官方文章",
    "title": "Demystifying evals for AI agents",
    "note": "探能力和防退步，是两种评估",
    "url": "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
  },
  {
    "kind": "官方视频",
    "title": "Evals in production: CI, batch, and drift",
    "note": "前两分钟，看门禁怎么拦下一次合并",
    "url": "https://www.youtube.com/watch?v=qpSyAg0_lHY"
  }
];
