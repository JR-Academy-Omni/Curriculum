// 30 天入门 Claude Code · Day 15 · 整理你的固定步骤清单. Every fact here comes from the jr-ai-learning lesson text (claude-code-at-work, Day 15).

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
  "hero": "整理你的固定步骤清单",
  "lead": "写了五份步骤，不整理，过两周自己都忘了有哪些、怎么用。",
  "outcomeTitle": "一页固定步骤清单",
  "outcome": [
    [
      "5 份技能",
      "周报、纪要、按模板纪要、反馈汇总、回复草稿"
    ],
    [
      "每份写清",
      "用途、输入、输出"
    ],
    [
      "已知毛病",
      "每份一个，你亲眼见过的"
    ],
    [
      "再跑一次",
      "结果是真跑出来的，不是猜的"
    ]
  ],
  "idea": {
    "title": "今天新写的两份",
    "start": 1,
    "cards": [
      [
        "feedback-summary",
        "读反馈表，按“功能”分组，写出条数和平均评分",
        "只用表里的数"
      ],
      [
        "reply-draft",
        "根据客户的一段话写回复草稿，120 字内",
        "只说记录里有的，不承诺没有的功能"
      ]
    ],
    "note": "一页清单加每份一个已知的毛病，才是能交给别人用的东西"
  },
  "steps": {
    "title": "五步，整理出一页清单",
    "items": [
      "写第四份 feedback-summary：按功能分组，条数和平均分",
      "写第五份 reply-draft：120 字内，只说记录里有的",
      "这两份各跑一次，自己抽查数字",
      "5 份都再跑一次，每份写一个已知限制",
      "整理成一页清单：用途、输入、输出、毛病、结果"
    ]
  },
  "check": {
    "id": "check-known-issue",
    "q": [
      "清单里“已知的毛病”这一栏，该怎么写？",
      "How should you fill the \"known problem\" column?"
    ],
    "options": [
      [
        "写你亲眼见过的一个毛病",
        "Write one problem you actually saw",
        "correct"
      ],
      [
        "空着，只写好处",
        "Leave it empty and list only the benefits",
        "wrong:no-issue"
      ],
      [
        "让 Claude 想几个可能的毛病",
        "Ask Claude to imagine a few possible problems",
        "wrong:invented"
      ]
    ],
    "right": "写你亲眼见过的毛病",
    "retry": "想一想：同事拿到清单，最想知道什么？",
    "sideLabel": "清单里的一行",
    "side": [
      "meeting-notes：整理一份记录",
      "已知的毛病：没给文件名时会猜",
      "再跑一次：加了“先问我”后正常"
    ]
  },
  "demo": {
    "title": "跑一次反馈汇总",
    "ask": "按 feedback-summary 的步骤，处理 feedback.csv。",
    "mark": [
      "feedback-summary"
    ],
    "resultLabel": "自己抽查的结果",
    "tag": "按功能分组的条数",
    "result": "记账：5 条\n导出：5 条\n提醒：4 条\n账单：4 条",
    "check": "抽查的条数对得上；数字不对就让它先列出每一行再算"
  },
  "practice": {
    "id": "skill-set",
    "how": "先发 ① ② 写出两份步骤，用它们各跑一次；5 份都再跑一次，最后发 ③ 整理清单。",
    "copies": [
      [
        "① 写第四份",
        "按“名字、说明、步骤”的格式，帮我写一份 feedback-summary 的做事步骤：读反馈表，按功能（列名“功能”）分组，写出条数和平均评分，只用表里的数。"
      ],
      [
        "② 写第五份",
        "再写一份 reply-draft：根据客户的一段话写回复草稿，120 字内，只说记录里有的信息，不承诺任何没有的功能。"
      ],
      [
        "③ 最后整理清单",
        "请根据我们刚才的对话整理一页清单：5 份技能，每份写用途、输入、输出、一个已知的毛病、再跑一次的结果。"
      ]
    ],
    "checks": [
      {
        "id": "rerun",
        "text": "5 份都再跑了一次，每份写了结果"
      },
      {
        "id": "issue",
        "text": "每份写了一个亲眼见过的毛病，不只写好处"
      },
      {
        "id": "real",
        "text": "“再跑一次的结果”是真跑出来的，不是它编的"
      },
      {
        "id": "numbers",
        "text": "反馈汇总的条数自己抽查过：5、5、4、4"
      }
    ],
    "done": [
      [
        "周报",
        "毛病：记录没写的原因会补成确定的；加了“待确认”后正常"
      ],
      [
        "整理纪要",
        "毛病：没给文件名时会猜；加了“先问我”后正常"
      ],
      [
        "按模板纪要",
        "毛病：缺的字段偶尔被编；加了“宁可写无”后正常"
      ],
      [
        "反馈汇总",
        "抽查条数：记账 5、导出 5、提醒 4、账单 4；毛病：平均分偶尔算错，先列出每一行再算后正常"
      ],
      [
        "回复草稿",
        "毛病：会承诺没有的功能；加了“只说记录里有的”后正常"
      ]
    ]
  },
  "verify": {
    "title": "清单交出去之前",
    "rows": [
      [
        "数字类",
        "反馈汇总的条数和平均分",
        "自己抽一个功能核对"
      ],
      [
        "每一栏",
        "“再跑一次的结果”",
        "是你真跑出来的，不是它猜的"
      ]
    ],
    "fix": "有一份跑不动？先修好它，再整理清单",
    "save": [
      "再练一次",
      "把清单发给一位同事，问他：看完能不能直接用，哪一份看不懂。"
    ]
  },
  "wrap": {
    "transfer": "把这页清单发给一位同事，问他：看完能不能直接用，哪一份看不懂。",
    "last": false
  }
};
