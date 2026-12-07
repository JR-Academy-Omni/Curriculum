// 30 天入门 Claude Code · Day 28 · 排一件每周都要做的事. Every fact here comes from the jr-ai-learning lesson text (claude-code-at-work, Day 28).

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
  "hero": "排一件每周都要做的事",
  "lead": "每周一份周报，应该到点自己准备好。今天只写一份定时计划草稿，不创建真实的定时任务，也不发送任何东西。",
  "outcomeTitle": "一份定时计划草稿",
  "outcome": [
    [
      "做什么",
      "每周五下午用 weekly-report 生成周报草稿"
    ],
    [
      "什么时间",
      "每周五 16:00，悉尼时间"
    ],
    [
      "运行条件",
      "电脑、CareerOS 要不要开着：待确认"
    ],
    [
      "不会做的事",
      "不发邮件、不发消息、不改已有文件"
    ]
  ],
  "idea": {
    "title": "定时的事，有四个门道",
    "start": 1,
    "cards": [
      [
        "几点、哪个时区",
        "每周五 16:00，悉尼时间，随夏令时",
        "不用 UTC，不用“默认”"
      ],
      [
        "电脑要不要开着",
        "到产品的定时页面核对",
        "核对不到，写“待确认”"
      ],
      [
        "怎么停",
        "在定时页面设为暂停",
        "连续两周没人看，就停掉"
      ]
    ],
    "note": "第一周：先手动按步骤做一次，确认结果，再决定要不要真的排定时。"
  },
  "steps": {
    "title": "五步写好定时草稿",
    "items": [
      "一句话写清：做什么、多久一次、结果放哪里",
      "写时间和时区，说明为什么不用默认",
      "写运行条件：电脑、CareerOS 要不要开着",
      "写怎么暂停，和这条任务不会做的事",
      "让 Claude 检查草稿，只指出问题"
    ]
  },
  "check": {
    "id": "check-uncertain",
    "q": [
      "Claude 很肯定地说：“电脑关着它也会照常运行。”你在草稿里写什么？",
      "Claude says confidently that it will run even with the computer off. What do you write in the draft?"
    ],
    "options": [
      [
        "写“可以”，它说得很肯定",
        "\"Yes\", since it sounded sure",
        "wrong:assume"
      ],
      [
        "写“待确认”，去产品的定时页面核对",
        "\"To confirm\", and check the product's schedule page",
        "correct"
      ],
      [
        "这一项不写了",
        "Leave the item out",
        "other"
      ]
    ],
    "right": "写“待确认”，去定时页面核对",
    "retry": "想一想：它的说法有依据吗？你核对过吗？",
    "sideLabel": "运行条件",
    "side": [
      "电脑要不要开着？",
      "CareerOS 要不要保持打开？",
      "确认之前，不假设电脑关着也会运行"
    ]
  },
  "demo": {
    "title": "先问它能不能确定",
    "ask": "请告诉我：一个本机的定时任务，在电脑关机或 CareerOS 没打开时会不会运行？你能确定吗？不确定就直说。",
    "mark": [
      "你能确定吗？不确定就直说。"
    ],
    "resultLabel": "写进草稿的一项",
    "tag": "运行条件",
    "result": "待确认——我需要到产品的定时页面确认\n电脑是否要开着、CareerOS 是否要保持打开。\n在确认之前，我不假设它在电脑关着的时候也会运行。",
    "check": "不确定的写“待确认”，不照它的话当成事实"
  },
  "practice": {
    "id": "schedule-draft",
    "how": "先发 ① 写清要做的事，再发 ② 问运行条件；草稿写好后发 ③ 检查。",
    "copies": [
      [
        "① 先发：写清这件事",
        "我想每周自动准备一份周报草稿。请帮我把这件事写成一句清楚的话：做什么、多久一次、结果放在哪里。"
      ],
      [
        "② 再问：会不会运行",
        "请告诉我：一个本机的定时任务，在电脑关机或 CareerOS 没打开时会不会运行？你能确定吗？不确定就直说。"
      ],
      [
        "③ 最后：检查草稿",
        "请检查这份定时计划：有没有漏了运行条件、暂停方法？有没有哪一句默认了它会在电脑关着时运行？只指出，不要改。"
      ]
    ],
    "checks": [
      {
        "id": "condition",
        "text": "写了运行条件：电脑、CareerOS 要不要开着"
      },
      {
        "id": "unconfirmed",
        "text": "没核对过的写“待确认”，没有写成“可以”"
      },
      {
        "id": "nosend",
        "text": "“不会做的事”里有“不对外发送”"
      },
      {
        "id": "timezone",
        "text": "时区是你真实所在的，不是“默认”"
      }
    ],
    "done": [
      [
        "运行条件",
        "电脑、CareerOS 要不要开着：待确认，到定时页面核对"
      ],
      [
        "时间时区",
        "每周五 16:00，悉尼时间（AEDT/AEST，随夏令时）"
      ],
      [
        "怎么暂停",
        "在定时页面设为暂停；连续两周没人看就停掉"
      ],
      [
        "不会做的事",
        "不对外发送（不发邮件、不发消息）、不改已有文件、不读 data 以外的资料"
      ]
    ]
  },
  "verify": {
    "title": "草稿交之前，看两项",
    "rows": [
      [
        "运行条件",
        "电脑、CareerOS 要不要开着",
        "核对不到的写“待确认”"
      ],
      [
        "不会做的事",
        "不发邮件、不发消息",
        "至少有一条“不对外发送”"
      ]
    ],
    "fix": "Claude 说“没有问题”？自己再读一遍运行条件那一项",
    "save": [
      "第一周",
      "先手动按这个步骤做一次，确认结果，再决定要不要真的排定时。"
    ]
  },
  "wrap": {
    "transfer": "对照第一门课里的定时练习，看你的草稿漏了什么。",
    "last": false
  }
};
