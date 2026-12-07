// 30 天入门 Claude Code · Day 12 · 做一份能换文件用的固定步骤. Every fact here comes from the jr-ai-learning lesson text (claude-code-at-work, Day 12).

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
  "hero": "做一份能换文件用的固定步骤",
  "lead": "叫它时在名字后面写文件名，同一份步骤，这次处理这个，下次处理那个。",
  "outcomeTitle": "第二份技能 meeting-notes",
  "outcome": [
    [
      "要处理的文件",
      "$ARGUMENTS：叫它时写在名字后面的内容"
    ],
    [
      "三块纪要",
      "决定、待办、其他"
    ],
    [
      "先问我",
      "没给文件名，先问，不要猜"
    ],
    [
      "试两次",
      "周会记录和客户电话草稿各一次"
    ]
  ],
  "idea": {
    "title": "文件名别写死",
    "start": 1,
    "vs": {
      "bad": [
        "写死了，只能用一次",
        "1. 只读 notes-w49-sync.md",
        "换一份记录，这份步骤就没用了"
      ],
      "good": [
        "留一个空位",
        "要处理的文件：$ARGUMENTS",
        "叫它时写哪个文件，它就处理哪个"
      ]
    },
    "note": "这一步没被替换，就在对话里写“要处理的文件：xxx”，效果一样"
  },
  "steps": {
    "title": "四步，做一份能换文件的步骤",
    "items": [
      "写技能：正文第一行“要处理的文件：$ARGUMENTS”",
      "让 Claude 检查：哪一步只适用于某一个文件",
      "叫它处理第一份记录：名字后面写文件名",
      "换一份记录再叫一次，其他都不变"
    ],
    "note": "技能里搜一遍：不该出现 w49、customer 这样的文件名"
  },
  "check": {
    "id": "check-no-file",
    "q": [
      "你叫了 meeting-notes，但忘了写文件名。它该怎么做？",
      "You called meeting-notes but forgot the file name. What should it do?"
    ],
    "options": [
      [
        "挑一份最新的记录先整理",
        "Pick the newest notes and tidy them",
        "wrong:guess"
      ],
      [
        "把文件夹里所有记录都整理一遍",
        "Tidy every note in the folder",
        "other"
      ],
      [
        "先问你要处理哪个文件，不要猜",
        "Ask you which file to handle first, not guess",
        "correct"
      ]
    ],
    "right": "没有文件名，先问，不要猜",
    "retry": "想一想：它挑的那份，是你想要的那份吗？",
    "sideLabel": "技能里的最后一步",
    "side": [
      "6. 如果没有给出文件名，",
      "先问我要处理哪个文件，不要猜。"
    ]
  },
  "demo": {
    "title": "叫名字，后面写文件名",
    "ask": "按 meeting-notes 的步骤，处理 notes-w49-sync.md。",
    "mark": [
      "notes-w49-sync.md"
    ],
    "resultLabel": "做对的样子",
    "tag": "三块纪要",
    "result": "决定\n待办（负责人和日期，没有的写“待认领”）\n其他\n原文件没有被改",
    "check": "只读了这一个文件，原文件没动"
  },
  "practice": {
    "id": "skill-args",
    "how": "写好技能后发 ① 检查；再发 ② 和 ③，各处理一份记录，最后对比两份。",
    "copies": [
      [
        "① 先发：检查写死的地方",
        "请检查这份技能：有哪一步只适用于某一个具体文件？没有给出文件名时，它会怎么做？"
      ],
      [
        "② 第一份记录",
        "按 meeting-notes 的步骤，处理 notes-w49-sync.md。"
      ],
      [
        "③ 换一份记录",
        "按 meeting-notes 的步骤，处理 notes-customer-call.md。"
      ]
    ],
    "checks": [
      {
        "id": "hardcode",
        "text": "技能里没有写死的文件名，用的是 $ARGUMENTS"
      },
      {
        "id": "ask",
        "text": "技能里有“没有文件名先问我”这一步"
      },
      {
        "id": "two",
        "text": "两份记录各叫了一次，结构都是三块"
      },
      {
        "id": "mixed",
        "text": "两份纪要各是各的内容，没有互相混"
      }
    ],
    "done": [
      [
        "第一行",
        "要处理的文件：$ARGUMENTS"
      ],
      [
        "第 1 步",
        "只读上面写的那个文件，不读别的"
      ],
      [
        "第 6 步",
        "没有给出文件名，先问我，不要猜"
      ],
      [
        "试两次",
        "周会记录、客户电话各出一份决定、待办、其他三块的纪要，内容各是各的"
      ]
    ]
  },
  "verify": {
    "title": "两份纪要，放在一起比",
    "rows": [
      [
        "结构",
        "两份都是决定、待办、其他三块",
        "结构一致"
      ],
      [
        "内容",
        "各是各的文件里的事",
        "没有一份混进另一份的内容"
      ]
    ],
    "fix": "混了？回到技能，加一步“只读上面写的文件”",
    "save": [
      "你也要读",
      "两份纪要你自己各读一遍，结论和它说的一致，才算数。"
    ]
  },
  "wrap": {
    "transfer": "把昨天的周报技能也改成能接收“哪一周”的参数。",
    "last": false
  }
};
