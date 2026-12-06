import { type Day, buildSlides } from "./desk";

/* 30 天入门 DevOps · Day 29: the lesson's own material (jr-ai-learning devops-course, status-desk-cross-review). */

const DAY: Day = {
  "welcome": {
    "hero": "交叉审阅三条发布路径",
    "lead": "从回执判断每次操作到了哪里，找出证据缺口。",
    "outcome": "一张评审矩阵",
    "items": [
      [
        "门禁拒绝",
        "未切流"
      ],
      [
        "正常发布",
        "全量窗通过"
      ],
      [
        "故障发布",
        "部分流量受影响，已验证恢复"
      ]
    ]
  },
  "idea": {
    "title": "三条路，三种结局",
    "left": [
      {
        "kind": "table",
        "at": 0,
        "head": [
          "路径",
          "切过流？",
          "恢复验证？"
        ],
        "rows": [
          {
            "cells": [
              "门禁拒绝",
              "否",
              "不需要"
            ],
            "mark": ""
          },
          {
            "cells": [
              "正常发布",
              "是 · 到 100%",
              "全量窗通过"
            ],
            "mark": "ok",
            "at": 1
          },
          {
            "cells": [
              "故障发布",
              "是 · 10%",
              "是 · /status 200 v1.0.0"
            ],
            "mark": "warn",
            "at": 1
          }
        ]
      }
    ],
    "right": [
      {
        "kind": "formula",
        "at": 2,
        "small": "横向核对候选请求",
        "text": "10% → 20 · 50% → 100 · 100% → 200"
      },
      {
        "kind": "note",
        "at": 3,
        "tone": "sun",
        "text": "缺证据：标缺项和要重放的动作，不补写结果"
      }
    ]
  },
  "rows": {
    "title": "评审矩阵四行",
    "caption": "Day 29 练习资料",
    "items": [
      {
        "field": "门禁拒绝",
        "ev": "STATUS_FEED absent · no routing action",
        "result": "未切流。修正配置并跑新门禁。",
        "at": 0
      },
      {
        "field": "正常全量",
        "ev": "100% · 200 candidate · 0 errors · 86 ms",
        "result": "全量窗通过。持续观察并保留回退目标。",
        "at": 1
      },
      {
        "field": "回滚恢复",
        "ev": "8/20 at 10% → v1.0.0 100% → /status 200",
        "result": "部分流量曾受影响，已独立验证旧版业务恢复。",
        "at": 2
      },
      {
        "field": "缺少全量观测",
        "ev": "50% passed → 100% no sample",
        "result": "权重已改，发布尚未验收。采新窗再判断。",
        "at": 3
      }
    ]
  },
  "check": {
    "q": [
      "门禁拒绝和故障回滚，能都写成“发布失败”吗？",
      "Can the blocked path and the rollback path both be written as “release failed”?"
    ],
    "options": [
      {
        "label": [
          "不能，一个没切流，一个有过流量并已恢复",
          "No. One never routed; the other had traffic and recovered"
        ],
        "outcome": "correct"
      },
      {
        "label": [
          "能，反正都没上线",
          "Yes, neither shipped"
        ],
        "outcome": "wrong:same"
      },
      {
        "label": [
          "能，缺的细节按常理补上就行",
          "Yes, and fill missing details with what is likely"
        ],
        "outcome": "wrong:guess"
      }
    ],
    "right": "按切流和恢复拆开",
    "retry": "想一想：接手的人要做的事一样吗？",
    "side": [
      {
        "kind": "cards",
        "items": [
          {
            "k": "门禁拒绝",
            "v": "STATUS_FEED absent · 没有切流",
            "tone": "sky"
          },
          {
            "k": "故障回滚",
            "v": "10% 时 8/20 → 回切 → /status 200",
            "tone": "coral"
          }
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 核对缺少全量观测",
    "ask": "只看这条资料：50% passed → 100% no sample。请帮我检查「缺少全量观测」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "marks": [
      "先指出要核对的一项"
    ],
    "reply": [
      {
        "text": "写成：权重已改，发布尚未验收。采新窗再判断。",
        "at": 2
      },
      {
        "text": "留下缺项和需要重放的动作，不用猜测补齐。",
        "at": 3
      }
    ]
  },
  "practice": {
    "task": "在 CareerOS 打开第 26、27、28 天的三份记录，给每条路径写状态、可观察证据和下一步；交叉检查相邻记录的版本、权重和分母，缺证据的格子标出要重放的动作。",
    "checks": [
      {
        "id": "distinguish",
        "text": "能区分门禁失败、发布失败与服务已恢复"
      },
      {
        "id": "traceable",
        "text": "每个状态都有对应记录或明确的缺项"
      },
      {
        "id": "consistent",
        "text": "核对了每窗候选请求 20、100、200 和版本权重"
      },
      {
        "id": "replay",
        "text": "缺证据处写了重放动作，没有补写结果"
      }
    ],
    "copyLabel": "拿不准时，发到中间对话框（换成你卡住的那一行）",
    "copy": "只看这条资料：8/20 at 10% → v1.0.0 100% → /status 200。请帮我检查「回滚恢复」该怎样用可复核的证据写清楚，先指出要核对的一项。"
  },
  "verify": {
    "title": "三个常见错误",
    "mistakes": [
      [
        "把所有失败写同一状态",
        "按是否切流和是否恢复拆开。"
      ],
      [
        "证据缺项用猜测补",
        "留下缺项和需要重放的动作。"
      ],
      [
        "忽略权重与分母不符",
        "对照每窗实际 20、100、200 次候选请求。"
      ]
    ],
    "note": "这四条记录都能独立读回状态、关键证据与下一步，无需访问其他课。"
  },
  "wrap": {
    "transfer": "增加第四条路径：候选在 50% 通过但 100% 还没采样，写出它的状态。"
  }
};

export const slides = buildSlides(DAY);
