import { buildSlides, type DeckSpec } from "./blocks";
import { inLang } from "./kit";

/* The lesson's own material (jr-ai-learning ai-job-search-sprint Day 25: ajs-work-rights-salary). */

const DECK: DeckSpec = {
  check: {
    practiceId: "check-forum",
    question: inLang("群里有人说“某种签证肯定能做这份工作”。备忘里怎么写？", "Someone in a chat group says a certain visa “definitely allows this job”. What goes in the memo?"),
    options: [
      { label: inLang("照写，群里很多人都这么说", "Write it down; lots of people in the group say so"), outcome: "wrong:forum" },
      { label: inLang("不写群里的说法；官方查不到就写“请向官方确认”", "Leave out the chat claim; if the official site doesn't say, write “please confirm with the official source”"), outcome: "correct" },
      { label: inLang("自己推断一下，写个大概", "Infer it yourself and write a rough answer"), outcome: "wrong:guess" }
    ],
    rightNote: "只写官方来源的内容",
    retryNote: "想一想：备忘里的结论只能来自哪里？",
    side: [
      {
        "kind": "note",
        "text": "不使用论坛、群聊或二手文章的说法",
        "tone": "coral"
      }
    ]
  },
  "welcome": {
    "title": "工作权利与薪资备忘",
    "lead": "岗位原文写了“有合法的工作权利”，这是你能不能申请的前提，简历改不了。只用官方来源查。",
    "outcome": "一页备忘：官方来源、查阅日期、薪资问法",
    "visual": {
      "kind": "table",
      "size": "compact",
      "head": [
        "岗位原文的句子",
        "我查到的结论",
        "官方来源链接",
        "查阅日期"
      ],
      "rows": [
        [
          "有合法的工作权利。",
          "原文没有说明具体指哪种身份，我不替招聘方猜。",
          "你所在国家或地区政府官网的说明页",
          "你查阅的那一天"
        ],
        [
          "（原文没有其他相关句子）",
          "请向官方确认：我自己的身份是否符合这一条。",
          "同上",
          "同上"
        ]
      ]
    }
  },
  "explain": [
    {
      "eyebrow": "讲解",
      "title": "先抄原文，不替招聘方猜",
      "left": [
        {
          "kind": "doc",
          "label": "岗位 A · 我们需要你",
          "lines": [
            "- 至少 1 年整理和分析业务数据的经验。",
            "- 熟练使用表格软件，会做数据透视表。",
            "- 书面表达清楚，能把发现写成别人看得懂的短文。",
            "- 细心，会核对数据。",
            "- 有合法的工作权利。"
          ],
          "marks": [
            "有合法的工作权利。"
          ],
          "markAt": 1
        }
      ],
      "right": [
        {
          "kind": "note",
          "at": 2,
          "text": "原文没写的细节，不替招聘方猜",
          "tone": "coral"
        }
      ]
    },
    {
      "eyebrow": "讲解 · 第一步",
      "title": "只用官方来源",
      "left": [
        {
          "kind": "table",
          "head": [
            "岗位原文的句子",
            "我查到的结论",
            "官方来源链接",
            "查阅日期"
          ],
          "rows": [
            [
              "有合法的工作权利。",
              "原文没有说明具体指哪种身份，我不替招聘方猜。",
              "你所在国家或地区政府官网的说明页",
              "你查阅的那一天"
            ],
            [
              "（原文没有其他相关句子）",
              "请向官方确认：我自己的身份是否符合这一条。",
              "同上",
              "同上"
            ]
          ],
          "focus": [
            1
          ],
          "focusAt": 2
        }
      ]
    }
  ],
  "demo": {
    "title": "请 AI 找没有官方来源的结论",
    "ask": "我在做这一步：请 AI 帮你检查：“备忘里有没有哪条结论没有官方来源，或来源不是官方网站？”只贴备忘，不贴个人身份信息。\n请只用我贴出的材料帮我做。做完请告诉我：没有来源的结论已改为“请向官方确认”。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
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
            "没有官方来源的结论",
            "已改为“请向官方确认”"
          ],
          [
            "来源不是官方网站的",
            "0 条"
          ],
          [
            "薪资数字",
            "无，只有问法"
          ]
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "text": "这是学习笔记，不是法律或移民建议",
        "tone": "sunshine"
      }
    ]
  },
  "practice": {
    "practiceId": "rights-check",
    "task": "抄下原文相关句子，去政府官网查，每条写链接和查阅日期，再写一句薪资问法。然后把右边这段发给 AI，贴上备忘，不贴个人身份信息。",
    "checks": [
      {
        "id": "quote",
        "text": "原文相关句子都是整句抄的"
      },
      {
        "id": "link",
        "text": "每条结论都有官方链接和查阅日期"
      },
      {
        "id": "salary",
        "text": "薪资只有问法，没有你估的数字"
      },
      {
        "id": "confirm",
        "text": "没有官方来源的结论已改为“请向官方确认”"
      }
    ],
    "ask": "我在做这一步：请 AI 帮你检查：“备忘里有没有哪条结论没有官方来源，或来源不是官方网站？”只贴备忘，不贴个人身份信息。\n请只用我贴出的材料帮我做。做完请告诉我：没有来源的结论已改为“请向官方确认”。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
    "answer": {
      "kind": "table",
      "size": "compact",
      "head": [
        "岗位原文的句子",
        "我查到的结论",
        "官方来源链接",
        "查阅日期"
      ],
      "rows": [
        [
          "有合法的工作权利。",
          "原文没有说明具体指哪种身份，我不替招聘方猜。",
          "你所在国家或地区政府官网的说明页",
          "你查阅的那一天"
        ],
        [
          "（原文没有其他相关句子）",
          "请向官方确认：我自己的身份是否符合这一条。",
          "同上",
          "同上"
        ]
      ],
      "caption": "链接和日期：你查完官网后自己填"
    }
  },
  "verify": {
    "eyebrow": "讲解 · 核对",
    "title": "薪资：只写问法",
    "left": [
      {
        "kind": "doc",
        "label": "薪资问法（问招聘方，不写数字）",
        "lines": [
          "“请问这个岗位的薪资范围是多少？是全职还是兼职？”",
          "岗位 A 原文里没有写薪资范围，所以这里没有可引用的数字。"
        ],
        "marks": [
          "没有可引用的数字"
        ],
        "markAt": 0
      }
    ],
    "right": [
      {
        "kind": "note",
        "at": 2,
        "text": "和你个人情况有关的要点，向官方确认前不写进求职信",
        "tone": "coral"
      }
    ]
  },
  "wrap": {
    "transfer": "对你自己的目标岗位和要申请的国家或地区，做同样的一页备忘。"
  }
};

export const slides = buildSlides(DECK);
