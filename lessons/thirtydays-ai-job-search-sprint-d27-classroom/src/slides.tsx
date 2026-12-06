import { buildSlides, type DeckSpec } from "./blocks";
import { inLang } from "./kit";

/* The lesson's own material (jr-ai-learning ai-job-search-sprint Day 27: ajs-iterate). */

const DECK: DeckSpec = {
  check: {
    practiceId: "check-one-change",
    question: inLang("哪个做法符合今天的要求？", "Which approach fits today's task?"),
    options: [
      { label: inLang("趁这次把简历、求职信、故事库一起大改", "Overhaul the résumé, letter and story bank all at once"), outcome: "wrong:many" },
      { label: inLang("只改故事 2 的行动一栏，改前改后两个版本都留", "Change only story 2's action and keep both versions"), outcome: "correct" },
      { label: inLang("直接在原文件上改，覆盖旧版", "Edit the original file and overwrite the old version"), outcome: "wrong:overwrite" }
    ],
    rightNote: "只改一处，两个版本都留",
    retryNote: "想一想：怎样才知道是哪一处起了作用？",
    side: [
      {
        "kind": "note",
        "text": "一次只改一处，改完记录，再决定要不要改下一处",
        "tone": "sky"
      }
    ]
  },
  "welcome": {
    "title": "二次迭代材料",
    "lead": "只改一处，并且写清楚改了什么、为什么改。一次改一处，你才能知道哪一次改动起了作用。",
    "outcome": "一份迭代记录，改前改后两个版本",
    "visual": {
      "kind": "doc",
      "label": "一次迭代记录",
      "size": "compact",
      "marks": [
        "第 24 天练习面试第 3 题的自评",
        "只改了这一处"
      ],
      "markAt": 0,
      "lines": [
        "依据：第 24 天练习面试第 3 题的自评，“全是‘我们’，没说清是我做的哪一步”。",
        "改了什么：故事库里故事 2（退货汇总）的“行动”一栏。",
        "改前原文：我们每月做退货汇总。",
        "改后原文：我把退货原因分成 5 类（尺寸不合、与描述不符、运输损坏、质量问题、不想要了），写成一页汇总交给采购。",
        "版本：story-bank-v1（改前）、story-bank-v2（改后），都已保存。",
        "依据检查：改后原文的每个事实在证据卡 E2 里都能找到。只改了这一处；其余内容没动。"
      ]
    }
  },
  "explain": [
    {
      "eyebrow": "讲解",
      "title": "选一条最有依据的发现",
      "left": [
        {
          "kind": "table",
          "head": [
            "题",
            "我先自评"
          ],
          "rows": [
            [
              "你和采购沟通过什么？",
              "好：有例子；改：全是“我们”"
            ],
            [
              "你用过 SQL 吗？",
              "好：诚实；改：没说打算怎么补"
            ]
          ],
          "focus": [
            0
          ],
          "focusAt": 1
        }
      ],
      "right": [
        {
          "kind": "note",
          "at": 0,
          "text": "依据要有出处：哪一题、哪封邮件",
          "tone": "sky"
        },
        {
          "kind": "note",
          "at": 2,
          "text": "“这样感觉更好”不算依据",
          "tone": "coral"
        }
      ]
    },
    {
      "eyebrow": "讲解 · 第一步",
      "title": "先存改前版，再只改一处",
      "left": [
        {
          "kind": "file",
          "tag": "v1",
          "name": "story-bank-v1",
          "detail": "改前，原样保存"
        },
        {
          "kind": "file",
          "tag": "v2",
          "name": "story-bank-v2",
          "detail": "改后，只动故事 2 的行动一栏"
        }
      ],
      "right": [
        {
          "kind": "note",
          "at": 1,
          "text": "改一个句子，比改一个板块更容易归因",
          "tone": "mint"
        },
        {
          "kind": "note",
          "at": 2,
          "text": "同时改了好几处：撤回，只留一处",
          "tone": "coral"
        }
      ]
    }
  ],
  "demo": {
    "title": "请 AI 只查这一处有没有依据",
    "ask": "我在做这一步：请 AI 只检查一件事：“改后的这一处在证据清单里有依据吗？”只贴这一处和证据清单。\n请只用我贴出的材料帮我做。做完请告诉我：答案是“有”。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
    "marks": [
      "每一处改动都写出它依据我材料里的哪一句",
      "不要补充，也不要编数字"
    ],
    "result": [
      {
        "kind": "table",
        "at": 2,
        "head": [
          "改后的这一处",
          "有依据吗"
        ],
        "rows": [
          [
            "我把退货原因分成 5 类，写成一页汇总交给采购。",
            "有，证据卡 E2"
          ]
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "text": "答“没有”：撤回，或者先补证据卡",
        "tone": "coral"
      }
    ]
  },
  "practice": {
    "practiceId": "iterate-check",
    "task": "选一条有出处的发现，先存改前版，只改一处，写四项记录。然后把右边这段发给 AI，贴上这一处和证据清单。",
    "checks": [
      {
        "id": "source",
        "text": "依据写出了出处：哪一题或哪封邮件"
      },
      {
        "id": "versions",
        "text": "改前改后两个版本都能打开，文件名带版本号"
      },
      {
        "id": "record",
        "text": "记录四项齐全，改后没有证据清单以外的信息"
      },
      {
        "id": "yes",
        "text": "AI 的回答是“有”，并指出了证据卡"
      }
    ],
    "ask": "我在做这一步：请 AI 只检查一件事：“改后的这一处在证据清单里有依据吗？”只贴这一处和证据清单。\n请只用我贴出的材料帮我做。做完请告诉我：答案是“有”。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
    "answer": {
      "kind": "doc",
      "label": "一次迭代记录",
      "size": "compact",
      "marks": [
        "第 24 天练习面试第 3 题的自评",
        "只改了这一处"
      ],
      "markAt": 0,
      "lines": [
        "依据：第 24 天练习面试第 3 题的自评，“全是‘我们’，没说清是我做的哪一步”。",
        "改了什么：故事库里故事 2（退货汇总）的“行动”一栏。",
        "改前原文：我们每月做退货汇总。",
        "改后原文：我把退货原因分成 5 类（尺寸不合、与描述不符、运输损坏、质量问题、不想要了），写成一页汇总交给采购。",
        "版本：story-bank-v1（改前）、story-bank-v2（改后），都已保存。",
        "依据检查：改后原文的每个事实在证据卡 E2 里都能找到。只改了这一处；其余内容没动。"
      ]
    }
  },
  "verify": {
    "eyebrow": "讲解 · 核对",
    "title": "改前，改后",
    "left": [
      {
        "kind": "vs",
        "bad": {
          "label": "改前",
          "text": "我们每月做退货汇总。",
          "why": "看不出你做了哪一步"
        },
        "good": {
          "label": "改后",
          "text": "我把退货原因分成 5 类，写成一页汇总交给采购。",
          "why": "每个事实都在 E2 里"
        }
      }
    ],
    "right": [
      {
        "kind": "note",
        "at": 2,
        "text": "记录写给一个月后的你看",
        "tone": "sky"
      }
    ]
  },
  "wrap": {
    "transfer": "对你自己的材料，做一次只改一处的迭代。"
  }
};

export const slides = buildSlides(DECK);
