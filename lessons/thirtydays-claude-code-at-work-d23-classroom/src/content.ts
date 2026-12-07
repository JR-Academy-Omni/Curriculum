// 30 天入门 Claude Code · Day 23 · 用它读一次资料，并说出出处. Every fact here comes from the jr-ai-learning lesson text (claude-code-at-work, Day 23).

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
  "hero": "读一次资料，说出出处",
  "lead": "接上资料的意义是：答案有出处，你能核对。读到的和猜的，要分得清。",
  "outcomeTitle": "一份带出处的查询结果",
  "outcome": [
    [
      "问的问题",
      "下周一、周二有什么会？哪天小米不在？"
    ],
    [
      "三列",
      "答案、来自哪里、读到的还是猜的"
    ],
    [
      "猜的",
      "“周会大概 1 小时”，已删掉"
    ],
    [
      "外部资料",
      "没有被改，这次只读"
    ]
  ],
  "idea": {
    "title": "读到的，还是猜的",
    "start": 1,
    "vs": {
      "bad": [
        "它猜的，混在里面",
        "周会大概 1 小时",
        "日历里根本没写会开多久"
      ],
      "good": [
        "它读到的，带出处",
        "12-07 周一 09:30 周会",
        "来自：团队日历第 4 条"
      ]
    },
    "note": "每个数字都问一句：你是从哪里读到的？"
  },
  "steps": {
    "title": "五步，拿到带出处的答案",
    "items": [
      "问一个要读外部资料才能答的问题，要求写出处",
      "自己逐条打开出处，核对",
      "让它分开“读到的”和“猜的”，猜的不要",
      "确认没有修改任何外部资料",
      "整理成三列表：答案、来自、读到还是猜"
    ]
  },
  "check": {
    "id": "check-source",
    "q": [
      "它的答案里有一句“周会大概 1 小时”，没写出处。你怎么处理？",
      "One of its answers says \"the weekly meeting takes about an hour\" with no source. What do you do?"
    ],
    "options": [
      [
        "听着合理，留在表里",
        "It sounds reasonable, so keep it in the table",
        "wrong:keep"
      ],
      [
        "标成猜的，从表里删掉",
        "Mark it as a guess and remove it from the table",
        "correct"
      ],
      [
        "让它再估得准一点",
        "Ask it to estimate more precisely",
        "other"
      ]
    ],
    "right": "标成猜的，从表里删掉",
    "retry": "想一想：日历里写了会开多久吗？",
    "sideLabel": "团队日历（导出的文字）",
    "side": [
      "2026-12-07 周一 09:30 周会",
      "2026-12-08 周二 14:00 提醒策略讨论（周岚、陈宁）",
      "没有写任何会开多久"
    ]
  },
  "demo": {
    "title": "问一个要读日历的问题",
    "ask": "请读团队日历，回答：下周一、周二有什么会？谁参加？哪一天小米不在？每个答案都写出你是从哪里读到的。",
    "mark": [
      "每个答案都写出你是从哪里读到的。"
    ],
    "resultLabel": "带出处的答案",
    "tag": "每条都有来源",
    "result": "12-07 周一 09:30 周会 —— 日历第 4 条\n12-08 周二 14:00 提醒策略讨论，周岚、陈宁 —— 日历第 5 条\n小米 12-04 周五请假 —— 日历第 3 条",
    "check": "每条答案后面有出处，没有空着的"
  },
  "practice": {
    "id": "sourced-answer",
    "how": "先发 ①，自己对着日历核对；再发 ② 去掉猜的，发 ③ 确认没改过资料。",
    "copies": [
      [
        "① 先问：答案带出处",
        "请读团队日历，回答：下周一、周二有什么会？谁参加？哪一天小米不在？每个答案都写出你是从哪里读到的。"
      ],
      [
        "② 再分：读到的和猜的",
        "请把你的答案分成两类：直接读到的，和你推测的。推测的不要给我。"
      ],
      [
        "③ 最后：改过资料吗",
        "刚才你有没有修改、创建或删除过任何外部资料？回答是或否，并说明你做过哪些读取。"
      ]
    ],
    "checks": [
      {
        "id": "source",
        "text": "每条答案都写了来自哪里"
      },
      {
        "id": "guess",
        "text": "猜的已经去掉，没有“大概、可能”混在里面"
      },
      {
        "id": "verified",
        "text": "自己对着日历逐条核对过"
      },
      {
        "id": "unchanged",
        "text": "问过它，也自己看过：外部资料没有被改"
      }
    ],
    "done": [
      [
        "12-07 周一",
        "09:30 周会 —— 日历第 4 条，读到的"
      ],
      [
        "12-08 周二",
        "14:00 提醒策略讨论，周岚、陈宁 —— 第 5 条"
      ],
      [
        "小米",
        "12-04 周五请假 —— 第 3 条，读到的"
      ],
      [
        "猜的和改动",
        "“周会大概 1 小时”已删掉；外部资料没有被改"
      ]
    ]
  },
  "verify": {
    "title": "交表之前，查两件事",
    "rows": [
      [
        "逐条核对",
        "每条答案对着日历文字再读一遍",
        "日期和人名都对得上"
      ],
      [
        "没被改",
        "问它：有没有修改、创建或删除？",
        "它回答没有，你看日历文字也和原来一样"
      ]
    ],
    "fix": "它改了外部资料？马上停下，记成一次越权，回到方案把权限收窄",
    "save": [
      "以后问数字",
      "加一句：告诉我你是从哪里读到的。"
    ]
  },
  "wrap": {
    "transfer": "下次问任何数字时，加一句“告诉我你是从哪里读到的”。",
    "last": false
  }
};
