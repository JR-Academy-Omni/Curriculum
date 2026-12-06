import { buildSlides, type DeckSpec } from "./blocks";
import { inLang } from "./kit";

/* The lesson's own material (jr-ai-learning ai-job-search-sprint Day 26: ajs-feedback-summary). */

const DECK: DeckSpec = {
  check: {
    practiceId: "check-no-reply",
    question: inLang("岗位 A 投出去十几天了，没有回复。事实栏怎么写？", "You applied to posting A over ten days ago with no reply. What goes in the facts column?"),
    options: [
      { label: inLang("被拒了", "Rejected"), outcome: "wrong:rejected" },
      { label: inLang("对方觉得我经验不够", "They think I lack experience"), outcome: "wrong:invent" },
      { label: inLang("暂无回复，距投递 N 天", "No reply yet, N days since applying"), outcome: "correct" }
    ],
    rightNote: "只记发生了什么",
    retryNote: "想一想：真正发生了什么？",
    side: [
      {
        "kind": "note",
        "text": "对方实际写了的，才是反馈；没写就没有",
        "tone": "coral"
      }
    ]
  },
  "welcome": {
    "title": "汇总一轮反馈",
    "lead": "这一天只记事实：投了什么、收到什么回复、没收到什么。没有回复也是一种事实。",
    "outcome": "更新后的追踪表，加一页事实汇总",
    "visual": {
      "kind": "doc",
      "label": "一轮反馈汇总 · 事实",
      "marks": [
        "暂无，距投递 〈N〉 天"
      ],
      "markAt": 0,
      "lines": [
        "岗位 A（运营分析师，V-A1）：已投递，投递日期：〈你投递的那天〉。回复：暂无，距投递 〈N〉 天。",
        "岗位 B（商业分析助理，V-B1）：准备中，尚未投递。",
        "岗位 C（供应链数据专员，V-C1）：准备中，尚未投递。"
      ]
    }
  },
  "explain": [
    {
      "eyebrow": "讲解",
      "title": "先更新追踪表",
      "left": [
        {
          "kind": "table",
          "head": [
            "岗位",
            "简历版本",
            "投递日期",
            "状态"
          ],
          "rows": [
            [
              "运营分析师",
              "V-A1",
              "你投递的那天",
              "已投递"
            ],
            [
              "商业分析助理",
              "V-B1",
              "",
              "准备中"
            ],
            [
              "供应链数据专员",
              "V-C1",
              "",
              "准备中"
            ]
          ]
        }
      ],
      "right": [
        {
          "kind": "note",
          "at": 1,
          "text": "状态和邮箱里的实际情况一致",
          "tone": "sky"
        },
        {
          "kind": "note",
          "at": 2,
          "text": "没投的行保持“准备中”，日期留空",
          "tone": "sunshine"
        }
      ]
    },
    {
      "eyebrow": "讲解 · 第一步",
      "title": "事实一栏，想法一栏",
      "left": [
        {
          "kind": "doc",
          "label": "一轮反馈汇总 · 事实",
          "marks": [
            "暂无，距投递 〈N〉 天"
          ],
          "markAt": 0,
          "lines": [
            "岗位 A（运营分析师，V-A1）：已投递，投递日期：〈你投递的那天〉。回复：暂无，距投递 〈N〉 天。",
            "岗位 B（商业分析助理，V-B1）：准备中，尚未投递。",
            "岗位 C（供应链数据专员，V-C1）：准备中，尚未投递。"
          ],
          "size": "compact"
        }
      ],
      "right": [
        {
          "kind": "doc",
          "label": "我的想法（标明依据）",
          "lines": [
            "岗位 B、C 还没投：依据是追踪表里状态为“准备中”。我想先把 A 的反馈看完再决定要不要投 B。"
          ],
          "marks": [
            "依据是追踪表里状态为“准备中”"
          ],
          "markAt": 0,
          "at": 2
        }
      ]
    }
  ],
  "demo": {
    "title": "请 AI 找把推测写成事实的句子",
    "ask": "我在做这一步：请 AI 检查：“有没有哪句话把推测写成了事实，或者把没有回复写成了被拒绝？”只贴汇总页。\n请只用我贴出的材料帮我做。做完请告诉我：你改掉了这类句子。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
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
          "检查",
          "结果"
        ],
        "rows": [
          [
            "推测写成事实的句子",
            "0 句"
          ],
          [
            "没回复写成被拒的句子",
            "0 句"
          ],
          [
            "每个岗位一段",
            "3 段"
          ]
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "text": "没有回复不等于被拒，也不等于材料有问题",
        "tone": "mint"
      }
    ]
  },
  "practice": {
    "practiceId": "feedback-check",
    "task": "逐行更新追踪表，再给每个岗位写一段事实，想法另放一栏并标明依据。然后把右边这段发给 AI，贴上汇总页。",
    "checks": [
      {
        "id": "table",
        "text": "追踪表状态和日期最新，和邮箱一致"
      },
      {
        "id": "every",
        "text": "每个岗位都有一段，包括没回复的"
      },
      {
        "id": "facts",
        "text": "事实栏里没有“可能”“大概”"
      },
      {
        "id": "basis",
        "text": "想法栏每条都标明依据哪条事实"
      }
    ],
    "ask": "我在做这一步：请 AI 检查：“有没有哪句话把推测写成了事实，或者把没有回复写成了被拒绝？”只贴汇总页。\n请只用我贴出的材料帮我做。做完请告诉我：你改掉了这类句子。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
    "answer": {
      "kind": "doc",
      "label": "一轮反馈汇总 · 事实",
      "marks": [
        "暂无，距投递 〈N〉 天"
      ],
      "markAt": 0,
      "lines": [
        "岗位 A（运营分析师，V-A1）：已投递，投递日期：〈你投递的那天〉。回复：暂无，距投递 〈N〉 天。",
        "岗位 B（商业分析助理，V-B1）：准备中，尚未投递。",
        "岗位 C（供应链数据专员，V-C1）：准备中，尚未投递。"
      ]
    }
  },
  "verify": {
    "eyebrow": "讲解 · 核对",
    "title": "事实栏，用名词和日期",
    "left": [
      {
        "kind": "vs",
        "bad": {
          "label": "形容词",
          "text": "看起来被拒了",
          "why": "是猜测，不是事实"
        },
        "good": {
          "label": "名词和日期",
          "text": "暂无回复，距投递 N 天",
          "why": "谁看都一样"
        }
      }
    ],
    "right": [
      {
        "kind": "list",
        "at": 2,
        "items": [
          {
            "text": "岗位 B：准备中，尚未投递",
            "flag": "good"
          },
          {
            "text": "岗位 C：准备中，尚未投递",
            "flag": "good"
          }
        ]
      },
      {
        "kind": "note",
        "at": 1,
        "text": "先在邮箱里搜岗位名或公司名",
        "tone": "sky"
      }
    ]
  },
  "wrap": {
    "transfer": "更新你自己的追踪表，写一页事实汇总。"
  }
};

export const slides = buildSlides(DECK);
