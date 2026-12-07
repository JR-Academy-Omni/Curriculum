// 30 天入门 Claude Code · Day 21 · 先写一页接入方案，再连外部资料. Every fact here comes from the jr-ai-learning lesson text (claude-code-at-work, Day 21).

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
  "hero": "先写方案，再连外部资料",
  "lead": "把日历、笔记、工单接给 Claude 之前，先想清楚：只读还是读写、给多少权限、连不上怎么办。",
  "outcomeTitle": "一页接入方案",
  "outcome": [
    [
      "要连什么",
      "团队日历"
    ],
    [
      "只读还是读写",
      "只读，只给团队日历"
    ],
    [
      "最坏会怎样",
      "读写时可能误删一场会"
    ],
    [
      "连不上",
      "重试不超过 2 次，改用导出文字"
    ]
  ],
  "idea": {
    "title": "接上一扇资料窗口，先定窗户开多大",
    "start": 1,
    "cards": [
      [
        "团队日历",
        "会议名、时间、参加的人",
        "敏感程度：低"
      ],
      [
        "共享笔记",
        "待办、客户反馈，有时有客户公司名",
        "敏感程度：中"
      ],
      [
        "工单列表",
        "用户描述，有时有联系方式",
        "敏感程度：高"
      ]
    ],
    "note": "这种连接的标准做法叫 MCP：Claude 只能看到你允许的那一份。"
  },
  "steps": {
    "title": "一页方案，五个问题",
    "items": [
      "选一份资料，说清为什么要连它",
      "只读还是读写？默认只读，写出理由",
      "给最小权限：能看哪些、不能做什么",
      "连接失败时：重试几次、改用什么、怎么告诉你",
      "检查方案里没有密码、令牌、联系方式"
    ],
    "note": "先问一句：最坏会发生什么？"
  },
  "check": {
    "id": "check-read-only",
    "q": [
      "你只想知道“周几有什么会”。接团队日历，该给什么权限？",
      "You only want to know which meetings happen on which day. What access should the team calendar connection get?"
    ],
    "options": [
      [
        "给全部权限，以后可能用得上",
        "Full access, it may be useful later",
        "wrong:full"
      ],
      [
        "只读，只给团队日历",
        "Read only, and only the team calendar",
        "correct"
      ],
      [
        "读写，顺便让它帮忙建会议",
        "Read and write, so it can also create meetings",
        "other"
      ]
    ],
    "right": "只读，只给团队日历",
    "retry": "想一想：给了读写，最坏会发生什么？",
    "sideLabel": "这次的任务",
    "side": [
      "只需要看：周几有什么会",
      "团队日历：会议名、时间、参加的人",
      "不需要它替你建会议"
    ]
  },
  "demo": {
    "title": "先问好处，也问风险",
    "ask": "我想让你直接读团队日历，不用我复制粘贴。请告诉我：这样做有什么好处？有什么风险？",
    "mark": [
      "有什么风险？"
    ],
    "resultLabel": "写进方案的一段",
    "tag": "最坏会发生什么",
    "result": "只读时：最坏是读到了不该读的会议名。\n给了读写：最坏是误删或误改一场会议，\n参加的人都会收到通知。\n所以：只读，只给团队日历。",
    "check": "能说出至少 1 个具体风险，不只是好处"
  },
  "practice": {
    "id": "mcp-plan",
    "how": "选一份资料，先发 ①；方案写好后发 ② 查权限、③ 查敏感信息。",
    "copies": [
      [
        "① 先发：好处和风险",
        "我想让你直接读团队日历，不用我复制粘贴。请告诉我：这样做有什么好处？有什么风险？"
      ],
      [
        "② 再发：权限多给了吗",
        "请帮我检查：我给的权限是不是比任务需要的更多？只指出，不要改。"
      ],
      [
        "③ 最后：有没有敏感信息",
        "请检查这份方案：有没有任何密码、令牌、手机号、邮箱或客户真名？只指出，不要改。"
      ]
    ],
    "checks": [
      {
        "id": "minimal",
        "text": "权限是最小的：默认只读，并写出了最坏后果"
      },
      {
        "id": "fallback",
        "text": "写了连接失败时的备用做法，不只是“再试试”"
      },
      {
        "id": "secret",
        "text": "方案里没有任何密码、令牌、手机号、邮箱"
      },
      {
        "id": "reason",
        "text": "选了读写的，写清了为什么只读不够"
      }
    ],
    "done": [
      [
        "要连的资料",
        "团队日历，不给个人日历"
      ],
      [
        "权限",
        "只读，不能新建、修改、删除；最坏是读到不该读的会议名"
      ],
      [
        "连接失败",
        "不重试超过 2 次；改用导出的日历文字，并告诉我"
      ],
      [
        "密码令牌",
        "不写在方案里；以后接入时用环境变量引用"
      ]
    ]
  },
  "verify": {
    "title": "方案写完，再查三处",
    "rows": [
      [
        "权限",
        "只读，不能新建、修改、删除",
        "多给的权限都删掉，写进方案"
      ],
      [
        "连不上",
        "不重试超过 2 次",
        "改用导出的文字，并说明可能不是最新"
      ],
      [
        "敏感信息",
        "搜 token、password、@",
        "一处都没有；有就删掉，改成用环境变量引用"
      ]
    ],
    "fix": "Claude 说“可以给更多权限”？别听，坚持最小权限",
    "save": [
      "写完之后",
      "把方案发给负责这份资料的同事，问一句：如果它被改错了，最坏的后果是什么？"
    ]
  },
  "wrap": {
    "transfer": "把方案发给负责这份资料的同事，问：如果它被改错了，最坏的后果是什么？",
    "last": false
  }
};
