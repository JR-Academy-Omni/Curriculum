import { buildSlides, type Spec } from "./da";

/* The lesson's own material (jr-ai-learning ai-data-analysis-sprint Day 25). */

const spec: Spec = {
  "welcome": {
    "title": "三句话摘要",
    "lead": "经理没有时间读你的看板。三句话：结论、依据、需要他做的决定。",
    "outcome": "给经理的三句话，不超过 120 字",
    "show": [
      {
        "kind": "cards",
        "stagger": true,
        "items": [
          [
            "结论",
            "带一个数字"
          ],
          [
            "依据",
            "带一个数字，说明为什么要小心看"
          ],
          [
            "需要的决定",
            "以“需要你决定”开头"
          ]
        ]
      }
    ]
  },
  "teach": [
    {
      "id": "idea",
      "eyebrow": "讲解",
      "title": "先写经理要做的决定",
      "left": [
        {
          "kind": "big",
          "at": 1,
          "small": "先写下",
          "text": "经理听完要做",
          "hi": "什么决定？"
        }
      ],
      "right": [
        {
          "kind": "cards",
          "at": 2,
          "items": [
            [
              "要不要延长折扣码",
              "能回答"
            ],
            [
              "今年辛苦了",
              "不是决定"
            ]
          ],
          "marks": [
            "ok",
            "no"
          ]
        }
      ]
    },
    {
      "id": "lines",
      "eyebrow": "讲解",
      "title": "一句一句写，每句一个数字",
      "left": [
        {
          "kind": "doc",
          "label": "给经理的三句话",
          "lines": [
            "全年已完成订单 168 张、净销售额 $24,346.40，11 月和 12 月最高。",
            "这两个月合计 $6,451.00，占全年 26.5%，但它们本来就是旺季。",
            "需要你决定：先查清这 26.5% 里折扣码到底带来多少，再决定要不要延长。"
          ],
          "hl": []
        }
      ],
      "right": [
        {
          "kind": "chips",
          "tone": "sun",
          "at": 0,
          "items": [
            "168 张",
            "$24,346.40",
            "$6,451.00",
            "26.5%"
          ]
        },
        {
          "kind": "note",
          "tone": "mint",
          "at": 2,
          "text": "第三句以“需要你决定”开头"
        }
      ]
    }
  ],
  "check": {
    "question": [
      "下面哪一句能当第三句？",
      "Which sentence works as the third line?"
    ],
    "options": [
      [
        "11 月和 12 月的销售额很不错",
        "November and December sales were good",
        "wrong:describe"
      ],
      [
        "需要你决定：先查清折扣码带来多少增长，再决定要不要延长",
        "Need you to decide: check how much growth the code brought, then decide on extending it",
        "correct"
      ],
      [
        "折扣码带来了增长",
        "The discount code drove growth",
        "wrong:cause"
      ]
    ],
    "rightNote": "经理听完，知道要做什么",
    "retryNote": "想一想：哪一句能回答“要我做什么”？",
    "side": [
      {
        "kind": "doc",
        "label": "前两句",
        "lines": [
          "全年已完成订单 168 张、净销售额 $24,346.40，11 月和 12 月最高。",
          "这两个月合计 $6,451.00，占全年 26.5%，但它们本来就是旺季。"
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 对数字、数字数",
    "ask": "我在做 Day 25「三句话摘要」。下面是我写给经理的三句话。请检查：每句里的数字和我贴的看板数字一致吗？第三句是不是一个具体的决定？一共多少字？只指出来，不要替我改写。\n（把三句话和看板上的数字贴在这里）",
    "marks": [
      "每句里的数字和我贴的看板数字一致吗",
      "第三句是不是一个具体的决定"
    ],
    "label": "我写的三句话",
    "result": [
      {
        "kind": "doc",
        "label": "给经理的三句话",
        "lines": [
          "全年已完成订单 168 张、净销售额 $24,346.40，11 月和 12 月最高。",
          "这两个月合计 $6,451.00，占全年 26.5%，但它们本来就是旺季。",
          "需要你决定：先查清这 26.5% 里折扣码到底带来多少，再决定要不要延长。"
        ],
        "hl": [
          2
        ]
      },
      {
        "kind": "note",
        "tone": "mint",
        "at": 2,
        "text": "数字都和看板一致；不超过 120 字"
      }
    ]
  },
  "practice": {
    "task": "先写决定，再写结论和依据，每句带一个看板上的数字；发 ① 请 AI 核对，再读给没看过数据的人听。",
    "checks": [
      {
        "id": "decision",
        "text": "第三句是一个具体的决定，不是描述"
      },
      {
        "id": "number",
        "text": "每句含一个来自看板的数字，且一致"
      },
      {
        "id": "length",
        "text": "三句加起来不超过 120 字"
      },
      {
        "id": "cause",
        "text": "依据那句没有把相关说成因果"
      }
    ],
    "copies": [
      [
        "① 连同看板数字发给 AI",
        "我在做 Day 25「三句话摘要」。下面是我写给经理的三句话。请检查：每句里的数字和我贴的看板数字一致吗？第三句是不是一个具体的决定？一共多少字？只指出来，不要替我改写。\n（把三句话和看板上的数字贴在这里）"
      ]
    ],
    "answerLabel": "写好的三句话",
    "answer": [
      {
        "kind": "doc",
        "label": "给经理的三句话",
        "lines": [
          "全年已完成订单 168 张、净销售额 $24,346.40，11 月和 12 月最高。",
          "这两个月合计 $6,451.00，占全年 26.5%，但它们本来就是旺季。",
          "需要你决定：先查清这 26.5% 里折扣码到底带来多少，再决定要不要延长。"
        ],
        "hl": [
          2
        ]
      }
    ]
  },
  "verify": {
    "id": "verify",
    "eyebrow": "讲解 · 核对",
    "title": "三句话：数字、决定、字数",
    "left": [
      {
        "kind": "doc",
        "label": "给经理的三句话",
        "lines": [
          "全年已完成订单 168 张、净销售额 $24,346.40，11 月和 12 月最高。",
          "这两个月合计 $6,451.00，占全年 26.5%，但它们本来就是旺季。",
          "需要你决定：先查清这 26.5% 里折扣码到底带来多少，再决定要不要延长。"
        ],
        "hl": [
          2
        ]
      }
    ],
    "right": [
      {
        "kind": "doc",
        "at": 0,
        "label": "看板总览",
        "lines": [
          "全年净销售额 $24,346.40",
          "168 张已完成订单",
          "客单价 $144.92"
        ]
      },
      {
        "kind": "note",
        "tone": "sun",
        "at": 2,
        "text": "读给没看过数据的人听，他能听懂"
      }
    ]
  },
  "transfer": "再练一次：把同样的三句话改写成给同事的版本，看看哪一句要换说法。"
};

export const slides = buildSlides(spec);
