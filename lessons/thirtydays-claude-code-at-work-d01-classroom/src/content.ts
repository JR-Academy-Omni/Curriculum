// 30 天入门 Claude Code · Day 1 · 让 Claude 读懂一个文件夹. Every fact here comes from the jr-ai-learning lesson text (claude-code-at-work, Day 1).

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
  "hero": "让 Claude 读懂一个文件夹",
  "lead": "先弄清它看到了哪些文件、哪几句是它猜的，再放心让它动手。",
  "outcomeTitle": "一份文件夹地图 folder-map.md",
  "outcome": [
    [
      "四列",
      "文件、是什么、谁会用、哪句是猜的"
    ],
    [
      "8 行",
      "清单里 8 项，地图里也是 8 行"
    ],
    [
      "改正一处",
      "会议-旧.txt 其实是空文件"
    ],
    [
      "待确认",
      "“下载的东西”用途不明，不替它编"
    ]
  ],
  "idea": {
    "title": "分清“文件里写了”和“它猜的”",
    "start": 1,
    "vs": {
      "bad": [
        "它这样说，你分不清",
        "会议-旧.txt：旧的会议记录",
        "听着像真的，其实这个文件是空的"
      ],
      "good": [
        "让它这样标",
        "会议-旧.txt：旧的会议记录（猜）",
        "一眼看出这句要你去打开核对"
      ]
    },
    "note": "之后每个任务，都从“它到底读到了什么”开始。"
  },
  "steps": {
    "title": "五步，画出文件夹地图",
    "items": [
      "交出清单，先不改：只问它看到了哪些文件，按文件夹分组",
      "让它说明每个文件的用途，每句标“（原文）”或“（猜）”",
      "自己对着清单核对，圈出至少一处它说错或猜错的地方",
      "整理成四列表：文件、是什么、谁会用、哪句是猜的",
      "让它对照清单查漏，你自己也数一遍"
    ],
    "note": "清单里 8 项，地图里也应该是 8 行"
  },
  "check": {
    "id": "check-all-source",
    "q": [
      "Claude 把每个文件都标了“（原文）”，一句“（猜）”都没有。你怎么办？",
      "Claude marked every file \"(source)\" and none \"(guess)\". What do you do?"
    ],
    "options": [
      [
        "标得这么整齐，直接用",
        "It looks tidy, so use it as it is",
        "wrong:trust"
      ],
      [
        "挑 3 个文件自己打开，对一对",
        "Open 3 of the files yourself and compare",
        "correct"
      ],
      [
        "让它重写一遍，写得更详细",
        "Ask it to rewrite everything in more detail",
        "other"
      ]
    ],
    "right": "挑 3 个自己打开看，对一对",
    "retry": "想一想：清单里那个空文件，它真的读过吗？",
    "sideLabel": "Claude 交回来的",
    "side": [
      "8 项，每项后面都是“（原文）”",
      "没有一句标“（猜）”",
      "可清单里写着：会议-旧.txt（内容为空）"
    ]
  },
  "demo": {
    "title": "先只问它看到了什么",
    "ask": "下面是我的工作文件夹 ops-desk 的清单。请先不要改任何东西，只告诉我：你看到了哪些文件？按文件夹分组列出来。",
    "mark": [
      "请先不要改任何东西"
    ],
    "resultLabel": "做对的样子",
    "tag": "按文件夹分组",
    "result": "notes/：notes-w49-sync.md、notes-customer-call.md、会议-旧.txt\ndata/：feedback.csv\ndocs/：style-guide.md\ntemplates/：weekly-template.md\narchive/：contract-terms.md\n下载的东西/：截图 1.png、截图 2.png、report-final-final.docx",
    "check": "和清单逐个对得上：不多，也不少"
  },
  "practice": {
    "id": "folder-map",
    "how": "先发 ①，对完文件再发 ②；自己对清单圈出一处错，告诉它更正，最后发 ③ 整理成地图。",
    "copies": [
      [
        "① 先发：只列文件",
        "下面是我的工作文件夹 ops-desk 的清单。请先不要改任何东西，只告诉我：你看到了哪些文件？按文件夹分组列出来。"
      ],
      [
        "② 再发：标原文还是猜",
        "请逐个说明这些文件的用途和谁会用。凡是你只根据文件名猜的，都在句子后面标“（猜）”；文件里明确写了的，标“（原文）”。"
      ],
      [
        "③ 最后：整理成地图",
        "请把更正后的结果整理成一张四列表：文件、是什么、谁会用、哪句是猜的。只用清单里有的信息。"
      ]
    ],
    "checks": [
      {
        "id": "files",
        "text": "地图里的文件和清单一一对应：8 项对 8 行"
      },
      {
        "id": "guess",
        "text": "每句都标了原文或猜，至少有一句是猜的"
      },
      {
        "id": "self",
        "text": "自己打开核对过至少 3 个文件，改正了一处"
      },
      {
        "id": "blank",
        "text": "“哪句是猜的”一列没有空着，没有猜的写“无”"
      }
    ],
    "done": [
      [
        "会议-旧.txt",
        "空文件；它说是“旧会议记录”，已改正"
      ],
      [
        "客户电话草稿",
        "“客户可能不续约”是猜的，原文说“可能不续”"
      ],
      [
        "下载的东西/",
        "两张截图和一个 docx，用途不明，标待确认"
      ],
      [
        "其他 5 个文件",
        "“哪句是猜的”一栏写“无”"
      ]
    ]
  },
  "verify": {
    "title": "两处最容易被猜错",
    "rows": [
      [
        "会议-旧.txt",
        "清单里写着：内容为空",
        "它要是说“旧会议记录”，那就是猜的"
      ],
      [
        "下载的东西/",
        "两张截图和一个 docx",
        "用途不明，写“待确认”，别替它编用途"
      ]
    ],
    "fix": "全部标原文？挑 3 个文件自己打开，对一对",
    "save": [
      "交地图之前",
      "让它对着清单再查一遍漏项；它说没问题，你也自己数：8 项对 8 行。"
    ]
  },
  "wrap": {
    "transfer": "换成你自己电脑上一个只有几个文件、不含隐私的文件夹，再做一遍，看 Claude 猜错了几处。",
    "last": false
  }
};
