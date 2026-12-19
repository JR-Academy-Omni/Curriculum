// Day 25: the class question (exam language first) and the links on the last page.

import type { ExamOption } from "./components/cert";

export const QUESTION: { practiceId: string; en: string; zh: string; options: ExamOption[] } = {
  "practiceId": "adminkey",
  "en": "A refund agent authenticates to the order system with a long-lived shared admin key that is also pasted into the system prompt. Which remediation best fits good identity and secrets practice?",
  "zh": "某退款 agent 用一把长期有效的共享管理员 key 访问订单系统，这把 key 还贴在系统提示里。哪种整改最符合良好的身份和密钥实践？",
  "options": [
    {
      "en": "Keep the key but rotate it once a year, and mention in the prompt that it must not be shared",
      "zh": "保留这把 key，每年换一次，并在提示里写明不能外传。",
      "outcome": "wrong:rotate"
    },
    {
      "en": "Move the same admin key into an environment variable, which looks safer but which the agent can still read",
      "zh": "把同一把管理员 key 挪到环境变量里，看上去更安全，只是 agent 仍然读得到。",
      "outcome": "wrong:env"
    },
    {
      "en": "Give it a least-privilege identity with short-lived credentials, injected at the tool layer",
      "zh": "给它独立的最小权限身份，用身份联合换短期凭据，在工具执行层注入，模型看不到。",
      "outcome": "correct"
    },
    {
      "en": "Add a second agent, which has the job of checking whether the first agent has leaked the key",
      "zh": "再加一个 agent，检查第一个有没有泄露 key。",
      "outcome": "wrong:watch"
    }
  ]
};

export const LINKS = [
  {
    "kind": "官方文档",
    "title": "Workload Identity Federation",
    "note": "看 How it works，不放静态 key 怎么证明自己",
    "url": "https://platform.claude.com/docs/en/manage-claude/workload-identity-federation"
  },
  {
    "kind": "官方工作流文件",
    "title": "claude-wif.yml",
    "note": "放到 GitHub Actions 里，几十行看完",
    "url": "https://github.com/anthropics/claude-code-action/blob/1fc5034ff1e9c0c71974fbf7459e0f1b4e5f7ac2/examples/claude-wif.yml"
  }
];
