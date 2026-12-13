import { type Day, buildSlides } from "./desk";

/* 30 天入门 DevOps · Day 4: the lesson's own material (jr-ai-learning devops-course, status-desk-baseline). */

const DAY: Day = {
  "welcome": {
    "hero": "记录发布前基线",
    "lead": "先写下流量和版本，再判断发布以后的变化。",
    "outcome": "一份发布前基线",
    "items": [
      [
        "稳定版",
        "v1.0.0 · 100%"
      ],
      [
        "候选版",
        "v1.1.0 · 0%"
      ],
      [
        "当前窗口",
        "请求数、5xx、p95 尚无数据"
      ]
    ]
  },
  "idea": {
    "title": "发布前，先拍一张底",
    "left": [
      {
        "kind": "versions",
        "at": 0,
        "items": [
          {
            "name": "v1.0.0",
            "role": "稳定版",
            "pct": 100,
            "tone": "mint"
          },
          {
            "name": "v1.1.0",
            "role": "候选版",
            "pct": 0,
            "tone": "plain"
          }
        ]
      },
      {
        "kind": "table",
        "at": 1,
        "caption": "当前窗口",
        "head": [
          "版本",
          "请求数",
          "5xx 比例",
          "p95"
        ],
        "rows": [
          {
            "cells": [
              "v1.0.0",
              "—",
              "—",
              "—"
            ],
            "mark": "warn"
          },
          {
            "cells": [
              "v1.1.0",
              "—",
              "—",
              "—"
            ],
            "mark": "warn"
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
            "k": "5xx 比例",
            "v": "失败请求数 ÷ 本版本收到的请求数",
            "tone": "sky"
          },
          {
            "k": "p95",
            "v": "响应时间从快到慢排列，看约 95% 位置，专看较慢的请求",
            "tone": "sunshine"
          }
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "tone": "warn",
        "text": "没采样 = 无数据，不是 0%"
      }
    ]
  },
  "rows": {
    "title": "基线四格",
    "caption": "Day 4 练习资料",
    "items": [
      {
        "field": "稳定版权重",
        "ev": "v1.0.0 · 100%",
        "result": "v1.0.0 接收 100%，保留原路由作为回退目标。",
        "at": 0
      },
      {
        "field": "候选版权重",
        "ev": "v1.1.0 · 0%",
        "result": "v1.1.0 接收 0%，任何门禁都不改变此权重。",
        "at": 1
      },
      {
        "field": "观测字段",
        "ev": "requests — · 5xx — · p95 —",
        "result": "三项均未采样，分母不存在，不能记为零错误率。",
        "at": 2
      },
      {
        "field": "对照条件",
        "ev": "next · GET /status · window = 200 requests",
        "result": "在同一个新窗口观测两版 GET /status，各用本版请求数计算比例。",
        "at": 3
      }
    ]
  },
  "check": {
    "q": [
      "观测表还没采样，5xx 比例这一格该填什么？",
      "The window has not been sampled. What goes in the 5xx rate cell?"
    ],
    "options": [
      {
        "label": [
          "5%，先按门槛填上",
          "5%, the threshold, for now"
        ],
        "outcome": "wrong:threshold"
      },
      {
        "label": [
          "0%，反正没看到错误",
          "0%, since no errors were seen"
        ],
        "outcome": "wrong:zero"
      },
      {
        "label": [
          "无数据，采样完成再算",
          "No data; calculate after sampling"
        ],
        "outcome": "correct"
      }
    ],
    "right": "没采样，就写无数据",
    "retry": "想一想：现在有分母吗？",
    "side": [
      {
        "kind": "table",
        "caption": "当前窗口",
        "head": [
          "版本",
          "请求数",
          "5xx",
          "p95"
        ],
        "rows": [
          {
            "cells": [
              "v1.0.0",
              "—",
              "—",
              "—"
            ],
            "mark": "warn"
          },
          {
            "cells": [
              "v1.1.0",
              "—",
              "—",
              "—"
            ],
            "mark": "warn"
          }
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 核对观测字段",
    "ask": "只看这条资料：requests — · 5xx — · p95 —。请帮我检查「观测字段」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "marks": [
      "先指出要核对的一项"
    ],
    "reply": [
      {
        "text": "写成：三项均未采样，分母不存在，不能记为零错误率。",
        "at": 2
      },
      {
        "text": "先留无数据，采样完成才填比例。",
        "at": 3
      }
    ]
  },
  "practice": {
    "task": "打开 Status Desk 发布控制台，点重新开始，抄下两版身份和比例，把当前窗口标成未观测，再写好对照条件。",
    "checks": [
      {
        "id": "nodata",
        "text": "未采样写成无数据，没有填 0% 错误率"
      },
      {
        "id": "denominators",
        "text": "写明以后用候选和稳定各自的请求数作分母"
      },
      {
        "id": "both",
        "text": "稳定版 v1.0.0 和它的 100% 路由也记下了"
      },
      {
        "id": "same",
        "text": "对照条件要求同一路径、同一个观察窗"
      }
    ],
    "copyLabel": "拿不准时，发给你用的 AI（换成你卡住的那一格）",
    "copy": "只看这条资料：next · GET /status · window = 200 requests。请帮我检查「对照条件」该怎样用可复核的证据写清楚，先指出要核对的一项。"
  },
  "verify": {
    "title": "三个常见错误",
    "mistakes": [
      [
        "未观察填 0%",
        "留无数据，采样完成才填比例。"
      ],
      [
        "将环境切换当成版本比较",
        "固定路径与窗口，记录流量权重。"
      ],
      [
        "只记候选版",
        "记录 v1.0.0 以及它的当前路由，便于复原。"
      ]
    ],
    "note": "保留这个无数据的基线原样，Day 11 的新窗口另加一条。"
  },
  "wrap": {
    "transfer": "遇到凌晨只有 3 次请求的服务，写明你会如何处理不足的样本。"
  }
};

export const slides = buildSlides(DAY);
