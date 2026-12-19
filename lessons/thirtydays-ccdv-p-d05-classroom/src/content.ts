// Day 5: the class question (exam language first) and the links on the last page.

import type { ExamOption } from "./components/cert";

export const QUESTION: { practiceId: string; en: string; zh: string; options: ExamOption[] } = {
  "practiceId": "approval-wait",
  "en": "A refund above the approval limit must wait for a manager, who usually responds within one to two days. Which design is the best?",
  "zh": "超过审批额度的退款必须等经理处理，经理通常一到两天内回复。哪种设计最好？",
  "options": [
    {
      "en": "Keep the agent process running in a sleep loop, holding its state in memory, until the manager answers.",
      "zh": "让 agent 的进程一直睡眠循环，把状态放在内存里，直到经理答复为止。",
      "outcome": "wrong:sleep"
    },
    {
      "en": "Poll the approval system every second from a running process, and continue as soon as the status changes.",
      "zh": "用一个运行中的进程，每秒去查一次审批系统。",
      "outcome": "wrong:poll"
    },
    {
      "en": "Save the full state, release the process, then resume on approval after checking that the request is unchanged.",
      "zh": "存好完整状态，放掉进程，批准到了再恢复，并核对还是不是原来那个请求。",
      "outcome": "correct"
    },
    {
      "en": "Automatically approve the refund if no answer arrives within one hour, and tell the manager afterwards.",
      "zh": "一小时没人回复，就自动批准。",
      "outcome": "wrong:auto"
    }
  ]
};

export const LINKS = [
  {
    "kind": "官方文章",
    "title": "Effective harnesses for long-running agents",
    "note": "长任务断在哪、怎么接上，官方列了坏法和对策",
    "url": "https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents"
  },
  {
    "kind": "官方文档",
    "title": "Hosting the Agent SDK",
    "note": "看会话模式那一节，状态放哪有几种选法",
    "url": "https://code.claude.com/docs/en/agent-sdk/hosting"
  }
];
