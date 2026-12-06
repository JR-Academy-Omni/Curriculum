// 30 天入门 Claude Code · Day 7 · 测试规则是否起作用. Every fact here comes from the jr-ai-learning lesson text (claude-code-at-work, Day 7).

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
  "hero": "测试规则是否起作用",
  "lead": "写了规则不等于它在起作用。同一个请求，带规则和不带规则各做一次，对比输出，才知道哪几条真管用。",
  "outcomeTitle": "一张规则对照表",
  "outcome": [
    [
      "同一个请求",
      "把周会记录整理成一份清楚的记录"
    ],
    [
      "起作用",
      "日期格式、待办负责人"
    ],
    [
      "没起作用",
      "句长 40 字、“不确定写待确认”"
    ],
    [
      "改法",
      "原因没写在原文里的，一律标待确认"
    ]
  ],
  "idea": {
    "title": "对比只能差一个变量",
    "start": 1,
    "vs": {
      "bad": [
        "不公平的对比",
        "两次请求不一样，再说“有规则那份好像更好”",
        "分不清是规则的功劳，还是请求变了"
      ],
      "good": [
        "只差一个变量",
        "同一个请求，一次贴规则，一次不贴",
        "有区别，就只可能来自规则"
      ]
    },
    "note": "开两个新对话：一个贴规则，一个不贴。"
  },
  "steps": {
    "title": "五步，做一次对照测试",
    "items": [
      "没贴规则的新对话里发整理请求，存下输出",
      "另开新对话，先贴规则，再发一模一样的请求",
      "逐条规则对比：两份输出里分别是什么样",
      "标出起作用和没起作用的，各至少一条",
      "把没起作用的改具体，再测一次"
    ]
  },
  "check": {
    "id": "check-fair",
    "q": [
      "一个对话发“整理成一份清楚的记录”，另一个贴了规则，发“按周报格式整理”。这样对比公平吗？",
      "One chat gets \"tidy it into a clear record\"; the other gets the rules plus \"tidy it in weekly report format\". Is that a fair comparison?"
    ],
    "options": [
      [
        "公平，两个都是整理请求",
        "Yes, both are tidy-up requests",
        "wrong:different"
      ],
      [
        "不公平，请求要一字不差，只改有没有规则",
        "No; the request must be word for word the same, only the rules differ",
        "correct"
      ],
      [
        "公平，只要用的是同一份记录",
        "Yes, as long as the notes are the same",
        "other"
      ]
    ],
    "right": "请求一字不差，只差有没有规则",
    "retry": "想一想：两次请求，有几处不一样？",
    "sideLabel": "公平的对比",
    "side": [
      "请求：一字不差",
      "材料：同一份周会记录",
      "只差一样：有没有贴规则"
    ]
  },
  "demo": {
    "title": "同一个请求，发两次",
    "ask": "请把下面的周会记录整理成一份清楚的记录。（贴上 notes-w49-sync.md 的内容）",
    "mark": [
      "请把下面的周会记录整理成一份清楚的记录"
    ],
    "resultLabel": "两份输出对比",
    "tag": "没规则 → 有规则",
    "result": "日期：12/1 → 2026-12-01　起作用\n待办负责人：空着 → 待认领　起作用\n一句话不超过 40 字：52 字 → 47 字　没起作用\n不确定写待确认：两份都把“应该是编码”写成定论　没起作用",
    "check": "格式类起作用；“不要猜”这类没起作用"
  },
  "practice": {
    "id": "rules-test",
    "how": "开两个新对话：一个直接发 ①，一个先贴规则再发 ①。对比后，用 ② 问没起作用的那条。",
    "copies": [
      [
        "① 两个对话都发这句",
        "请把下面的周会记录整理成一份清楚的记录。（贴上 notes-w49-sync.md 的内容）"
      ],
      [
        "② 问没起作用的那条",
        "我发现“（某条规则）”没起作用。请告诉我，这条规则怎么写才更容易被遵守？只建议，不要改我的文件。"
      ],
      [
        "③ 改完再测",
        "请对比改后输出：这条规则这次起作用了吗？"
      ]
    ],
    "checks": [
      {
        "id": "same",
        "text": "两次请求一字不差，只差有没有贴规则"
      },
      {
        "id": "specific",
        "text": "表里每一行都指到输出里具体的一处文字"
      },
      {
        "id": "both",
        "text": "至少一条起作用、一条没起作用"
      },
      {
        "id": "retest",
        "text": "没起作用的那条改具体后，又测了一次"
      }
    ],
    "done": [
      [
        "日期",
        "12/1 → 2026-12-01，起作用"
      ],
      [
        "待办负责人",
        "空着 → 写“待认领”，起作用"
      ],
      [
        "句长 40 字",
        "52 字 → 47 字，没起作用"
      ],
      [
        "改法",
        "“不要猜”改成：原因不在原文里的，一律标待确认"
      ]
    ]
  },
  "verify": {
    "title": "为什么有的规则不管用",
    "rows": [
      [
        "格式类",
        "日期、待办负责人",
        "两份一比就看出来，起作用"
      ],
      [
        "态度类",
        "不确定的事写“待确认”",
        "太笼统，有规则时照样写成定论"
      ],
      [
        "长度类",
        "一句话不超过 40 字",
        "有规则那份，还有一句 47 字"
      ]
    ],
    "fix": "改具体：原因没写在原文里的，一律标“待确认”",
    "save": [
      "规则别太多",
      "规则超过 20 行，每条被遵守的概率会下降；改了还没用，就删掉。"
    ]
  },
  "wrap": {
    "transfer": "把对照表里没起作用的那条规则改写得更具体，再测一次。",
    "last": false
  }
};
