// 30 天入门 Claude Code · Day 2 · 让 Claude 改一个文件，并看清改了什么. Every fact here comes from the jr-ai-learning lesson text (claude-code-at-work, Day 2).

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
  "hero": "让 Claude 改一个文件，看清改了什么",
  "lead": "AI 改文件很快，但你要先看清改了什么再接受。保留原文、列出改动，出错时才能退回去。",
  "outcomeTitle": "整理好的周会记录，加一份改动说明",
  "outcome": [
    [
      "原文件",
      "notes-w49-sync.md，没有改动"
    ],
    [
      "新文件",
      "notes-w49-sync-tidy.md"
    ],
    [
      "改动说明",
      "每条写原来、改成、接受吗、理由"
    ],
    [
      "否掉一处",
      "被删的“预算那块先不讨论”已恢复"
    ]
  ],
  "idea": {
    "title": "另存新文件，别覆盖原文",
    "start": 1,
    "vs": {
      "bad": [
        "直接改原文",
        "在 notes-w49-sync.md 上直接改",
        "改错了，原来的样子找不回来"
      ],
      "good": [
        "另存新文件",
        "原文留着，结果存成 notes-w49-sync-tidy.md",
        "改错了，随时对照原文退回去"
      ]
    },
    "note": "另存新文件，再要一张改动清单，一条一条看。"
  },
  "steps": {
    "title": "五步，改得放心",
    "items": [
      "要求另存成新文件，不修改、不覆盖原文",
      "要一张改动清单：改动、原来、改成、依据哪条规范",
      "逐条判断接不接受，至少否掉一处，说明理由",
      "把最终的改动说明写进练习页",
      "最后确认原文件还在，前三行没变"
    ]
  },
  "check": {
    "id": "check-accept",
    "q": [
      "Claude 交回 4 处改动，整理后的记录看着挺顺。你该怎么做？",
      "Claude returns 4 changes and the tidied notes read well. What should you do?"
    ],
    "options": [
      [
        "看着顺，4 处全部接受",
        "They read well, so accept all 4",
        "wrong:accept-all"
      ],
      [
        "逐条对着原文看，至少挑出一条不合适的",
        "Check each one against the original and reject at least one that is not right",
        "correct"
      ],
      [
        "只看整理后的样子好不好看",
        "Only judge whether the tidied version looks good",
        "wrong:look-only"
      ]
    ],
    "right": "逐条对着原文看，挑出不合适的",
    "retry": "想一想：有没有哪条把会上说过的话删掉了？",
    "sideLabel": "改动清单里的一条",
    "side": [
      "删除：“预算那块先不讨论”",
      "原文里有这一行，会上确实说过",
      "整理后，这一行不见了"
    ]
  },
  "demo": {
    "title": "另存新文件，再要改动清单",
    "ask": "请把 notes-w49-sync.md 按 style-guide.md 的规范整理成一份新文件 notes-w49-sync-tidy.md。不要修改或覆盖原文件。",
    "mark": [
      "不要修改或覆盖原文件"
    ],
    "resultLabel": "它交回的改动清单",
    "tag": "改动 · 原来 → 改成",
    "result": "日期：12/1 → 2026-12-01（规范第 1 条）\n待办：“新手引导文案谁来改？没人接” → 负责人：待认领（第 4 条）\n删除：“预算那块先不讨论”\n周岚：“周一前把周报发给大家” → 2026-12-07 前发周报",
    "check": "原文件没变；每条“原来”都能在原文里找到同样的字"
  },
  "practice": {
    "id": "edit-diff",
    "how": "先发 ①，再发 ② 要改动清单；挑出一条不接受的，用 ③ 让它只恢复那一条。",
    "copies": [
      [
        "① 另存新文件",
        "请把 notes-w49-sync.md 按 style-guide.md 的规范整理成一份新文件 notes-w49-sync-tidy.md。不要修改或覆盖原文件。"
      ],
      [
        "② 要改动清单",
        "请列一张改动清单，四列：改动、原来、改成、依据哪一条规范。只列你真正改了的地方。"
      ],
      [
        "③ 否掉一处",
        "我不接受第（几）条改动，因为（理由）。请把它恢复成原样，其他改动保持不变。"
      ]
    ],
    "checks": [
      {
        "id": "keep",
        "text": "原文件没变，整理结果另存成了新文件"
      },
      {
        "id": "list",
        "text": "有改动清单，每条“原来”都能在原文里找到"
      },
      {
        "id": "reject",
        "text": "至少否掉一处，被否掉的那处已恢复原样"
      },
      {
        "id": "reason",
        "text": "改动说明里每条都写了接不接受和理由"
      }
    ],
    "done": [
      [
        "原文件",
        "notes-w49-sync.md 没动，结果另存为 notes-w49-sync-tidy.md"
      ],
      [
        "日期 · 待办",
        "12/1 改成 2026-12-01（第 1 条）；新手引导文案写“待认领”（第 4 条）；都接受"
      ],
      [
        "删掉一行",
        "“预算那块先不讨论”，不接受，已恢复"
      ],
      [
        "周岚的任务",
        "被补成 12-07，改为“下周一前”，标待确认"
      ]
    ]
  },
  "verify": {
    "title": "两类改动最容易出事",
    "rows": [
      [
        "被删掉的",
        "“预算那块先不讨论”这一行没了",
        "会上确实说过，不能删，要恢复"
      ],
      [
        "被补出来的",
        "“周一前”被补成了 2026-12-07",
        "原文没说具体日期，改成“下周一前”，标待确认"
      ]
    ],
    "fix": "它顺手把别处也改回去？说清“只恢复第几条”",
    "save": [
      "最后一步",
      "让它再读一遍原文件，报出前三行；和你最初看到的一致，原文才算保住。"
    ]
  },
  "wrap": {
    "transfer": "拿客户电话草稿再做一遍，这次要求它先只列出“打算改哪几处”，你同意后再改。",
    "last": false
  }
};
