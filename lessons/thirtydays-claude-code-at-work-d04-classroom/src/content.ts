// 30 天入门 Claude Code · Day 4 · 先计划，再动手. Every fact here comes from the jr-ai-learning lesson text (claude-code-at-work, Day 4).

type Row = readonly [string, string];
type Card = readonly [string, string, string];
type Idea = { title: string; start: number; note?: string } & (
  | { vs: { bad: Card; good: Card }; cards?: undefined }
  | { vs?: undefined; cards: readonly Card[] }
);
type Content = {
  hero: string; lead: string; outcomeTitle: string; outcome: readonly Row[];
  idea: Idea;
  steps: { title: string; items: readonly string[]; note?: string };
  check: { id: string; q: readonly [string, string]; options: readonly (readonly [string, string, string])[]; right: string; retry: string; sideLabel: string; side: readonly string[] };
  demo: { title: string; ask: string; mark: readonly string[]; resultLabel: string; tag: string; result: string; check: string };
  practice: { id: string; how: string; copies: readonly Row[]; checks: readonly { id: string; text: string }[]; done: readonly Row[] };
  verify: { title: string; rows: readonly Card[]; fix: string; save: Row };
  wrap: { transfer: string; last: boolean };
};

export const content: Content = {
  "hero": "先计划，再动手",
  "lead": "任务一大，边做边改很容易跑偏。先让 Claude 写出计划，你改过再放行，比做完再返工省事得多。",
  "outcomeTitle": "一份改过的计划 plan.md，加一份本周待办清单",
  "outcome": [
    [
      "任务",
      "周会记录和用户反馈整理成本周待办清单"
    ],
    [
      "我改了",
      "加一步、改一步、删一步"
    ],
    [
      "结果",
      "todo.md 共 6 条待办，2 条待认领"
    ],
    [
      "原文件",
      "一个都没被改动"
    ]
  ],
  "idea": {
    "title": "先计划，改过再放行",
    "start": 1,
    "vs": {
      "bad": [
        "边做边改",
        "直接开做，做完发现跑偏再返工",
        "任务越大，歪得越远"
      ],
      "good": [
        "先计划，再放行",
        "先写分步计划，你改过一条再让它做",
        "返工之前，方向就掰正了"
      ]
    },
    "note": "计划里每一步都要写：读什么、写什么。"
  },
  "steps": {
    "title": "五步：计划，修改，放行",
    "items": [
      "先只要计划：分几步，每步读什么、写什么",
      "自己改至少一条：加一步、删一步或改一步",
      "确认计划里没有修改原文件的动作",
      "放行：一步一步做，每做完一步汇报一句",
      "对比执行结果和计划，自己打开 todo.md 看"
    ]
  },
  "check": {
    "id": "check-approve",
    "q": [
      "Claude 的计划看着挺完整，你一个字没改，直接回“可以”。这样行吗？",
      "Claude's plan looks complete. You change nothing and just reply \"OK\". Is that fine?"
    ],
    "options": [
      [
        "行，计划已经写得很完整了",
        "Yes, the plan is already complete",
        "wrong:no-read"
      ],
      [
        "不行，放行前至少改一条，指明第几步、怎么改",
        "No, change at least one step first and say which one and how",
        "correct"
      ],
      [
        "行，再加一句“写得更好一点”",
        "Yes, and add \"make it a bit better\"",
        "wrong:vague"
      ]
    ],
    "right": "放行前至少改一条，说清第几步",
    "retry": "想一想：你看到那步“顺便统计评分”了吗？",
    "sideLabel": "Claude 的原计划",
    "side": [
      "1. 读两份记录",
      "2. 读 feedback.csv",
      "3. 汇总所有待办",
      "4. 写 todo.md",
      "另外还有一步：顺便统计评分"
    ]
  },
  "demo": {
    "title": "只要计划，不许开做",
    "ask": "任务：把 notes-w49-sync.md、notes-customer-call.md 和 feedback.csv 整理成一份“本周待办清单”，遵守 style-guide.md。请先只写计划：分几步、每步读什么、写什么。不要开始做，等我改完计划再说。",
    "mark": [
      "不要开始做，等我改完计划再说"
    ],
    "resultLabel": "我改过的地方",
    "tag": "改了三处",
    "result": "加一步：每条待办必须写负责人和日期，没有就写待认领（规范第 4 条）\n改一步：第 4 步只新建 todo.md，不改任何原文件\n删一步：“顺便统计评分”，今天不需要",
    "check": "改后的计划里只有“新建”，没有修改原文件"
  },
  "practice": {
    "id": "plan-first",
    "how": "先发 ① 要计划；用 ② 改至少一条；确认没有改原文件，再发 ③ 放行。",
    "copies": [
      [
        "① 先只要计划",
        "任务：把 notes-w49-sync.md、notes-customer-call.md 和 feedback.csv 整理成一份“本周待办清单”，遵守 style-guide.md。请先只写计划：分几步、每步读什么、写什么。不要开始做，等我改完计划再说。"
      ],
      [
        "② 改计划",
        "请按我的修改更新计划：（写下你的修改）。把修改后的完整计划再列一遍。"
      ],
      [
        "③ 放行",
        "同意，请按你刚才列的完整计划执行，一步一步做，每做完一步告诉我一句。"
      ]
    ],
    "checks": [
      {
        "id": "plan",
        "text": "先拿到了分步计划，它没有直接动手"
      },
      {
        "id": "edit",
        "text": "你改了至少一条，指明了第几步、怎么改"
      },
      {
        "id": "no-overwrite",
        "text": "计划里只有“新建”，没有修改原文件"
      },
      {
        "id": "match",
        "text": "执行和改后计划一致；每条待办有负责人和日期或“待认领”"
      }
    ],
    "done": [
      [
        "加一步",
        "每条待办写负责人和日期，没有写待认领"
      ],
      [
        "改一步",
        "只新建 todo.md，不改任何原文件"
      ],
      [
        "删一步",
        "“顺便统计评分”，今天不需要"
      ],
      [
        "执行结果",
        "6 条待办，2 条待认领，原文件没改"
      ]
    ]
  },
  "verify": {
    "title": "放行之后，盯住两件事",
    "rows": [
      [
        "盯第一步",
        "它跳步，或加了计划外的新步",
        "马上让它停下，对照计划说明"
      ],
      [
        "看结果",
        "todo.md：6 条待办，2 条待认领",
        "每条有负责人和日期，原文件没改"
      ]
    ],
    "fix": "执行和计划对不上？写进练习页，让它修正",
    "save": [
      "收尾",
      "让它用三句话说：执行结果和改后的计划有哪些不同；没有不同，就说没有。"
    ]
  },
  "wrap": {
    "transfer": "换成你工作里的一件多步小事（例如整理一个月的会议），同样先要计划、改一条、再放行。",
    "last": false
  }
};
