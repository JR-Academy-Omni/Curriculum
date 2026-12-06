import { buildSlides, type DeckSpec } from "./blocks";
import { inLang } from "./kit";

/* The lesson's own material (jr-ai-learning ai-job-search-sprint Day 24: ajs-mock-text). */

const DECK: DeckSpec = {
  check: {
    practiceId: "check-after",
    question: inLang("六题答完了，评语也看完了，接下来做什么？", "You have answered all six and read the comments. What comes next?"),
    options: [
      { label: inLang("读完评语就结束", "Stop after reading the comments"), outcome: "wrong:read-only" },
      { label: inLang("每题写一句改进句，写回故事库", "Write one improvement per question into the story bank"), outcome: "correct" },
      { label: inLang("让 AI 把六个回答都重写一遍", "Ask the AI to rewrite all six answers"), outcome: "wrong:ai-answer" }
    ],
    rightNote: "只看评语不改，等于没练",
    retryNote: "想一想：练完，什么东西应该变？",
    side: [
      {
        "kind": "note",
        "text": "记录四列：题、我的回答、AI 评语、我的改进句",
        "tone": "sky"
      }
    ]
  },
  "welcome": {
    "title": "一次文字练习面试",
    "lead": "在真正的面试之前，用文字练一次完整的 6 题。先自己评，再看 AI 的评语，把改进写回故事库。",
    "outcome": "6 题练习记录，加一页自评",
    "visual": {
      "kind": "table",
      "size": "compact",
      "head": [
        "题",
        "我的回答",
        "我的改进句"
      ],
      "rows": [
        [
          "你和采购沟通过什么？",
          "我们每月做退货汇总。",
          "我把退货原因分成 5 类，写成一页汇总交给采购。"
        ]
      ]
    }
  },
  "explain": [
    {
      "eyebrow": "讲解",
      "title": "让 AI 当面试官，一次一题",
      "left": [
        {
          "kind": "doc",
          "label": "开场告诉 AI",
          "marks": [
            "一次问一题"
          ],
          "markAt": 1,
          "lines": [
            "你是岗位 A 的面试官，只用我贴给你的岗位原文提问，一次问一题，等我回答再问下一题，问 6 题。"
          ]
        }
      ],
      "right": [
        {
          "kind": "note",
          "at": 1,
          "text": "一次抛出多题：请它重来",
          "tone": "coral"
        },
        {
          "kind": "note",
          "at": 2,
          "text": "AI 只负责问和评；回答来自你的证据",
          "tone": "sky"
        }
      ]
    },
    {
      "eyebrow": "讲解 · 第一步",
      "title": "先自评，再看评语",
      "left": [
        {
          "kind": "table",
          "head": [
            "题",
            "我的回答",
            "我先自评"
          ],
          "rows": [
            [
              "你和采购沟通过什么？",
              "我们每月做退货汇总。",
              "好：有例子；改：全是“我们”"
            ],
            [
              "你用过 SQL 吗？",
              "只在课程项目里用过。",
              "好：诚实；改：没说打算怎么补"
            ],
            [
              "你怎么发现到货延迟？",
              "我在到货记录表里对比预计和实际到货日，晚了就发邮件给采购。",
              "好：步骤清楚；改：没说发给谁"
            ]
          ],
          "focus": [
            0
          ],
          "focusAt": 0
        }
      ]
    }
  ],
  "demo": {
    "title": "开场那一段",
    "ask": "我在做这一步：告诉 AI：“你是岗位 A 的面试官，只用我贴给你的岗位原文提问，一次问一题，等我回答再问下一题，问 6 题。”然后贴岗位原文。\n请只用我贴出的材料帮我做。做完请告诉我：题目来自岗位原文的要求，不是通用题。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
    "marks": [
      "每一处改动都写出它依据我材料里的哪一句",
      "不要补充，也不要编数字"
    ],
    "result": [
      {
        "kind": "table",
        "at": 2,
        "size": "compact",
        "head": [
          "题",
          "我的回答",
          "我先自评",
          "我的改进句"
        ],
        "rows": [
          [
            "你和采购沟通过什么？",
            "我们每月做退货汇总。",
            "好：有例子；改：全是“我们”",
            "我把退货原因分成 5 类，写成一页汇总交给采购。"
          ],
          [
            "你用过 SQL 吗？",
            "只在课程项目里用过。",
            "好：诚实；改：没说打算怎么补",
            "我只在课程项目里用过基础 SQL，计划每周练一次并留下记录。"
          ]
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "text": "改进句里的细节，先确认是真的再写",
        "tone": "coral"
      }
    ]
  },
  "practice": {
    "practiceId": "mock-check",
    "task": "把右边这段发给 AI，再贴上岗位 A 原文，开始 6 题。每题记原话和你的回答，先自评，再看评语写改进句。",
    "checks": [
      {
        "id": "one",
        "text": "AI 一次只问一题，题目来自岗位原文"
      },
      {
        "id": "evidence",
        "text": "每个回答都能回到证据卡或故事"
      },
      {
        "id": "self-first",
        "text": "6 题各有两句自评，写在看评语之前"
      },
      {
        "id": "written-back",
        "text": "每题一句改进句，至少一处已写进故事库"
      }
    ],
    "ask": "我在做这一步：告诉 AI：“你是岗位 A 的面试官，只用我贴给你的岗位原文提问，一次问一题，等我回答再问下一题，问 6 题。”然后贴岗位原文。\n请只用我贴出的材料帮我做。做完请告诉我：题目来自岗位原文的要求，不是通用题。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
    "answer": {
      "kind": "table",
      "size": "compact",
      "head": [
        "编号",
        "题",
        "我的回答",
        "我先自评",
        "我的改进句"
      ],
      "rows": [
        [
          "3",
          "你和采购沟通过什么？",
          "我们每月做退货汇总。",
          "好：有例子；改：全是“我们”",
          "我把退货原因分成 5 类，写成一页汇总交给采购。"
        ],
        [
          "5",
          "你用过 SQL 吗？",
          "只在课程项目里用过。",
          "好：诚实；改：没说打算怎么补",
          "我只在课程项目里用过基础 SQL，计划每周练一次并留下记录。"
        ],
        [
          "2",
          "你怎么发现到货延迟？",
          "我在到货记录表里对比预计和实际到货日，晚了就发邮件给采购。",
          "好：步骤清楚；改：没说发给谁",
          "晚了就发提醒邮件给采购，请他们跟进。"
        ]
      ]
    }
  },
  "verify": {
    "eyebrow": "讲解 · 核对",
    "title": "自评结论",
    "left": [
      {
        "kind": "doc",
        "label": "自评结论",
        "lines": [
          "6 题中，3 题的“我们”要改成“我”，2 题缺具体对象。",
          "已写入故事库的改动：第 3 题、第 5 题。"
        ],
        "marks": [
          "已写入故事库"
        ],
        "markAt": 1
      }
    ],
    "right": [
      {
        "kind": "note",
        "at": 2,
        "text": "第一次答得不好是正常的，把改进写下来就行",
        "tone": "mint"
      }
    ]
  },
  "wrap": {
    "transfer": "用你自己的岗位和故事库，做一次 6 题文字练习。"
  }
};

export const slides = buildSlides(DECK);
