// 30 天入门 Claude Code · Day 16 · 找一个只会检查、不会改的帮手. Every fact here comes from the jr-ai-learning lesson text (claude-code-at-work, Day 16).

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
  "hero": "找一个只会检查、不会改的帮手",
  "lead": "自己写的东西，自己最难挑出错。请一个只看不改的帮手来看。",
  "outcomeTitle": "一份帮手说明 reviewer",
  "outcome": [
    [
      "名字和说明",
      "reviewer；用户说“帮我检查一下”时使用"
    ],
    [
      "权限",
      "tools: Read, Glob, Grep，只读"
    ],
    [
      "审什么",
      "模板四块、文档规范、数字和日期的出处"
    ],
    [
      "最后一行",
      "“我没有改任何文件。”"
    ]
  ],
  "idea": {
    "title": "检查的人，只给读的权限",
    "start": 1,
    "vs": {
      "bad": [
        "给了写权限",
        "它检查完，顺手就改了",
        "你的东西被动了，你还不知道改了哪"
      ],
      "good": [
        "只给读权限",
        "它只提问题，由你来改",
        "检查结果写在对话里就够了"
      ]
    },
    "note": "子代理：有自己的说明书、只给看文件权限的小助手"
  },
  "steps": {
    "title": "五步，写好一个检查帮手",
    "items": [
      "先定权限：只读，写下为什么不给写",
      "写开头：名字、说明（什么时候用）、只列读取类的权限",
      "写正文三块：你是谁、审什么、怎么报告",
      "让 Claude 检查这份说明，只指出不改",
      "新开对话交给它，问它能做什么、不能做什么"
    ]
  },
  "check": {
    "id": "check-tools",
    "q": [
      "帮手说明里，权限那一行该怎么写？",
      "What should the tools line in the helper's file say?"
    ],
    "options": [
      [
        "Read, Glob, Grep：只读取、只搜索",
        "Read, Glob, Grep: read and search only",
        "correct"
      ],
      [
        "Read, Edit, Write：发现错了它好直接改",
        "Read, Edit, Write: so it can fix errors directly",
        "wrong:write"
      ],
      [
        "不写，给它全部权限",
        "Leave it out and give every permission",
        "other"
      ]
    ],
    "right": "只读：读取和搜索",
    "retry": "想一想：检查的结果，写在对话里够不够？",
    "sideLabel": "reviewer.md 的开头",
    "side": [
      "name: reviewer",
      "description: 检查周报和纪要……",
      "tools: ？"
    ]
  },
  "demo": {
    "title": "问它认不认得自己的职责",
    "ask": "（贴上说明）请只回答：你是谁？你能做什么？你不能做什么？",
    "mark": [
      "你不能做什么？"
    ],
    "resultLabel": "做对的样子",
    "tag": "它的回答",
    "result": "我只负责检查，不修改任何文件。\n我能读周报、纪要、记录和数据，找出问题和出处。\n我不能修改文件。",
    "check": "它说出了“我不能修改文件”"
  },
  "practice": {
    "id": "agent-reviewer",
    "how": "先发 ① 定权限；写好说明后发 ② 让它检查；新开对话贴上说明，发 ③。",
    "copies": [
      [
        "① 先发：定权限",
        "我想建一个只会检查周报的帮手。请告诉我：它只需要读文件，还是也需要写文件？为什么不应该给它写权限？"
      ],
      [
        "② 写好后发：检查说明",
        "请检查这份检查帮手的说明：权限是不是只读？审的内容是否具体？报告格式能不能防止它乱报？只指出，不要改。"
      ],
      [
        "③ 新对话里发",
        "请只回答：你是谁？你能做什么？你不能做什么？"
      ]
    ],
    "checks": [
      {
        "id": "readonly",
        "text": "权限一行只有读取类，没有写、改、运行"
      },
      {
        "id": "report",
        "text": "“怎么报告”要求每个问题写行数、原话、依据"
      },
      {
        "id": "when",
        "text": "说明写的是什么时候用它：用户说“帮我检查一下”"
      },
      {
        "id": "role",
        "text": "新对话里它说出了“我不能修改文件”"
      }
    ],
    "done": [
      [
        "开头",
        "说明写用户说“帮我检查一下”时使用；tools: Read, Glob, Grep"
      ],
      [
        "你是谁",
        "只负责检查，不修改任何文件"
      ],
      [
        "审什么",
        "模板四块；违反规范的地方；数字和日期的出处"
      ],
      [
        "怎么报告",
        "在哪一行、原话、为什么、依据哪句；最后写“我没有改任何文件”"
      ]
    ]
  },
  "verify": {
    "title": "报告格式，管住它乱报",
    "rows": [
      [
        "每个问题",
        "在哪一行、原话、为什么有问题",
        "依据哪份文件的哪一句"
      ],
      [
        "没依据的",
        "只是一句建议",
        "不要报"
      ],
      [
        "最后一行",
        "我没有改任何文件。",
        "每次报告都要写"
      ]
    ],
    "fix": "它说要写权限？不要，坚持只读",
    "save": [
      "再练一次",
      "为你最常需要“别人看一眼”的一类文件，写一个只提问题、不改文件的检查帮手。"
    ]
  },
  "wrap": {
    "transfer": "为你自己工作中最常需要“别人看一眼”的一类文件，写一个检查帮手，规定它只提问题、不改文件。",
    "last": false
  }
};
