import { buildSlides, type DeckSpec } from "./blocks";
import { inLang } from "./kit";

/* The lesson's own material (jr-ai-learning ai-job-search-sprint Day 28: ajs-gap-list). */

const DECK: DeckSpec = {
  check: {
    practiceId: "check-type",
    question: inLang("E5 报告写了做法，但没写分析得出了什么。这个缺口归哪一类？", "The E5 report explains the method but not what the analysis found. Which type of gap is this?"),
    options: [
      { label: inLang("技能：我还不会分析", "Skill: I cannot analyse yet"), outcome: "wrong:skill" },
      { label: inLang("经历：我没做过分析", "Experience: I have never done analysis"), outcome: "wrong:experience" },
      { label: inLang("表达：做了，但没写清楚", "Expression: done but not written up clearly"), outcome: "correct" }
    ],
    rightNote: "先问做过没有，再问写出来没有",
    retryNote: "想一想：这件事你做过吗？写出来了吗？",
    side: [
      {
        "kind": "doc",
        "label": "E5 课程项目",
        "lines": [
          "做法：整理公开的零售数据集，做出销量趋势图，写成 3 页分析报告。",
          "发现和建议：（报告里没有这一段）"
        ],
        "marks": [
          "（报告里没有这一段）"
        ],
        "markAt": 0
      }
    ]
  },
  "welcome": {
    "title": "写缺口清单",
    "lead": "找出岗位要求和你现有证据之间真正的差距，并分清是哪一种差距。不同的缺口，补的办法完全不同。",
    "outcome": "一张缺口表，五类缺口",
    "visual": {
      "kind": "table",
      "size": "compact",
      "head": [
        "岗位要求",
        "类型"
      ],
      "rows": [
        [
          "会基础 SQL。（A 加分；B 优先）",
          "技能"
        ],
        [
          "做过图表或看板。（A 加分；C 优先）",
          "经历"
        ],
        [
          "熟练使用表格软件；细心，会核对数据。",
          "证据"
        ],
        [
          "书面表达清楚，能把发现写成别人看得懂的短文。",
          "表达"
        ],
        [
          "运营分析（目标方向）",
          "定位"
        ]
      ]
    }
  },
  "explain": [
    {
      "eyebrow": "讲解",
      "title": "先列出撑不住的要求",
      "left": [
        {
          "kind": "table",
          "size": "compact",
          "head": [
            "岗位要求（原文）",
            "我现有的证据"
          ],
          "rows": [
            [
              "会基础 SQL。（A 加分；B 优先）",
              "只有“课程项目中使用”一句"
            ],
            [
              "做过图表或看板。（A 加分；C 优先）",
              "1 张趋势图 [E5]；没有看板"
            ],
            [
              "熟练使用表格软件；细心，会核对数据。",
              "E1、E3、E4 的结果都是“无”"
            ],
            [
              "书面表达清楚，能把发现写成别人看得懂的短文。",
              "E5 报告写了做法，没写分析得出了什么"
            ],
            [
              "运营分析（目标方向）",
              "简历头衔仍是“运营专员”"
            ]
          ],
          "focus": [
            2
          ],
          "focusAt": 1
        }
      ],
      "right": [
        {
          "kind": "note",
          "at": 2,
          "text": "先补必须项，加分项放后面",
          "tone": "coral"
        }
      ]
    },
    {
      "eyebrow": "讲解 · 第一步",
      "title": "五种缺口，补法完全不同",
      "left": [
        {
          "kind": "cards",
          "items": [
            {
              "title": "技能",
              "text": "你还不会",
              "tone": "coral"
            },
            {
              "title": "证据",
              "text": "做过，但没留下东西",
              "tone": "sky"
            },
            {
              "title": "经历",
              "text": "你没做过",
              "tone": "mint"
            },
            {
              "title": "表达",
              "text": "做了，但没写清楚",
              "tone": "sunshine"
            },
            {
              "title": "定位",
              "text": "头衔或概述和岗位对不上",
              "tone": "coral"
            }
          ]
        },
        {
          "kind": "note",
          "at": 1,
          "text": "先问：这件事我做过吗？做过就是证据或表达",
          "tone": "sky"
        }
      ]
    }
  ],
  "demo": {
    "title": "请 AI 找可能分错的类",
    "ask": "我在做这一步：请 AI 检查分类：“哪些缺口的类型可能分错了？”只贴缺口表。\n请只用我贴出的材料帮我做。做完请告诉我：你对每一个被指出的行自己判断，并改对分类。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
    "marks": [
      "每一处改动都写出它依据我材料里的哪一句",
      "不要补充，也不要编数字"
    ],
    "result": [
      {
        "kind": "table",
        "at": 2,
        "nowrap": true,
        "head": [
          "缺口",
          "我的判断"
        ],
        "rows": [
          [
            "SQL",
            "技能"
          ],
          [
            "看板",
            "经历"
          ],
          [
            "E1、E3、E4 没结果",
            "证据"
          ],
          [
            "E5 没写发现",
            "表达"
          ],
          [
            "头衔对不上",
            "定位"
          ]
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "text": "分类由你决定，AI 的意见只供参考",
        "tone": "sky"
      }
    ]
  },
  "practice": {
    "practiceId": "gap-check",
    "task": "列出没有证据撑住的要求，抄原文，写现有证据，分类，再写一句估计的补法。然后把右边这段发给 AI，贴上缺口表。",
    "checks": [
      {
        "id": "quote",
        "text": "每条缺口都抄了岗位原文，第 9 天的“无证据”项都在"
      },
      {
        "id": "type",
        "text": "每个缺口只归一类，五类至少用到 3 类"
      },
      {
        "id": "fix",
        "text": "每个缺口都有一句估计的补法，能产出可展示的东西"
      },
      {
        "id": "review",
        "text": "AI 指出的行，你自己判断并改对了"
      }
    ],
    "ask": "我在做这一步：请 AI 检查分类：“哪些缺口的类型可能分错了？”只贴缺口表。\n请只用我贴出的材料帮我做。做完请告诉我：你对每一个被指出的行自己判断，并改对分类。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
    "answer": {
      "kind": "table",
      "size": "compact",
      "head": [
        "岗位要求（原文）",
        "我现有的证据",
        "类型",
        "估计的补法和时间"
      ],
      "rows": [
        [
          "会基础 SQL。（A 加分；B 优先）",
          "只有“课程项目中使用”一句",
          "技能",
          "我估计每周练 2 次，4 周，产出一份用 SQL 回答 3 个问题的文件"
        ],
        [
          "做过图表或看板。（A 加分；C 优先）",
          "1 张趋势图 [E5]；没有看板",
          "经历",
          "我估计 3 周，产出一个简单看板的截图和说明"
        ],
        [
          "熟练使用表格软件；细心，会核对数据。",
          "E1、E3、E4 的结果都是“无”",
          "证据",
          "我估计 1 周，把一次周报和一次到货记录整理成前后对照"
        ],
        [
          "书面表达清楚，能把发现写成别人看得懂的短文。",
          "E5 报告写了做法，没写分析得出了什么",
          "表达",
          "我估计 3 天，给 E5 报告补一段“发现和建议”"
        ],
        [
          "运营分析（目标方向）",
          "简历头衔仍是“运营专员”",
          "定位",
          "我估计 1 天，在概述句里写明目标方向"
        ]
      ]
    }
  },
  "verify": {
    "eyebrow": "讲解 · 核对",
    "title": "补法要产出一个东西",
    "left": [
      {
        "kind": "table",
        "size": "compact",
        "head": [
          "类型",
          "估计的补法和时间"
        ],
        "rows": [
          [
            "技能",
            "我估计每周练 2 次，4 周，产出一份用 SQL 回答 3 个问题的文件"
          ],
          [
            "经历",
            "我估计 3 周，产出一个简单看板的截图和说明"
          ],
          [
            "证据",
            "我估计 1 周，把一次周报和一次到货记录整理成前后对照"
          ],
          [
            "表达",
            "我估计 3 天，给 E5 报告补一段“发现和建议”"
          ],
          [
            "定位",
            "我估计 1 天，在概述句里写明目标方向"
          ]
        ]
      }
    ],
    "right": [
      {
        "kind": "note",
        "at": 1,
        "text": "只对必须项和确实想去的岗位认真补",
        "tone": "coral"
      },
      {
        "kind": "note",
        "at": 2,
        "text": "多个岗位都优先的，补起来更划算",
        "tone": "mint"
      }
    ]
  },
  "wrap": {
    "transfer": "对你自己的矩阵和证据清单，做同样的缺口表。"
  }
};

export const slides = buildSlides(DECK);
