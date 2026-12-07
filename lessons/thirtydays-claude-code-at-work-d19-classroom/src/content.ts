// 30 天入门 Claude Code · Day 19 · 把标准写成能打勾的检查表. Every fact here comes from the jr-ai-learning lesson text (claude-code-at-work, Day 19).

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
  "hero": "把标准写成能打勾的检查表",
  "lead": "把“质量好”拆成一项项只能答“是”或“否”的问题，帮手照着打勾，你一眼看出哪项没过。",
  "outcomeTitle": "一份周报检查表，加一份审查结果",
  "outcome": [
    [
      "8 项",
      "每项只回答是或否"
    ],
    [
      "怎么查",
      "例如日期：搜“/”"
    ],
    [
      "加进说明",
      "reviewer 逐项回答，权限仍是只读"
    ],
    [
      "跑出结果",
      "草稿 2 项未通过：第 4、第 6 项"
    ]
  ],
  "idea": {
    "title": "“质量好”没法检查",
    "start": 1,
    "vs": {
      "bad": [
        "没法打勾",
        "周报质量好吗？表达清楚吗？",
        "它说“基本是”，你也没法反驳"
      ],
      "good": [
        "能答是或否",
        "所有日期都是 2026-12-01 这种格式吗？",
        "怎么查：搜“/”，搜到就是否"
      ]
    }
  },
  "steps": {
    "title": "五步，写出检查表",
    "items": [
      "让 Claude 把规范每条改成是或否的问题",
      "自己挑 8 项左右，每项写“怎么查”",
      "把检查表加进帮手说明，其余不动",
      "用检查表审草稿，逐项只答是或否，附出处",
      "自己挑 3 项回原文核对"
    ]
  },
  "check": {
    "id": "check-yes-no",
    "q": [
      "下面哪一项能放进检查表？",
      "Which item belongs on the checklist?"
    ],
    "options": [
      [
        "周报写得专业吗？",
        "Is the report professional?",
        "wrong:subjective"
      ],
      [
        "每条待办都有负责人和日期吗？没有的写了“待认领”吗？",
        "Does every to-do have an owner and a date, or say unowned?",
        "correct"
      ],
      [
        "整体质量是否令人满意？",
        "Is the overall quality satisfying?",
        "other"
      ]
    ],
    "right": "能回答是或否，还能说出怎么查",
    "retry": "想一想：哪一项你能对着周报数出来？",
    "sideLabel": "检查表的规矩",
    "side": [
      "每项只回答 是 / 否",
      "每项后面写“怎么查”",
      "不含“好、清楚、专业”这类词"
    ]
  },
  "demo": {
    "title": "用检查表审一份草稿",
    "ask": "请用检查表逐项审 weekly-report-draft.md，每项只回答“是”或“否”，并附出处。只检查，不要修改。",
    "mark": [
      "每项只回答“是”或“否”"
    ],
    "resultLabel": "逐项结果",
    "tag": "2 项未通过",
    "result": "1 四块齐全：是\n4 待办都有负责人和日期：否（“周岚：下周一前发周报”没有日期）\n6 数字能在表里找到：否（导出 7 条对不上）\n其余各项：通过",
    "check": "每项只有是或否，并附出处"
  },
  "practice": {
    "id": "checklist-gate",
    "how": "先发 ① 改写成是否题；自己挑 8 项写好，发 ② 加进说明；再发 ③ 审草稿。",
    "copies": [
      [
        "① 先发：改成是否题",
        "请把 style-guide.md 的每条规矩改写成一个只能回答“是”或“否”的检查问题。避开“质量好”“表达清楚”这类主观的说法。"
      ],
      [
        "② 再发：加进说明",
        "请把我的检查表加进 reviewer 的说明，作为它要逐项回答的内容。其余部分不要改。"
      ],
      [
        "③ 最后：逐项审",
        "请用检查表逐项审 weekly-report-draft.md，每项只回答“是”或“否”，并附出处。只检查，不要修改。"
      ]
    ],
    "checks": [
      {
        "id": "yesno",
        "text": "每项都能回答是或否，并写了怎么查"
      },
      {
        "id": "length",
        "text": "8 项左右，没有超过 12 项"
      },
      {
        "id": "perm",
        "text": "加进说明后，权限一栏仍是只读"
      },
      {
        "id": "spot",
        "text": "自己挑了 3 项回原文核对"
      }
    ],
    "done": [
      [
        "检查表",
        "8 项，每项只答是或否并写怎么查，例：所有日期都是 2026-12-01 格式吗？搜“/”"
      ],
      [
        "加进说明",
        "reviewer 逐项回答；权限一栏仍是只读"
      ],
      [
        "结果",
        "2 项未通过：第 4 项（周岚发周报没有日期）、第 6 项（导出 7 条对不上）"
      ],
      [
        "自己核对",
        "第 3、4、6 项回原文查过，全部正确"
      ]
    ]
  },
  "verify": {
    "title": "核对它的结果",
    "rows": [
      [
        "第 4 项",
        "“周岚：下周一前发周报”",
        "没有日期，答“否”是对的"
      ],
      [
        "第 6 项",
        "“导出相关 7 条”",
        "反馈表里只有 5 条，答“否”是对的"
      ]
    ],
    "fix": "它答“基本是”？要求只能答“是”或“否”",
    "save": [
      "再练一次",
      "把检查表发给另一位同事，让他不看你的解释，只靠这张表判断一份周报过不过。"
    ]
  },
  "wrap": {
    "transfer": "把检查表发给另一位同事，让他不看你的解释，只靠这张表判断一份周报过不过。",
    "last": false
  }
};
