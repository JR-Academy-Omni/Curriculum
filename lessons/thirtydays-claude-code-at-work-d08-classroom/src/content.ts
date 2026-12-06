// 30 天入门 Claude Code · Day 8 · 加一份术语与口径表. Every fact here comes from the jr-ai-learning lesson text (claude-code-at-work, Day 8).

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
  "hero": "加一份术语与口径表",
  "lead": "同一个词在两处意思不一样，Claude 就会把数据算错、把话说混。术语表把“这个词到底指什么”写死。",
  "outcomeTitle": "一份 8–12 条的术语表",
  "outcome": [
    [
      "每一条",
      "一句话解释，加一个真实例子"
    ],
    [
      "对齐列名",
      "渠道、功能、评分，和反馈表一字不差"
    ],
    [
      "统一叫法",
      "“记账”曾被写成“录入”，已统一"
    ],
    [
      "接进规则",
      "规则里写一句：术语见术语表"
    ]
  ],
  "idea": {
    "title": "同一个词，只能有一个意思",
    "start": 1,
    "cards": [
      [
        "反馈",
        "用户主动说的话。",
        "例：F05“导出一直失败”"
      ],
      [
        "工单",
        "客服登记的问题。",
        "不在反馈表里"
      ],
      [
        "功能",
        "反馈说的是产品的哪一块。",
        "记账、导出、提醒、账单"
      ]
    ],
    "note": "术语要和数据表的列名一字不差：渠道、功能、评分。"
  },
  "steps": {
    "title": "五步，把词写死",
    "items": [
      "让它从规范和反馈表里列出 10 个易混的词",
      "自己选 8–12 个，每个一句解释、一个真实例子",
      "让它对照反馈表列名，查哪些叫法对不上",
      "写进规则，或在规则里写“术语见术语表”",
      "问一个用到术语的问题，看它照不照表答"
    ]
  },
  "check": {
    "id": "check-glossary-once",
    "q": [
      "规则里写了“反馈指用户主动说的话”，术语表里又写了一遍，两处说法还不太一样。怎么办？",
      "The rules define \"feedback\" and the glossary defines it again, slightly differently. What do you do?"
    ],
    "options": [
      [
        "两处都留着，多写一遍更保险",
        "Keep both; writing it twice is safer",
        "wrong:twice"
      ],
      [
        "只在术语表里写，规则里引用它",
        "Write it only in the glossary and have the rules point to it",
        "correct"
      ],
      [
        "删掉术语表，只留规则里那句",
        "Delete the glossary and keep the rule",
        "other"
      ]
    ],
    "right": "只写在术语表里，规则去引用",
    "retry": "想一想：两处说法不一样，Claude 该听哪一处？",
    "sideLabel": "术语表的写法",
    "side": [
      "每条一句话，加一个真实例子",
      "超过两行就太长",
      "以数据里的列名为准"
    ]
  },
  "demo": {
    "title": "用一个问题验证",
    "ask": "根据术语表，告诉我 feedback.csv 里“导出”相关的反馈有几条，并列出编号。",
    "mark": [
      "根据术语表"
    ],
    "resultLabel": "做对的样子",
    "tag": "照术语表回答",
    "result": "“导出”相关的反馈：5 条\nF02、F05、F10、F14、F18",
    "check": "你自己在反馈表里数一遍：也是这 5 条"
  },
  "practice": {
    "id": "glossary",
    "how": "先发 ① 找易混的词；自己写好术语表，发 ② 查列名，最后发 ③ 验证。",
    "copies": [
      [
        "① 找易混的词",
        "请读 style-guide.md 和 feedback.csv，列出 10 个可能被说混的词，并说明每个词在这两处分别是什么意思。"
      ],
      [
        "② 对照列名",
        "请对照 feedback.csv 的列名，检查我的术语表：哪些词和列名对不上？哪些词在表里叫法不同？只指出，不要改。"
      ],
      [
        "③ 用一个问题验证",
        "根据术语表，告诉我 feedback.csv 里“导出”相关的反馈有几条，并列出编号。"
      ]
    ],
    "checks": [
      {
        "id": "count",
        "text": "术语表有 8–12 条，每条一句解释、一个例子"
      },
      {
        "id": "example",
        "text": "每个例子都能在反馈表里找到对应编号"
      },
      {
        "id": "columns",
        "text": "术语和反馈表的列名一致"
      },
      {
        "id": "once",
        "text": "每个词只在术语表里写一遍，规则里引用它"
      }
    ],
    "done": [
      [
        "反馈",
        "用户主动说的话；例：F05“导出一直失败”"
      ],
      [
        "工单",
        "客服登记的问题；不在这张表里"
      ],
      [
        "功能",
        "记账、导出、提醒、账单；对应列：功能"
      ],
      [
        "检查",
        "渠道、功能、评分和列名一致；“录入”已统一为“记账”"
      ]
    ]
  },
  "verify": {
    "title": "两处最容易对不上",
    "rows": [
      [
        "列名",
        "反馈表 6 列：编号、日期、渠道、功能、评分、留言",
        "术语里的渠道、功能、评分，和列名一字不差"
      ],
      [
        "数条数",
        "“导出”相关的反馈有几条？",
        "F02、F05、F10、F14、F18，共 5 条"
      ]
    ],
    "fix": "它数错了？问它依据哪几行，让它逐行再数",
    "save": [
      "只写一处",
      "术语只在术语表里写；规则里写一句“术语见术语表”。"
    ]
  },
  "wrap": {
    "transfer": "对你自己工作里一个常被说混的词（比如“客户”“用户”）写一条口径，并找出它在两份文件里是否被用成了不同意思。",
    "last": false
  }
};
