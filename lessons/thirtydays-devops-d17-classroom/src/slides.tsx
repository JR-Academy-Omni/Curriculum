import { type Day, buildSlides } from "./desk";

/* 30 天入门 DevOps · Day 17: the lesson's own material (jr-ai-learning devops-course, status-desk-release-errors). */

const DAY: Day = {
  "welcome": {
    "hero": "用分版本错误率定位问题",
    "lead": "别让整体指标把候选的故障冲淡。",
    "outcome": "一张分版本对照表",
    "items": [
      [
        "候选",
        "8/20 = 40%"
      ],
      [
        "稳定",
        "0/180 = 0%"
      ],
      [
        "合并",
        "8/200 = 4%，不用于候选门禁"
      ]
    ]
  },
  "idea": {
    "title": "拆开算，别混着算",
    "left": [
      {
        "kind": "code",
        "at": 0,
        "caption": "regression-window.csv",
        "text": "route,release,requests,errors,p95_ms\n/status,v1.0.0,180,0,72\n/status,v1.1.0,20,8,86"
      }
    ],
    "right": [
      {
        "kind": "table",
        "at": 1,
        "head": [
          "版本",
          "错误 / 请求",
          "错误率"
        ],
        "rows": [
          {
            "cells": [
              "v1.0.0",
              "0 / 180",
              "0%"
            ],
            "mark": "ok"
          },
          {
            "cells": [
              "v1.1.0",
              "8 / 20",
              "40%"
            ],
            "mark": "bad"
          },
          {
            "cells": [
              "合并",
              "8 / 200",
              "4%"
            ],
            "mark": "warn",
            "at": 2
          }
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "tone": "warn",
        "text": "分母不等：合并后，候选的 20 次被稳定版的 180 次冲淡"
      }
    ]
  },
  "rows": {
    "title": "对照表四行",
    "caption": "Day 17 练习资料",
    "items": [
      {
        "field": "v1.0.0",
        "ev": "180 requests · 0 errors",
        "result": "0 / 180 = 0%",
        "at": 0
      },
      {
        "field": "v1.1.0",
        "ev": "20 requests · 8 errors",
        "result": "8 / 20 = 40%",
        "at": 1
      },
      {
        "field": "合并",
        "ev": "200 requests · 8 errors",
        "result": "8 / 200 = 4%",
        "at": 2
      },
      {
        "field": "决定",
        "ev": "candidate max 5% · stable healthy",
        "result": "候选 40% 超限，停止并回滚。总错误率 4% 不用于候选门禁。",
        "at": 3
      }
    ]
  },
  "check": {
    "q": [
      "合并错误率 4%，低于 5% 门槛。能继续放量吗？",
      "The combined error rate is 4%, below the 5% threshold. Can the rollout continue?"
    ],
    "options": [
      {
        "label": [
          "能，4% 低于门槛",
          "Yes, 4% is under the threshold"
        ],
        "outcome": "wrong:combined"
      },
      {
        "label": [
          "先把两个百分比平均成 20%，再判断",
          "Average the two rates to 20% first"
        ],
        "outcome": "wrong:average"
      },
      {
        "label": [
          "不能，候选 8/20 = 40% 超限",
          "No. The candidate's 8/20 = 40% is over"
        ],
        "outcome": "correct"
      }
    ],
    "right": "门禁看候选自己",
    "retry": "看右边：候选那一行是多少？",
    "side": [
      {
        "kind": "table",
        "head": [
          "版本",
          "错误 / 请求",
          "错误率"
        ],
        "rows": [
          {
            "cells": [
              "v1.0.0",
              "0 / 180",
              "0%"
            ],
            "mark": "ok"
          },
          {
            "cells": [
              "v1.1.0",
              "8 / 20",
              "40%"
            ],
            "mark": "bad"
          },
          {
            "cells": [
              "合并",
              "8 / 200",
              "4%"
            ],
            "mark": "warn"
          }
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 核对决定",
    "ask": "只看这条资料：candidate max 5% · stable healthy。请帮我检查「决定」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "marks": [
      "先指出要核对的一项"
    ],
    "reply": [
      {
        "text": "写成：候选 40% 超限，停止并回滚。总错误率 4% 不用于候选门禁。",
        "at": 2
      },
      {
        "text": "候选门禁读取 v1.1.0 的 8/20，不套在合并数据上。",
        "at": 3
      }
    ]
  },
  "practice": {
    "task": "在 CareerOS 打开回归窗口数据，分别算两个版本的错误率，再算合并错误率并写出它为何掩盖候选异常；最后到控制台分版本表核对，注明维持或回滚。",
    "checks": [
      {
        "id": "denominator",
        "text": "每个百分比都带自己的请求分母"
      },
      {
        "id": "candidate",
        "text": "决策用候选 40%，没有因为总错误率 4% 而继续"
      },
      {
        "id": "merge",
        "text": "合并率用总错误 ÷ 总请求，没有平均两个百分比"
      },
      {
        "id": "console",
        "text": "在控制台分版本表核对过，并注明维持或回滚"
      }
    ],
    "copyLabel": "拿不准时，发到中间对话框（换成你卡住的那一行）",
    "copy": "只看这条资料：200 requests · 8 errors。请帮我检查「合并」该怎样用可复核的证据写清楚，先指出要核对的一项。"
  },
  "verify": {
    "title": "三个常见错误",
    "mistakes": [
      [
        "只读总错误率",
        "将两版拆开分别计算。"
      ],
      [
        "平均两个版本百分比",
        "总率使用总错误 / 总请求。"
      ],
      [
        "门槛套在合并数据上",
        "候选门禁读取 v1.1.0 的 8/20。"
      ]
    ],
    "note": "两个版本分母不等，合并百分比是按请求量加权后的值。"
  },
  "wrap": {
    "transfer": "稳定和候选分别是 3/180 和 3/20 时，计算各自错误率，并解释下一动作。"
  }
};

export const slides = buildSlides(DAY);
