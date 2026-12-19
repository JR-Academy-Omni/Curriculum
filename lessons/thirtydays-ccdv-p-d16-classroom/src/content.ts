// Day 16: the class question (exam language first) and the links on the last page.

import type { ExamOption } from "./components/cert";

export const QUESTION: { practiceId: string; en: string; zh: string; options: ExamOption[] } = {
  "practiceId": "lost-chapters",
  "en": "A legal-document summarization agent starts omitting the final sections of long documents. The application has not been deployed since last week. The team finds that only documents uploaded since Monday are affected, that another team updated the document-extraction tool on Monday, and that the tool's average result size for long documents has fallen by 40%. Which step should the team take first to confirm the cause?",
  "zh": "一个法律文档摘要 agent 开始漏掉长文档的最后几节。应用从上周起没有发布过。团队发现只有周一以后上传的文档受影响，另一个团队周一更新了文档提取工具，而且该工具对长文档的平均返回大小下降了 40%。团队第一步该做什么来确认原因？",
  "options": [
    {
      "en": "Raise max_tokens, so that the summaries have enough room to reach the last sections of a document",
      "zh": "提高 max_tokens，让摘要可以更长。",
      "outcome": "wrong:limit"
    },
    {
      "en": "Rewrite the system prompt so that it says the summary must cover every section",
      "zh": "改写系统提示，明确要求每份摘要都必须覆盖到文档里的每一个小节。",
      "outcome": "wrong:prompt"
    },
    {
      "en": "Run the affected documents through both tool versions and compare what reaches the model",
      "zh": "拿几份受影响的文档，分别过新旧两版提取工具，比较送到模型的内容。",
      "outcome": "correct"
    },
    {
      "en": "Switch to a model with a larger context window, so that long documents fit into it completely",
      "zh": "换成上下文窗口更大的模型。",
      "outcome": "wrong:window"
    }
  ]
};

export const LINKS = [
  {
    "kind": "官方文档",
    "title": "Refusals and fallback",
    "note": "看拒绝长什么样，它也是一种安静的失败",
    "url": "https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback"
  },
  {
    "kind": "官方视频",
    "title": "Evals in production: CI, batch, and drift",
    "note": "三分钟，怎么发现质量在往下滑",
    "url": "https://www.youtube.com/watch?v=qpSyAg0_lHY"
  }
];
