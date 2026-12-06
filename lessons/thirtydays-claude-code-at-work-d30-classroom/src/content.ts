// 30 天入门 Claude Code · Day 30 · 我的 AI 工作文件夹（结课）. Every fact here comes from the jr-ai-learning lesson text (claude-code-at-work, Day 30).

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
  "hero": "我的 AI 工作文件夹",
  "lead": "结课不是再做一个新东西，而是证明前 29 天做的每一样都真的起过作用。",
  "outcomeTitle": "一页文件夹总览",
  "outcome": [
    [
      "配置",
      "规则、5 个固定步骤、检查帮手、两份规格"
    ],
    [
      "触发记录",
      "每一样都有一条：哪天、看到了什么"
    ],
    [
      "泄露检查",
      "没有密码、令牌、手机号、邮箱、真实姓名"
    ],
    [
      "用时对比",
      "自己计时：不用工具 38 分钟，用工具 22 分钟"
    ]
  ],
  "idea": {
    "title": "文件夹里，没有从没用过的东西",
    "start": 1,
    "cards": [
      [
        "写下的规则",
        "工作规则第二版，8 条",
        "第 10 天：日期和待办负责人起作用"
      ],
      [
        "存好的步骤",
        "weekly-report 等 5 个固定步骤",
        "第 11、26 天：四块周报"
      ],
      [
        "只查不改的帮手",
        "检查帮手 reviewer，加拦截和记录规格",
        "第 17、20、26 天：找到 7 条改 5 条"
      ]
    ],
    "note": "第 28 天的定时只是草稿，没有创建，不放进这张表。"
  },
  "steps": {
    "title": "五步做出总览",
    "items": [
      "列出所有配置：规则、固定步骤、帮手、两份规格",
      "每个配置找一条触发记录：哪天、看到什么",
      "泄露检查：搜密码、令牌、手机号、邮箱、真实姓名",
      "自己计时：同一份周报，不用工具和用工具各做一次",
      "整理成一页，确认交接手册还管用"
    ]
  },
  "check": {
    "id": "check-untriggered",
    "q": [
      "整理总览时，你发现一份固定步骤从来没有被触发过。怎么办？",
      "While building the overview, you find a procedure that was never triggered. What do you do?"
    ],
    "options": [
      [
        "照样列进去，反正写好了",
        "List it anyway, it is already written",
        "wrong:keep"
      ],
      [
        "现在触发一次；做不到就删掉",
        "Trigger it now; if you cannot, remove it",
        "correct"
      ],
      [
        "编一条触发记录补上",
        "Make up a trigger record to fill the gap",
        "other"
      ]
    ],
    "right": "现在触发一次，做不到就删掉",
    "retry": "想一想：总览要证明的是什么？",
    "sideLabel": "总览里的一行",
    "side": [
      "配置 · 在哪里 · 什么时候触发过 · 看到了什么",
      "“什么时候触发过”一栏：空的"
    ]
  },
  "demo": {
    "title": "让它列出所有配置",
    "ask": "请根据我们这 30 天做过的事，列出我文件夹里所有的配置：规则文件、固定步骤、检查帮手、拦截规格、记录规格。只列真实存在的。",
    "mark": [
      "只列真实存在的。"
    ],
    "resultLabel": "总览的一部分",
    "tag": "配置和触发记录",
    "result": "工作规则（第二版，8 条）—— 第 10 天\nweekly-report —— 第 11、26 天\nfeedback-summary —— 第 15、27 天：导出 1.8\n检查帮手 reviewer —— 第 17、20、26 天\n拦截 data 的规格 —— 第 24 天：一拦一放\n改动记录的规格 —— 第 25 天：2 次改动 2 行",
    "check": "清单里每一项，你都能指出在哪个文件里"
  },
  "practice": {
    "id": "work-folder",
    "how": "先发 ① 列配置，自己补触发记录；再发 ② 做泄露检查；计时后发 ③ 整理成一页。",
    "copies": [
      [
        "① 列出所有配置",
        "请根据我们这 30 天做过的事，列出我文件夹里所有的配置：规则文件、固定步骤、检查帮手、拦截规格、记录规格。只列真实存在的。"
      ],
      [
        "② 泄露检查",
        "请逐个文件检查：有没有任何密码、令牌、手机号、邮箱或真实姓名？只指出，不要改。"
      ],
      [
        "③ 整理成一页",
        "请把总览的表、泄露检查、用时对比和交接结果整理成一页。只用我给你的真实记录，不要添加我没有做过的。"
      ]
    ],
    "checks": [
      {
        "id": "triggered",
        "text": "每个配置都有一条触发记录，没有从没用过的"
      },
      {
        "id": "leak",
        "text": "做了泄露检查，自己也搜了 token、password、@"
      },
      {
        "id": "timing",
        "text": "两个用时都是自己计的数字，没有写“大约”"
      },
      {
        "id": "real",
        "text": "总览里只有你亲眼看过的记录，不是 Claude 编的"
      }
    ],
    "done": [
      [
        "配置表",
        "规则、5 个固定步骤、reviewer、两份规格，各有触发记录"
      ],
      [
        "泄露检查",
        "搜了所有文件：没有密码、令牌、手机号、邮箱、真实姓名"
      ],
      [
        "用时对比",
        "同一份周报：不用工具 38 分钟，用工具 22 分钟"
      ],
      [
        "交接",
        "同事照着手册，9 分钟内用起了 weekly-report"
      ]
    ]
  },
  "verify": {
    "title": "两个数字，都要是真的",
    "rows": [
      [
        "用时对比",
        "同一份周报，各做一次",
        "不用工具 38 分钟，用工具 22 分钟，自己计时"
      ],
      [
        "交接",
        "同事照着交接手册",
        "9 分钟内用起了 weekly-report"
      ]
    ],
    "fix": "用工具反而更慢？照写，再写原因",
    "save": [
      "放在最显眼的位置",
      "把总览放在文件夹最显眼的地方，半年后再翻一次，删掉没用过的。"
    ]
  },
  "wrap": {
    "transfer": "把总览放在文件夹最显眼的位置，半年后再翻一次，删掉没用过的。",
    "last": true
  }
};
