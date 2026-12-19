// Day 8: the class question (exam language first) and the links on the last page.

import type { ExamOption } from "./components/cert";

export const QUESTION: { practiceId: string; en: string; zh: string; options: ExamOption[] } = {
  "practiceId": "max-tokens",
  "en": "A report-generation service receives a 200 response with stop_reason: \"max_tokens\". The existing code treats every non-\"end_turn\" result as a transient failure and resends the identical request up to three times. What is the best correction?",
  "zh": "一个报告生成服务收到 200 响应，stop_reason 是 \"max_tokens\"。现有代码把所有不是 \"end_turn\" 的结果都当成临时故障，原样重发最多三次。最好的改法是什么？",
  "options": [
    {
      "en": "Increase the retry count further, so that at least one of the retries eventually succeeds.",
      "zh": "把重试次数加大，总有一次会成功。",
      "outcome": "wrong:count"
    },
    {
      "en": "Add a longer backoff between the retries, since the service may be temporarily overloaded.",
      "zh": "把每次重试之间的间隔拉长一点，因为服务可能只是暂时过载了。",
      "outcome": "wrong:backoff"
    },
    {
      "en": "Switch the retries to a backup model, which will not run into the same output limit.",
      "zh": "重试时换到备用模型，它不会碰到上限。",
      "outcome": "wrong:backup"
    },
    {
      "en": "Stop retrying this result, and raise the limit, continue the output or ask for less text.",
      "zh": "不再重试这种结果，改为提高输出上限、续写，或让任务输出更短。",
      "outcome": "correct"
    }
  ]
};

export const LINKS = [
  {
    "kind": "官方文档",
    "title": "Claude API errors",
    "note": "第一层，按状态码分，哪些重试有用",
    "url": "https://platform.claude.com/docs/en/api/errors"
  },
  {
    "kind": "官方文档",
    "title": "Stop reasons and fallback",
    "note": "第二层，请求成功了，结果却没完",
    "url": "https://platform.claude.com/docs/en/build-with-claude/handling-stop-reasons"
  },
  {
    "kind": "官方文档",
    "title": "Refusals and fallback",
    "note": "看拒绝的类别表，哪些换模型，哪个要改提示词",
    "url": "https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback"
  }
];
