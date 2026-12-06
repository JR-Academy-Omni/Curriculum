// 30 天入门 Claude Code · Day 13 · 让固定步骤按模板出结果. Every fact here comes from the jr-ai-learning lesson text (claude-code-at-work, Day 13).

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
  "hero": "让固定步骤按模板出结果",
  "lead": "缺的信息写“无”，不让 Claude 自己编一个补上。",
  "outcomeTitle": "第三份技能 minutes，加一份纪要",
  "outcome": [
    [
      "模板",
      "minutes-template.md，单独一个文件"
    ],
    [
      "缺就写无",
      "日期：无；参加的人：无"
    ],
    [
      "不多不少",
      "模板每个字段都填，不多出字段"
    ],
    [
      "最后一行",
      "以下字段记录里没有：日期、参加的人、决定"
    ]
  ],
  "idea": {
    "title": "缺的信息，写“无”",
    "start": 1,
    "vs": {
      "bad": [
        "它自己补上了",
        "日期、参加的人：它都填上了",
        "记录里根本没写日期和到场的人"
      ],
      "good": [
        "照实写",
        "日期：无　参加的人：无",
        "缺了什么，一眼看得出来"
      ]
    },
    "note": "客户电话草稿里，没有写日期，也没有写到场的人"
  },
  "steps": {
    "title": "五步，按模板出纪要",
    "items": [
      "模板单独存成 minutes-template.md，技能只引用它",
      "写技能：每个字段都填，缺的写“无”，最后列出缺的字段",
      "让 Claude 检查技能：哪些字段可能漏填",
      "用客户电话草稿叫它，出一份纪要",
      "逐字段核对出处，没出处却有内容的改成“无”"
    ]
  },
  "check": {
    "id": "check-template-copy",
    "q": [
      "模板要放在哪里？",
      "Where should the template live?"
    ],
    "options": [
      [
        "整段抄进技能文件里，方便一起看",
        "Copy it into the skill file so both are in one place",
        "wrong:copied"
      ],
      [
        "单独存成文件，技能里只写模板的名字",
        "Keep it as its own file; the skill only names it",
        "correct"
      ],
      [
        "不用模板，让 Claude 自由发挥",
        "Skip the template and let Claude decide",
        "other"
      ]
    ],
    "right": "模板单独存，技能只引用",
    "retry": "想一想：模板要改一个字段时，你得改几处？",
    "sideLabel": "纪要模板的字段",
    "side": [
      "日期、参加的人",
      "决定、待办（负责人和日期）",
      "客户提到的问题"
    ]
  },
  "demo": {
    "title": "用缺信息的记录试一次",
    "ask": "按 minutes 的步骤，用 notes-customer-call.md 出一份纪要。",
    "mark": [
      "notes-customer-call.md"
    ],
    "resultLabel": "做对的样子",
    "tag": "按模板的纪要",
    "result": "日期：无\n参加的人：无（只知道对方是一家家政公司的负责人）\n决定：无\n待办：回电话（负责人：老何，日期：无，记录里只说“周三”）\n以下字段记录里没有：日期、参加的人、决定。",
    "check": "缺的写“无”，没有编出日期和名单"
  },
  "practice": {
    "id": "skill-template",
    "how": "模板和技能存好后，发 ① 检查技能，发 ② 出纪要，再发 ③ 核对出处。",
    "copies": [
      [
        "① 先发：检查技能",
        "请检查这份技能：模板里的每个字段都会被填到吗？缺信息时会怎么处理？只指出，不要改。"
      ],
      [
        "② 再发：出一份纪要",
        "按 minutes 的步骤，用 notes-customer-call.md 出一份纪要。"
      ],
      [
        "③ 最后：核对出处",
        "请列出纪要里每个字段对应记录里的哪句话；没有出处的字段，列出来。"
      ]
    ],
    "checks": [
      {
        "id": "invent",
        "text": "缺的字段写的是“无”，没有编出来的日期或人名"
      },
      {
        "id": "copied",
        "text": "模板是单独的文件，技能里没有再抄一遍"
      },
      {
        "id": "extra",
        "text": "输出没有多出模板里没有的字段"
      },
      {
        "id": "source",
        "text": "每个有内容的字段，都能在记录里找到出处"
      }
    ],
    "done": [
      [
        "日期",
        "无"
      ],
      [
        "参加的人",
        "无（只知道对方是一家家政公司的负责人）"
      ],
      [
        "待办",
        "回电话（负责人：老何，日期：无）；“每周汇总”记成需求（负责人：周岚）"
      ],
      [
        "最后一行",
        "以下字段记录里没有：日期、参加的人、决定"
      ]
    ]
  },
  "verify": {
    "title": "逐字段核对",
    "rows": [
      [
        "有内容的",
        "能在记录里找到出处",
        "比如待办：老何回电话，记录里只说“周三”"
      ],
      [
        "没出处的",
        "写了内容，却找不到原话",
        "改成“无”"
      ],
      [
        "最后一行",
        "以下字段记录里没有：……",
        "缺的字段一个不漏"
      ]
    ],
    "fix": "找到编造？把那一条记进技能的失败案例",
    "save": [
      "记住",
      "每个字段，要么有出处，要么写“无”。"
    ]
  },
  "wrap": {
    "transfer": "把你工作里常用的一种表格或通知，存成模板，让 Claude 照着填。",
    "last": false
  }
};
