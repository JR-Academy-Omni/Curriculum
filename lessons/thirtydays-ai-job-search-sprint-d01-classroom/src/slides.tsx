import { buildSlides, type DeckSpec } from "./blocks";
import { inLang } from "./kit";

/* The lesson's own material (jr-ai-learning ai-job-search-sprint Day 1: ajs-target-three). */

const DECK: DeckSpec = {
  check: {
    practiceId: "check-direction",
    question: inLang("哪一组三个岗位，可以共用一份简历底稿？", "Which group of three postings can share one base résumé?"),
    options: [
      { label: inLang("数据分析、销售代表、平面设计", "Data analysis, sales representative, graphic design"), outcome: "wrong:mixed" },
      { label: inLang("运营分析师、商业分析助理、供应链数据专员", "Operations analyst, business analysis assistant, supply chain data officer"), outcome: "correct" },
      { label: inLang("随便找三个，让 AI 帮我挑", "Any three, and let the AI pick for me"), outcome: "wrong:ai-picks" }
    ],
    rightNote: "同一个方向，才能共用一份底稿",
    retryNote: "想一想：哪一组三个岗位平时干的活最像？",
    side: [
      {
        "kind": "doc",
        "label": "选岗位的一条线",
        "lines": [
          "三个岗位方向一致，后面的简历才能共用同一份底稿。",
          "方向差太远，每一步都要重做。"
        ]
      }
    ]
  },
  "welcome": {
    "title": "选定三个目标岗位",
    "lead": "先把三个岗位放在一起看：方向一致，后面的简历才能共用一份底稿。",
    "outcome": "三个同方向的岗位，一张四列表",
    "visual": {
      "kind": "table",
      "head": [
        "岗位名",
        "公司",
        "来源链接",
        "存档日期"
      ],
      "rows": [
        [
          "运营分析师",
          "蓝岸仓储",
          "课程材料 posting-a-zh.txt",
          "2026-12-04"
        ],
        [
          "商业分析助理",
          "海湾零售集团",
          "课程材料 posting-b-zh.txt",
          "2026-12-04"
        ],
        [
          "供应链数据专员",
          "晨光配送",
          "课程材料 posting-c-zh.txt",
          "2026-12-04"
        ]
      ]
    }
  },
  "explain": [
    {
      "eyebrow": "讲解",
      "title": "三个岗位，同一个方向",
      "left": [
        {
          "kind": "cards",
          "items": [
            {
              "title": "运营分析师 · 蓝岸仓储",
              "text": "“每周整理订单、库存数据，制作固定格式的周报。”",
              "tone": "sky",
              "at": 0
            },
            {
              "title": "商业分析助理 · 海湾零售集团",
              "text": "“每月整理销售和退货数据，协助做月度分析。”",
              "tone": "mint",
              "at": 0
            },
            {
              "title": "供应链数据专员 · 晨光配送",
              "text": "“每周给团队发一份到货周报。”",
              "tone": "sunshine",
              "at": 0
            }
          ]
        },
        {
          "kind": "note",
          "text": "方向一致 → 后面的简历共用一份底稿；方向差太远 → 每一步都要重做",
          "tone": "coral",
          "at": 2
        }
      ]
    },
    {
      "eyebrow": "讲解 · 第一步",
      "title": "先读，再填一张四列表",
      "split": "wide-right",
      "left": [
        {
          "kind": "list",
          "items": [
            {
              "text": "三份原文各读一遍，只读，不改",
              "note": "先看标题和“你会做什么”",
              "at": 0
            },
            {
              "text": "建四列表，每个岗位一行",
              "note": "每一格都要有内容",
              "at": 1
            },
            {
              "text": "没有网址：来源写“课程材料 岗位 A”",
              "note": "没有来源的岗位不放进表",
              "at": 2
            }
          ]
        }
      ],
      "right": [
        {
          "kind": "table",
          "head": [
            "岗位名",
            "公司",
            "来源链接",
            "存档日期"
          ],
          "rows": [
            [
              "运营分析师",
              "蓝岸仓储",
              "课程材料 posting-a-zh.txt",
              "2026-12-04"
            ],
            [
              "商业分析助理",
              "海湾零售集团",
              "课程材料 posting-b-zh.txt",
              "2026-12-04"
            ],
            [
              "供应链数据专员",
              "晨光配送",
              "课程材料 posting-c-zh.txt",
              "2026-12-04"
            ]
          ],
          "rowAt": [
            1,
            1,
            2
          ],
          "size": "compact",
          "nowrap": true
        }
      ]
    }
  ],
  "demo": {
    "title": "请 AI 核对：放在一起合理吗",
    "ask": "我在做这一步：把你的表贴给 AI，问它“这三个岗位放在一起合理吗”。你自己看过它的理由后，再决定要不要换。\n请只用我贴出的材料帮我做。做完请告诉我：你最后留下的三个岗位属于同一个方向。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
    "marks": [
      "每一处改动都写出它依据我材料里的哪一句",
      "不要补充，也不要编数字"
    ],
    "result": [
      {
        "kind": "doc",
        "at": 2,
        "label": "判断和理由，都指回原文",
        "lines": [
          "岗位 A：“每周整理订单、库存数据，制作固定格式的周报”",
          "岗位 B：“每月整理销售和退货数据”",
          "岗位 C：“每周给团队发一份到货周报”",
          "三份都写了：“细心，会核对数据”"
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "text": "合不合理，听它的理由；换不换，由你决定",
        "tone": "mint"
      }
    ]
  },
  "practice": {
    "practiceId": "three-roles",
    "task": "把右边这段发给 AI，后面贴上你的四列表和三份岗位原文。只贴原文，不贴个人资料。",
    "checks": [
      {
        "id": "read",
        "text": "三个岗位都能一句话讲清，用的词原文里找得到"
      },
      {
        "id": "table",
        "text": "表里 3 行，每行 4 格都有内容；没有来源的不放"
      },
      {
        "id": "common",
        "text": "共同点用的是原文里的字，不是猜测"
      },
      {
        "id": "direction",
        "text": "最后留下的三个岗位属于同一个方向"
      }
    ],
    "ask": "我在做这一步：把你的表贴给 AI，问它“这三个岗位放在一起合理吗”。你自己看过它的理由后，再决定要不要换。\n请只用我贴出的材料帮我做。做完请告诉我：你最后留下的三个岗位属于同一个方向。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
    "answer": {
      "kind": "table",
      "head": [
        "岗位名",
        "公司",
        "来源链接",
        "存档日期"
      ],
      "rows": [
        [
          "运营分析师",
          "蓝岸仓储",
          "课程材料 posting-a-zh.txt",
          "2026-12-04"
        ],
        [
          "商业分析助理",
          "海湾零售集团",
          "课程材料 posting-b-zh.txt",
          "2026-12-04"
        ],
        [
          "供应链数据专员",
          "晨光配送",
          "课程材料 posting-c-zh.txt",
          "2026-12-04"
        ]
      ],
      "caption": "共同点：都要用表格软件把订单或到货数据整理成定期报表，并核对数据、和其他部门的同事沟通。"
    }
  },
  "verify": {
    "eyebrow": "讲解 · 核对",
    "title": "对一遍：共同点用原文的字",
    "left": [
      {
        "kind": "doc",
        "label": "三份原文",
        "markAt": 0,
        "marks": [
          "整理订单、库存数据",
          "整理销售和退货数据",
          "到货周报",
          "细心，会核对数据"
        ],
        "lines": [
          "A：每周整理订单、库存数据，制作固定格式的周报。",
          "B：每月整理销售和退货数据，协助做月度分析。",
          "C：每周给团队发一份到货周报。",
          "A、B、C：细心，会核对数据。"
        ]
      }
    ],
    "right": [
      {
        "kind": "vs",
        "at": 1,
        "bad": {
          "label": "原文里找不到",
          "text": "三个岗位都需要数据能力",
          "why": "概括词，三份原文里都没有这几个字"
        },
        "good": {
          "label": "每处都能回到原文",
          "text": "都要用表格软件整理数据、交定期报表，并核对数据、和同事沟通",
          "why": "每个说法在三份原文里各有一句"
        }
      }
    ]
  },
  "wrap": {
    "transfer": "换成你自己想投的方向，用同样的四列表找三个公开岗位。"
  }
};

export const slides = buildSlides(DECK);
