// Day 12: the class question (exam language first) and the links on the last page.

import type { ExamOption } from "./components/cert";

export const QUESTION: { practiceId: string; en: string; zh: string; options: ExamOption[] } = {
  "practiceId": "hr-leak",
  "en": "An internal HR assistant retrieves documents for every question from one shared index, then the prompt tells the model: \"Do not mention anything the user is not allowed to see.\" An engineer asks about leave policy and the answer includes compensation details from a restricted document. What is the best fix?",
  "zh": "内部 HR 助手对每个问题都从同一个共享索引里检索，然后在提示词里告诉模型：“不要提到用户无权看到的内容。”一位工程师问休假政策，答案里却带出了受限文档里的薪酬细节。最好的修法是什么？",
  "options": [
    {
      "en": "Make the instruction in the prompt longer and more emphatic, and repeat it at the end as well",
      "zh": "把提示词里那句指令写得更长、更强硬，并且在结尾处再重复一遍。",
      "outcome": "wrong:louder"
    },
    {
      "en": "Filter by the asker's permissions at query time, so restricted documents are never retrieved",
      "zh": "查询时就按提问者的权限过滤，受限文档根本不会被检索出来。",
      "outcome": "correct"
    },
    {
      "en": "Add an audit log entry after each answer, so that any leaks can be found and reported later",
      "zh": "每次回答后写一条审计日志，方便以后发现泄露。",
      "outcome": "wrong:audit"
    },
    {
      "en": "Lower the number of retrieved chunks, so that fewer documents reach the model on each question",
      "zh": "减少检索的片段数，让更少的文档到达模型。",
      "outcome": "wrong:fewer"
    }
  ]
};

export const LINKS = [
  {
    "kind": "官方文章",
    "title": "Introducing Contextual Retrieval",
    "note": "看效果对比那一节，召回怎么一步步变好",
    "url": "https://www.anthropic.com/engineering/contextual-retrieval"
  },
  {
    "kind": "官方 Notebook",
    "title": "Enhancing RAG with Contextual Retrieval",
    "note": "混合检索和重排序，每一步都有评测数字",
    "url": "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/capabilities/contextual-embeddings/guide.ipynb"
  }
];
