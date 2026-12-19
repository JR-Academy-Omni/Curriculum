// Day 27: the class question (exam language first) and the links on the last page.

import type { ExamOption } from "./components/cert";

export const QUESTION: { practiceId: string; en: string; zh: string; options: ExamOption[] } = {
  "practiceId": "nightly",
  "en": "A nightly agent reads issues filed by external contributors and opens fix pull requests. It has write access to the repository and deployment secrets in its environment. The security team wants to reduce the risk of prompt injection through issue text. What is the best change?",
  "zh": "一个夜间 agent 读取外部贡献者提的 issue，并自动开出修复 PR。它有仓库写权限，环境里还有部署密钥。安全团队想降低 issue 文字带来的提示注入风险。最好的改动是什么？",
  "options": [
    {
      "en": "Add a line to the agent's prompt telling it to ignore any instructions that it finds in issues",
      "zh": "在提示词里加一行，让它忽略 issue 里出现的任何指令。",
      "outcome": "wrong:prompt"
    },
    {
      "en": "Review the agent's pull requests once a month, and look for any suspicious changes in them",
      "zh": "每个月查一次它开的 PR，看有没有可疑的改动。",
      "outcome": "wrong:monthly"
    },
    {
      "en": "Increase the agent's turn limit, so that it can think more carefully about each of the issues",
      "zh": "提高轮数上限，让它对每个 issue 想得更仔细。",
      "outcome": "wrong:turns"
    },
    {
      "en": "Do not trigger it on external issues, or run those events read-only and without secrets",
      "zh": "外部 issue 不触发它，或者只给只读、不带密钥。",
      "outcome": "correct"
    }
  ]
};

export const LINKS = [
  {
    "kind": "官方文档",
    "title": "Deploy managed settings",
    "note": "看 What a developer can change，十分钟",
    "url": "https://code.claude.com/docs/en/managed-settings"
  },
  {
    "kind": "官方代码",
    "title": "max_budget_usd.py",
    "note": "给任务装个花费上限，很短",
    "url": "https://github.com/anthropics/claude-agent-sdk-python/blob/1988d83c66b805b6cb46e9745731fe487549d2a5/examples/max_budget_usd.py"
  },
  {
    "kind": "官方视频",
    "title": "How auto mode works with Claude Code",
    "note": "没人盯着时，谁来把关",
    "url": "https://www.youtube.com/watch?v=b8SV4U6fEIc"
  }
];
