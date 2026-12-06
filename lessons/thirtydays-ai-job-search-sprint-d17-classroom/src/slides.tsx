import { buildSlides, type DeckSpec } from "./blocks";
import { inLang } from "./kit";

/* The lesson's own material (jr-ai-learning ai-job-search-sprint Day 17: ajs-tracker). */

const DECK: DeckSpec = {
  check: {
    practiceId: "check-not-yet",
    question: inLang("三个岗位都还没投。“状态”和“投递日期”怎么填？", "You have not applied to any of the three yet. What goes in “status” and “date applied”?"),
    options: [
      { label: inLang("已投递，日期先填今天", "“Applied”, with today's date for now"), outcome: "wrong:early" },
      { label: inLang("准备中，投递日期留空", "“Preparing”, with the date left blank"), outcome: "correct" },
      { label: inLang("两格都空着", "Leave both blank"), outcome: "wrong:blank" }
    ],
    rightNote: "实际投递那天再填日期",
    retryNote: "想一想：还没投的行，五个词里哪个最贴切？",
    side: [
      {
        "kind": "doc",
        "label": "状态只能是",
        "lines": [
          "准备中 / 已投递 / 收到回复 / 面试中 / 已结束"
        ]
      }
    ]
  },
  "welcome": {
    "title": "建投递追踪表",
    "lead": "一个月后，你要能一眼看出哪份简历投给了谁、现在到哪一步。",
    "outcome": "一张投递追踪表",
    "visual": {
      "kind": "table",
      "size": "compact",
      "head": [
        "岗位",
        "简历版本",
        "状态"
      ],
      "rows": [
        [
          "运营分析师",
          "V-A1",
          "准备中"
        ],
        [
          "商业分析助理",
          "V-B1",
          "准备中"
        ],
        [
          "供应链数据专员",
          "V-C1",
          "准备中"
        ]
      ]
    }
  },
  "explain": [
    {
      "eyebrow": "讲解",
      "title": "一个岗位一行",
      "left": [
        {
          "kind": "table",
          "size": "compact",
          "head": [
            "编号",
            "岗位",
            "公司",
            "简历版本",
            "投递日期",
            "状态",
            "下一步"
          ],
          "rows": [
            [
              "1",
              "运营分析师",
              "蓝岸仓储",
              "V-A1",
              "",
              "准备中",
              "第 18 天自检后，由我自己决定是否投递"
            ],
            [
              "2",
              "商业分析助理",
              "海湾零售集团",
              "V-B1",
              "",
              "准备中",
              "做完岗位 B 自检单"
            ],
            [
              "3",
              "供应链数据专员",
              "晨光配送",
              "V-C1",
              "",
              "准备中",
              "做完岗位 C 自检单"
            ]
          ]
        }
      ]
    },
    {
      "eyebrow": "讲解 · 第一步",
      "title": "状态只用五个词",
      "left": [
        {
          "kind": "cards",
          "items": [
            {
              "title": "准备中",
              "text": "还没投递，日期留空",
              "tone": "sky"
            },
            {
              "title": "已投递",
              "text": "你实际投出那天填日期",
              "tone": "coral"
            },
            {
              "title": "收到回复",
              "text": "对方有回音",
              "tone": "mint"
            },
            {
              "title": "面试中",
              "text": "进入面试",
              "tone": "sunshine"
            },
            {
              "title": "已结束",
              "text": "这一行不再跟进",
              "tone": "coral"
            }
          ]
        },
        {
          "kind": "note",
          "at": 2,
          "text": "日期统一“年-月-日”；状态列可设成下拉选择",
          "tone": "sky"
        }
      ]
    }
  ],
  "demo": {
    "title": "请 AI 查表里的缺项",
    "ask": "我在做这一步：每行写“下一步”：一件具体的事。请 AI 看表：“有没有行缺了版本编号、状态不在五个词里、或日期格式不一致？”\n请只用我贴出的材料帮我做。做完请告诉我：表里没有缺项、没有不合规的状态、日期格式一致。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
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
          "检查项",
          "有问题的行"
        ],
        "rows": [
          [
            "缺版本编号",
            "0 行"
          ],
          [
            "状态不在五个词里",
            "0 行"
          ],
          [
            "日期格式不一致",
            "0 行"
          ]
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "text": "投递由你自己完成，课程和 AI 都不会替你投",
        "tone": "sky"
      }
    ]
  },
  "practice": {
    "practiceId": "tracker-check",
    "task": "建表，三个岗位各一行，填版本编号和状态，每行写一件下一步。然后把右边这段发给 AI，贴上表。",
    "checks": [
      {
        "id": "rows",
        "text": "3 行，编号、岗位、公司、链接已填好"
      },
      {
        "id": "version",
        "text": "每行有简历版本编号，和文件名对得上"
      },
      {
        "id": "status",
        "text": "状态只用五个词，日期格式统一"
      },
      {
        "id": "next",
        "text": "每行的下一步是一件具体的事"
      }
    ],
    "ask": "我在做这一步：每行写“下一步”：一件具体的事。请 AI 看表：“有没有行缺了版本编号、状态不在五个词里、或日期格式不一致？”\n请只用我贴出的材料帮我做。做完请告诉我：表里没有缺项、没有不合规的状态、日期格式一致。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
    "answer": {
      "kind": "table",
      "size": "compact",
      "caption": "状态只能是：准备中 / 已投递 / 收到回复 / 面试中 / 已结束。日期：年-月-日。",
      "head": [
        "编号",
        "岗位",
        "公司",
        "简历版本",
        "投递日期",
        "状态",
        "下一步"
      ],
      "rows": [
        [
          "1",
          "运营分析师",
          "蓝岸仓储",
          "V-A1",
          "",
          "准备中",
          "第 18 天自检后，由我自己决定是否投递"
        ],
        [
          "2",
          "商业分析助理",
          "海湾零售集团",
          "V-B1",
          "",
          "准备中",
          "做完岗位 B 自检单"
        ],
        [
          "3",
          "供应链数据专员",
          "晨光配送",
          "V-C1",
          "",
          "准备中",
          "做完岗位 C 自检单"
        ]
      ]
    }
  },
  "verify": {
    "eyebrow": "讲解 · 核对",
    "title": "下一步，一件具体的事",
    "left": [
      {
        "kind": "table",
        "head": [
          "岗位",
          "下一步"
        ],
        "rows": [
          [
            "运营分析师",
            "第 18 天自检后，由我自己决定是否投递"
          ],
          [
            "商业分析助理",
            "做完岗位 B 自检单"
          ],
          [
            "供应链数据专员",
            "做完岗位 C 自检单"
          ]
        ]
      }
    ],
    "right": [
      {
        "kind": "vs",
        "at": 1,
        "bad": {
          "label": "没法做",
          "text": "看情况",
          "why": "明天打开表，还是不知道干什么"
        },
        "good": {
          "label": "能做",
          "text": "做完岗位 B 自检单",
          "why": "动词开头，一件具体的事"
        }
      }
    ]
  },
  "wrap": {
    "transfer": "用你自己的三个岗位建同样的表，并把你的简历版本编上号。"
  }
};

export const slides = buildSlides(DECK);
