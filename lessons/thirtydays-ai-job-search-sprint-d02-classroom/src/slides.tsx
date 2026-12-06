import { buildSlides, type DeckSpec } from "./blocks";
import { inLang } from "./kit";

/* The lesson's own material (jr-ai-learning ai-job-search-sprint Day 2: ajs-jd-archive). */

const DECK: DeckSpec = {
  check: {
    practiceId: "check-typo",
    question: inLang("岗位原文里有一个错别字，存档时你该怎么办？", "The posting has a typo. What do you do when you save your copy?"),
    options: [
      { label: inLang("顺手改正，免得以后难看", "Fix it so it looks right"), outcome: "wrong:fix-typo" },
      { label: inLang("照抄，不纠正", "Copy it as it is, without correcting"), outcome: "correct" },
      { label: inLang("让 AI 总结一下，存总结", "Have the AI summarise it and save the summary"), outcome: "wrong:summary" }
    ],
    rightNote: "存档里的字和页面一样",
    retryNote: "想一想：存档是为了以后和原页面对得上",
    side: [
      {
        "kind": "doc",
        "label": "存档的规矩",
        "lines": [
          "只存原文，一字不改，包括标点。",
          "有错字的地方照抄，不要纠正。"
        ]
      }
    ]
  },
  "welcome": {
    "title": "存档岗位原文",
    "lead": "招聘页面随时会改或下架。把原文存成自己的文件，后面每一次引用都回到它。",
    "outcome": "3 个带来源和日期的原文文件",
    "visual": {
      "kind": "doc",
      "label": "posting-a.txt",
      "markAt": 0,
      "marks": [
        "来源：课程材料 posting-a-zh.txt",
        "岗位名：运营分析师",
        "存档日期：2026-12-04"
      ],
      "lines": [
        "来源：课程材料 posting-a-zh.txt",
        "岗位名：运营分析师",
        "存档日期：2026-12-04",
        "运营分析师",
        "蓝岸仓储 · 全职 · 办公室与远程结合",
        "（以下原文照录，一字不改）"
      ]
    }
  },
  "explain": [
    {
      "eyebrow": "讲解",
      "title": "为什么要存原文",
      "split": "wide-left",
      "left": [
        {
          "kind": "file",
          "at": 1,
          "tag": "A",
          "name": "posting-a.txt",
          "detail": "运营分析师 · 蓝岸仓储"
        },
        {
          "kind": "file",
          "at": 1,
          "tag": "B",
          "name": "posting-b.txt",
          "detail": "商业分析助理 · 海湾零售集团"
        },
        {
          "kind": "file",
          "at": 1,
          "tag": "C",
          "name": "posting-c.txt",
          "detail": "供应链数据专员 · 晨光配送"
        }
      ],
      "right": [
        {
          "kind": "note",
          "at": 0,
          "text": "后面每一句简历改动，都回到这里找依据",
          "tone": "sky"
        },
        {
          "kind": "note",
          "at": 2,
          "text": "存档只存原文；总结另放一个文件，标明是总结",
          "tone": "coral"
        }
      ]
    },
    {
      "eyebrow": "讲解 · 第一步",
      "title": "文件头三行，后面原文照录",
      "left": [
        {
          "kind": "doc",
          "label": "posting-a.txt",
          "markAt": 2,
          "marks": [
            "来源：课程材料 posting-a-zh.txt",
            "岗位名：运营分析师",
            "存档日期：2026-12-04"
          ],
          "lines": [
            "来源：课程材料 posting-a-zh.txt",
            "岗位名：运营分析师",
            "存档日期：2026-12-04",
            "运营分析师",
            "蓝岸仓储 · 全职 · 办公室与远程结合",
            "（以下原文照录，一字不改）"
          ]
        }
      ],
      "right": [
        {
          "kind": "list",
          "items": [
            {
              "text": "只留岗位正文",
              "note": "删掉广告、导航和“相关岗位”",
              "at": 0
            },
            {
              "text": "正文一个字都不改",
              "note": "包括标点",
              "at": 1
            },
            {
              "text": "开头三行：来源、岗位名、存档日期",
              "note": "日期写你复制的那一天",
              "at": 2
            }
          ]
        }
      ]
    }
  ],
  "demo": {
    "title": "请 AI 只找不同",
    "ask": "我在做这一步：把原页面文字和你的存档一起贴给 AI，让它只列出两份不一样的地方，不要总结。\n请只用我贴出的材料帮我做。做完请告诉我：差异为 0，或者只有广告、导航这类你有意去掉的内容。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
    "marks": [
      "每一处改动都写出它依据我材料里的哪一句",
      "不要补充，也不要编数字"
    ],
    "result": [
      {
        "kind": "table",
        "at": 2,
        "head": [
          "两份的差异",
          "怎么处理"
        ],
        "rows": [
          [
            "广告、导航、“相关岗位”",
            "是你有意删的，保留现状"
          ],
          [
            "正文被改动的地方：0",
            "存档可以用了"
          ]
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "text": "有正文被改动：回原页面，重新复制那一段",
        "tone": "coral"
      }
    ]
  },
  "practice": {
    "practiceId": "archive-check",
    "task": "三份原文各存一个文件，开头写好三行。再把右边这段发给 AI，贴上原页面文字和你的存档。",
    "checks": [
      {
        "id": "body",
        "text": "正文和原页面逐段对得上，没有改写，没有总结"
      },
      {
        "id": "head",
        "text": "开头三行都有内容，日期是你存档的那一天"
      },
      {
        "id": "three",
        "text": "一共 3 个文件，文件头格式一样"
      },
      {
        "id": "diff",
        "text": "差异为 0，或只有你有意删掉的广告、导航"
      }
    ],
    "ask": "我在做这一步：把原页面文字和你的存档一起贴给 AI，让它只列出两份不一样的地方，不要总结。\n请只用我贴出的材料帮我做。做完请告诉我：差异为 0，或者只有广告、导航这类你有意去掉的内容。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
    "answer": {
      "kind": "doc",
      "label": "posting-a.txt",
      "markAt": 0,
      "marks": [
        "来源：课程材料 posting-a-zh.txt",
        "岗位名：运营分析师",
        "存档日期：2026-12-04"
      ],
      "lines": [
        "来源：课程材料 posting-a-zh.txt",
        "岗位名：运营分析师",
        "存档日期：2026-12-04",
        "运营分析师",
        "蓝岸仓储 · 全职 · 办公室与远程结合",
        "（以下原文照录，一字不改）"
      ]
    }
  },
  "verify": {
    "eyebrow": "讲解 · 核对",
    "title": "最快的核对：数一数条数",
    "left": [
      {
        "kind": "table",
        "at": 0,
        "head": [
          "岗位 A 的栏目",
          "原文条数",
          "存档条数"
        ],
        "nowrap": true,
        "rows": [
          [
            "你会做什么",
            "4",
            "4"
          ],
          [
            "我们需要你",
            "5",
            "5"
          ],
          [
            "加分项",
            "3",
            "3"
          ]
        ]
      }
    ],
    "right": [
      {
        "kind": "vs",
        "at": 1,
        "bad": {
          "label": "没法引用",
          "text": "只存了网页截图",
          "why": "后面复制不了，也引用不了"
        },
        "good": {
          "label": "可以引用",
          "text": "截图里的文字抄成文本",
          "why": "截图可以另存，引用只用文本文件"
        }
      }
    ]
  },
  "wrap": {
    "transfer": "拿你自己的三个岗位，各存一份带来源和日期的文本。"
  }
};

export const slides = buildSlides(DECK);
