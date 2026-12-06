import { buildSlides, type DeckSpec } from "./blocks";
import { inLang } from "./kit";

/* The lesson's own material (jr-ai-learning ai-job-search-sprint Day 13: ajs-cover-skeleton). */

const DECK: DeckSpec = {
  check: {
    practiceId: "check-opening",
    question: inLang("哪一句适合做求职信的开头？", "Which sentence works as the opening of the cover letter?"),
    options: [
      { label: inLang("我怀着极大的热情申请贵公司的岗位。", "I am applying to your company with great enthusiasm."), outcome: "wrong:passion" },
      { label: inLang("你们写到要每周把订单和库存数据整理成报表；我每周做的就是销售周报。", "You write that the role turns order and stock data into a weekly report; a weekly sales report is exactly what I do."), outcome: "correct" },
      { label: inLang("在这个数据驱动的时代，每家公司都需要分析师。", "In this data-driven age, every company needs analysts."), outcome: "wrong:generic" }
    ],
    rightNote: "原文里的一件具体事，接你做过的一件事",
    retryNote: "想一想：哪一句换一家公司就不成立了？",
    side: [
      {
        "kind": "doc",
        "label": "禁用开场白",
        "lines": [
          "“我怀着极大的热情”",
          "“我对……充满热情”",
          "“贵公司”",
          "“在当今……”"
        ]
      }
    ]
  },
  "welcome": {
    "title": "求职信骨架",
    "lead": "先搭骨架再写句子。骨架里每个要点都带证据编号，写出来的信才不会变成空话。",
    "outcome": "三段骨架，每个要点带编号",
    "visual": {
      "kind": "doc",
      "label": "求职信骨架（岗位 A）",
      "lines": [
        "第一段 · 岗位原文：“每周把订单和库存的数据整理成报表，帮助仓库和采购同事看清哪里出了问题。”",
        "第一段 · 我做过的：每周把 3 个店铺的订单汇总成销售周报 [E1]",
        "第二段 · 证据一：每周用数据透视表汇总 3 个店铺的订单，发给店长 [E1]",
        "第二段 · 证据二：每月把退货原因分成 5 类写成一页汇总，采购回复过已用于下月订货 [E2]",
        "第三段 · 一个问题：团队现在的周报由谁在看，最想先看清哪类数据？"
      ],
      "size": "compact"
    }
  },
  "explain": [
    {
      "eyebrow": "讲解",
      "title": "三段，每个要点带编号",
      "left": [
        {
          "kind": "cards",
          "items": [
            {
              "title": "第一段",
              "text": "为什么是这个岗位：原文一句 + 你做过的一件事",
              "tone": "sky",
              "at": 0
            },
            {
              "title": "第二段",
              "text": "两条最强证据，各标证据卡编号",
              "tone": "coral",
              "at": 0
            },
            {
              "title": "第三段",
              "text": "下一步：一个具体的问题或请求",
              "tone": "mint",
              "at": 0
            }
          ]
        },
        {
          "kind": "note",
          "at": 2,
          "text": "不把简历的句子原样复制进来",
          "tone": "sunshine"
        }
      ]
    },
    {
      "eyebrow": "讲解 · 第一步",
      "title": "第一段：原文一句，加你一件事",
      "left": [
        {
          "kind": "doc",
          "label": "第一段的两个要点",
          "marks": [
            "每周把订单和库存的数据整理成报表",
            "每周把 3 个店铺的订单汇总成销售周报"
          ],
          "markAt": 1,
          "lines": [
            "岗位原文：“每周把订单和库存的数据整理成报表，帮助仓库和采购同事看清哪里出了问题。”",
            "我做过的：每周把 3 个店铺的订单汇总成销售周报 [E1]"
          ]
        }
      ],
      "right": [
        {
          "kind": "vs",
          "at": 2,
          "bad": {
            "label": "换谁都能用",
            "text": "我对贵公司充满热情",
            "why": "没有指向这个岗位"
          },
          "good": {
            "label": "只属于这个岗位",
            "text": "原文里读到的具体一件事",
            "why": "再接你做过的一件事"
          }
        }
      ]
    }
  ],
  "demo": {
    "title": "请 AI 找换一家也成立的句子",
    "ask": "我在做这一步：对照禁用开场白清单自查：“我怀着极大的热情”“我对……充满热情”“贵公司”“在当今……”开头都不能出现。再请 AI 找出骨架里换一家公司也成立的句子。\n请只用我贴出的材料帮我做。做完请告诉我：每个要点都带证据编号或原文引用。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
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
          "自查",
          "结果"
        ],
        "rows": [
          [
            "禁用开场白",
            "0 条"
          ],
          [
            "换一家公司也成立的句子",
            "0 句"
          ],
          [
            "每个要点带编号或引用",
            "是"
          ]
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "text": "找出来的句子：换成岗位原文里的具体说法",
        "tone": "coral"
      }
    ]
  },
  "practice": {
    "practiceId": "skeleton-check",
    "task": "照三段写要点：第一段原文一句加你一件事，第二段两条证据，第三段一个问题。再把右边这段发给 AI，贴上骨架。",
    "checks": [
      {
        "id": "quote",
        "text": "第一段引用的句子，在岗位原文里找得到"
      },
      {
        "id": "two",
        "text": "第二段两条证据，都能在证据清单里原样找到"
      },
      {
        "id": "ask",
        "text": "第三段是一个具体问题，不是“期待您的回复”"
      },
      {
        "id": "banned",
        "text": "禁用开场白 0 条，换一家公司也成立的句子 0 句"
      }
    ],
    "ask": "我在做这一步：对照禁用开场白清单自查：“我怀着极大的热情”“我对……充满热情”“贵公司”“在当今……”开头都不能出现。再请 AI 找出骨架里换一家公司也成立的句子。\n请只用我贴出的材料帮我做。做完请告诉我：每个要点都带证据编号或原文引用。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
    "answer": {
      "kind": "doc",
      "label": "求职信骨架（岗位 A）",
      "lines": [
        "第一段 · 岗位原文：“每周把订单和库存的数据整理成报表，帮助仓库和采购同事看清哪里出了问题。”",
        "第一段 · 我做过的：每周把 3 个店铺的订单汇总成销售周报 [E1]",
        "第二段 · 证据一：每周用数据透视表汇总 3 个店铺的订单，发给店长 [E1]",
        "第二段 · 证据二：每月把退货原因分成 5 类写成一页汇总，采购回复过已用于下月订货 [E2]",
        "第三段 · 一个问题：团队现在的周报由谁在看，最想先看清哪类数据？"
      ]
    }
  },
  "verify": {
    "eyebrow": "讲解 · 核对",
    "title": "第三段：问一个真想知道的问题",
    "left": [
      {
        "kind": "doc",
        "label": "第二段 · 两条证据",
        "lines": [
          "证据一（工具）：每周用数据透视表汇总 3 个店铺的订单，发给店长 [E1]",
          "证据二（沟通）：每月一页退货汇总，采购回复过已用于下月订货 [E2]"
        ],
        "at": 2
      }
    ],
    "right": [
      {
        "kind": "vs",
        "at": 0,
        "bad": {
          "label": "每封信都能用",
          "text": "期待您的回复",
          "why": "对方读完不知道该答什么"
        },
        "good": {
          "label": "从原文来",
          "text": "团队现在的周报由谁在看，最想先看清哪类数据？",
          "why": "对着岗位 A 的“周报”"
        }
      }
    ]
  },
  "wrap": {
    "transfer": "对你自己的岗位 A，用同样的三段骨架写出要点。"
  }
};

export const slides = buildSlides(DECK);
