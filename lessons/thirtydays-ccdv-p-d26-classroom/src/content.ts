// Day 26: the class question (exam language first) and the links on the last page.

import type { ExamOption } from "./components/cert";

export const QUESTION: { practiceId: string; en: string; zh: string; options: ExamOption[] } = {
  "practiceId": "samedb",
  "en": "A team runs six coding agents in parallel, each in its own git worktree. Each agent's unit tests pass, but integration tests fail intermittently and pass on a rerun. All six agents point at the same test database and use the same local port. What is the most direct fix?",
  "zh": "某团队并行运行六个编码 agent，每个都在自己的 git worktree 里。各自的单元测试都通过，但集成测试间歇性失败，重跑又通过。六个 agent 连着同一个测试数据库，用同一个本地端口。最直接的修复是什么？",
  "options": [
    {
      "en": "Give each agent its own database and port for integration tests",
      "zh": "给每个 agent 独立的数据库实例和端口来跑集成测试。",
      "outcome": "correct"
    },
    {
      "en": "Tell each agent in its task brief that it has to be more careful when it runs the tests",
      "zh": "在任务书里告诉每个 agent，测试时要更小心。",
      "outcome": "wrong:careful"
    },
    {
      "en": "Add a nightly job, which reruns the integration tests that failed and reports the results",
      "zh": "加一个夜间任务，重跑失败的集成测试并汇报。",
      "outcome": "wrong:nightly"
    },
    {
      "en": "Reduce the number of agents to just one for the rest of the whole project",
      "zh": "剩下的项目里只用一个 agent。",
      "outcome": "wrong:one"
    }
  ]
};

export const LINKS = [
  {
    "kind": "官方文档",
    "title": "Run parallel sessions with worktrees",
    "note": "看 Isolate subagents with worktrees",
    "url": "https://code.claude.com/docs/en/worktrees"
  },
  {
    "kind": "官方课程",
    "title": "AI in the PR review loop",
    "note": "看 Governance considerations，五分钟",
    "url": "https://academy.claude.com/courses/ai-native-sdlc-playbook/ai-in-the-pr-review-loop"
  },
  {
    "kind": "官方视频",
    "title": "Giving coding agents their own computers",
    "note": "Cursor 讲每个 agent 一台云端电脑",
    "url": "https://www.youtube.com/watch?v=BbYSGxtsMic"
  }
];
