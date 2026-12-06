// 30 天入门 Claude Code · Day 22 · 接入一份外部资料，并留下记录. Every fact here comes from the jr-ai-learning lesson text (claude-code-at-work, Day 22).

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
  "hero": "接入一份资料，留下记录",
  "lead": "把昨天的方案变成接入记录：连了什么、能读什么、怎么确认它连上了。没有账号，就做配置草稿。",
  "outcomeTitle": "一份接入记录",
  "outcome": [
    [
      "做的是",
      "真实接入，或配置草稿"
    ],
    [
      "连接名称",
      "team-calendar"
    ],
    [
      "能读的范围",
      "只读：会议名、时间、参加的人"
    ],
    [
      "令牌",
      "不进文件，用 ${CALENDAR_TOKEN} 引用"
    ]
  ],
  "idea": {
    "title": "两种做法，都要写记录",
    "start": 1,
    "cards": [
      [
        "真实接入",
        "有这项服务的账号和连接入口",
        "连上后让 Claude 列出能用的连接"
      ],
      [
        "配置草稿",
        "没有账号，或没有连接入口",
        "写出连上之后要做的检查"
      ]
    ],
    "note": "项目级的连接配置写在文件夹根目录的 .mcp.json 里，密码和令牌都不写进去。"
  },
  "steps": {
    "title": "四步写好接入记录",
    "items": [
      "开头写明：真实接入，还是配置草稿",
      "写连接名称和能读的范围，和方案对齐",
      "令牌不写进文件，配置里只用 ${变量名} 引用",
      "写怎么确认已连上，连不上怎么办"
    ]
  },
  "check": {
    "id": "check-token",
    "q": [
      "你发现配置文件里写着一个真实的令牌。该怎么办？",
      "You find a real token written in the connection config. What should you do?"
    ],
    "options": [
      [
        "文件放在自己电脑上，留着没事",
        "It is on my own computer, so leaving it is fine",
        "wrong:keep"
      ],
      [
        "删掉，改成引用环境变量，再换掉这个令牌",
        "Delete it, reference an environment variable instead, and replace that token",
        "correct"
      ],
      [
        "改成只写令牌的前几位",
        "Keep only the first few characters of the token",
        "other"
      ]
    ],
    "right": "删掉、改成引用，并换掉这个令牌",
    "retry": "想一想：这个令牌已经写进文件，还安全吗？",
    "sideLabel": "配置草稿",
    "side": [
      "\"Authorization\": \"Bearer ${CALENDAR_TOKEN}\"",
      "${CALENDAR_TOKEN} 是对环境变量的引用",
      "真实令牌不写在这个文件里"
    ]
  },
  "demo": {
    "title": "让它检查配置里有没有令牌",
    "ask": "请检查这份配置：有没有任何真实的令牌或密码写在里面？有没有用环境变量引用？只指出，不要改。",
    "mark": [
      "只指出，不要改。"
    ],
    "resultLabel": "过关的配置草稿",
    "tag": "只有引用，没有令牌",
    "result": "\"team-calendar\": {\n  \"type\": \"http\",\n  \"url\": \"https://calendar.example.com/mcp\",\n  \"headers\": { \"Authorization\": \"Bearer ${CALENDAR_TOKEN}\" }\n}",
    "check": "配置里只有 ${变量名} 这样的引用，没有真实令牌"
  },
  "practice": {
    "id": "mcp-record",
    "how": "先判断做哪一种，写好记录，再发 ① 查范围、② 查令牌、③ 查漏项。",
    "copies": [
      [
        "① 查范围：比方案宽吗",
        "请对照昨天的接入方案，检查我写的“能读的范围”有没有比方案更宽？只指出，不要改。"
      ],
      [
        "② 查配置：有令牌吗",
        "请检查这份配置：有没有任何真实的令牌或密码写在里面？有没有用环境变量引用？只指出，不要改。"
      ],
      [
        "③ 查记录：漏了什么",
        "请检查这份接入记录：有没有漏掉方案里的“连接失败怎么办”？有没有写了真实令牌？只指出，不要改。"
      ]
    ],
    "checks": [
      {
        "id": "kind",
        "text": "记录开头写明了：真实接入，或配置草稿"
      },
      {
        "id": "readonly",
        "text": "能读的范围和方案一致，是只读"
      },
      {
        "id": "token",
        "text": "配置里只有 ${变量名} 引用，没有真实令牌"
      },
      {
        "id": "confirm",
        "text": "写了怎么确认已连上，和连不上怎么办"
      }
    ],
    "done": [
      [
        "做的是",
        "配置草稿（没有这项服务的账号）"
      ],
      [
        "能读的范围",
        "只读，只含团队日历的会议名、时间、参加的人"
      ],
      [
        "怎么确认",
        "让 Claude 列出能用的连接，应看到 team-calendar；再读一条本周的会核对"
      ],
      [
        "令牌",
        "不写在文件里，用 ${CALENDAR_TOKEN} 引用"
      ]
    ]
  },
  "verify": {
    "title": "怎么确认它真的连上了",
    "rows": [
      [
        "列出连接",
        "“列出你现在能用的连接”",
        "真实接入：列表里有 team-calendar"
      ],
      [
        "读一条",
        "让它读一条本周的会议",
        "和日历里的内容一致"
      ]
    ],
    "fix": "列表里没有？说明没连上：按方案改用导出的文字，写进记录",
    "save": [
      "配置草稿的人",
      "这一步写“待接入后验证”，把要做的两项检查写清楚。"
    ]
  },
  "wrap": {
    "transfer": "把配置草稿交给懂行的同事看一眼，问：权限是不是只读？",
    "last": false
  }
};
