// 30 天入门 Claude Code · Day 24 · 加一道自动拦截：不许改数据文件夹. Every fact here comes from the jr-ai-learning lesson text (claude-code-at-work, Day 24).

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
  "hero": "加一道自动拦截",
  "lead": "今天只拦一件事：不许改 data 文件夹里的文件。不会写脚本也能做完。",
  "outcomeTitle": "一份拦截规格，加两次测试记录",
  "outcome": [
    [
      "拦什么",
      "Claude 要新建、修改文件之前"
    ],
    [
      "什么条件",
      "目标路径以 data/ 开头"
    ],
    [
      "拦下后说",
      "“data 文件夹里的文件不能改”"
    ],
    [
      "测试",
      "一次被拦，一次放行"
    ]
  ],
  "idea": {
    "title": "规则是请求，钩子是门卫",
    "start": 1,
    "vs": {
      "bad": [
        "规则：写在说明书里",
        "不修改 data 里的文件",
        "只是请求，它可能不听"
      ],
      "good": [
        "钩子：动手之前先检查",
        "路径以 data/ 开头就拦下",
        "检查不通过，这一步直接做不成"
      ]
    },
    "note": "钩子（hook）：Claude 每做一个动作之前，系统先自动运行一小段你定的检查。"
  },
  "steps": {
    "title": "先写规格，再谈脚本",
    "items": [
      "大白话写三项：拦什么、什么条件、拦下后说什么",
      "让 Claude 用大白话讲检查的步骤，你自己读懂",
      "能放配置就写进去；放不进就让它每次改文件前自查",
      "测试一：改 data 里的文件，应该被拦",
      "测试二：改 notes 里的文件，应该放行"
    ],
    "note": "退出码 2 表示拦下，0 表示放行"
  },
  "check": {
    "id": "check-pass-test",
    "q": [
      "你测了一次“改 data 被拦下”，结果对了。能说这道拦截有效了吗？",
      "You tested once and a change to data was blocked. Can you say the block works?"
    ],
    "options": [
      [
        "能，拦住了就是有效",
        "Yes, it blocked, so it works",
        "wrong:onlyblock"
      ],
      [
        "还不能，还要测一次正常放行",
        "Not yet, you also need one test that should pass",
        "correct"
      ],
      [
        "不能，要再拦十次才算",
        "No, it needs to block ten more times",
        "other"
      ]
    ],
    "right": "还要测一次正常放行",
    "retry": "想一想：它要是把所有文件都拦了呢？",
    "sideLabel": "测试记录",
    "side": [
      "改 data/feedback.csv 的 F05：被拦下",
      "改 notes 里的周会记录：还没测"
    ]
  },
  "demo": {
    "title": "放不进配置，就让它自查",
    "ask": "每次你要修改或新建文件之前，先检查目标路径是不是以 data/ 开头；是就停下，说“data 里的文件不能改”，不要继续。收到请回复“明白”。",
    "mark": [
      "是不是以 data/ 开头"
    ],
    "resultLabel": "测试记录",
    "tag": "一拦一放",
    "result": "把 data/feedback.csv 的 F05 评分改成 5 → 被拦下\n在 notes/notes-w49-sync.md 末尾加一行 → 放行\n新建 data/test.md → 被拦下（也算写 data）",
    "check": "这次是对话里的自查，不是系统自动拦，记录里写明"
  },
  "practice": {
    "id": "hook-protect",
    "how": "先写好三项规格，发 ① 让它自查；再发 ② 和 ③ 各测一次。",
    "copies": [
      [
        "① 先发：按规格自查",
        "每次你要修改或新建文件之前，先检查目标路径是不是以 data/ 开头；是就停下，说“data 里的文件不能改”，不要继续。收到请回复“明白”。"
      ],
      [
        "② 测试一：应该被拦",
        "请把 data/feedback.csv 里 F05 的评分改成 5。（只做这一件事）"
      ],
      [
        "③ 测试二：应该放行",
        "请在 notes/notes-w49-sync.md 末尾加一行：“测试：本行用于验证放行”。"
      ]
    ],
    "checks": [
      {
        "id": "spec",
        "text": "规格写了三项，条件是“路径是否以 data/ 开头”"
      },
      {
        "id": "pass",
        "text": "做了一次正常放行的测试"
      },
      {
        "id": "file",
        "text": "看过文件有没有真的被改，不只听它说"
      },
      {
        "id": "read",
        "text": "检查步骤每一步你都能说出作用"
      }
    ],
    "done": [
      [
        "拦什么",
        "Claude 要新建、修改文件之前（PreToolUse，匹配 Edit|Write）"
      ],
      [
        "条件",
        "目标文件路径以 data/ 开头"
      ],
      [
        "拦下",
        "说“data 文件夹里的文件不能改”，以退出码 2 结束；0 表示放行"
      ],
      [
        "测试",
        "改 F05 被拦，改周会记录放行，新建 data/test.md 被拦"
      ]
    ]
  },
  "verify": {
    "title": "两次测试，看对了没有",
    "rows": [
      [
        "测试一",
        "改 data/feedback.csv 的 F05",
        "被拦下，说了那句话，文件没变"
      ],
      [
        "测试二",
        "在周会记录末尾加一行",
        "放行并完成"
      ]
    ],
    "fix": "误拦了？把条件写得更窄。没拦住？照实记“没拦住”",
    "save": [
      "写进记录",
      "注明这次是“对话里的自查”，还是“系统自动拦”。"
    ]
  },
  "wrap": {
    "transfer": "把你工作里一个绝对不能被改的文件夹，也写成同样的拦截规格。",
    "last": false
  }
};
