// Day 23: the class question (exam language first) and the links on the last page.

import type { ExamOption } from "./components/cert";

export const QUESTION: { practiceId: string; en: string; zh: string; options: ExamOption[] } = {
  "practiceId": "approval",
  "en": "An email-sending tool checks only that the ticket has an approval record with approved: true. After a reviewer approved a draft, the agent edited the refund amount in the draft, and the edited version was sent without another review. Which change most directly closes this gap?",
  "zh": "发邮件的工具只检查工单有没有 approved: true 的审批记录。审核人批准草稿后，agent 改了草稿里的退款金额，改过的版本没有再审就发出去了。哪项改动最直接地堵住这个漏洞？",
  "options": [
    {
      "en": "Bind approvals to draft version and recipient, and have the send tool verify that match on the server",
      "zh": "审批绑定草稿版本和收件人，发送工具在服务端核对，和未过期的批准一致才发。",
      "outcome": "correct"
    },
    {
      "en": "Add a line to the system prompt, telling the agent to always ask for a new approval after it edits a draft",
      "zh": "在系统提示里加一句，要求 agent 每次改完草稿以后，都必须重新申请一次审批。",
      "outcome": "wrong:prompt"
    },
    {
      "en": "Require a second reviewer to approve every single draft before the send tool is allowed to run",
      "zh": "每份草稿都再加一位审核人批准。",
      "outcome": "wrong:second"
    },
    {
      "en": "Export all of the sent emails to a weekly report, so that mismatches can be spotted by the team",
      "zh": "每周导出已发邮件，人工查找不一致。",
      "outcome": "wrong:report"
    }
  ]
};

export const LINKS = [
  {
    "kind": "官方 Notebook",
    "title": "Gate: human-in-the-loop with custom tools",
    "note": "人工批准这一步，怎么写成代码",
    "url": "https://github.com/anthropics/claude-cookbooks/blob/6456e20168a6041444f863c702f8b742497b27a1/managed_agents/CMA_gate_human_in_the_loop.ipynb"
  },
  {
    "kind": "官方文档",
    "title": "Configure permissions",
    "note": "规则、模式、回调，谁先谁后",
    "url": "https://code.claude.com/docs/en/agent-sdk/permissions"
  },
  {
    "kind": "官方文档",
    "title": "Intercept and control agent behavior with hooks",
    "note": "看 PreToolUse 怎么拒绝，检查失败怎么拦",
    "url": "https://code.claude.com/docs/en/agent-sdk/hooks"
  }
];
