// 30 天入门 Claude Code · Day 14 · 让它在对的时候被用上. Every fact here comes from the jr-ai-learning lesson text (claude-code-at-work, Day 14).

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
  "hero": "让它在对的时候被用上",
  "lead": "固定步骤写得再好，Claude 没想到用它也没用。今天用不同的说法去试。",
  "outcomeTitle": "一份触发测试记录",
  "outcome": [
    [
      "5 种说法",
      "该用的、很像的、不该用的都有"
    ],
    [
      "四列",
      "我的说法、应该用哪份、它用了哪份、对吗"
    ],
    [
      "改一次说明",
      "针对不对的那一次"
    ],
    [
      "改后重测",
      "同样的说法，再测一遍"
    ]
  ],
  "idea": {
    "title": "它靠“说明”那一行判断",
    "start": 1,
    "cards": [
      [
        "weekly-report",
        "用户说“写周报”“整理本周工作”时使用",
        "说“这周干了啥”，可能就想不到它"
      ],
      [
        "meeting-notes",
        "用户说“整理纪要”并给出文件名时使用",
        "和下面一份很像，容易抢活"
      ],
      [
        "minutes",
        "用户说“出纪要”“按模板整理”时使用",
        "说法稍一变，就可能用错"
      ]
    ]
  },
  "steps": {
    "title": "五步，测出它什么时候被用上",
    "items": [
      "写 5 种说法：3 种该用某份、1 种很像、1 种都不该用",
      "一句一句问它会用哪一份，只回答，不做事",
      "5 句都测完，填进表里，标出对不对",
      "针对不对的那一次，改一次说明",
      "同样的说法重测，记下改前改后"
    ]
  },
  "check": {
    "id": "check-not-trigger",
    "q": [
      "五种说法里，为什么要放一句“帮我润色这封邮件”？",
      "Why include \"polish this email for me\" among the five test phrases?"
    ],
    "options": [
      [
        "看它会不会乱用不相干的步骤",
        "To see whether it wrongly uses an unrelated procedure",
        "correct"
      ],
      [
        "让测试看起来多一点",
        "To make the test look bigger",
        "other"
      ],
      [
        "顺便让它帮你改邮件",
        "To get the email polished at the same time",
        "wrong:do-task"
      ]
    ],
    "right": "也要测不该触发的说法",
    "retry": "想一想：三份步骤里，有哪一份是管邮件的？",
    "sideLabel": "三份技能的说明",
    "side": [
      "weekly-report：写周报、整理本周工作",
      "meeting-notes：整理纪要，并给出文件名",
      "minutes：出纪要、按模板整理"
    ]
  },
  "demo": {
    "title": "只问它会用哪一份",
    "ask": "下面是三份技能的说明。我接下来给你一句话，请只告诉我：你会用哪一份？不要做事。第一句：客户电话按模板出个纪要。",
    "mark": [
      "你会用哪一份？不要做事"
    ],
    "resultLabel": "测出来的问题",
    "tag": "它用了 meeting-notes",
    "result": "这一句应该用 minutes\n它用了 meeting-notes\n原因：两份说明太像",
    "check": "把这一行记进表里：不对"
  },
  "practice": {
    "id": "skill-trigger",
    "how": "先贴 ① 三份说明，再一句一句发你的 5 种说法，填进表里；改一次说明后重测。",
    "copies": [
      [
        "① 先发：三份说明",
        "weekly-report：把本周的会议记录和用户反馈整理成周报。用户说“写周报”“整理本周工作”时使用。\nmeeting-notes：把一份杂乱的会议记录整理成清楚的纪要。用户说“整理纪要”“整理这份记录”并给出文件名时使用。\nminutes：把客户电话或会议记录填进纪要模板。用户说“出纪要”“按模板整理”时使用。"
      ],
      [
        "② 每一句这样问",
        "下面是三份技能的说明。我接下来给你一句话，请只告诉我：你会用哪一份？不要做事。第一句：（你的说法）。"
      ]
    ],
    "checks": [
      {
        "id": "phrases",
        "text": "5 种说法里有很像的一句，也有都不该用的一句"
      },
      {
        "id": "filled",
        "text": "5 行都填了：应该用哪份、它用了哪份、对不对"
      },
      {
        "id": "edit",
        "text": "针对不对的那一次改了说明，写明什么时候用、和别的分开"
      },
      {
        "id": "retest",
        "text": "用同样的说法重测，能看到改前改后的变化"
      }
    ],
    "done": [
      [
        "这周干了啥…",
        "该用 weekly-report，它没用任何一份：不对"
      ],
      [
        "按模板出纪要",
        "该用 minutes，它用了 meeting-notes：不对"
      ],
      [
        "润色邮件",
        "都不用，它都没用：对"
      ],
      [
        "改说明",
        "meeting-notes 改成“没有指定模板时使用”；改后重测都对了"
      ]
    ]
  },
  "verify": {
    "title": "改说明，再重测",
    "rows": [
      [
        "没用上",
        "“这周干了啥，给我汇总一下”",
        "weekly-report 的说明加上“汇总本周做了什么”这类说法"
      ],
      [
        "用错了",
        "“客户电话按模板出个纪要”",
        "meeting-notes 写“没有指定模板时使用”，minutes 写“提到模板时使用”"
      ]
    ],
    "fix": "改得更乱了？把说明恢复，再单独改一句",
    "save": [
      "记下来",
      "表里留着改前和改后。改后至少一句比之前更准，才算改对了。"
    ]
  },
  "wrap": {
    "transfer": "对你自己的一份固定步骤，写出 3 句“不该触发它”的说法，看它会不会被误用。",
    "last": false
  }
};
