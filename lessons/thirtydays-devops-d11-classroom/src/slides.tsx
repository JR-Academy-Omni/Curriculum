import { type Day, buildSlides } from "./desk";

/* 30 天入门 DevOps · Day 11: the lesson's own material (jr-ai-learning devops-course, status-desk-first-canary). */

const DAY: Day = {
  "welcome": {
    "hero": "把 10% 流量切给候选版",
    "lead": "限制首次发布的影响，并留下稳定版作对照组。",
    "outcome": "第一次切流回执",
    "items": [
      [
        "v1.0.0",
        "接收 90%"
      ],
      [
        "v1.1.0",
        "接收 10%"
      ],
      [
        "新窗口",
        "切流后另外观察"
      ]
    ]
  },
  "idea": {
    "title": "切一成，留九成作对照",
    "left": [
      {
        "kind": "versions",
        "at": 0,
        "items": [
          {
            "name": "v1.0.0",
            "role": "稳定版",
            "pct": 90,
            "tone": "mint",
            "note": "对照组"
          },
          {
            "name": "v1.1.0",
            "role": "候选版",
            "pct": 10,
            "tone": "sky",
            "note": "首批"
          }
        ]
      },
      {
        "kind": "note",
        "at": 1,
        "tone": "mint",
        "text": "两版合计 100%：影响只有一成，九成留作对照"
      }
    ],
    "right": [
      {
        "kind": "table",
        "at": 2,
        "caption": "新窗 · 200 次请求",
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
            "mark": ""
          },
          {
            "cells": [
              "v1.1.0",
              "20",
              "0/20",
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
        "text": "流量已切换 ≠ 候选健康已验证，分开记"
      }
    ]
  },
  "rows": {
    "title": "第一次切流四格",
    "caption": "Day 11 练习资料",
    "items": [
      {
        "field": "前置门禁",
        "ev": "v1.1.0 gate pass · 0% traffic",
        "result": "门禁通过，保留 0% 的初始权重。",
        "at": 0
      },
      {
        "field": "切流回执",
        "ev": "v1.0.0 90% · v1.1.0 10%",
        "result": "两版权重合计 100%，候选只接 10%。",
        "at": 1
      },
      {
        "field": "新窗",
        "ev": "200 total · stable 180 · candidate 20",
        "result": "稳定版 180 次，候选 20 次，吻合 90:10。",
        "at": 2
      },
      {
        "field": "健康判断",
        "ev": "candidate 0/20 · p95 86 ms",
        "result": "样本和两项指标均达标，允许下一档。",
        "at": 3
      }
    ]
  },
  "check": {
    "q": [
      "刚切到 10%，还没观察新窗口。回执上能写“候选健康”吗？",
      "You just routed 10% and have not observed a new window. Can the receipt say the candidate is healthy?"
    ],
    "options": [
      {
        "label": [
          "能，切流成功了",
          "Yes, the routing change worked"
        ],
        "outcome": "wrong:switched"
      },
      {
        "label": [
          "能，用 10% 推算错误率就行",
          "Yes, estimate the error rate from the 10%"
        ],
        "outcome": "wrong:infer"
      },
      {
        "label": [
          "不能，先观察一个新窗口",
          "No. Observe a new window first"
        ],
        "outcome": "correct"
      }
    ],
    "right": "切流和健康，分开记",
    "retry": "想一想：新窗口里现在有数据吗？",
    "side": [
      {
        "kind": "versions",
        "items": [
          {
            "name": "v1.0.0",
            "role": "稳定版",
            "pct": 90,
            "tone": "mint"
          },
          {
            "name": "v1.1.0",
            "role": "候选版",
            "pct": 10,
            "tone": "sky",
            "note": "新窗口：尚未观察"
          }
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 核对新窗",
    "ask": "只看这条资料：200 total · stable 180 · candidate 20。请帮我检查「新窗」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "marks": [
      "先指出要核对的一项"
    ],
    "reply": [
      {
        "text": "写成：稳定版 180 次，候选 20 次，吻合 90:10。",
        "at": 2
      },
      {
        "text": "分母从观察后的表格抄实际请求数，不用权重推算。",
        "at": 3
      }
    ]
  },
  "practice": {
    "task": "打开 Status Desk 发布控制台，选正常候选、通过门禁；点切入 10% 流量，读回两版比例，再观察 200 次请求。",
    "checks": [
      {
        "id": "sum",
        "text": "两版路由权重合计 100%"
      },
      {
        "id": "separate",
        "text": "回执分开写“流量已切换”和“候选健康已验证”"
      },
      {
        "id": "gatefirst",
        "text": "记录了切流前的权重和门禁结果"
      },
      {
        "id": "counts",
        "text": "核对了稳定 180 次、候选 20 次"
      }
    ],
    "copyLabel": "拿不准时，发给你用的 AI（换成你卡住的那一格）",
    "copy": "只看这条资料：candidate 0/20 · p95 86 ms。请帮我检查「健康判断」该怎样用可复核的证据写清楚，先指出要核对的一项。"
  },
  "verify": {
    "title": "三个常见错误",
    "mistakes": [
      [
        "跳过门禁切流",
        "先从候选 0% 运行门禁。"
      ],
      [
        "把权重当请求数",
        "观察后再从表格抄实际分母。"
      ],
      [
        "切流即判健康",
        "先执行一个新观察窗。"
      ]
    ],
    "note": "先看控制台两张版本卡，再读新窗口，不用 10% 推断错误率。"
  },
  "wrap": {
    "transfer": "把首批比例改成 5%，计算 200 次请求里的候选样本量，并与最小样本门槛比较。"
  }
};

export const slides = buildSlides(DAY);
