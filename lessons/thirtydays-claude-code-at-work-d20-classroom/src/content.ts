// 30 天入门 Claude Code · Day 20 · 复盘一次漏网的错误. Every fact here comes from the jr-ai-learning lesson text (claude-code-at-work, Day 20).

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
  "hero": "复盘一次漏网的错误",
  "lead": "帮手总会漏掉一些。漏掉的那一次，告诉你检查表缺了哪一项。",
  "outcomeTitle": "一份复盘",
  "outcome": [
    [
      "放过了 1",
      "提醒类平均评分写成 3.5，实际是 2.5"
    ],
    [
      "放过了 2",
      "“法务已确认不含”，记录里只说要去问"
    ],
    [
      "改检查表",
      "汇总数字重算并写算式；新增“已确认”要有原话"
    ],
    [
      "重测",
      "用改后的检查表再审，两处都找到了"
    ]
  ],
  "idea": {
    "title": "两处不容易发现的错",
    "start": 1,
    "cards": [
      [
        "一个数字",
        "“提醒类反馈平均评分 3.5”",
        "反馈表里提醒类 4 条：3、2、3、2，平均 2.5"
      ],
      [
        "一条没依据的说法",
        "“法务已确认不含手机号”",
        "记录里只写“老何要问一下法务”"
      ]
    ],
    "note": "漏掉的那一次最值钱：它告诉你检查表缺了哪一项"
  },
  "steps": {
    "title": "五步，复盘一次漏网",
    "items": [
      "用昨天的检查表审周报，不告诉它错在哪",
      "自己对着记录和反馈表，找它放过的错",
      "让帮手说明：检查表哪一项本该抓住它",
      "改检查表：只收紧或新增这两处",
      "用改后的检查表，重审同一份周报"
    ]
  },
  "check": {
    "id": "check-what-to-fix",
    "q": [
      "你找到了帮手放过的错。最该改的是什么？",
      "You found the errors the helper missed. What should you change most?"
    ],
    "options": [
      [
        "只把这份周报改对就行",
        "Just fix this weekly report",
        "wrong:report-only"
      ],
      [
        "在复盘里写“下次注意”",
        "Write \"be careful next time\" in the review",
        "wrong:note-only"
      ],
      [
        "改检查表，让这类错以后会被抓到",
        "Change the checklist so this kind of error gets caught",
        "correct"
      ]
    ],
    "right": "改的是检查表",
    "retry": "想一想：下周换一份周报，同样的错还会被放过吗？",
    "sideLabel": "检查表原来的两项",
    "side": [
      "6. 文中每个数字，是否都能在反馈表或记录里找到？",
      "7. 原因不在记录里的内容，是否写了“待确认”？"
    ]
  },
  "demo": {
    "title": "问它为什么没发现",
    "ask": "你没有发现“提醒类平均评分 3.5”这一处。请说明：检查表的哪一项本应抓住它？你当时是怎么判断的？",
    "mark": [
      "检查表的哪一项本应抓住它"
    ],
    "resultLabel": "找到的原因",
    "tag": "检查表的缺口",
    "result": "第 6 项只问“数字能不能在表里找到”\n它找到了“提醒”和评分，没有重新算平均\n第 7 项只管“原因”，没管“已经确认”这类说法",
    "check": "原因落在检查表的某一项，不是一句“下次注意”"
  },
  "practice": {
    "id": "fail-case",
    "how": "先发 ① 用旧检查表审；自己找出放过的错，发 ② 问原因；发 ③ 改检查表，再重审一次。",
    "copies": [
      [
        "① 先发：用旧检查表审",
        "请用检查表逐项审 weekly-report-v2.md，每项只答是或否并附出处。只检查，不要修改。"
      ],
      [
        "② 再发：问它为什么",
        "你没有发现“提醒类平均评分 3.5”这一处。请说明：检查表的哪一项本应抓住它？你当时是怎么判断的？"
      ],
      [
        "③ 最后：只改这两处",
        "请改检查表：第 6 项要求汇总数字重新计算并写出算式；新增一项检查“已确认、已完成”的说法有没有记录里的原话。只改这两处。"
      ]
    ],
    "checks": [
      {
        "id": "found",
        "text": "自己找到了它放过的错，写明在哪一行、真实情况"
      },
      {
        "id": "checklist",
        "text": "改的是检查表，不只是这份周报"
      },
      {
        "id": "specific",
        "text": "复盘写成具体改动，不是“下次注意”"
      },
      {
        "id": "retest",
        "text": "用改后的检查表重审同一份周报，两处都找到了"
      }
    ],
    "done": [
      [
        "放过了",
        "平均评分 3.5 应为 2.5；“法务已确认”记录里没有原话"
      ],
      [
        "原因",
        "第 6 项只问能否找到，没要求重算；第 7 项只管原因"
      ],
      [
        "改检查表",
        "第 6 项改为重算并写算式；新增一项查“已确认”的原话"
      ],
      [
        "重测",
        "再审同一份周报，两处都被找到了"
      ]
    ]
  },
  "verify": {
    "title": "改检查表，再重测",
    "rows": [
      [
        "第 6 项",
        "改为：每个汇总数字是否重新计算过，并写出算式？",
        "提醒类：3+2+3+2=10，10÷4=2.5"
      ],
      [
        "新增一项",
        "“已确认、已完成”的说法，记录里有没有原话？",
        "记录里只有“老何要问一下法务”"
      ]
    ],
    "fix": "改完还漏？写进复盘的“仍未解决”",
    "save": [
      "存起来",
      "把这份复盘存进失败案例库，以后每章结束时再看一眼。"
    ]
  },
  "wrap": {
    "transfer": "把这个复盘存进失败案例库，以后每章结束时再看一眼。",
    "last": false
  }
};
