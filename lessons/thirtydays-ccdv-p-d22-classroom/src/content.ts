// Day 22: the class question (exam language first) and the links on the last page.

import type { ExamOption } from "./components/cert";

export const QUESTION: { practiceId: string; en: string; zh: string; options: ExamOption[] } = {
  "practiceId": "blank-screen",
  "en": "Users of a chat-based support assistant complain that after sending a message the screen stays blank for several seconds. Once text appears it flows at a normal speed, and the total time to the full reply is acceptable. Which change best targets the complaint?",
  "zh": "聊天式客服助手的用户抱怨，发送消息后屏幕会空白好几秒。文字一旦出现，速度正常，完整回复的总时间也可以接受。哪项改动最对准这个抱怨？",
  "options": [
    {
      "en": "Switch the whole route to the Batch API, because that will cut the cost of every reply",
      "zh": "把这条路由换成批处理接口，降低成本。",
      "outcome": "wrong:batch"
    },
    {
      "en": "Increase the maximum output tokens, so that each of the replies is more complete",
      "zh": "调大最大输出 token，让回复更完整。",
      "outcome": "wrong:longer"
    },
    {
      "en": "Add a retry with exponential backoff to every request that the chat window sends",
      "zh": "给每个请求加上带指数退避的重试。",
      "outcome": "wrong:retry"
    },
    {
      "en": "Enable streaming, so that the reply appears as it is generated",
      "zh": "开启流式输出，边生成边显示。",
      "outcome": "correct"
    }
  ]
};

export const LINKS = [
  {
    "kind": "官方 Notebook",
    "title": "Latency Optimization on the Claude API",
    "note": "看 Measuring latency，先学怎么量",
    "url": "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/latency_optimization/latency_optimization.ipynb"
  },
  {
    "kind": "官方文档",
    "title": "Reducing latency",
    "note": "几个延迟指标的定义，十分钟看完",
    "url": "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency"
  },
  {
    "kind": "官方文档",
    "title": "Prompt caching",
    "note": "看 cache_control 怎么标、能存多久",
    "url": "https://platform.claude.com/docs/en/build-with-claude/prompt-caching"
  }
];
