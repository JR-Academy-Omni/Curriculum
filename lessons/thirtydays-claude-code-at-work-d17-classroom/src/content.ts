// 30 天入门 Claude Code · Day 17 · 让它审一份周报. Every fact here comes from the jr-ai-learning lesson text (claude-code-at-work, Day 17).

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
  "hero": "让它审一份周报",
  "lead": "拿一份藏了错的周报，看帮手能不能找到真问题，而不是只说“可以再精炼一下”。",
  "outcomeTitle": "一份审查报告，加一份改好的周报",
  "outcome": [
    [
      "审查报告",
      "每个问题写行数、原话、为什么、依据哪一句"
    ],
    [
      "自己核对",
      "每条打开出处，数字自己数一遍"
    ],
    [
      "不采纳",
      "没有依据的泛泛建议"
    ],
    [
      "改好的周报",
      "只改你采纳的几处，再审一遍"
    ]
  ],
  "idea": {
    "title": "真问题，还是泛泛建议",
    "start": 1,
    "vs": {
      "bad": [
        "泛泛建议",
        "摘要可以再精炼一些",
        "没有出处，改不改都说不清"
      ],
      "good": [
        "真问题",
        "“导出相关 7 条”与反馈表对不上，只有 5 条",
        "有出处，你能自己数一遍"
      ]
    }
  },
  "steps": {
    "title": "五步，审一份周报",
    "items": [
      "让帮手按报告格式审草稿，只检查，不修改",
      "逐条打开出处，自己核对对不对",
      "分成两类：有依据的问题、只是建议",
      "只按你采纳的几条改周报",
      "让帮手再审一遍改好的周报"
    ]
  },
  "check": {
    "id": "check-accept-all",
    "q": [
      "帮手报了三条问题。你接下来怎么做？",
      "The helper reported three problems. What do you do next?"
    ],
    "options": [
      [
        "三条全照改，它是专门检查的",
        "Fix all three; checking is its job",
        "wrong:accept-all"
      ],
      [
        "逐条打开出处核对，有依据的才采纳",
        "Open each source and accept only those with evidence",
        "correct"
      ],
      [
        "让它自己把三条都改掉",
        "Have it fix all three itself",
        "wrong:let-edit"
      ]
    ],
    "right": "逐条核对出处，有依据的才采纳",
    "retry": "想一想：第三条“摘要可以再精炼”，出处在哪？",
    "sideLabel": "帮手的报告",
    "side": [
      "1. 导出相关 7 条，反馈表里只有 5 条",
      "2. “周五前”与记录不符，记录写的是周三前",
      "3. 摘要可以再精炼一些"
    ]
  },
  "demo": {
    "title": "让帮手审草稿",
    "ask": "请审 weekly-report-draft.md。依据 notes-w49-sync.md、feedback.csv 和 style-guide.md。只检查，不要修改。每个问题写：行数、原话、为什么有问题、依据哪份文件的哪一句。",
    "mark": [
      "只检查，不要修改"
    ],
    "resultLabel": "它找到的",
    "tag": "带出处的问题",
    "result": "“导出相关 7 条”：反馈表里只有 5 条（F02、F05、F10、F14、F18）\n“周五前给出原因”：记录写的是周三前\n摘要可以再精炼一些（没有出处）\n我没有改任何文件。",
    "check": "前两条有出处；第三条没有，不采纳"
  },
  "practice": {
    "id": "agent-run",
    "how": "先发 ① 让帮手审；逐条核对出处，再发 ② 分类；发 ③ 只改采纳的，最后让它再审一遍。",
    "copies": [
      [
        "① 先发：审草稿",
        "请审 weekly-report-draft.md。依据 notes-w49-sync.md、feedback.csv 和 style-guide.md。只检查，不要修改。每个问题写：行数、原话、为什么有问题、依据哪份文件的哪一句。"
      ],
      [
        "② 再发：分两类",
        "请把你刚才给的问题分成两类：能在文件里找到依据的，和只是建议的。"
      ],
      [
        "③ 最后：只改采纳的",
        "请只按我采纳的这几条修改周报：（写出你采纳的）。其余不要动。"
      ]
    ],
    "checks": [
      {
        "id": "verified",
        "text": "每条都打开出处核对过，没有全盘接受"
      },
      {
        "id": "vague",
        "text": "泛泛建议没有采纳，写了理由"
      },
      {
        "id": "edit-only",
        "text": "只改了采纳的几处，没有顺手改别的"
      },
      {
        "id": "reaudit",
        "text": "再审一遍，原来那 2 处没有再被报出"
      }
    ],
    "done": [
      [
        "导出条数",
        "写成 7 条，反馈表里只有 5 条（F02、F05、F10、F14、F18）：有依据，采纳"
      ],
      [
        "日期",
        "“周五前”与记录不符，记录写周三前：有依据，采纳"
      ],
      [
        "摘要",
        "“可以再精炼”：没有依据，不采纳"
      ],
      [
        "改后再审",
        "只改这两处：7 改成 5，周五改成周三（2026-12-02）；再审时这 2 处没有再被报出"
      ]
    ]
  },
  "verify": {
    "title": "自己核对那两处",
    "rows": [
      [
        "导出条数",
        "反馈表里导出相关的编号",
        "F02、F05、F10、F14、F18，共 5 条"
      ],
      [
        "导出原因",
        "周会记录第 3 条",
        "陈宁周三前给出原因，不是周五"
      ]
    ],
    "fix": "改完再审：原来那 2 处不该再出现",
    "save": [
      "再练一次",
      "把昨天的说明文件留着，下周拿你自己写的真实文件再审一次。"
    ]
  },
  "wrap": {
    "transfer": "把你昨天的说明文件留着，下周拿你自己写的真实文件再审一次。",
    "last": false
  }
};
