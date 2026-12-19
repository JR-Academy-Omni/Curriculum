// Day 7: the class question (exam language first) and the links on the last page.

import type { ExamOption } from "./components/cert";

export const QUESTION: { practiceId: string; en: string; zh: string; options: ExamOption[] } = {
  "practiceId": "next-week",
  "en": "In one session, a customer's admin tells a support agent: \"Never include phone numbers in the replies you draft for us.\" The team wants new sessions next week to honor this rule without the admin repeating it. Which approach fits best?",
  "zh": "某个会话里，客户的管理员告诉客服 agent：“给我们起草的回复里，永远不要出现手机号。”团队希望下周的新会话不用再说也能遵守。哪种做法最合适？",
  "options": [
    {
      "en": "Rely on compaction, so that the summary of the earlier conversation carries the rule forward.",
      "zh": "靠压缩，让前一段对话的摘要把规矩带过去。",
      "outcome": "wrong:compact"
    },
    {
      "en": "Enable context editing, so that old tool results are cleared and the rule stays visible.",
      "zh": "打开上下文编辑，清掉旧工具结果，让规矩一直看得见。",
      "outcome": "wrong:edit"
    },
    {
      "en": "Switch to a model with a larger context window, so the whole earlier conversation can be kept.",
      "zh": "换一个上下文窗口更大的模型，把之前的对话整个留着。",
      "outcome": "wrong:window"
    },
    {
      "en": "Write the rule to the memory tool, scoped to that customer, with a note of its source.",
      "zh": "写进记忆工具，只限这个客户，并注明来源。",
      "outcome": "correct"
    }
  ]
};

export const LINKS = [
  {
    "kind": "官方文档",
    "title": "Context editing",
    "note": "看缓存那一节，清理会不会打掉缓存，答案在里面",
    "url": "https://platform.claude.com/docs/en/build-with-claude/context-editing"
  },
  {
    "kind": "官方文档",
    "title": "Memory tool",
    "note": "看安全那一节，记忆为什么要当外来输入管",
    "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool"
  },
  {
    "kind": "官方 Notebook",
    "title": "Memory vs. Compaction vs. Tool Clearing",
    "note": "同一个任务，三种手段各跑一遍，比数字",
    "url": "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/tool_use/context_engineering/context_engineering_tools.ipynb"
  }
];
