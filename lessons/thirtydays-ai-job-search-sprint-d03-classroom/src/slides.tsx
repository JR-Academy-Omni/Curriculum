import { buildSlides, type DeckSpec } from "./blocks";
import { inLang } from "./kit";

/* The lesson's own material (jr-ai-learning ai-job-search-sprint Day 3: ajs-jd-breakdown). */

const DECK: DeckSpec = {
  check: {
    practiceId: "check-inferred",
    question: inLang("“报表要按时、格式固定”这一条，最后一列该写什么？", "For “reports on time, in a fixed format”, what goes in the last column?"),
    options: [
      { label: inLang("原文，因为大家都这么要求", "From the posting, since every job wants it"), outcome: "wrong:as-original" },
      { label: inLang("推断，依据“制作固定格式的周报”", "Inferred, based on “produce a weekly report in a fixed format”"), outcome: "correct" },
      { label: inLang("不用写，一看就懂", "Nothing; it is obvious"), outcome: "wrong:no-source" }
    ],
    rightNote: "推断要标出来，并写清依据",
    retryNote: "想一想：原文里能搜到“按时”这两个字吗？",
    side: [
      {
        "kind": "doc",
        "label": "岗位 A 原文这一句",
        "lines": [
          "每周整理订单、库存数据，制作固定格式的周报。"
        ],
        "marks": [
          "制作固定格式的周报"
        ],
        "markAt": 0
      }
    ]
  },
  "welcome": {
    "title": "拆解岗位要求",
    "lead": "把岗位 A 拆成：做什么、必须会什么、加分是什么、没写出来但在暗示什么。",
    "outcome": "一张带原文引用的拆解表",
    "visual": {
      "kind": "table",
      "size": "compact",
      "head": [
        "类别",
        "要求",
        "原文引用",
        "原文 / 推断"
      ],
      "rows": [
        [
          "职责",
          "每周整理订单、库存数据，做固定格式周报",
          "每周整理订单、库存数据，制作固定格式的周报。",
          "原文"
        ],
        [
          "必须项",
          "熟练使用表格软件，会做数据透视表",
          "熟练使用表格软件，会做数据透视表。",
          "原文"
        ],
        [
          "加分项",
          "基础 SQL",
          "会基础 SQL。",
          "原文"
        ],
        [
          "隐含要求",
          "发现问题后要主动开口",
          "发现异常……并告诉相关同事",
          "推断：不是只做表，还要说出来"
        ]
      ]
    }
  },
  "explain": [
    {
      "eyebrow": "讲解",
      "title": "四类，每条都带原文引用",
      "left": [
        {
          "kind": "cards",
          "items": [
            {
              "title": "职责 · 4 行",
              "text": "抄“你会做什么”下面的每一条",
              "tone": "sky",
              "at": 0
            },
            {
              "title": "必须项 · 5 行",
              "text": "抄“我们需要你”下面的每一条",
              "tone": "coral",
              "at": 0
            },
            {
              "title": "加分项 · 3 行",
              "text": "抄“加分项”下面的每一条",
              "tone": "mint",
              "at": 0
            },
            {
              "title": "隐含要求 · 2 到 3 行",
              "text": "原文没直接写、能从某一句推出来；标“推断”",
              "tone": "sunshine",
              "at": 1
            }
          ]
        },
        {
          "kind": "note",
          "at": 2,
          "text": "SQL：一种从数据库里取数据的语言。今天照原文记下“基础 SQL”就行",
          "tone": "sky"
        }
      ]
    },
    {
      "eyebrow": "讲解 · 第一步",
      "title": "引用放原文整行",
      "split": "wide-right",
      "left": [
        {
          "kind": "doc",
          "label": "岗位 A · 你会做什么",
          "markAt": 1,
          "marks": [
            "每周整理订单、库存数据，制作固定格式的周报。"
          ],
          "lines": [
            "- 每周整理订单、库存数据，制作固定格式的周报。",
            "- 核对数据，发现异常（例如库存对不上）并告诉相关同事。",
            "- 和采购、仓库同事沟通，了解他们需要什么数据。",
            "- 每月做一次汇报，写清楚发现和建议。"
          ]
        }
      ],
      "right": [
        {
          "kind": "table",
          "size": "compact",
          "head": [
            "类别",
            "要求",
            "原文引用"
          ],
          "rows": [
            [
              "职责",
              "每周整理订单、库存数据，做固定格式周报",
              "每周整理订单、库存数据，制作固定格式的周报。"
            ],
            [
              "职责",
              "核对数据，发现异常并告诉同事",
              "核对数据，发现异常（例如库存对不上）并告诉相关同事。"
            ],
            [
              "职责",
              "和采购、仓库同事沟通数据需求",
              "和采购、仓库同事沟通，了解他们需要什么数据。"
            ],
            [
              "职责",
              "每月汇报，写出发现和建议",
              "每月做一次汇报，写清楚发现和建议。"
            ]
          ],
          "rowAt": [
            0,
            0,
            0,
            0
          ],
          "focus": [
            0
          ],
          "focusAt": 1
        },
        {
          "kind": "note",
          "at": 2,
          "text": "拿引用去原文搜：搜不到，就是被改写过",
          "tone": "coral"
        }
      ]
    }
  ],
  "demo": {
    "title": "请 AI 逐行查引用",
    "ask": "这是岗位 A 的原文和我拆好的表。请逐行查：“原文引用”这一栏，在原文里找得到吗？\n每一处都写出依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。",
    "marks": [
      "每一处都写出依据我材料里的哪一句",
      "不要补充，也不要编数字"
    ],
    "result": [
      {
        "kind": "table",
        "at": 2,
        "size": "compact",
        "head": [
          "行",
          "AI 的判断"
        ],
        "rows": [
          [
            "职责 4 行",
            "找得到 · 原文"
          ],
          [
            "必须项 5 行",
            "找得到 · 原文"
          ],
          [
            "加分项 3 行",
            "找得到 · 原文"
          ],
          [
            "隐含要求 2 行",
            "推断 · 依据已写明"
          ]
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "text": "说找不到的：先自己去原文搜，再决定改还是删",
        "tone": "coral"
      }
    ]
  },
  "practice": {
    "practiceId": "breakdown-check",
    "task": "让匠人 AI 把岗位 A 拆成四列表：职责 4 行、必须项 5 行、加分项 3 行，再加 2 到 3 条推断。你挑两行引用，回到原文找一遍，写下核对了哪两行。",
    "checks": [
      {
        "id": "quote",
        "text": "每条引用都是原文整句，没有改写"
      },
      {
        "id": "column",
        "text": "类别和原文栏目一致，加分项没写成必须项"
      },
      {
        "id": "infer",
        "text": "每条推断都指到原文一句，并标了“推断”"
      },
      {
        "id": "found",
        "text": "你自己挑了两行引用回原文找过，并写下是哪两行"
      }
    ],
    "answer": {
      "kind": "table",
      "size": "compact",
      "head": [
        "类别",
        "要求",
        "原文引用",
        "原文 / 推断"
      ],
      "rows": [
        [
          "职责",
          "每周整理订单、库存数据，做固定格式周报",
          "每周整理订单、库存数据，制作固定格式的周报。",
          "原文"
        ],
        [
          "职责",
          "核对数据，发现异常并告诉同事",
          "核对数据，发现异常（例如库存对不上）并告诉相关同事。",
          "原文"
        ],
        [
          "职责",
          "和采购、仓库同事沟通数据需求",
          "和采购、仓库同事沟通，了解他们需要什么数据。",
          "原文"
        ],
        [
          "职责",
          "每月汇报，写出发现和建议",
          "每月做一次汇报，写清楚发现和建议。",
          "原文"
        ],
        [
          "隐含要求",
          "报表要按时、格式固定",
          "制作固定格式的周报",
          "推断：每周都要交，格式不能乱"
        ],
        [
          "隐含要求",
          "发现问题后要主动开口",
          "发现异常……并告诉相关同事",
          "推断：不是只做表，还要说出来"
        ]
      ]
    }
  },
  "verify": {
    "eyebrow": "讲解 · 核对",
    "title": "推断要有依据",
    "left": [
      {
        "kind": "table",
        "size": "compact",
        "head": [
          "要求",
          "依据"
        ],
        "rows": [
          [
            "报表要按时、格式固定",
            "制作固定格式的周报（推断：每周都要交，格式不能乱）"
          ],
          [
            "发现问题后要主动开口",
            "发现异常……并告诉相关同事（推断：不是只做表，还要说出来）"
          ]
        ]
      }
    ],
    "right": [
      {
        "kind": "vs",
        "at": 0,
        "bad": {
          "label": "删掉",
          "text": "需要抗压",
          "why": "指不到原文任何一句"
        },
        "good": {
          "label": "留下",
          "text": "发现问题后要主动开口",
          "why": "依据：发现异常……并告诉相关同事"
        }
      }
    ]
  },
  "wrap": {
    "transfer": "对岗位 B 或你自己的一个岗位，用同样的四列表拆一遍。"
  }
};

export const slides = buildSlides(DECK);
