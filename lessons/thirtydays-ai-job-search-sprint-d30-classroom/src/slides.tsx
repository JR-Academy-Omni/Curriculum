import { buildSlides, type DeckSpec } from "./blocks";
import { inLang } from "./kit";

/* The lesson's own material (jr-ai-learning ai-job-search-sprint Day 30: ajs-job-pack). */

const DECK: DeckSpec = {
  check: {
    practiceId: "check-version",
    question: inLang("目录写的是 V-A2，文件夹里放的却是 V-A1。怎么办？", "The contents page says V-A2, but the folder holds V-A1. What do you do?"),
    options: [
      { label: inLang("差不多，不用管", "Close enough; leave it"), outcome: "wrong:ignore" },
      { label: inLang("以最新的为准改目录，旧版放进“旧版”文件夹", "Go with the latest, fix the contents page, move the old one to “old versions”"), outcome: "correct" },
      { label: inLang("把旧版删掉", "Delete the old version"), outcome: "wrong:delete" }
    ],
    rightNote: "目录和文件名一致",
    retryNote: "想一想：目录和文件，哪个该跟着哪个？",
    side: [
      {
        "kind": "file",
        "tag": "旧版",
        "name": "旧版",
        "detail": "旧版本都放这里，不删"
      }
    ]
  },
  "welcome": {
    "title": "求职档案包",
    "lead": "把 30 天做出的东西放进一个文件夹，配一页目录。以后任何一次投递、面试，你都从这里开始。",
    "outcome": "一个文件夹，加一页目录",
    "visual": {
      "kind": "table",
      "size": "compact",
      "head": [
        "文件",
        "版本",
        "最后更新"
      ],
      "rows": [
        [
          "林舟-运营分析师-V-A1",
          "V-A1",
          "第 9 天"
        ],
        [
          "林舟-商业分析助理-V-B1",
          "V-B1",
          "第 11 天"
        ],
        [
          "林舟-供应链数据专员-V-C1",
          "V-C1",
          "第 12 天"
        ],
        [
          "改动对照记录",
          "v1",
          "第 10 天"
        ],
        [
          "求职信-岗位 A",
          "v1",
          "第 14 天"
        ],
        [
          "投递追踪表",
          "v1",
          "第 26 天"
        ],
        [
          "故事库",
          "v2",
          "第 27 天"
        ],
        [
          "缺口清单",
          "v1",
          "第 28 天"
        ],
        [
          "下一个 30 天补强计划",
          "v1",
          "第 29 天"
        ]
      ]
    }
  },
  "explain": [
    {
      "eyebrow": "讲解",
      "title": "九类文件，一个文件夹",
      "left": [
        {
          "kind": "cards",
          "items": [
            {
              "title": "三份简历",
              "text": "A、B、C 各一份，文件名带版本号",
              "tone": "sky"
            },
            {
              "title": "改动记录 + 求职信",
              "text": "第 10 天、第 14 天",
              "tone": "coral"
            },
            {
              "title": "追踪表 + 故事库",
              "text": "第 26 天、第 27 天的最新版",
              "tone": "mint"
            },
            {
              "title": "缺口清单 + 补强计划",
              "text": "第 28 天、第 29 天",
              "tone": "sunshine"
            }
          ]
        },
        {
          "kind": "note",
          "at": 2,
          "text": "只放你自己的文件，存在你自己的电脑上",
          "tone": "sky"
        }
      ]
    },
    {
      "eyebrow": "讲解 · 第一步",
      "title": "一页目录",
      "left": [
        {
          "kind": "table",
          "size": "compact",
          "head": [
            "文件",
            "版本",
            "一句话说明",
            "最后更新"
          ],
          "rows": [
            [
              "林舟-运营分析师-V-A1",
              "V-A1",
              "针对岗位 A 的简历",
              "第 9 天"
            ],
            [
              "林舟-商业分析助理-V-B1",
              "V-B1",
              "针对岗位 B 的简历",
              "第 11 天"
            ],
            [
              "林舟-供应链数据专员-V-C1",
              "V-C1",
              "岗位 C 的简历，由底稿加差异重建",
              "第 12 天"
            ],
            [
              "改动对照记录",
              "v1",
              "每处改动的旧文、新文、依据",
              "第 10 天"
            ],
            [
              "求职信-岗位 A",
              "v1",
              "一页求职信草稿，不发送",
              "第 14 天"
            ],
            [
              "投递追踪表",
              "v1",
              "状态取自五个固定词",
              "第 26 天"
            ],
            [
              "故事库",
              "v2",
              "6 个故事，第 27 天改了一处",
              "第 27 天"
            ],
            [
              "缺口清单",
              "v1",
              "5 类缺口",
              "第 28 天"
            ],
            [
              "下一个 30 天补强计划",
              "v1",
              "3 个缺口的计划",
              "第 29 天"
            ]
          ]
        }
      ]
    }
  ],
  "demo": {
    "title": "请 AI 对照目录查缺漏",
    "ask": "这是档案包的目录和检查表。请指出：有没有文件缺失、版本不一致，或者证据清单以外的信息？\n每一处都写出依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。",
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
          "一致性检查",
          "结果"
        ],
        "rows": [
          [
            "三份简历、个人简介、自我介绍的职位、公司、起始日期一致",
            "是"
          ],
          [
            "抽查 5 处简历改动，能回到证据卡和岗位原文",
            "是"
          ],
          [
            "追踪表和反馈汇总只写实际发生的事",
            "是"
          ],
          [
            "补强计划每一项都有可展示的产出",
            "是"
          ]
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "text": "待办：联系方式投递前由本人填写；工作权利按第 25 天的官方来源核对",
        "tone": "sunshine"
      }
    ]
  },
  "practice": {
    "practiceId": "pack-check",
    "task": "让匠人 AI 把 30 天的材料整理成一页目录，做一致性检查。你看它比对的原文，写下投递前要办的待办。下课后照这页目录，把九类文件放进一个文件夹。",
    "checks": [
      {
        "id": "nine",
        "text": "九类文件都在目录里，都有版本号"
      },
      {
        "id": "toc",
        "text": "目录每个文件一行，写了一句话说明和最后更新的日子"
      },
      {
        "id": "consistent",
        "text": "一致性检查有结果，抽查的 5 处改动都写了证据卡"
      },
      {
        "id": "todo",
        "text": "写下了投递前你要办的待办"
      }
    ],
    "answer": {
      "kind": "table",
      "size": "compact",
      "head": [
        "文件",
        "版本",
        "一句话说明",
        "最后更新"
      ],
      "rows": [
        [
          "林舟-运营分析师-V-A1",
          "V-A1",
          "针对岗位 A 的简历",
          "第 9 天"
        ],
        [
          "林舟-商业分析助理-V-B1",
          "V-B1",
          "针对岗位 B 的简历",
          "第 11 天"
        ],
        [
          "林舟-供应链数据专员-V-C1",
          "V-C1",
          "岗位 C 的简历，由底稿加差异重建",
          "第 12 天"
        ],
        [
          "改动对照记录",
          "v1",
          "每处改动的旧文、新文、依据",
          "第 10 天"
        ],
        [
          "求职信-岗位 A",
          "v1",
          "一页求职信草稿，不发送",
          "第 14 天"
        ],
        [
          "投递追踪表",
          "v1",
          "状态取自五个固定词",
          "第 26 天"
        ],
        [
          "故事库",
          "v2",
          "6 个故事，第 27 天改了一处",
          "第 27 天"
        ],
        [
          "缺口清单",
          "v1",
          "5 类缺口",
          "第 28 天"
        ],
        [
          "下一个 30 天补强计划",
          "v1",
          "3 个缺口的计划",
          "第 29 天"
        ]
      ],
      "caption": "待办：联系方式由本人投递前填写；工作权利一项按第 25 天的官方来源核对。"
    }
  },
  "verify": {
    "eyebrow": "讲解 · 核对",
    "title": "一致性检查",
    "left": [
      {
        "kind": "table",
        "head": [
          "检查",
          "结果"
        ],
        "rows": [
          [
            "三份简历、个人简介、自我介绍的职位、公司、起始日期一致",
            "是"
          ],
          [
            "抽查 5 处简历改动，能回到证据卡和岗位原文",
            "是"
          ],
          [
            "追踪表和反馈汇总只写实际发生的事",
            "是"
          ],
          [
            "补强计划每一项都有可展示的产出",
            "是"
          ]
        ]
      }
    ],
    "right": [
      {
        "kind": "note",
        "at": 1,
        "text": "只给 AI 看目录和需要核对的那一段",
        "tone": "sky"
      },
      {
        "kind": "note",
        "at": 2,
        "text": "档案包只在你的电脑上，课程不替你发送或上传",
        "tone": "mint"
      }
    ]
  },
  "wrap": {
    "transfer": "把你自己 30 天做出的东西，整理成同样的档案包。"
  }
};

export const slides = buildSlides(DECK);
