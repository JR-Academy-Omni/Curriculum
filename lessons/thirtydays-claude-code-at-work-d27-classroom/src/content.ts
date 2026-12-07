// 30 天入门 Claude Code · Day 27 · 用你的工具完成一份真实表格. Every fact here comes from the jr-ai-learning lesson text (claude-code-at-work, Day 27).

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
  "hero": "用你的工具，完成一份真实表格",
  "lead": "表格里的数字出错，看着整齐，更容易被信。汇总的数字一定要和原表对一遍。",
  "outcomeTitle": "一张反馈汇总表",
  "outcome": [
    [
      "记账",
      "5 条，平均 4.6"
    ],
    [
      "导出",
      "5 条，平均 1.8"
    ],
    [
      "提醒",
      "4 条，平均 2.5"
    ],
    [
      "账单",
      "4 条，平均 3.25"
    ]
  ],
  "idea": {
    "title": "整齐的表格，最容易被信",
    "start": 1,
    "vs": {
      "bad": [
        "只看结果",
        "导出：5 条，平均 1.8",
        "看着整齐，可你不知道是哪 5 条"
      ],
      "good": [
        "每组列出编号",
        "导出：F02、F05、F10、F14、F18",
        "随时能回到原表，一行行对"
      ]
    }
  },
  "steps": {
    "title": "五步做出汇总表",
    "items": [
      "按“功能”分组，写条数、平均评分和每组编号",
      "自己抽查 3 个数字：评分加起来除以条数",
      "检查各组条数相加是否等于原表 18 行",
      "表下写明用了哪几条规则，写下核对过程",
      "检查表里没有手机号、邮箱、真实姓名"
    ]
  },
  "check": {
    "id": "check-recompute",
    "q": [
      "它说“导出平均 2.2”，你自己算出来是 1.8。以谁为准？",
      "It says export averages 2.2, but your own calculation gives 1.8. Whose number wins?"
    ],
    "options": [
      [
        "以它的为准，它算得快",
        "Its number, because it calculates faster",
        "wrong:trust"
      ],
      [
        "以你自己算的为准，把算式发给它找错",
        "Your own; send it your working and ask where it went wrong",
        "correct"
      ],
      [
        "两个取平均",
        "Take the average of the two",
        "other"
      ]
    ],
    "right": "以自己算的为准，把算式发给它",
    "retry": "想一想：数字对不上时，谁能拿出算式？",
    "sideLabel": "导出这一组",
    "side": [
      "F02 2、F05 1、F10 2、F14 1、F18 3",
      "合计 9，除以 5"
    ]
  },
  "demo": {
    "title": "分组时就要编号",
    "ask": "请读 feedback.csv，按“功能”分组，写出每组的条数、平均评分，并列出每组包含的编号。只用表里的数。",
    "mark": [
      "并列出每组包含的编号。"
    ],
    "resultLabel": "汇总表",
    "tag": "按功能",
    "result": "记账 5 条，平均 4.6\n导出 5 条，平均 1.8\n提醒 4 条，平均 2.5\n账单 4 条，平均 3.25\n合计 18 条，平均 3.06",
    "check": "编号合起来是 F01 到 F18，不多不少"
  },
  "practice": {
    "id": "real-sheet",
    "how": "先发 ①，自己抽查 3 个数；再发 ② 查总数，最后发 ③ 查个人信息。",
    "copies": [
      [
        "① 先发：分组并列编号",
        "请读 feedback.csv，按“功能”分组，写出每组的条数、平均评分，并列出每组包含的编号。只用表里的数。"
      ],
      [
        "② 再查：总数对吗",
        "请检查：各组条数相加是不是 18？和原表的行数一致吗？"
      ],
      [
        "③ 最后：个人信息",
        "请检查这张汇总表：有没有出现任何手机号、邮箱或真实姓名？只指出，不要改。"
      ]
    ],
    "checks": [
      {
        "id": "recompute",
        "text": "自己算过 3 个数字，和表一致"
      },
      {
        "id": "count",
        "text": "条数和平均分都写了，各组相加等于 18"
      },
      {
        "id": "rules",
        "text": "表下写了一行“用了的规则”"
      },
      {
        "id": "ids",
        "text": "每组都列了编号，合起来是 F01 到 F18"
      }
    ],
    "done": [
      [
        "导出",
        "5 条，2+1+2+1+3=9，9÷5=1.8，对得上"
      ],
      [
        "提醒",
        "4 条，3+2+3+2=10，10÷4=2.5，对得上"
      ],
      [
        "编号与总数",
        "F01 到 F18 各出现一次；5+5+4+4=18，和原表一致"
      ],
      [
        "用了的规则",
        "“功能”按原表列名；平均保留两位小数；数字都能回到原表"
      ]
    ]
  },
  "verify": {
    "title": "自己算两组，再对总数",
    "rows": [
      [
        "导出",
        "F02 2、F05 1、F10 2、F14 1、F18 3",
        "合计 9，除以 5 得 1.8"
      ],
      [
        "提醒",
        "F03 3、F07 2、F12 3、F15 2",
        "合计 10，除以 4 得 2.5"
      ],
      [
        "总条数",
        "5 + 5 + 4 + 4",
        "等于 18，和原表 18 行一致"
      ]
    ],
    "fix": "对不上？以自己算的为准，把算式发给它，让它指出哪里错",
    "save": [
      "表下写一行",
      "用了的规则：功能按原表列名；平均保留两位小数；数字都能回到原表。"
    ]
  },
  "wrap": {
    "transfer": "把这张汇总表换成按“渠道”汇总，看结论是否不同。",
    "last": false
  }
};
