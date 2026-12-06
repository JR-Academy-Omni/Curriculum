import { buildSlides, type DeckSpec } from "./blocks";
import { inLang } from "./kit";

/* The lesson's own material (jr-ai-learning ai-job-search-sprint Day 19: ajs-followup). */

const DECK: DeckSpec = {
  check: {
    practiceId: "check-question",
    question: inLang("哪一句适合放进跟进邮件？", "Which sentence belongs in the follow-up email?"),
    options: [
      { label: inLang("请尽快回复我。", "Please reply to me as soon as possible."), outcome: "wrong:rush" },
      { label: inLang("团队现在的周报格式是固定的吗？", "Is the team's weekly report format fixed at the moment?"), outcome: "correct" },
      { label: inLang("为什么还没有消息？", "Why haven't I heard anything yet?"), outcome: "wrong:why" }
    ],
    rightNote: "问一个对方好回答的具体问题",
    retryNote: "想一想：哪一句让对方有话可答，又不催？",
    side: [
      {
        "kind": "note",
        "text": "不问“录用了吗”，问一个好回答的",
        "tone": "sky"
      }
    ]
  },
  "welcome": {
    "title": "跟进邮件草稿",
    "lead": "投递以后，一封不催促、有内容的跟进，比一句“请问有消息吗”有用得多。",
    "outcome": "一封跟进邮件草稿，写明多久后发",
    "visual": {
      "kind": "doc",
      "label": "跟进邮件草稿（岗位 A，不发送）",
      "size": "compact",
      "marks": [
        "补充一点信息",
        "想请教一个问题"
      ],
      "markAt": 0,
      "lines": [
        "发送时间点（由我决定）：投递后约 7 天；岗位原文没有写回复时间。",
        "标题：关于运营分析师岗位的申请（林舟）",
        "你好，我在〈投递日期〉申请了运营分析师岗位。补充一点信息：我每周用数据透视表把 3 个线上店铺的订单汇总成销售周报，发给店长。",
        "想请教一个问题：团队现在的周报格式是固定的吗？如果方便，我可以按你们的格式写一页说明。",
        "谢谢。林舟",
        "（草稿，没有发送。是否发送、什么时候发，由我自己决定。）"
      ]
    }
  },
  "explain": [
    {
      "eyebrow": "讲解",
      "title": "先定时间点",
      "left": [
        {
          "kind": "table",
          "head": [
            "岗位",
            "状态",
            "下一步"
          ],
          "rows": [
            [
              "运营分析师",
              "已投递",
              "投递后约 7 天，发跟进邮件草稿（由我决定）"
            ]
          ]
        }
      ],
      "right": [
        {
          "kind": "note",
          "at": 1,
          "text": "原文写了回复时间，就按原文，别提前",
          "tone": "coral"
        },
        {
          "kind": "note",
          "at": 2,
          "text": "时间点是你的计划，不是对方的承诺",
          "tone": "sky"
        }
      ]
    },
    {
      "eyebrow": "讲解 · 第一步",
      "title": "三部分：说明、补充、问题",
      "left": [
        {
          "kind": "cards",
          "items": [
            {
              "title": "说明",
              "text": "一行：投的是哪个岗位",
              "tone": "sky"
            },
            {
              "title": "补充",
              "text": "一两句对方还没看到的信息，来自证据卡",
              "tone": "coral",
              "at": 1
            },
            {
              "title": "问题",
              "text": "一个好回答的具体问题",
              "tone": "mint",
              "at": 2
            }
          ]
        }
      ]
    }
  ],
  "demo": {
    "title": "请 AI 只找催促的句子",
    "ask": "我在做这一步：请 AI 只做一件事：指出哪句话读起来像在催促，或要求对方立刻回复。把草稿保存成文件，是否发送由你决定。\n请只用我贴出的材料帮我做。做完请告诉我：草稿里没有催促的句子。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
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
            "读起来像催促的句子",
            "0 句"
          ],
          [
            "说明、补充、问题",
            "三部分都有"
          ],
          [
            "长度",
            "五六句"
          ]
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "text": "不要把草稿交给 AI 去发送",
        "tone": "coral"
      }
    ]
  },
  "practice": {
    "practiceId": "followup-check",
    "task": "在追踪表里写发送时间点，再写三部分的邮件草稿。然后把右边这段发给 AI，贴上草稿。",
    "checks": [
      {
        "id": "time",
        "text": "追踪表里有一个具体的时间点"
      },
      {
        "id": "three",
        "text": "邮件有说明、补充、问题三部分"
      },
      {
        "id": "card",
        "text": "补充的信息能回到一张证据卡"
      },
      {
        "id": "rush",
        "text": "没有“尽快”“催”“为什么还没有”这类话"
      }
    ],
    "ask": "我在做这一步：请 AI 只做一件事：指出哪句话读起来像在催促，或要求对方立刻回复。把草稿保存成文件，是否发送由你决定。\n请只用我贴出的材料帮我做。做完请告诉我：草稿里没有催促的句子。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
    "answer": {
      "kind": "doc",
      "label": "跟进邮件草稿（岗位 A，不发送）",
      "size": "compact",
      "marks": [
        "补充一点信息",
        "想请教一个问题"
      ],
      "markAt": 0,
      "lines": [
        "发送时间点（由我决定）：投递后约 7 天；岗位原文没有写回复时间。",
        "标题：关于运营分析师岗位的申请（林舟）",
        "你好，我在〈投递日期〉申请了运营分析师岗位。补充一点信息：我每周用数据透视表把 3 个线上店铺的订单汇总成销售周报，发给店长。",
        "想请教一个问题：团队现在的周报格式是固定的吗？如果方便，我可以按你们的格式写一页说明。",
        "谢谢。林舟",
        "（草稿，没有发送。是否发送、什么时候发，由我自己决定。）"
      ]
    }
  },
  "verify": {
    "eyebrow": "讲解 · 核对",
    "title": "对方读完，知道你想要什么",
    "left": [
      {
        "kind": "doc",
        "label": "正文",
        "lines": [
          "你好，我在〈投递日期〉申请了运营分析师岗位。补充一点信息：我每周用数据透视表把 3 个线上店铺的订单汇总成销售周报，发给店长。",
          "想请教一个问题：团队现在的周报格式是固定的吗？如果方便，我可以按你们的格式写一页说明。"
        ],
        "marks": [
          "可以按你们的格式写一页说明"
        ],
        "markAt": 0
      }
    ],
    "right": [
      {
        "kind": "vs",
        "at": 1,
        "bad": {
          "label": "又一份简历",
          "text": "把整份简历再写一遍",
          "why": "对方不知道该回什么"
        },
        "good": {
          "label": "有话可答",
          "text": "只补一条新信息",
          "why": "其余留给附件里的简历"
        }
      }
    ]
  },
  "wrap": {
    "transfer": "为你自己追踪表里的一个岗位，写同样的跟进邮件草稿。"
  }
};

export const slides = buildSlides(DECK);
