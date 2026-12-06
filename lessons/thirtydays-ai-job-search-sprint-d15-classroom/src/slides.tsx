import { buildSlides, type DeckSpec } from "./blocks";
import { inLang } from "./kit";

/* The lesson's own material (jr-ai-learning ai-job-search-sprint Day 15: ajs-portfolio-onepager). */

const DECK: DeckSpec = {
  check: {
    practiceId: "check-result",
    question: inLang("这个项目没有结果数字，“结果”那一段写什么？", "The project has no result figure. What goes in the “result” part?"),
    options: [
      { label: inLang("效果显著，获得好评", "Remarkable effect, well received"), outcome: "wrong:vague" },
      { label: inLang("一份 3 页的分析报告，含 1 张销量趋势图", "A 3-page analysis report with 1 sales trend chart"), outcome: "correct" },
      { label: inLang("帮公司提升了销量", "Helped the company raise sales"), outcome: "wrong:invent" }
    ],
    rightNote: "写交出的东西，别人能打开看",
    retryNote: "想一想：你手里能打开的，是什么？",
    side: [
      {
        "kind": "doc",
        "label": "E5 课程项目",
        "lines": [
          "做了什么：用公开的零售数据集做销量趋势图，写成 3 页分析报告。",
          "能验证的结果：报告本身。"
        ]
      }
    ]
  },
  "welcome": {
    "title": "一页项目摘要",
    "lead": "简历只有一行写项目，面试官想看的是你怎么做的。一页摘要讲清目标、做法、结果和证据，而且不夸大。",
    "outcome": "一页项目摘要",
    "visual": {
      "kind": "doc",
      "label": "项目摘要：零售销量分析",
      "marks": [
        "没有其他结果数字。",
        "全部由我一个人完成。"
      ],
      "markAt": 0,
      "lines": [
        "目标：用公开的零售数据集，看清销量随时间怎么变化，把结果写成别人能读懂的报告。",
        "做法：整理公开的零售数据集，做出销量趋势图，写成 3 页分析报告。",
        "结果：一份 3 页的分析报告，含 1 张销量趋势图。没有其他结果数字。",
        "证据：3 页报告文件（你自己的文件名或链接）。",
        "我自己做的部分：全部由我一个人完成。",
        "对应的岗位要求：岗位 A 加分项“做过图表或看板”、必须项“书面表达清楚”。依据 E5。"
      ],
      "size": "compact"
    }
  },
  "explain": [
    {
      "eyebrow": "讲解",
      "title": "只选打得开的项目",
      "left": [
        {
          "kind": "list",
          "items": [
            {
              "text": "只选有文件或链接能出示的",
              "note": "不选只有记忆的",
              "at": 0,
              "flag": "good"
            },
            {
              "text": "证据现在就能打开",
              "note": "打不开的换一个",
              "at": 1
            },
            {
              "text": "和目标岗位有关",
              "note": "但不为贴岗位而夸大",
              "at": 2
            }
          ]
        }
      ],
      "right": [
        {
          "kind": "file",
          "tag": "E5",
          "name": "零售销量分析（课程项目）",
          "detail": "3 页分析报告，含 1 张销量趋势图，一个人完成"
        }
      ]
    },
    {
      "eyebrow": "讲解 · 第一步",
      "title": "四段，每段一个问题",
      "left": [
        {
          "kind": "cards",
          "items": [
            {
              "title": "目标",
              "text": "为什么做",
              "tone": "sky"
            },
            {
              "title": "做法",
              "text": "用了什么数据和工具、做了哪几步",
              "tone": "coral"
            },
            {
              "title": "结果",
              "text": "做出了什么；没有数字就写交出的东西",
              "tone": "mint",
              "at": 2
            },
            {
              "title": "证据",
              "text": "文件或链接",
              "tone": "sunshine"
            }
          ]
        },
        {
          "kind": "note",
          "at": 1,
          "text": "每段不超过 3 句；每一句都能在证据文件里看到",
          "tone": "sky"
        }
      ]
    }
  ],
  "demo": {
    "title": "请 AI 找证据文件里没有的句子",
    "ask": "我在做这一步：请 AI 检查：“有没有哪句话在证据文件里找不到？”只贴摘要和证据文件的相关部分。\n请只用我贴出的材料帮我做。做完请告诉我：没有找不到依据的句子；有就改成证据文件里有的说法。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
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
          "摘要",
          "报告里有对应内容吗"
        ],
        "rows": [
          [
            "目标",
            "有"
          ],
          [
            "做法",
            "有"
          ],
          [
            "结果",
            "有"
          ]
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "text": "AI 说找不到：先自己对一遍证据文件",
        "tone": "sky"
      }
    ]
  },
  "practice": {
    "practiceId": "onepager-check",
    "task": "选一个打得开的项目，写目标、做法、结果、证据四段，再加一行“我自己做的部分”。然后把右边这段发给 AI，贴上摘要和证据文件的相关部分。",
    "checks": [
      {
        "id": "open",
        "text": "证据文件或链接现在就能打开"
      },
      {
        "id": "four",
        "text": "四段都写了，每段不超过 3 句"
      },
      {
        "id": "mine",
        "text": "有一行“我自己做的部分”，没把别人的写成自己的"
      },
      {
        "id": "found",
        "text": "没有在证据文件里找不到的句子"
      }
    ],
    "ask": "我在做这一步：请 AI 检查：“有没有哪句话在证据文件里找不到？”只贴摘要和证据文件的相关部分。\n请只用我贴出的材料帮我做。做完请告诉我：没有找不到依据的句子；有就改成证据文件里有的说法。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
    "answer": {
      "kind": "doc",
      "label": "项目摘要：零售销量分析",
      "marks": [
        "没有其他结果数字。",
        "全部由我一个人完成。"
      ],
      "markAt": 0,
      "lines": [
        "目标：用公开的零售数据集，看清销量随时间怎么变化，把结果写成别人能读懂的报告。",
        "做法：整理公开的零售数据集，做出销量趋势图，写成 3 页分析报告。",
        "结果：一份 3 页的分析报告，含 1 张销量趋势图。没有其他结果数字。",
        "证据：3 页报告文件（你自己的文件名或链接）。",
        "我自己做的部分：全部由我一个人完成。",
        "对应的岗位要求：岗位 A 加分项“做过图表或看板”、必须项“书面表达清楚”。依据 E5。"
      ]
    }
  },
  "verify": {
    "eyebrow": "讲解 · 核对",
    "title": "我自己做的部分",
    "left": [
      {
        "kind": "doc",
        "label": "最后一行",
        "lines": [
          "我自己做的部分：全部由我一个人完成。"
        ],
        "marks": [
          "全部由我一个人完成。"
        ],
        "markAt": 1
      }
    ],
    "right": [
      {
        "kind": "vs",
        "at": 0,
        "bad": {
          "label": "混在一起",
          "text": "团队成果写成个人",
          "why": "一问细节就露馅"
        },
        "good": {
          "label": "分开写",
          "text": "我做的写我，团队的写团队",
          "why": "一个人完成就直说"
        }
      }
    ]
  },
  "wrap": {
    "transfer": "用你自己的一个项目，做一页同样的摘要。"
  }
};

export const slides = buildSlides(DECK);
