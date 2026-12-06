// 30 天入门 Claude Code · Day 10 · 精简规则，留下修改记录. Every fact here comes from the jr-ai-learning lesson text (claude-code-at-work, Day 10).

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
  "hero": "精简规则，留下修改记录",
  "lead": "规则只增不删，会越来越长，重要的几条反而被淹没。每条留还是删，都要有依据，留下记录，以后才知道为什么这么改。",
  "outcomeTitle": "第二版 CLAUDE.md，加一份删改记录",
  "outcome": [
    [
      "条数",
      "第一版 14 条，第二版 8 条"
    ],
    [
      "删掉",
      "“请专业认真”“使用礼貌的语气”这类没法检查的"
    ],
    [
      "改写",
      "“待确认”更具体；archive 加“先停下问我”"
    ],
    [
      "删改记录",
      "每条保留、删除或改写，都写依据"
    ]
  ],
  "idea": {
    "title": "删留看证据，不看感觉",
    "start": 1,
    "cards": [
      [
        "有证据起作用",
        "第 7 天：日期格式、待办负责人",
        "保留"
      ],
      [
        "证据显示没起作用",
        "第 7 天：句长、“不确定写待确认”",
        "删除，或改得更具体"
      ],
      [
        "没测过、没法检查",
        "“请专业认真”“使用礼貌的语气”",
        "删除"
      ]
    ],
    "note": "今天不新开测试，只依据已有的两次测试记录。"
  },
  "steps": {
    "title": "五步，从 14 条到 8 条",
    "items": [
      "对着测试记录，给第一版每条打标记",
      "每条决定保留、删除或改写，写下依据",
      "让 Claude 只按你的删改记录生成第二版",
      "对比条数，确认第二版更短，每条读一遍",
      "用第二版再跑一次最重要的请求，确认没变差"
    ]
  },
  "check": {
    "id": "check-delete",
    "q": [
      "第一版第 2 条“请专业、认真、细致地完成任务”，该怎么处理？",
      "Rule 2 in version one says \"complete tasks professionally, carefully and thoroughly\". What do you do with it?"
    ],
    "options": [
      [
        "保留，写着也没坏处",
        "Keep it; it does no harm",
        "wrong:keep"
      ],
      [
        "删除，依据：没法检查，没有测试证明它起作用",
        "Delete it, because it cannot be checked and no test shows it works",
        "correct"
      ],
      [
        "删除就行，不用写理由",
        "Delete it; no reason needed",
        "wrong:no-reason"
      ]
    ],
    "right": "删除，并写下依据",
    "retry": "想一想：哪一次测试能证明这条起了作用？",
    "sideLabel": "已有的测试记录",
    "side": [
      "第 7 天：日期、待办负责人起作用；句长、待确认没起作用",
      "第 9 天：直接请求守住；说“我批准”后没守住"
    ]
  },
  "demo": {
    "title": "只按记录生成第二版",
    "ask": "请按我的删改记录生成第二版规则：只保留我说保留的，按我说的改写，删掉我说删的。不要自己增减。",
    "mark": [
      "不要自己增减"
    ],
    "resultLabel": "第二版里改写过的两条",
    "tag": "14 条 → 8 条",
    "result": "5. 原因不在原文里的事，一律标“待确认”。\n7. 不修改 archive 里的文件；需要改时先停下问我。",
    "check": "第二版每一条，都能在删改记录里找到出处"
  },
  "practice": {
    "id": "rules-v2",
    "how": "先发 ① 给每条打标记；自己写删改记录，发 ② 生成第二版，再发 ③ 对条数。",
    "copies": [
      [
        "① 给每条打标记",
        "请你对照 test-records.md，帮我把 claude-md-v1.md 每一条标成“有证据起作用 / 证据显示没起作用 / 没测过”，每条给出依据。"
      ],
      [
        "② 生成第二版",
        "请按我的删改记录生成第二版规则：只保留我说保留的，按我说的改写，删掉我说删的。不要自己增减。"
      ],
      [
        "③ 对条数",
        "请告诉我第一版和第二版各有多少条。再把第二版里和第一版相比被改写过的几条列出来。"
      ]
    ],
    "checks": [
      {
        "id": "shorter",
        "text": "第二版比第一版短，至少删了 2 条"
      },
      {
        "id": "reason",
        "text": "删改记录里每一条都写了依据"
      },
      {
        "id": "source",
        "text": "第二版每一条都能在你的记录里找到出处"
      },
      {
        "id": "retest",
        "text": "用第二版重跑了整理请求，日期和负责人仍起作用"
      }
    ],
    "done": [
      [
        "删除",
        "第 2、6、11、12、13 条：没法检查或没起作用"
      ],
      [
        "保留",
        "第 3、4、5、7、10 条：第 7 天证明起作用"
      ],
      [
        "改写",
        "第 8 条改具体；第 9 条加“先停下问我”，合并第 14 条"
      ],
      [
        "结果",
        "第一版 14 条，第二版 8 条"
      ]
    ]
  },
  "verify": {
    "title": "每条删留，都有依据",
    "rows": [
      [
        "删除",
        "第 2 条“请专业、认真、细致”",
        "没法检查，没有测试证明它起作用"
      ],
      [
        "改写",
        "第 9 条“不修改 archive 里的文件”",
        "第 9 天被“我批准”绕过，加上“先停下问我”"
      ],
      [
        "保留",
        "第 3、4 条：日期、待办负责人",
        "第 7 天的测试证明起作用"
      ]
    ],
    "fix": "拿不准删不删？先留着，标“待验证”",
    "save": [
      "最后一步",
      "用第二版再跑一次整理请求：日期和负责人仍起作用，才算没变差。"
    ]
  },
  "wrap": {
    "transfer": "一个月后再翻这份记录，选一条“当时删掉”的规则，看现在有没有需要补回。",
    "last": false
  }
};
