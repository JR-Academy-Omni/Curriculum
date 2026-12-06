// 30 天入门 Claude Code · Day 25 · 加一份自动记录：每次改了哪个文件. Every fact here comes from the jr-ai-learning lesson text (claude-code-at-work, Day 25).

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
  "hero": "加一份自动记录",
  "lead": "出了问题要查，得知道 Claude 动过哪些文件。每次改完自动记一行，只记时间和文件名。",
  "outcomeTitle": "一份记录规格，加 changes.log 的样子",
  "outcome": [
    [
      "什么时候记",
      "每次文件被修改或新建之后"
    ],
    [
      "记什么",
      "时间、动作、文件路径"
    ],
    [
      "不记什么",
      "文件内容、任何一句原话、用户姓名"
    ],
    [
      "测试",
      "改 2 个文件，日志多 2 行"
    ]
  ],
  "idea": {
    "title": "改之前拦，改之后记",
    "start": 1,
    "cards": [
      [
        "改之前的钩子",
        "昨天的拦截：路径以 data/ 开头就拦下",
        "能挡住这一步"
      ],
      [
        "改之后的钩子",
        "今天的记录：改完记一行（PostToolUse）",
        "只能记，挡不住已经发生的事"
      ]
    ],
    "note": "日志也会被别人看到，也可能被误传，所以只记“时间和文件名”。"
  },
  "steps": {
    "title": "五步写好自动记录",
    "items": [
      "写规格：什么时候记、记什么、不记什么",
      "让 Claude 讲清：改完之后为什么拦不住",
      "放进配置，或让它每次改完自己回一行",
      "改 2 个文件，看日志是不是多了 2 行",
      "检查日志里没有任何文件内容"
    ]
  },
  "check": {
    "id": "check-log-content",
    "q": [
      "写记录规格时，下面哪一项不该记进日志？",
      "Which of these should not go into the change log?"
    ],
    "options": [
      [
        "改动的时间",
        "The time of the change",
        "wrong:time"
      ],
      [
        "文件路径",
        "The file path",
        "other"
      ],
      [
        "文件里改了的那句话",
        "The sentence that was changed in the file",
        "correct"
      ]
    ],
    "right": "文件内容不记",
    "retry": "想一想：日志被别人看到时，哪一项会泄露东西？",
    "sideLabel": "记录规格",
    "side": [
      "记：时间、动作（修改/新建）、文件路径",
      "不记：文件内容、任何一句话、用户姓名"
    ]
  },
  "demo": {
    "title": "放不进配置，就让它回一行",
    "ask": "每次你修改或新建文件之后，请回复一行：时间、动作（修改/新建）、文件路径。不要写文件内容。收到请回复“明白”。",
    "mark": [
      "不要写文件内容。"
    ],
    "resultLabel": "changes.log 的样子",
    "tag": "一次改动一行",
    "result": "2026-12-03 10:12 修改 notes/notes-w49-sync.md\n2026-12-03 10:15 新建 notes/notes-w49-sync-tidy.md",
    "check": "只有时间、动作、路径，没有一个字的内容"
  },
  "practice": {
    "id": "change-log",
    "how": "先写好规格，发 ① 让它改完回一行；再发 ② 改两个文件，最后发 ③ 查日志。",
    "copies": [
      [
        "① 先发：改完回一行",
        "每次你修改或新建文件之后，请回复一行：时间、动作（修改/新建）、文件路径。不要写文件内容。收到请回复“明白”。"
      ],
      [
        "② 再发：改两个文件",
        "请在 notes-w49-sync.md 和 notes-customer-call.md 的末尾各加一行：“记录测试”。"
      ],
      [
        "③ 最后：查日志",
        "请检查 changes.log：有没有任何一行包含文件里的内容？只指出，不要改。"
      ]
    ],
    "checks": [
      {
        "id": "nocontent",
        "text": "规格写明不记文件内容，日志里也确实没有"
      },
      {
        "id": "count",
        "text": "改了 2 个文件，日志正好多了 2 行"
      },
      {
        "id": "after",
        "text": "能说清：改完之后的记录只能事后查，挡不住"
      },
      {
        "id": "read",
        "text": "自己读过日志：只有时间、动作、路径"
      }
    ],
    "done": [
      [
        "记什么",
        "时间、动作（修改/新建）、文件路径"
      ],
      [
        "不记什么",
        "文件内容、文件里的任何一句话、用户姓名"
      ],
      [
        "测试",
        "改 2 个文件，changes.log 新增 2 行，没有内容"
      ],
      [
        "放不进钩子",
        "让它每改完回一行，自己抄进日志，同样核对"
      ]
    ]
  },
  "verify": {
    "title": "数一数，读一读",
    "rows": [
      [
        "数行数",
        "改了 2 个文件",
        "日志里新增 2 行，行数和改动次数相同"
      ],
      [
        "读内容",
        "打开 changes.log",
        "只有时间、动作、路径，没有任何文件内容"
      ]
    ],
    "fix": "有内容？改规格，重做一次测试",
    "save": [
      "一个月后",
      "翻一遍 changes.log，看有没有出现你不认识的文件。"
    ]
  },
  "wrap": {
    "transfer": "一个月后翻 changes.log，看有没有出现你不认识的文件。",
    "last": false
  }
};
