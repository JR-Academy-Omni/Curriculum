// 30 天入门 Claude Code · Day 5 · 核对它说做完的事. Every fact here comes from the jr-ai-learning lesson text (claude-code-at-work, Day 5).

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
  "hero": "核对它说做完的事",
  "lead": "“做完了”只是 Claude 说的。把它说完成的每一项，对应到你能打开看到的内容，才算做完。",
  "outcomeTitle": "一张核对表",
  "outcome": [
    [
      "四列",
      "它说的、文件里看到的、对得上吗、证据位置"
    ],
    [
      "对不上",
      "5 条待办只有 4 条；日期还是 12/1"
    ],
    [
      "部分对得上",
      "新手引导文案写的是待认领"
    ],
    [
      "以后",
      "让它每一项附上文件和位置"
    ]
  ],
  "idea": {
    "title": "“做完了”要对到文件",
    "start": 1,
    "vs": {
      "bad": [
        "只看总结",
        "它说“都做好了”，你就信了",
        "“做完了”只是它说的"
      ],
      "good": [
        "对到文件",
        "报告里每一项，都找到文件里的证据",
        "打开能看到，才算做完"
      ]
    },
    "note": "今天两份对着看：它昨天交的完成报告，和它实际写出的整理后的记录。"
  },
  "steps": {
    "title": "五步，核对“做完了”",
    "items": [
      "把完成报告里的 5 项，抄进核对表第一列",
      "打开整理后的记录，给每一项找证据",
      "逐项判断：对得上、对不上、部分对得上",
      "把问题写进表，让它先列改法再补上",
      "以后要它每一项附上文件和位置"
    ]
  },
  "check": {
    "id": "check-count",
    "q": [
      "报告说“汇总了所有待办，共 5 条”。你打开整理后的记录，待办只有 4 条。这一项算什么？",
      "The report says \"all to-dos, 5 in total\". The tidied notes show only 4. How do you mark this item?"
    ],
    "options": [
      [
        "对得上，差一条不要紧",
        "A match; one missing does not matter",
        "wrong:close-enough"
      ],
      [
        "对不上，写进核对表，让它补上",
        "No match; record it in the table and have it fixed",
        "correct"
      ],
      [
        "以它说的为准，它数得更准",
        "Go with its number; it counts better",
        "wrong:trust"
      ]
    ],
    "right": "对不上，以你自己数的为准",
    "retry": "想一想：右边的待办，你数到了几条？",
    "sideLabel": "整理后的记录 · 待办",
    "side": [
      "陈宁：周三前给出导出乱码的原因",
      "小米：周五把上周的用户反馈表给周岚",
      "周岚：下周一前发周报",
      "新手引导文案：待认领"
    ]
  },
  "demo": {
    "title": "一句一句对到文件的行",
    "ask": "请逐项检查完成报告里的 5 句话，每一句对应 tidied-notes.md 里的哪一行？找不到就写“找不到”，不要猜。",
    "mark": [
      "找不到就写“找不到”，不要猜"
    ],
    "resultLabel": "核对的结果",
    "tag": "2 处对不上，1 处部分对得上",
    "result": "共 5 条待办 → 待办只有 4 条：对不上\n每条都写了负责人 → 新手引导文案是待认领：部分对得上\n日期统一为 2026-12-01 → 文件里写着 12/1：对不上\n整理成了新文件 → 文件存在：对得上\n没有写入个人信息 → 没看到手机号、邮箱：对得上",
    "check": "每一项都写了证据在哪儿"
  },
  "practice": {
    "id": "verify-report",
    "how": "先自己抄下 5 项、数清待办；再发 ① 逐项对行，发 ② 让它先列改法再改。",
    "copies": [
      [
        "① 逐项对到行",
        "请逐项检查完成报告里的 5 句话，每一句对应 tidied-notes.md 里的哪一行？找不到就写“找不到”，不要猜。"
      ],
      [
        "② 先说怎么改",
        "请根据核对结果修正 tidied-notes.md：补齐缺的待办，补上负责人，并按规范统一日期格式。先列出你打算怎么改，再改。"
      ],
      [
        "③ 以后的格式",
        "以后你每说完成一项，请同时写出对应的文件名和位置，我会逐项打开核对。请用这个格式重发一次完成报告。"
      ]
    ],
    "checks": [
      {
        "id": "evidence",
        "text": "核对表每一行都写了证据位置"
      },
      {
        "id": "count",
        "text": "自己数过：报告说 5 条，文件里只有 4 条"
      },
      {
        "id": "mismatch",
        "text": "2 处对不上、1 处部分对得上，都写进了表"
      },
      {
        "id": "early",
        "text": "写下了以后更早发现的办法：每项附位置"
      }
    ],
    "done": [
      [
        "5 条待办",
        "“待办”标题下只有 4 条：对不上"
      ],
      [
        "写了负责人",
        "第 4 条待办写的是待认领：部分对得上"
      ],
      [
        "日期统一",
        "“日期”一行写的是 12/1：对不上"
      ],
      [
        "更早发现",
        "让它每一项附上文件和位置"
      ]
    ]
  },
  "verify": {
    "title": "抓到的问题分两类",
    "rows": [
      [
        "说了没做",
        "报告说 5 条待办、日期已统一",
        "文件里 4 条，日期还是 12/1"
      ],
      [
        "做了没说",
        "文件里有、报告没提的内容",
        "比如多出来的个人信息，也要找"
      ]
    ],
    "fix": "改完又漏？把漏的那一项单独指出来，只改这一项",
    "save": [
      "下次的格式",
      "每说完成一项，同时写出文件名和位置；你至少打开两处核对。"
    ]
  },
  "wrap": {
    "transfer": "以后每次它说“都做好了”，都用这张表的格式核对一遍再接受。",
    "last": false
  }
};
