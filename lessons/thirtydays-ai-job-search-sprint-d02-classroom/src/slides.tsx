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
    "ask": "下面是原页面的文字和我存的一份。请只列出两份哪里不一样，不要总结，也不要改我的存档。\n每一处都写出依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。",
    "marks": [
      "每一处都写出依据我材料里的哪一句",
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
    "task": "第一条消息里的存档被人动过正文。让匠人 AI 找出它和原页面哪里不一样，你再亲手改回来：写好文件头三行，把被改写的句子换回原句，给三份岗位原文各起一个文件名。",
    "checks": [
      {
        "id": "body",
        "text": "被改写的那句换回了原页面的整句，多出来的总结删掉了"
      },
      {
        "id": "head",
        "text": "文件头三行都有内容：来源、岗位名、存档日期"
      },
      {
        "id": "three",
        "text": "三个文件名用同一个格式，一看就知道是哪个岗位"
      },
      {
        "id": "diff",
        "text": "差异分清了：广告和导航可以删，正文不能动"
      }
    ],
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
