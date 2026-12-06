import { type Day, buildSlides } from "./desk";

/* 30 天入门 DevOps · Day 21: the lesson's own material (jr-ai-learning devops-course, status-desk-rollback-decision). */

const DAY: Day = {
  "welcome": {
    "hero": "判断什么时候回滚",
    "lead": "根据影响和回退安全性采取行动，不边出错边放量。",
    "outcome": "一份回滚判定",
    "items": [
      [
        "停止放量",
        "保留观察证据"
      ],
      [
        "路由",
        "恢复 v1.0.0"
      ],
      [
        "接着",
        "跑恢复检查"
      ]
    ]
  },
  "idea": {
    "title": "回滚要三个理由一起成立",
    "left": [
      {
        "kind": "cards",
        "cols": 3,
        "items": [
          {
            "k": "候选坏了",
            "v": "v1.1.0 · 10% · 8/20 = 40%",
            "tone": "coral",
            "at": 0
          },
          {
            "k": "稳定健康",
            "v": "v1.0.0 · 90% · 0/180",
            "tone": "mint",
            "at": 1
          },
          {
            "k": "数据兼容",
            "v": "只改读取，无数据库变更",
            "tone": "sky",
            "at": 2
          }
        ]
      },
      {
        "kind": "formula",
        "at": 3,
        "small": "回滚的依据",
        "text": "候选坏 + 稳定健康 + 数据兼容 → 回切 v1.0.0"
      },
      {
        "kind": "note",
        "at": 3,
        "tone": "sun",
        "text": "少一个理由，回滚就不一定安全"
      }
    ]
  },
  "rows": {
    "title": "回滚判定四格",
    "caption": "Day 21 练习资料",
    "items": [
      {
        "field": "候选证据",
        "ev": "10% · v1.1.0 · 8/20 = 40%",
        "result": "候选超 5%，停止放量并保留失败窗口。",
        "at": 0
      },
      {
        "field": "稳定对照",
        "ev": "90% · v1.0.0 · 0/180",
        "result": "稳定版正常；本次读取接口未变更数据结构。",
        "at": 1
      },
      {
        "field": "回退决定",
        "ev": "rollback → v1.0.0 at 100%",
        "result": "执行回切。候选为 0% 时仍标恢复待核对。",
        "at": 2
      },
      {
        "field": "补充分支",
        "ev": "both releases exceed threshold",
        "result": "若两版同时失败，先排查共有 feed，不能仅凭候选失败判断回切安全。",
        "at": 3
      }
    ]
  },
  "check": {
    "q": [
      "候选 8/20 出错。决定回滚前，还要看哪一样？",
      "The candidate failed 8/20. What else must you check before rolling back?"
    ],
    "options": [
      {
        "label": [
          "不用看了，候选坏了就回滚",
          "Nothing; a failing candidate means roll back"
        ],
        "outcome": "wrong:candidateonly"
      },
      {
        "label": [
          "先把事件清掉，再回滚",
          "Clear the events first, then roll back"
        ],
        "outcome": "wrong:clear"
      },
      {
        "label": [
          "同窗稳定版是否健康，以及有没有数据变更",
          "Whether stable is healthy in the same window, and any data change"
        ],
        "outcome": "correct"
      }
    ],
    "right": "退回去的地方，得是好的",
    "retry": "想一想：回切的目标，你确认过吗？",
    "side": [
      {
        "kind": "cards",
        "items": [
          {
            "k": "候选",
            "v": "8/20 = 40%",
            "tone": "coral"
          },
          {
            "k": "稳定",
            "v": "？",
            "tone": "plain"
          },
          {
            "k": "数据变更",
            "v": "？",
            "tone": "plain"
          }
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 核对补充分支",
    "ask": "只看这条资料：both releases exceed threshold。请帮我检查「补充分支」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "marks": [
      "先指出要核对的一项"
    ],
    "reply": [
      {
        "text": "写成：若两版同时失败，先排查共有 feed，不能仅凭候选失败判断回切安全。",
        "at": 2
      },
      {
        "text": "读同窗稳定版和数据兼容性，再决定回退。",
        "at": 3
      }
    ]
  },
  "practice": {
    "task": "在 CareerOS 打开回归窗口，从候选与稳定的对比里选出最有力的差异证据；核对 v1.0.0 仍能返回有效业务结果，再回滚并记录路由切到稳定版 100%。",
    "checks": [
      {
        "id": "why",
        "text": "写明为什么 v1.0.0 是这次可用的回退目标"
      },
      {
        "id": "separate",
        "text": "回滚操作和恢复验证是两个独立事件"
      },
      {
        "id": "keep",
        "text": "回切前保留了失败采样和分母"
      },
      {
        "id": "notyet",
        "text": "回切后先标恢复待核对，没写“已恢复”"
      }
    ],
    "copyLabel": "拿不准时，发到中间对话框（换成你卡住的那一格）",
    "copy": "只看这条资料：90% · v1.0.0 · 0/180。请帮我检查「稳定对照」该怎样用可复核的证据写清楚，先指出要核对的一项。"
  },
  "verify": {
    "title": "三个常见错误",
    "mistakes": [
      [
        "只看候选就断定可回退",
        "读同窗稳定版和数据兼容性。"
      ],
      [
        "回切前清掉事件",
        "保留失败采样及分母。"
      ],
      [
        "回切等于已恢复",
        "独立探测 /status 和响应版本。"
      ]
    ],
    "note": "决定依据是候选坏、稳定健康、无不兼容数据变更。三者合在一起才支持这次回滚。"
  },
  "wrap": {
    "transfer": "如果 v1.0.0 也失败，补写先诊断共同依赖再恢复的流程。"
  }
};

export const slides = buildSlides(DAY);
