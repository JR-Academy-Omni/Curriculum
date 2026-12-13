import { type Day, buildSlides } from "./desk";

/* 30 天入门 DevOps · Day 9: the lesson's own material (jr-ai-learning devops-course, status-desk-smoke-test). */

const DAY: Day = {
  "welcome": {
    "hero": "跑候选版冒烟检查",
    "lead": "用少数关键请求，快速排除启动和业务约定问题。",
    "outcome": "一份候选冒烟回执",
    "items": [
      [
        "/readyz",
        "200 · 候选版"
      ],
      [
        "/status",
        "200 · 候选版"
      ],
      [
        "覆盖范围",
        "候选的两条门禁请求"
      ]
    ]
  },
  "idea": {
    "title": "切流之前，先敲两下门",
    "left": [
      {
        "kind": "versions",
        "at": 0,
        "items": [
          {
            "name": "v1.0.0",
            "role": "稳定版",
            "pct": 100,
            "tone": "mint",
            "note": "继续服务"
          },
          {
            "name": "v1.2.0",
            "role": "候选版",
            "pct": 0,
            "tone": "plain",
            "note": "冒烟时保持 0%"
          }
        ]
      },
      {
        "kind": "flow",
        "at": 1,
        "chains": [
          {
            "nodes": [
              {
                "t": "门禁",
                "s": "直连候选",
                "tone": "sunshine"
              },
              {
                "t": "/readyz",
                "s": "200 · ready",
                "tone": "mint"
              },
              {
                "t": "/status",
                "s": "200 · north",
                "tone": "mint"
              }
            ],
            "edges": [
              "①",
              "②"
            ]
          }
        ]
      },
      {
        "kind": "note",
        "at": 2,
        "tone": "mint",
        "text": "每条结论绑定：路径 + 状态码 + 候选版本"
      },
      {
        "kind": "note",
        "at": 3,
        "tone": "sun",
        "text": "还没覆盖：持续请求、尾部延迟 → 10% 后在新窗口观测"
      }
    ]
  },
  "rows": {
    "title": "冒烟回执四格",
    "caption": "Day 9 练习资料",
    "items": [
      {
        "field": "/readyz",
        "ev": "200 · v1.2.0 · {\"ready\":true}",
        "result": "通过就绪检查，候选可进入下一项业务检查。",
        "at": 0
      },
      {
        "field": "/status",
        "ev": "200 · v1.2.0 · {\"state\":\"operational\",\"feed\":\"north\"}",
        "result": "通过业务冒烟，状态来源为 north，版本是本次构建。",
        "at": 1
      },
      {
        "field": "流量边界",
        "ev": "stable 100% · candidate 0%",
        "result": "冒烟验证发生在切流前，稳定版继续服务。",
        "at": 2
      },
      {
        "field": "覆盖缺口",
        "ev": "one direct GET /status · no request window",
        "result": "尚未覆盖持续请求和尾部延迟，10% 后另行验证。",
        "at": 3
      }
    ]
  },
  "check": {
    "q": [
      "门禁两条请求都是 200。能说候选版在真实流量下也没问题吗？",
      "Both gate requests returned 200. Can you say the candidate is fine under real traffic?"
    ],
    "options": [
      {
        "label": [
          "能，就绪检查 200 就够了",
          "Yes, /readyz 200 is enough"
        ],
        "outcome": "wrong:readyonly"
      },
      {
        "label": [
          "能，冒烟都过了",
          "Yes, the smoke test passed"
        ],
        "outcome": "wrong:overclaim"
      },
      {
        "label": [
          "不能，冒烟只是一次直连，10% 后另外观测",
          "No. It was one direct probe; observe again after 10%"
        ],
        "outcome": "correct"
      }
    ],
    "right": "冒烟只证明它能答话",
    "retry": "想一想：冒烟见过真实的请求量吗？",
    "side": [
      {
        "kind": "table",
        "head": [
          "门禁请求",
          "结果"
        ],
        "rows": [
          {
            "cells": [
              "/readyz",
              "200 · v1.2.0"
            ],
            "mark": "ok"
          },
          {
            "cells": [
              "/status",
              "200 · v1.2.0 · north"
            ],
            "mark": "ok"
          },
          {
            "cells": [
              "请求窗口",
              "没有"
            ],
            "mark": "warn"
          }
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 核对覆盖缺口",
    "ask": "只看这条资料：one direct GET /status · no request window。请帮我检查「覆盖缺口」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "marks": [
      "先指出要核对的一项"
    ],
    "reply": [
      {
        "text": "写成：尚未覆盖持续请求和尾部延迟，10% 后另行验证。",
        "at": 2
      },
      {
        "text": "注明这只是一次直连的范围，并安排实际窗口观测。",
        "at": 3
      }
    ]
  },
  "practice": {
    "task": "打开 Status Desk 发布控制台，选正常候选版，在流量 0% 时运行门禁；对照 Day 2 的接口约定，标出每条门禁请求覆盖了什么。",
    "checks": [
      {
        "id": "bind",
        "text": "每条通过结论都绑定路径、状态码和候选版"
      },
      {
        "id": "separate",
        "text": "回执把冒烟覆盖和以后的流量观测分开写"
      },
      {
        "id": "zero",
        "text": "门禁运行时候选是 0%，稳定版继续服务"
      },
      {
        "id": "status",
        "text": "确认了用户实际调用的 /status，不只看 /readyz"
      }
    ],
    "copyLabel": "拿不准时，发给你用的 AI（换成你卡住的那一格）",
    "copy": "只看这条资料：200 · v1.2.0 · {\"state\":\"operational\",\"feed\":\"north\"}。请帮我检查「/status」该怎样用可复核的证据写清楚，先指出要核对的一项。"
  },
  "verify": {
    "title": "三个常见错误",
    "mistakes": [
      [
        "通过一个健康接口就算完成",
        "再确认用户实际调用的 /status。"
      ],
      [
        "冒烟时已有 10% 用户流量",
        "门禁前让候选保持 0%。"
      ],
      [
        "声称冒烟覆盖流量回归",
        "注明一次直连范围，安排实际窗口观测。"
      ]
    ],
    "note": "若你构建了 north 制品，门禁后展开回执可直接读出 feed 和版本。使用预置候选时将目标改为 v1.1.0/current。"
  },
  "wrap": {
    "transfer": "给预约读取接口写一条正常请求与一条缺少必填参数的检查。"
  }
};

export const slides = buildSlides(DAY);
