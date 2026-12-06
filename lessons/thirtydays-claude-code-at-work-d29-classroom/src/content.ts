// 30 天入门 Claude Code · Day 29 · 写一页交接手册. Every fact here comes from the jr-ai-learning lesson text (claude-code-at-work, Day 29).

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
  "hero": "写一页交接手册",
  "lead": "东西只有自己会用，等于没做完。同事拿着这一页，10 分钟内能自己用起来一个固定步骤，才算交接成功。",
  "outcomeTitle": "一页交接手册",
  "outcome": [
    [
      "文件夹用途",
      "放什么，有哪些规则、步骤和帮手"
    ],
    [
      "第一次开始",
      "问它读到几条规则，应是 8 条"
    ],
    [
      "怎么用",
      "一句能直接复制的话"
    ],
    [
      "出问题找谁",
      "周岚、陈宁、我"
    ]
  ],
  "idea": {
    "title": "写成步骤，别写成概念",
    "start": 1,
    "vs": {
      "bad": [
        "只有概念",
        "用固定步骤可以提高周报效率",
        "同事读完，还是不知道第一句该说什么"
      ],
      "good": [
        "说什么话、看到什么",
        "说：“按 weekly-report 的步骤，用 notes 里本周的两份记录写周报。”",
        "看到：四块周报，每个待办有负责人和日期"
      ]
    },
    "note": "每一步都带一句：看到什么才算对。"
  },
  "steps": {
    "title": "五块内容，一页写完",
    "items": [
      "这个文件夹是干什么的：不超过 4 句，只写真有的",
      "第一次怎么开始：2 到 3 步，每步带判断",
      "怎么用一个固定步骤：一个完整的例子",
      "怎么知道对不对，出问题找谁",
      "只给新对话这一页，10 分钟内用起来"
    ]
  },
  "check": {
    "id": "check-who",
    "q": [
      "手册里“工作规则和固定步骤出问题找谁”，下面哪种写法对？",
      "In the handover guide, how should you fill in \"who to ask when the rules or procedures break\"?"
    ],
    "options": [
      [
        "找 IT",
        "Ask IT",
        "wrong:it"
      ],
      [
        "写具体的人，没有就写“待认领”",
        "Name a specific person, or write \"unowned\" if there is none",
        "correct"
      ],
      [
        "随便找个同事",
        "Any colleague",
        "other"
      ]
    ],
    "right": "写具体的人，没有就写“待认领”",
    "retry": "想一想：同事卡住时，能拿着这一栏去找谁？",
    "sideLabel": "出问题找谁",
    "side": [
      "周报内容有疑问：周岚",
      "导出数据有疑问：陈宁",
      "规则和固定步骤本身：？"
    ]
  },
  "demo": {
    "title": "用新对话，只给这一页",
    "ask": "请按手册，用周报固定步骤，写这周的周报。",
    "mark": [
      "请按手册"
    ],
    "resultLabel": "我试过的结果",
    "tag": "只靠这一页",
    "result": "新开一个对话，只贴这一页手册。\n9 分钟后，做出了一份符合要求的周报：\n四块齐全；每个待办有负责人和日期；\n检查帮手最后一行写了“我没有改任何文件”。",
    "check": "超过 10 分钟，就找出卡住的那一步，改手册"
  },
  "practice": {
    "id": "handover",
    "how": "先发 ① 写用途，再发 ② 写“怎么用”；其余自己写，最后新开对话用 ③ 试。",
    "copies": [
      [
        "① 写文件夹用途",
        "请根据我这个文件夹里有的东西，帮我写一段“这个文件夹是干什么的”，不超过 4 句话。只写文件夹里实际有的。"
      ],
      [
        "② 写“怎么用”",
        "请根据我的周报固定步骤，帮我写“怎么用”：我应该对 Claude 说什么话，它应该给出什么，我应该看什么。只用我写过的内容。"
      ],
      [
        "③ 新对话里试",
        "请按手册，用周报固定步骤，写这周的周报。"
      ]
    ],
    "checks": [
      {
        "id": "steps",
        "text": "每一步都写成“说什么话、看到什么算对”"
      },
      {
        "id": "tried",
        "text": "让新对话或同事只靠这一页试过一次"
      },
      {
        "id": "who",
        "text": "“出问题找谁”写的是具体的人"
      },
      {
        "id": "time",
        "text": "记了用时，超过 10 分钟就改了手册"
      }
    ],
    "done": [
      [
        "第一次开始",
        "让 Claude 先读工作规则，问它读到了几条；应是 8 条"
      ],
      [
        "怎么用",
        "说：“按 weekly-report 的步骤，用 notes 里本周的两份记录写周报。”"
      ],
      [
        "对不对",
        "四块周报；待办有负责人和日期；每个数字找得到"
      ],
      [
        "试过的结果",
        "新对话只给这一页，9 分钟做出合格周报"
      ]
    ]
  },
  "verify": {
    "title": "交出去之前，对三条",
    "rows": [
      [
        "周报四块",
        "本周结果、问题、下周计划、需要支持",
        "每个待办有负责人和日期，或“待认领”"
      ],
      [
        "数字有出处",
        "每个数字",
        "在反馈表或记录里能找到"
      ],
      [
        "帮手没动手",
        "检查帮手最后一行",
        "写着“我没有改任何文件”"
      ]
    ],
    "fix": "做不出来？手册缺步骤，补上再测",
    "save": [
      "一个月后",
      "让手册的读者告诉你：哪一步卡住过。"
    ]
  },
  "wrap": {
    "transfer": "一个月后让手册的读者告诉你：哪一步卡住过。",
    "last": false
  }
};
