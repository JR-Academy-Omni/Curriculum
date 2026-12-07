// 30 天入门 Claude Code · Day 18 · 自己审和它审，各发现什么. Every fact here comes from the jr-ai-learning lesson text (claude-code-at-work, Day 18).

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
  "hero": "自己审和它审，各发现什么",
  "lead": "你和帮手各有盲区。两边的发现放在一起，才知道哪些事放心交给它。",
  "outcomeTitle": "一张对照表，加一条分工结论",
  "outcome": [
    [
      "帮手独有",
      "日期写成 12/2，不是 2026-12-02"
    ],
    [
      "我独有",
      "“协调法务回复”缺少日期"
    ],
    [
      "我独有",
      "摘要没提客户可能不续约这件事"
    ],
    [
      "分工",
      "格式和数字交给帮手；漏没漏重要的事，我自己看"
    ]
  ],
  "idea": {
    "title": "两边各有盲区",
    "start": 1,
    "cards": [
      [
        "帮手擅长",
        "格式和数字：日期写法、条数对不对",
        "12/2 应写成 2026-12-02"
      ],
      [
        "你擅长",
        "需要判断什么重要的事",
        "摘要没提客户可能不续约"
      ]
    ],
    "note": "顺序不能反：先自己审，再看它的"
  },
  "steps": {
    "title": "五步，比出谁独有",
    "items": [
      "先自己审：15 分钟读草稿，写下问题清单",
      "再让帮手审同一份，只检查不改",
      "两份清单合成一张表，标出谁发现了",
      "每条回原文核对，标出误报",
      "写分工结论：什么交给它，什么自己看"
    ]
  },
  "check": {
    "id": "check-order",
    "q": [
      "今天的顺序，哪个对？",
      "Which order is right today?"
    ],
    "options": [
      [
        "先看帮手的清单，再自己补几条",
        "Read the helper's list first, then add a few of your own",
        "wrong:peek"
      ],
      [
        "只让帮手审，自己不用审",
        "Let only the helper review; you skip it",
        "other"
      ],
      [
        "先自己审、写下来，再让帮手审",
        "Review it yourself and write it down, then have the helper review",
        "correct"
      ]
    ],
    "right": "先自己审，再让帮手审",
    "retry": "想一想：先看了它的，你还分得清哪条是自己想到的吗？",
    "sideLabel": "周报草稿 b 里",
    "side": [
      "陈宁：周三前给出导出乱码的原因（日期：12/2）",
      "周岚：协调法务回复，老何跟进"
    ]
  },
  "demo": {
    "title": "把两份清单合成一张表",
    "ask": "请把我的清单和你的清单合成一张表：每个问题标出谁发现了。（我的清单：……）",
    "mark": [
      "每个问题标出谁发现了"
    ],
    "resultLabel": "合并后的表",
    "tag": "谁独有",
    "result": "日期写成 12/2：我没发现，帮手发现 → 帮手独有\n“协调法务回复”缺少日期：我发现，帮手没发现 → 我独有\n摘要没提客户可能不续约：我发现，帮手没发现 → 我独有",
    "check": "“我独有”和“帮手独有”各至少一条"
  },
  "practice": {
    "id": "agent-vs-self",
    "how": "先自己审，写下清单；再发 ① 让帮手审；发 ② 合表；核对误报后，发 ③ 写结论。",
    "copies": [
      [
        "① 自己审完后发",
        "请审 weekly-report-draft-b.md，格式同前，只检查，不要修改。"
      ],
      [
        "② 再发：合成一张表",
        "请把我的清单和你的清单合成一张表：每个问题标出谁发现了。（我的清单：……）"
      ],
      [
        "③ 最后：分工结论",
        "请根据这张表帮我写分工结论：哪类问题可以交给帮手，哪类必须自己看，为什么。"
      ]
    ],
    "checks": [
      {
        "id": "self-first",
        "text": "先自己审、写下了清单，才看帮手的"
      },
      {
        "id": "table",
        "text": "合成了一张表，标出了谁独有"
      },
      {
        "id": "false",
        "text": "每条回原文核对过，误报没算进发现"
      },
      {
        "id": "basis",
        "text": "分工结论每条都附了表里的一条实际发现"
      }
    ],
    "done": [
      [
        "帮手独有",
        "日期写成 12/2，不是 2026-12-02"
      ],
      [
        "我独有",
        "“协调法务回复”缺少日期；摘要没提客户可能不续约（需要判断什么重要）"
      ],
      [
        "误报",
        "每条回原文核对过：无误报"
      ],
      [
        "分工结论",
        "格式和数字交给帮手（12/2 是它找到的）；有没有漏掉重要的事我自己看（不续约是我发现的）"
      ]
    ]
  },
  "verify": {
    "title": "写分工结论",
    "rows": [
      [
        "交给帮手",
        "格式类、数字对不对",
        "依据：它找到了 12/2 这个日期格式"
      ],
      [
        "自己看",
        "有没有漏掉重要的事",
        "依据：摘要没提客户可能不续约，是我发现的"
      ]
    ],
    "fix": "两边完全一样？换一份更长的文件再试",
    "save": [
      "再练一次",
      "把分工结论写进你的规则文件，下次直接照做。"
    ]
  },
  "wrap": {
    "transfer": "把分工结论写进你的规则文件，下次直接照做。",
    "last": false
  }
};
