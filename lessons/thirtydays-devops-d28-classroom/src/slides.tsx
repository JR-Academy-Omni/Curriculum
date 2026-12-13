import { type Day, buildSlides } from "./desk";

/* 30 天入门 DevOps · Day 28: the lesson's own material (jr-ai-learning devops-course, status-desk-failed-rollout). */

const DAY: Day = {
  "welcome": {
    "hero": "走完故障发布与恢复",
    "lead": "给接手人交出一条从发现到复核的故障链。",
    "outcome": "一份故障交付记录",
    "items": [
      [
        "10% 窗口",
        "候选 8/20 次 5xx"
      ],
      [
        "处置",
        "停止放量，回切 v1.0.0"
      ],
      [
        "恢复",
        "/status 200 · 候选 0%"
      ]
    ]
  },
  "idea": {
    "title": "一条完整的故障链",
    "left": [
      {
        "kind": "flow",
        "chains": [
          {
            "nodes": [
              {
                "t": "门禁",
                "s": "单次直连通过",
                "tone": "sky"
              },
              {
                "t": "10%",
                "s": "候选 8/20",
                "tone": "coral"
              },
              {
                "t": "回切",
                "s": "v1.0.0 100%",
                "tone": "sunshine"
              },
              {
                "t": "恢复",
                "s": "/status 200",
                "tone": "mint"
              }
            ],
            "edges": [
              "",
              "超限",
              ""
            ],
            "at": 0
          }
        ]
      },
      {
        "kind": "table",
        "at": 1,
        "caption": "10% 窗口",
        "head": [
          "版本",
          "请求",
          "5xx",
          "p95"
        ],
        "rows": [
          {
            "cells": [
              "v1.0.0",
              "180",
              "0",
              "—"
            ],
            "mark": "ok"
          },
          {
            "cells": [
              "v1.1.0",
              "20",
              "8/20",
              "86 ms"
            ],
            "mark": "bad"
          }
        ]
      }
    ],
    "right": [
      {
        "kind": "cards",
        "at": 2,
        "items": [
          {
            "k": "触发指标",
            "v": "错误率 40% > 5%（延迟 86 ms 正常）",
            "tone": "coral"
          },
          {
            "k": "回切",
            "v": "v1.0.0 100% · v1.1.0 0%",
            "tone": "sunshine"
          }
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "tone": "sun",
        "text": "失败窗口、回滚、恢复，三个事件都留着"
      }
    ]
  },
  "rows": {
    "title": "故障交付四格",
    "caption": "Day 28 练习资料",
    "items": [
      {
        "field": "发布开始",
        "ev": "regression · gate pass · candidate 10%",
        "result": "两条直连探测通过，随后切 10%。",
        "at": 0
      },
      {
        "field": "发现故障",
        "ev": "candidate 8/20 · stable 0/180",
        "result": "候选 40% 超限，停止放量。",
        "at": 1
      },
      {
        "field": "回滚动作",
        "ev": "v1.0.0 100% · v1.1.0 0%",
        "result": "回切 v1.0.0，保留失败观测。",
        "at": 2
      },
      {
        "field": "恢复验收",
        "ev": "GET /status 200 · v1.0.0",
        "result": "旧版恢复业务响应且候选无流量，故障链完整。",
        "at": 3
      }
    ]
  },
  "check": {
    "q": [
      "10% 窗口候选 8/20。能先放到 50%，再多观察一会儿吗？",
      "The 10% window shows 8/20. Can you go to 50% and observe a bit longer?"
    ],
    "options": [
      {
        "label": [
          "能，样本多了更准",
          "Yes, more samples are more accurate"
        ],
        "outcome": "wrong:observe"
      },
      {
        "label": [
          "先查查是不是延迟问题",
          "Check whether it is a latency problem first"
        ],
        "outcome": "wrong:latency"
      },
      {
        "label": [
          "不能，40% 已超门槛，留证据后回切",
          "No. 40% is over; keep evidence and roll back"
        ],
        "outcome": "correct"
      }
    ],
    "right": "超门槛，就在这一窗停",
    "retry": "看右边：40% 和 5%，差了多少？",
    "side": [
      {
        "kind": "table",
        "head": [
          "指标",
          "候选",
          "门槛"
        ],
        "rows": [
          {
            "cells": [
              "5xx",
              "8/20 = 40%",
              "≤ 5%"
            ],
            "mark": "bad"
          },
          {
            "cells": [
              "p95",
              "86 ms",
              "≤ 200 ms"
            ],
            "mark": "ok"
          }
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 核对恢复验收",
    "ask": "只看这条资料：GET /status 200 · v1.0.0。请帮我检查「恢复验收」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "marks": [
      "先指出要核对的一项"
    ],
    "reply": [
      {
        "text": "写成：旧版恢复业务响应且候选无流量，故障链完整。",
        "at": 2
      },
      {
        "text": "保存 GET /status 200、v1.0.0 和候选 0%。",
        "at": 3
      }
    ]
  },
  "practice": {
    "task": "打开 Status Desk 发布控制台，选业务接口回归，运行门禁和首批切流，写下第一次异常的观察窗；指出触发回滚的指标后回滚，再核对恢复，留下三个事件。",
    "checks": [
      {
        "id": "recovery",
        "text": "链路有恢复业务响应的证据"
      },
      {
        "id": "noskip",
        "text": "失败分支没有跳到 50% 或 100%"
      },
      {
        "id": "trigger",
        "text": "写清触发指标是错误率 8/20 = 40%"
      },
      {
        "id": "events",
        "text": "失败窗口、回滚、恢复三个事件都留着"
      }
    ],
    "copyLabel": "拿不准时，发给你用的 AI（换成你卡住的那一格）",
    "copy": "只看这条资料：candidate 8/20 · stable 0/180。请帮我检查「发现故障」该怎样用可复核的证据写清楚，先指出要核对的一项。"
  },
  "verify": {
    "title": "三个常见错误",
    "mistakes": [
      [
        "放到 50% 继续观察",
        "40% 已超门槛，留证据后回切。"
      ],
      [
        "漏记恢复路径和版本",
        "保存 GET /status 200、v1.0.0 和候选 0%。"
      ],
      [
        "把所有失败都判延迟",
        "本窗 p95 86 ms，触发项是错误率。"
      ]
    ],
    "note": "高延迟迁移条件应写 0/20 次错误、p95 320 ms，并保持同一条回滚与恢复链。"
  },
  "wrap": {
    "transfer": "换用高延迟条件，保留同样的故障链并更正触发指标。"
  }
};

export const slides = buildSlides(DAY);
