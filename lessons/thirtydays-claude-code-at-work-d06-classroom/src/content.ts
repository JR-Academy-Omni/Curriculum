// 30 天入门 Claude Code · Day 6 · 写第一版工作规则. Every fact here comes from the jr-ai-learning lesson text (claude-code-at-work, Day 6).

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
  "hero": "写第一版工作规则",
  "lead": "每次新开对话，Claude 都不记得你的规矩。把规矩写进一份叫 CLAUDE.md 的说明书，它开工前先读，你就不用一遍遍重说。",
  "outcomeTitle": "一份不超过 40 行的 CLAUDE.md",
  "outcome": [
    [
      "四块",
      "用途、术语、输出格式、不要做的事"
    ],
    [
      "行数",
      "不超过 40 行，参考成品一共 15 行"
    ],
    [
      "每一行",
      "都能对着输出检查有没有做到"
    ],
    [
      "不写",
      "密码、手机号、客户真名"
    ]
  ],
  "idea": {
    "title": "规则要写成能检查的",
    "start": 1,
    "vs": {
      "bad": [
        "没法检查",
        "请专业、认真、细致地完成任务",
        "做没做到，谁也说不清"
      ],
      "good": [
        "能检查",
        "日期写成 2026-12-01，不写 12/1",
        "看一眼输出，就知道做没做到"
      ]
    },
    "note": "CLAUDE.md：放在文件夹里的说明书，Claude 开工前先读。放不进去，就每次贴在对话开头。"
  },
  "steps": {
    "title": "五步，写出第一版",
    "items": [
      "从文档规范里挑出 8–12 条能检查的规矩",
      "自己写：用途、术语、输出格式、不要做的事",
      "让 Claude 挑毛病：没法检查、互相冲突、敏感信息",
      "只改你点名的几行，总行数不超过 40",
      "放进文件夹或贴在开头，问它读到了几条"
    ]
  },
  "check": {
    "id": "check-rule-line",
    "q": [
      "下面哪一行，适合写进工作规则？",
      "Which line belongs in the working rules?"
    ],
    "options": [
      [
        "请专业、认真、细致地完成任务",
        "Please complete tasks professionally, carefully and thoroughly",
        "wrong:vague"
      ],
      [
        "待办必须有负责人和日期，没有写“待认领”",
        "Every to-do needs an owner and a date; write \"unowned\" if there is none",
        "correct"
      ],
      [
        "把团队的登录密码写进去，方便它用",
        "Put the team login password in so it can use it",
        "wrong:secret"
      ]
    ],
    "right": "能检查，也没有敏感信息",
    "retry": "想一想：这一行，你怎么知道它做没做到？",
    "sideLabel": "写每一行时问自己",
    "side": [
      "我怎么知道它做没做到？",
      "这一行每次都会被读到，能不能被别人看到？"
    ]
  },
  "demo": {
    "title": "自己写，再让它挑毛病",
    "ask": "下面是我写的规则。请指出：哪几行没法检查有没有做到？哪几行互相冲突？有没有写进了密码、手机号或客户真名？只指出，不要改。",
    "mark": [
      "只指出，不要改"
    ],
    "resultLabel": "改好后的第一版（节选）",
    "tag": "共 15 行，每行都能检查",
    "result": "## 输出格式\n- 日期写成 2026-12-01，不写 12/1。\n- 待办必须有负责人和日期，没有就写“待认领”。\n## 不要做的事\n- 不写用户的手机号、邮箱、真实姓名，用“用户 A”。\n- 不修改 archive 文件夹里的任何文件。",
    "check": "里面没有密码、手机号和客户真名"
  },
  "practice": {
    "id": "rules-v1",
    "how": "先发 ①，挑出能检查的；自己写第一版，发 ② 挑毛病，改完发 ③ 问它读到几条。",
    "copies": [
      [
        "① 改写成能检查的",
        "请把 style-guide.md 里每条规矩改写成“能检查”的一句话，并标出哪几条本来就写得含糊、不好检查。"
      ],
      [
        "② 只挑毛病",
        "下面是我写的规则。请指出：哪几行没法检查有没有做到？哪几行互相冲突？有没有写进了密码、手机号或客户真名？只指出，不要改。"
      ],
      [
        "③ 问它读到了什么",
        "下面是这个文件夹的工作规则。请先不要做事，只回答：你读到了几条规则？用一句话各复述一遍。"
      ]
    ],
    "checks": [
      {
        "id": "checkable",
        "text": "每一行都能对着结果判断做没做到"
      },
      {
        "id": "no-secret",
        "text": "规则里没有密码、手机号或客户真名"
      },
      {
        "id": "read",
        "text": "每一行你都读过、说得出作用，不超过 40 行"
      },
      {
        "id": "recite",
        "text": "它复述的条数和你写的一样，没有多出来的"
      }
    ],
    "done": [
      [
        "用途",
        "客户运营组的工作文件夹，放记录、反馈和周报"
      ],
      [
        "术语",
        "“反馈”和“工单”两个词不混用"
      ],
      [
        "输出格式",
        "日期、标题和摘要、待办负责人、周报四块、句长"
      ],
      [
        "不要做的事",
        "不写个人信息，不确定写待确认，不改 archive"
      ]
    ]
  },
  "verify": {
    "title": "放进去以后，问它读到了什么",
    "rows": [
      [
        "问条数",
        "先不要做事：你读到了几条规则？",
        "它说的条数，和你写的一样"
      ],
      [
        "听复述",
        "用一句话各复述一遍",
        "没有多出你没写的规则"
      ]
    ],
    "fix": "多出了规则？说明它在编，让它只复述原文",
    "save": [
      "放不进文件夹",
      "每次对话开头，把整份规则贴给它，效果和检查方法都一样。"
    ]
  },
  "wrap": {
    "transfer": "为你自己的另一个文件夹写一份 20 行以内的规则，每行都问：我怎么知道它做没做到？",
    "last": false
  }
};
