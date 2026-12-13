import { type Day, buildSlides } from "./desk";

/* 30 天入门 DevOps · Day 13: the lesson's own material (jr-ai-learning devops-course, status-desk-half-rollout). */

const DAY: Day = {
  "welcome": {
    "hero": "在 50% 重新采样",
    "lead": "换了流量条件，就重新取证，不拿旧窗口批准下一步。",
    "outcome": "一条 50% 放量记录",
    "items": [
      [
        "切流后",
        "旧观测清空"
      ],
      [
        "新窗",
        "稳定与候选各 100 次"
      ],
      [
        "候选",
        "0% 5xx · p95 86 ms"
      ]
    ]
  },
  "idea": {
    "title": "换了比例，就换窗口",
    "left": [
      {
        "kind": "table",
        "at": 0,
        "caption": "第一窗 · 10%",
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
              "—",
              "—"
            ],
            "mark": "muted"
          },
          {
            "cells": [
              "v1.1.0",
              "20",
              "0%",
              "86 ms"
            ],
            "mark": "ok"
          }
        ]
      },
      {
        "kind": "versions",
        "at": 1,
        "items": [
          {
            "name": "v1.0.0",
            "role": "稳定版",
            "pct": 50,
            "tone": "mint"
          },
          {
            "name": "v1.1.0",
            "role": "候选版",
            "pct": 50,
            "tone": "sky",
            "note": "窗口暂空"
          }
        ]
      }
    ],
    "right": [
      {
        "kind": "table",
        "at": 2,
        "caption": "第二窗 · 50%",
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
              "100",
              "—",
              "—"
            ],
            "mark": "muted"
          },
          {
            "cells": [
              "v1.1.0",
              "100",
              "0/100",
              "86 ms"
            ],
            "mark": "ok"
          }
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "tone": "sun",
        "text": "两窗都留在发布记录里，按顺序复原"
      }
    ]
  },
  "rows": {
    "title": "50% 放量四格",
    "caption": "Day 13 练习资料",
    "items": [
      {
        "field": "保留旧窗",
        "ev": "10% · candidate 20 · 0% · 86 ms",
        "result": "保留第一窗为 10% 的证据。",
        "at": 0
      },
      {
        "field": "切到新权重",
        "ev": "50% · no window",
        "result": "权重 50:50，窗口暂空，继续放量不可用。",
        "at": 1
      },
      {
        "field": "50% 新窗",
        "ev": "stable 100 · candidate 100 · 0/100 · 86 ms",
        "result": "用新窗候选 100 次、0% 和 86 ms 作决定。",
        "at": 2
      },
      {
        "field": "下一动作",
        "ev": "100 ≥ 20 · 0 ≤ 5% · 86 ≤ 200",
        "result": "写允许 100%；到全量后仍需重新采样。",
        "at": 3
      }
    ]
  },
  "check": {
    "q": [
      "刚切到 50%，新窗口还空着。放量到 100% 的按钮能点吗？",
      "You just routed 50% and the new window is empty. Can you promote to 100%?"
    ],
    "options": [
      {
        "label": [
          "能，10% 那一窗已经通过了",
          "Yes, the 10% window already passed"
        ],
        "outcome": "wrong:oldwindow"
      },
      {
        "label": [
          "能，分母沿用 20 次就行",
          "Yes, reuse the denominator of 20"
        ],
        "outcome": "wrong:olddenom"
      },
      {
        "label": [
          "不能，先观察 50% 的新窗口",
          "No. Observe the new 50% window first"
        ],
        "outcome": "correct"
      }
    ],
    "right": "新比例，要新证据",
    "retry": "想一想：50% 这一窗里现在有数据吗？",
    "side": [
      {
        "kind": "versions",
        "items": [
          {
            "name": "v1.0.0",
            "role": "稳定版",
            "pct": 50,
            "tone": "mint"
          },
          {
            "name": "v1.1.0",
            "role": "候选版",
            "pct": 50,
            "tone": "sky",
            "note": "新窗口：空"
          }
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 核对 50% 新窗",
    "ask": "只看这条资料：stable 100 · candidate 100 · 0/100 · 86 ms。请帮我检查「50% 新窗」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "marks": [
      "先指出要核对的一项"
    ],
    "reply": [
      {
        "text": "写成：用新窗候选 100 次、0% 和 86 ms 作决定。",
        "at": 2
      },
      {
        "text": "核对新窗分母是 100；旧窗的 20 次只证明 10%。",
        "at": 3
      }
    ]
  },
  "practice": {
    "task": "打开 Status Desk 发布控制台，保存 10% 回执；放量到 50%，看采样前下一次放量按钮能否使用，再观察 200 次并更新决策表。",
    "checks": [
      {
        "id": "newwindow",
        "text": "50% 的决策引用新窗的 100 次候选请求"
      },
      {
        "id": "trace",
        "text": "两窗都能从发布记录追溯，旧窗没被写成新窗"
      },
      {
        "id": "saved",
        "text": "放量前保存了 10% 回执的版本、请求数和判定"
      },
      {
        "id": "button",
        "text": "记下了采样前继续放量按钮不可用"
      }
    ],
    "copyLabel": "拿不准时，发给你用的 AI（换成你卡住的那一格）",
    "copy": "只看这条资料：50% · no window。请帮我检查「切到新权重」该怎样用可复核的证据写清楚，先指出要核对的一项。"
  },
  "verify": {
    "title": "三个常见错误",
    "mistakes": [
      [
        "拿旧窗当新证据",
        "读取切流后生成的独立记录。"
      ],
      [
        "写 50% 但分母仍为 20",
        "核对新窗分母是 100。"
      ],
      [
        "丢弃旧窗",
        "在发布记录保留两个不同权重的窗口。"
      ]
    ],
    "note": "用 10% 和 50% 两条记录复原顺序，避免复核人只看到最后数字。"
  },
  "wrap": {
    "transfer": "如果路由改完后流量减少，写出等待、停止与补样的具体边界。"
  }
};

export const slides = buildSlides(DAY);
