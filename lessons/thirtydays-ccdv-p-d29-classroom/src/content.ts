// Day 29: the class question (exam language first) and the links on the last page.

import type { ExamOption } from "./components/cert";

export const QUESTION: { practiceId: string; en: string; zh: string; options: ExamOption[] } = {
  "practiceId": "readq",
  "en": "A batch pipeline receives HTTP 429 responses. The rate limit headers show that requests per minute still have plenty of headroom, but input tokens per minute remaining is close to zero. Each request sends about 8,000 input tokens, of which 6,000 are an identical system prompt and tool definitions. What is the most direct way to reduce the 429 responses?",
  "zh": "一条批处理流水线不断收到 429。响应头显示：每分钟请求数还很宽裕，但每分钟输入 token 的剩余量接近零。每个请求约 8,000 输入 token，其中 6,000 是完全相同的系统提示和工具定义。最直接减少 429 的办法是什么？",
  "options": [
    {
      "en": "Add more parallel workers, so that the pipeline finishes before the limit resets",
      "zh": "多开一些并行的 worker，赶在限额刷新之前把它跑完。",
      "outcome": "wrong:more"
    },
    {
      "en": "Fail over to a backup region whenever the pipeline receives a 429 response",
      "zh": "每次收到 429，就切换到备用区域。",
      "outcome": "wrong:region"
    },
    {
      "en": "Cache the identical system prompt and tools, so they stop using up the input limit",
      "zh": "把相同的系统提示和工具定义缓存起来，少占输入额度。",
      "outcome": "correct"
    },
    {
      "en": "Create an alert that fires whenever the rate of 429 responses passes a threshold",
      "zh": "加一条告警，429 的比例一超过阈值就通知。",
      "outcome": "wrong:alert"
    }
  ]
};

export const LINKS = [
  {
    "kind": "考证匠",
    "title": "CCDV-P 题库与限时模考",
    "note": "做一场 70 题、120 分钟的模考",
    "url": "https://cert.jracademy.ai/certifications/ccdv-p/"
  },
  {
    "kind": "官方测验",
    "title": "Introduction to evals：Course quiz",
    "note": "评估还虚，就做这份",
    "url": "https://academy.claude.com/courses/introduction-to-evals/course-quiz"
  },
  {
    "kind": "官方测验",
    "title": "Tool use with the Messages API：Course quiz",
    "note": "工具还虚，就做这份",
    "url": "https://academy.claude.com/courses/tool-use-with-the-messages-api/course-quiz"
  }
];
