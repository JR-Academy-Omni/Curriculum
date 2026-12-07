// 30 天入门 Claude Code · Day 11 · 存下第一份固定步骤：周报. Every fact here comes from the jr-ai-learning lesson text (claude-code-at-work, Day 11).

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
  "hero": "存下第一份固定步骤：周报",
  "lead": "每周都要交代一遍的事，写成一份有名字的步骤，下次叫名字就行。",
  "outcomeTitle": "一份技能文件 weekly-report",
  "outcome": [
    [
      "开头三行",
      "name: weekly-report 和一行说明"
    ],
    [
      "做事步骤",
      "读模板、只用记录里的事、四块周报"
    ],
    [
      "一份周报",
      "用这份步骤做出来的"
    ],
    [
      "最后一行",
      "列出记录里没写、所以没写的事"
    ]
  ],
  "idea": {
    "title": "规则和技能，管的不是一回事",
    "start": 1,
    "cards": [
      [
        "规则",
        "管平时怎么做：每次开工前都读",
        "日期写成 2026-12-01"
      ],
      [
        "技能",
        "管这件事怎么做：存好名字的做事步骤",
        "叫 weekly-report 就照着写周报"
      ]
    ],
    "note": "需要时叫名字，Claude 就照着这份步骤做"
  },
  "steps": {
    "title": "五步，存好周报步骤",
    "items": [
      "先让 Claude 读周报模板，说清输入和输出",
      "自己写开头：name 和一行“什么时候用”的说明",
      "下面写 5 到 7 条步骤，写进“只用记录里的事”",
      "让 Claude 检查，只指出问题，不替你改",
      "叫名字做一份周报，再核对每条的出处"
    ]
  },
  "check": {
    "id": "check-description",
    "q": [
      "技能开头的说明（description）怎么写最好？",
      "What is the best way to write the skill's description?"
    ],
    "options": [
      [
        "列出它的功能：读模板、整理记录、出周报",
        "List its functions: read the template, tidy notes, write the report",
        "wrong:features"
      ],
      [
        "写什么时候用：用户说“写周报”“整理本周工作”时",
        "Say when to use it: when the user says \"write the weekly report\"",
        "correct"
      ],
      [
        "写得越长越好，把步骤全抄进去",
        "Make it as long as possible and copy all the steps in",
        "other"
      ]
    ],
    "right": "说明写“什么时候用”，最好写用户的原话",
    "retry": "想一想：Claude 靠说明判断什么时候该用它",
    "sideLabel": "技能文件的开头",
    "side": [
      "name: weekly-report",
      "description: 把本周的会议记录和用户反馈整理成周报。",
      "用户说“写周报”“整理本周工作”时使用。"
    ]
  },
  "demo": {
    "title": "叫名字，做一份周报",
    "ask": "按 weekly-report 的步骤，用 notes-w49-sync.md 和 notes-customer-call.md 写周报。",
    "mark": [
      "按 weekly-report 的步骤"
    ],
    "resultLabel": "做对的样子",
    "tag": "四块周报",
    "result": "本周结果\n问题\n下周计划\n需要支持\n每条待办都有负责人，或写“待认领”",
    "check": "按模板的四块写，没有补记录里没有的事"
  },
  "practice": {
    "id": "skill-weekly",
    "how": "先发 ① 读模板；自己写好技能文件，发 ② 让它检查；最后发 ③ 做周报。",
    "copies": [
      [
        "① 先发：说清输入输出",
        "我想存一份叫 weekly-report 的做事步骤。请先读 weekly-template.md，告诉我：做周报需要哪些输入、产出是什么样子。"
      ],
      [
        "② 写好后发：只挑毛病",
        "请检查这份技能文件：名字和说明是否清楚？步骤里有没有一步需要它猜？只指出，不要改。"
      ],
      [
        "③ 最后：叫名字做周报",
        "按 weekly-report 的步骤，用 notes-w49-sync.md 和 notes-customer-call.md 写周报。"
      ]
    ],
    "checks": [
      {
        "id": "name",
        "text": "文件夹名和 name 都是 weekly-report"
      },
      {
        "id": "desc",
        "text": "说明写的是“什么时候用”，不是功能罗列"
      },
      {
        "id": "run",
        "text": "真的叫了一次，做出了一份四块周报"
      },
      {
        "id": "source",
        "text": "周报每一条都能对到记录里的一句，找不到的删掉或写待确认"
      }
    ],
    "done": [
      [
        "开头",
        "文件夹和 name 都叫 weekly-report；说明写用户说“写周报”“整理本周工作”时使用"
      ],
      [
        "步骤",
        "只用记录里写了的事；不确定的原因写“待确认”；最后列出“记录里没有写，所以我没写”的事项"
      ],
      [
        "试一次",
        "用两份记录做出四块周报，每条待办有负责人，没有的写“待认领”"
      ],
      [
        "核对",
        "周报每一条都对到记录里的一句，对不上的删掉或写“待确认”"
      ]
    ]
  },
  "verify": {
    "title": "核对周报，看它有没有补写",
    "rows": [
      [
        "每一条",
        "让它列出对应记录里的哪一句",
        "找不到出处的，标出来"
      ],
      [
        "没出处的",
        "要么删掉，要么写“待确认”",
        "不留它自己补的内容"
      ]
    ],
    "fix": "发现补写？回到技能里加一步：只用记录里的事",
    "save": [
      "没按步骤做时",
      "先看它有没有读到这份技能；没读到，就把整份贴在对话开头重来。"
    ]
  },
  "wrap": {
    "transfer": "挑你每周都要重复交代的一件事，写成同样结构的一份步骤。",
    "last": false
  }
};
