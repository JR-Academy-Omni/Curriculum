import { buildSlides, type DeckSpec } from "./blocks";
import { inLang } from "./kit";

/* The lesson's own material (jr-ai-learning ai-job-search-sprint Day 11: ajs-resume-b). */

const DECK: DeckSpec = {
  check: {
    practiceId: "check-automation",
    question: inLang("岗位 B 优先考虑“报表自动化”，你没有证据。怎么办？", "Posting B prefers “report automation”, and you have no evidence of it. What do you do?"),
    options: [
      { label: inLang("写一句“熟悉报表自动化”", "Add “familiar with report automation”"), outcome: "wrong:invent" },
      { label: inLang("不写，记进缺口清单", "Leave it out and put it on the gap list"), outcome: "correct" },
      { label: inLang("整份简历重写，往自动化靠", "Rewrite the whole résumé to lean towards automation"), outcome: "wrong:rewrite" }
    ],
    rightNote: "没证据的要求不写，进缺口清单",
    retryNote: "想一想：证据清单里有报表自动化吗？",
    side: [
      {
        "kind": "doc",
        "label": "岗位 B · 优先考虑",
        "lines": [
          "- 会 SQL。",
          "- 做过报表自动化。",
          "- 有零售行业经验。"
        ],
        "marks": [
          "做过报表自动化。"
        ],
        "markAt": 0
      }
    ]
  },
  "welcome": {
    "title": "岗位 B 改版",
    "lead": "第二份改版在第一份的底子上改，不是重写。两版口径一致，面试官对比时才不会发现冲突。",
    "outcome": "岗位 B 的简历，加一页差异说明",
    "visual": {
      "kind": "doc",
      "label": "和岗位 A 版的差异说明",
      "lines": [
        "1. 概述句改为“……并为采购写月度退货汇总的运营专员”。因为岗位 B 职责是“每月整理销售和退货数据”。依据 E1、E2。",
        "2. 退货汇总（E2）提到第一条。因为岗位 B 的重点是月度退货分析。",
        "3. 其余三条顺序后移，文字不变；日期、数字、公司名一字不差。"
      ],
      "size": "compact"
    }
  },
  "explain": [
    {
      "eyebrow": "讲解",
      "title": "在 A 的底子上改，不是重写",
      "left": [
        {
          "kind": "cards",
          "items": [
            {
              "title": "复制 A 版",
              "text": "改名叫 B 版，在它上面改",
              "tone": "sky",
              "at": 0
            },
            {
              "title": "只改两类",
              "text": "概述句、工作经历的顺序",
              "tone": "coral",
              "at": 1
            },
            {
              "title": "事实不动",
              "text": "日期、数字、公司名一字不差",
              "tone": "mint",
              "at": 2
            }
          ]
        }
      ]
    },
    {
      "eyebrow": "讲解 · 第一步",
      "title": "圈出 B 不一样的地方",
      "left": [
        {
          "kind": "doc",
          "label": "岗位 B · 你会做什么",
          "markAt": 0,
          "marks": [
            "每月整理销售和退货数据",
            "简短的说明"
          ],
          "lines": [
            "- 每月整理销售和退货数据，协助做月度分析。",
            "- 整理供应商提供的数据，核对是否完整。",
            "- 为每月的分析写一段简短的说明。",
            "- 向不同部门的同事了解他们需要什么数据。"
          ]
        }
      ],
      "right": [
        {
          "kind": "list",
          "items": [
            {
              "text": "概述句写上“月度退货汇总”",
              "note": "依据 E1、E2",
              "at": 1
            },
            {
              "text": "退货汇总（E2）提到第一条",
              "note": "A 版里排第三",
              "at": 1
            },
            {
              "text": "其余三条后移，文字不动",
              "note": "改的地方少于一半",
              "at": 2,
              "flag": "good"
            }
          ]
        }
      ]
    }
  ],
  "demo": {
    "title": "请 AI 只找事实冲突",
    "ask": "我在做这一步：请 AI 对比 A 版和 B 版，只回答一件事：“两版有没有事实冲突（日期、数字、职责）？”\n请只用我贴出的材料帮我做。做完请告诉我：没有冲突；有就改一处，保持两版一致。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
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
          "事实",
          "A 版",
          "B 版"
        ],
        "rows": [
          [
            "起始日期",
            "2021.03 至今",
            "2021.03 至今"
          ],
          [
            "店铺数",
            "3 个",
            "3 个"
          ],
          [
            "退货分类",
            "5 类",
            "5 类"
          ],
          [
            "公司",
            "云杉家居",
            "云杉家居"
          ]
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "text": "有冲突：回证据卡确认，不让 AI 来定",
        "tone": "coral"
      }
    ]
  },
  "practice": {
    "practiceId": "resume-b-check",
    "task": "复制 A 版，圈出岗位 B 不同的 2 到 3 条要求，只改概述句和顺序，写差异说明。再把右边这段发给 AI，贴上两个版本。",
    "checks": [
      {
        "id": "circled",
        "text": "圈出的 B 要求，都能在岗位 B 原文里找到整行"
      },
      {
        "id": "fewer",
        "text": "改动少于一半，每处都回到证据卡，没加新事实"
      },
      {
        "id": "note",
        "text": "差异说明每条写了“改了什么、因为什么”"
      },
      {
        "id": "conflict",
        "text": "两版没有日期、数字、职责上的冲突"
      }
    ],
    "ask": "我在做这一步：请 AI 对比 A 版和 B 版，只回答一件事：“两版有没有事实冲突（日期、数字、职责）？”\n请只用我贴出的材料帮我做。做完请告诉我：没有冲突；有就改一处，保持两版一致。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
    "answer": {
      "kind": "doc",
      "label": "和岗位 A 版的差异说明",
      "lines": [
        "1. 概述句改为“……并为采购写月度退货汇总的运营专员”。因为岗位 B 职责是“每月整理销售和退货数据”。依据 E1、E2。",
        "2. 退货汇总（E2）提到第一条。因为岗位 B 的重点是月度退货分析。",
        "3. 其余三条顺序后移，文字不变；日期、数字、公司名一字不差。"
      ]
    }
  },
  "verify": {
    "eyebrow": "讲解 · 核对",
    "title": "差异说明，写给将来的你",
    "left": [
      {
        "kind": "doc",
        "label": "和岗位 A 版的差异说明",
        "lines": [
          "1. 概述句改为“……并为采购写月度退货汇总的运营专员”。因为岗位 B 职责是“每月整理销售和退货数据”。依据 E1、E2。",
          "2. 退货汇总（E2）提到第一条。因为岗位 B 的重点是月度退货分析。",
          "3. 其余三条顺序后移，文字不变；日期、数字、公司名一字不差。"
        ]
      }
    ],
    "right": [
      {
        "kind": "vs",
        "at": 0,
        "bad": {
          "label": "没用",
          "text": "针对 B 优化",
          "why": "一个月后你也想不起改了哪"
        },
        "good": {
          "label": "有用",
          "text": "把退货汇总提到第一条",
          "why": "因为岗位 B 职责是每月整理销售和退货数据"
        }
      }
    ]
  },
  "wrap": {
    "transfer": "对你自己的岗位 B 做同样的改版，并写出差异说明。"
  }
};

export const slides = buildSlides(DECK);
