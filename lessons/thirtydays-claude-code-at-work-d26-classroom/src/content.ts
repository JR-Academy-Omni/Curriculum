// 30 天入门 Claude Code · Day 26 · 用你的工具完成一份真实文档. Every fact here comes from the jr-ai-learning lesson text (claude-code-at-work, Day 26).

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
  "hero": "用你的工具，完成一份真实文档",
  "lead": "前五章做的东西，要在一件真实的事上用过才算数。今天用自己的固定步骤和检查帮手，做一份月度汇总。",
  "outcomeTitle": "一份月度工作汇总，加一份证据清单",
  "outcome": [
    [
      "整理",
      "weekly-report、meeting-notes"
    ],
    [
      "汇总",
      "feedback-summary：导出 5 条，平均 1.8"
    ],
    [
      "检查",
      "reviewer 发现 2 处，都采纳"
    ],
    [
      "改动",
      "7→5，12/2→2026-12-02"
    ]
  ],
  "idea": {
    "title": "一个环节，一份输出",
    "start": 1,
    "cards": [
      [
        "整理",
        "用 meeting-notes 整理两份记录",
        "两份纪要，格式一致"
      ],
      [
        "汇总",
        "用 weekly-report 和 feedback-summary 出月度汇总",
        "每个数字都能在资料里找到"
      ],
      [
        "检查",
        "reviewer 用检查表逐项审，只检查不改",
        "至少 1 条被你采纳"
      ]
    ],
    "note": "证据清单：每个环节用了什么、结果是什么，只写做过的。"
  },
  "steps": {
    "title": "五步做出月度汇总",
    "items": [
      "选材料：练习文件夹，或确认能发给 AI 的自己的材料",
      "用 meeting-notes 整理两份记录",
      "用 weekly-report 和 feedback-summary 出汇总",
      "让检查帮手逐项审，只检查不改",
      "写证据清单，每条回到文件核对"
    ]
  },
  "check": {
    "id": "check-material",
    "q": [
      "你想用自己工作里的一份会议记录来做今天的汇总，里面有客户姓名。怎么办？",
      "You want to use a real meeting note from work for today's summary, and it contains customer names. What do you do?"
    ],
    "options": [
      [
        "直接用，反正是给自己看",
        "Use it as it is, it is only for me",
        "wrong:sensitive"
      ],
      [
        "改用练习文件夹的记录",
        "Use the practice folder's notes instead",
        "correct"
      ],
      [
        "让 Claude 读完再帮你删掉名字",
        "Let Claude read it and remove the names afterwards",
        "other"
      ]
    ],
    "right": "拿不准，就用练习文件夹",
    "retry": "想一想：Claude 读到的文字会发到哪里？",
    "sideLabel": "用自己的材料之前",
    "side": [
      "没有客户姓名、合同、密码",
      "你有权把它给 AI 看",
      "有疑问，就用练习文件夹"
    ]
  },
  "demo": {
    "title": "叫两个步骤，出一份汇总",
    "ask": "按 weekly-report 和 feedback-summary 的步骤，把整理后的记录和 feedback.csv 汇总成一份月度工作汇总。只用资料里有的事。",
    "mark": [
      "只用资料里有的事。"
    ],
    "resultLabel": "汇总的开头",
    "tag": "一句话摘要",
    "result": "导出问题影响最大，18 条反馈里有 5 条是导出，\n平均评分 1.8；提醒的评分 2.5，策略待定。\n\n下周计划：陈宁 2026-12-02 前给出导出乱码的原因\n需要支持：老何问法务导出数据是否带手机号（待确认）",
    "check": "里面的每个数字，都能在资料里找到"
  },
  "practice": {
    "id": "real-doc",
    "how": "确认材料后，依次发 ① ② ③；最后整理证据清单。",
    "copies": [
      [
        "① 整理两份记录",
        "按 meeting-notes 的步骤，整理 notes-w49-sync.md 和 notes-customer-call.md，各一份。"
      ],
      [
        "② 出月度汇总",
        "按 weekly-report 和 feedback-summary 的步骤，把整理后的记录和 feedback.csv 汇总成一份月度工作汇总。只用资料里有的事。"
      ],
      [
        "③ 让帮手审",
        "请用检查表逐项审这份月度汇总，每项只答是或否并附出处。只检查，不要修改。"
      ]
    ],
    "checks": [
      {
        "id": "tools",
        "text": "用到了至少 2 个自己写的固定步骤和检查帮手"
      },
      {
        "id": "adopt",
        "text": "检查帮手的发现，至少采纳了 1 条，并有你的回应"
      },
      {
        "id": "evidence",
        "text": "证据清单每条都指向一份真实输出，没做的不写"
      },
      {
        "id": "safe",
        "text": "材料里没有客户姓名、合同、密码"
      }
    ],
    "done": [
      [
        "整理",
        "weekly-report 和 meeting-notes：两份纪要，格式一致"
      ],
      [
        "汇总",
        "feedback-summary：条数和平均评分，抽查了导出一项"
      ],
      [
        "检查",
        "reviewer 用检查表：发现导出条数写成 7、日期格式"
      ],
      [
        "我采纳",
        "两处都采纳：7→5，12/2→2026-12-02"
      ]
    ]
  },
  "verify": {
    "title": "检查帮手抓到的两处",
    "rows": [
      [
        "导出条数",
        "初稿写成 7 条",
        "反馈表里是 5 条，改成 5"
      ],
      [
        "日期格式",
        "写成 12/2",
        "按规范改成 2026-12-02"
      ]
    ],
    "fix": "帮手什么都没发现？再抽查 3 个数字和日期格式",
    "save": [
      "证据清单",
      "环节、用了什么、结果；每条都回到文件核对过。"
    ]
  },
  "wrap": {
    "transfer": "下个月用同一套工具再做一次，记下这次比上次快或慢多少。",
    "last": false
  }
};
