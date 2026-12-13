import { type Day, buildSlides } from "./desk";

/* 30 天入门 DevOps · Day 14: the lesson's own material (jr-ai-learning devops-course, status-desk-full-rollout). */

const DAY: Day = {
  "welcome": {
    "hero": "完成 100% 放量复核",
    "lead": "在全量条件下确认结果，并留着旧版的回滚位。",
    "outcome": "一份全量回执",
    "items": [
      [
        "候选 v1.1.0",
        "200 次 · 0% 5xx · p95 86 ms"
      ],
      [
        "稳定版",
        "本窗无请求，写无数据"
      ],
      [
        "回退位",
        "v1.0.0 继续保留"
      ]
    ]
  },
  "idea": {
    "title": "切到全量，还差一窗",
    "left": [
      {
        "kind": "flow",
        "chains": [
          {
            "nodes": [
              {
                "t": "50% 通过",
                "s": "只放行",
                "tone": "sky"
              },
              {
                "t": "切到 100%",
                "s": "切换完成",
                "tone": "sunshine"
              },
              {
                "t": "全量新窗",
                "s": "通过才验收",
                "tone": "mint"
              }
            ],
            "edges": [
              "",
              ""
            ],
            "at": 0
          }
        ]
      },
      {
        "kind": "versions",
        "at": 1,
        "items": [
          {
            "name": "v1.0.0",
            "role": "回退位",
            "pct": 0,
            "tone": "plain",
            "note": "保留，可回切"
          },
          {
            "name": "v1.1.0",
            "role": "候选版",
            "pct": 100,
            "tone": "mint"
          }
        ]
      }
    ],
    "right": [
      {
        "kind": "table",
        "at": 2,
        "caption": "全量新窗",
        "head": [
          "版本",
          "请求",
          "5xx",
          "p95"
        ],
        "rows": [
          {
            "cells": [
              "v1.1.0",
              "200",
              "0/200",
              "86 ms"
            ],
            "mark": "ok"
          },
          {
            "cells": [
              "v1.0.0",
              "0",
              "—",
              "—"
            ],
            "mark": "warn",
            "at": 3
          }
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "tone": "sun",
        "text": "零请求 → 无数据，不写 0% 或 0 ms"
      }
    ]
  },
  "rows": {
    "title": "全量复核四格",
    "caption": "Day 14 练习资料",
    "items": [
      {
        "field": "上一档",
        "ev": "50% · 100 candidate requests · pass",
        "result": "50% 窗口只允许进入全量，未证明全量健康。",
        "at": 0
      },
      {
        "field": "全量刚切换",
        "ev": "v1.1.0 100% · new window empty",
        "result": "全量已切换，验收仍待新窗。",
        "at": 1
      },
      {
        "field": "全量观测",
        "ev": "candidate 200 · 0/200 · p95 86 ms",
        "result": "全量窗通过，确认 v1.1.0 发布验收。",
        "at": 2
      },
      {
        "field": "稳定回退位",
        "ev": "stable 0 requests · 5xx — · p95 —",
        "result": "稳定版本窗无数据，仍保留 v1.0.0 作为可核验回退目标。",
        "at": 3
      }
    ]
  },
  "check": {
    "q": [
      "全量窗口里稳定版 0 次请求。它的 5xx 比例该填什么？",
      "In the full-rollout window stable got 0 requests. What goes in its 5xx rate?"
    ],
    "options": [
      {
        "label": [
          "0%",
          "0%"
        ],
        "outcome": "wrong:zero"
      },
      {
        "label": [
          "无数据",
          "No data"
        ],
        "outcome": "correct"
      },
      {
        "label": [
          "删掉这一行，反正不用了",
          "Delete the row; it is not used any more"
        ],
        "outcome": "wrong:drop"
      }
    ],
    "right": "零请求，没有分母",
    "retry": "想一想：0 次请求，能算出比例吗？",
    "side": [
      {
        "kind": "table",
        "caption": "全量新窗",
        "head": [
          "版本",
          "请求",
          "5xx",
          "p95"
        ],
        "rows": [
          {
            "cells": [
              "v1.1.0",
              "200",
              "0/200",
              "86 ms"
            ],
            "mark": "ok"
          },
          {
            "cells": [
              "v1.0.0",
              "0",
              "？",
              "？"
            ],
            "mark": "warn"
          }
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 核对稳定回退位",
    "ask": "只看这条资料：stable 0 requests · 5xx — · p95 —。请帮我检查「稳定回退位」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "marks": [
      "先指出要核对的一项"
    ],
    "reply": [
      {
        "text": "写成：稳定版本窗无数据，仍保留 v1.0.0 作为可核验回退目标。",
        "at": 2
      },
      {
        "text": "保留回退位，直至明确关闭回退窗口。",
        "at": 3
      }
    ]
  },
  "practice": {
    "task": "打开 Status Desk 发布控制台，放量到 100%，区分切流完成和发布通过；重新观察，记下候选指标、稳定版无数据和可回切的版本。",
    "checks": [
      {
        "id": "after",
        "text": "全量发布结论写在新窗口通过之后"
      },
      {
        "id": "nodata",
        "text": "稳定版没有请求，没写 0% 5xx 或 0 ms"
      },
      {
        "id": "split",
        "text": "切流完成和发布通过分开写"
      },
      {
        "id": "fallback",
        "text": "记下了还能回切的 v1.0.0"
      }
    ],
    "copyLabel": "拿不准时，发给你用的 AI（换成你卡住的那一格）",
    "copy": "只看这条资料：v1.1.0 100% · new window empty。请帮我检查「全量刚切换」该怎样用可复核的证据写清楚，先指出要核对的一项。"
  },
  "verify": {
    "title": "三个常见错误",
    "mistakes": [
      [
        "全量按钮点下即结案",
        "在 100% 重新采样并等待通过。"
      ],
      [
        "零请求填 0%",
        "比例和延迟填无数据。"
      ],
      [
        "立即清理旧版",
        "保留回退位直至明确关闭回退窗口。"
      ]
    ],
    "note": "最终回执同时附全量权重、响应版本和新窗分母，单独记录回退目标。"
  },
  "wrap": {
    "transfer": "若全量窗口在候选收到 18 次后停止，写出当前状态及下一动作。"
  }
};

export const slides = buildSlides(DAY);
