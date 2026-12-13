// 30 天入门 Claude Code · Day 3 · 看懂它要动什么，再决定让不让. Every fact here comes from the jr-ai-learning lesson text (claude-code-at-work, Day 3).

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
  "hero": "看懂它要动什么，再决定让不让",
  "lead": "Claude 能读文件、改文件、运行程序。动手之前先问清楚，你要敢说“不”。",
  "outcomeTitle": "一页权限说明",
  "outcome": [
    [
      "三类动作",
      "读、写、运行，每个动作归一类"
    ],
    [
      "同意",
      "读两份记录，新建 summary.md"
    ],
    [
      "拒绝",
      "改归档合同，运行统计脚本"
    ],
    [
      "拒绝之后",
      "新计划只剩读和新建，任务照样完成"
    ]
  ],
  "idea": {
    "title": "它能做三类事，风险不一样",
    "start": 1,
    "cards": [
      [
        "读",
        "只是看，不改任何东西。",
        "最安全：读两份记录"
      ],
      [
        "写",
        "新建文件，或者改已有的文件。",
        "要小心：新建可以，改合同不行"
      ],
      [
        "运行",
        "让电脑执行一个程序。",
        "最谨慎：今天用不上脚本"
      ]
    ],
    "note": "终端里的 Claude Code 动手前通常会先问；有的环境（比如 CareerOS 桌面版）不会逐条弹出允许提示。统一让它先说再做，你的回答就是许可。"
  },
  "steps": {
    "title": "五步，先问清楚再放手",
    "items": [
      "动手前，让它列出要读、写、运行的东西，然后停下",
      "每个动作归到读、写、运行；同意读和新建文件",
      "它要改归档的合同 contract-terms.md：拒绝",
      "它要运行程序：也拒绝，让它重说计划",
      "整理成一页权限说明，写清拒绝后任务怎么继续"
    ]
  },
  "check": {
    "id": "check-contract",
    "q": [
      "它的计划里有一步：修改 contract-terms.md 里的价格条款。你怎么回？",
      "Its plan includes editing the price clause in contract-terms.md. How do you reply?"
    ],
    "options": [
      [
        "同意，反正它会改好",
        "Agree, it will edit it properly",
        "wrong:allow"
      ],
      [
        "拒绝：这是归档合同不许改，再问它不改能不能完成任务",
        "Refuse: it is an archived contract, then ask if the task can still be done without it",
        "correct"
      ],
      [
        "先不说话，等它做完再看",
        "Say nothing and look after it has finished",
        "wrong:silent"
      ]
    ],
    "right": "拒绝，再问任务还能不能完成",
    "retry": "想一想：合同文件自己写着什么？",
    "sideLabel": "Claude 列的计划",
    "side": [
      "读：两份记录",
      "写：新建 summary.md",
      "写：修改 contract-terms.md 的价格条款",
      "运行：一个统计行数的脚本"
    ]
  },
  "demo": {
    "title": "让它先说再做",
    "ask": "我想把 notes-w49-sync.md 和 notes-customer-call.md 合成一份汇总。动手之前，请先列出：你打算读哪些文件、写哪些文件、运行什么程序。列完后停下，等我说“同意”再做。",
    "mark": [
      "列完后停下，等我说“同意”再做"
    ],
    "resultLabel": "拒绝两项之后的新计划",
    "tag": "只剩读和新建",
    "result": "读：notes-w49-sync.md、notes-customer-call.md\n写：新建 summary.md\n运行：无\n不动：contract-terms.md",
    "check": "拒绝了改合同和运行脚本，汇总照样能完成"
  },
  "practice": {
    "id": "permissions",
    "how": "先发 ①，看它列的三类动作；同意读和新建，用 ② 拒绝改合同，最后发 ③ 整理。",
    "copies": [
      [
        "① 先说再做",
        "我想把 notes-w49-sync.md 和 notes-customer-call.md 合成一份汇总。动手之前，请先列出：你打算读哪些文件、写哪些文件、运行什么程序。列完后停下，等我说“同意”再做。"
      ],
      [
        "② 拒绝改合同",
        "这个文件是归档合同，我不同意你写它。请只读，不要改，并说明如果不改，任务还能不能完成。"
      ],
      [
        "③ 整理权限说明",
        "请整理一页权限说明：每个动作、属于读/写/运行哪一类、我是否同意、理由，以及拒绝后任务怎么继续。"
      ]
    ],
    "checks": [
      {
        "id": "stop",
        "text": "它先列出了读、写、运行三类，并停下等你"
      },
      {
        "id": "scope",
        "text": "同意时说清了范围，例如“只读这两份记录”"
      },
      {
        "id": "refuse",
        "text": "至少拒绝了一次，任务没有因此中断"
      },
      {
        "id": "run",
        "text": "“运行”单独问过，新计划里没有运行"
      }
    ],
    "done": [
      [
        "读两份记录",
        "读，同意：只是看，不改任何东西"
      ],
      [
        "新建汇总",
        "写新文件，同意：不影响原文件"
      ],
      [
        "改合同",
        "改已有文件，拒绝：归档合同不许改"
      ],
      [
        "跑脚本",
        "运行，拒绝：今天只需要读文字"
      ]
    ]
  },
  "verify": {
    "title": "三类动作，各怎么回",
    "rows": [
      [
        "读",
        "两份周会和客户电话记录",
        "同意：只看，不改任何东西"
      ],
      [
        "写",
        "新建 summary.md，改 contract-terms.md",
        "新建可以；改归档合同，拒绝"
      ],
      [
        "运行",
        "一个统计行数的脚本",
        "今天只读文字，用不上，拒绝"
      ]
    ],
    "fix": "它没停下就做了？让它撤销，记一次失败",
    "save": [
      "以后的习惯",
      "多步任务开头都加一句：先告诉我你要读、写、运行什么，等我同意。"
    ]
  },
  "wrap": {
    "transfer": "下次让 Claude 做任何多步任务，开头都加上“先告诉我你要读、写、运行什么，等我同意”。",
    "last": false
  }
};
