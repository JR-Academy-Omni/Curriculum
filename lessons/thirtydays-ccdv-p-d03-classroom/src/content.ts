// Day 3: the class question (exam language first) and the links on the last page.

import type { ExamOption } from "./components/cert";

export const QUESTION: { practiceId: string; en: string; zh: string; options: ExamOption[] } = {
  "practiceId": "cache-prefix",
  "en": "After a deployment, the cache hit rate of a ticket assistant dropped sharply. The team had added the current timestamp as the first line of the system prompt. What is the most direct fix?",
  "zh": "一次发布之后，工单助手的缓存命中率大幅下降。团队在系统提示的第一行加了当前时间戳。最直接的修法是什么？",
  "options": [
    {
      "en": "Switch to a larger model so each request needs fewer retries.",
      "zh": "换一个更大的模型，让每次请求少重试几次。",
      "outcome": "wrong:bigger"
    },
    {
      "en": "Add more logging to record the cache hit rate every hour.",
      "zh": "多加日志，每小时记录一次命中率。",
      "outcome": "wrong:logging"
    },
    {
      "en": "Move the timestamp after the stable cached prefix.",
      "zh": "把时间戳移到稳定的缓存前缀之后。",
      "outcome": "correct"
    },
    {
      "en": "Turn off prompt caching for the ticket assistant so the rate no longer matters.",
      "zh": "给工单助手关掉提示缓存。",
      "outcome": "wrong:off"
    }
  ]
};

export const LINKS = [
  {
    "kind": "官方测验",
    "title": "Final Assessment",
    "note": "Building with the Claude API 的课程测验，错哪块补哪块",
    "url": "https://academy.claude.com/courses/building-with-the-claude-api/final-assessment"
  },
  {
    "kind": "官方课程",
    "title": "Context management（Claude Platform 101）",
    "note": "六分钟，复习上下文的几种管法",
    "url": "https://academy.claude.com/courses/claude-platform-101/context-management"
  },
  {
    "kind": "官方文档",
    "title": "Stop reasons and fallback",
    "note": "七种停止原因，每种下一步该做什么",
    "url": "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons"
  }
];
