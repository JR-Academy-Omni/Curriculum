import { type Day, buildSlides } from "./desk";

/* 30 天入门 DevOps · Day 3: the lesson's own material (jr-ai-learning devops-course, status-desk-probe-separation). */

const DAY: Day = {
  "welcome": {
    "hero": "区分存活、就绪与业务成功",
    "lead": "知道哪一种探针，能回答哪一种故障问题。",
    "outcome": "一张探针责任表",
    "items": [
      [
        "/livez 失败",
        "先查进程"
      ],
      [
        "/readyz 失败",
        "先停止接流量"
      ],
      [
        "/status 失败",
        "先查业务链路和候选版本"
      ]
    ]
  },
  "idea": {
    "title": "三个路径，三个问题",
    "left": [
      {
        "kind": "cards",
        "cols": 3,
        "items": [
          {
            "k": "/livez · 存活",
            "v": "进程能不能应答？失败先查进程是否启动。",
            "tone": "sky",
            "at": 0
          },
          {
            "k": "/readyz · 就绪",
            "v": "能不能接流量？失败先停止把流量送过去。",
            "tone": "sunshine",
            "at": 1
          },
          {
            "k": "/status · 业务",
            "v": "用户能不能拿到状态？失败查业务链路和候选版本。",
            "tone": "coral",
            "at": 2
          }
        ]
      },
      {
        "kind": "table",
        "at": 3,
        "head": [
          "/livez",
          "/readyz",
          "/status",
          "说明"
        ],
        "rows": [
          {
            "cells": [
              "200",
              "200",
              "503",
              "进程活着，业务查询失败"
            ],
            "mark": "bad"
          }
        ]
      }
    ]
  },
  "rows": {
    "title": "一张探针责任表",
    "caption": "Day 3 练习资料",
    "items": [
      {
        "field": "/livez",
        "ev": "200 · {\"live\":true}",
        "result": "进程可应答。若失败，先查进程是否启动。",
        "at": 0
      },
      {
        "field": "/readyz",
        "ev": "200 · {\"ready\":true}",
        "result": "实例可接流量。若失败，先停止把流量送往该实例。",
        "at": 1
      },
      {
        "field": "/status",
        "ev": "503 · v1.1.0 · {\"error\":\"feed_unavailable\"}",
        "result": "用户拿不到状态；检查 v1.1.0 的 feed 读取路径。",
        "at": 2
      },
      {
        "field": "处理决定",
        "ev": "200 / 200 / 503",
        "result": "不继续放量；探针还活着，但业务查询失败。",
        "at": 3
      }
    ]
  },
  "check": {
    "q": [
      "/livez 200、/readyz 200、/status 503。这个故障现在能关吗？",
      "/livez 200, /readyz 200, /status 503. Can you close the incident now?"
    ],
    "options": [
      {
        "label": [
          "不能，用户拿不到状态，先不继续放量",
          "No. Users cannot get a status; hold the rollout"
        ],
        "outcome": "correct"
      },
      {
        "label": [
          "能，进程还活着",
          "Yes, the process is alive"
        ],
        "outcome": "wrong:alive"
      },
      {
        "label": [
          "先把所有实例都重启一遍",
          "Restart every instance first"
        ],
        "outcome": "wrong:restart"
      }
    ],
    "right": "业务失败，故障没结束",
    "retry": "想一想：用户那边拿到的是什么？",
    "side": [
      {
        "kind": "table",
        "head": [
          "路径",
          "结果"
        ],
        "rows": [
          {
            "cells": [
              "/livez",
              "200 · live"
            ],
            "mark": "ok"
          },
          {
            "cells": [
              "/readyz",
              "200 · ready"
            ],
            "mark": "ok"
          },
          {
            "cells": [
              "/status",
              "503 · v1.1.0 · feed_unavailable"
            ],
            "mark": "bad"
          }
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 核对决定",
    "ask": "只看这条资料：200 / 200 / 503。请帮我检查「处理决定」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "marks": [
      "先指出要核对的一项"
    ],
    "reply": [
      {
        "text": "写成：不继续放量；探针还活着，但业务查询失败。",
        "at": 2
      },
      {
        "text": "恢复前要求候选的 /status 返回 200 和正确版本。",
        "at": 3
      }
    ]
  },
  "practice": {
    "task": "打开 Status Desk 发布控制台，读清单里的三个路径，各写一句它能确认的事，再填入 200、200、503，圈出用户遇到的错误。",
    "checks": [
      {
        "id": "explain",
        "text": "同一张表能解释 200、200、503 为什么同时成立"
      },
      {
        "id": "version",
        "text": "排查保留出错版本，没拿稳定版的 200 当候选证据"
      },
      {
        "id": "each",
        "text": "三个路径都写了失败时先查哪里"
      },
      {
        "id": "decision",
        "text": "处理决定写的是不继续放量"
      }
    ],
    "copyLabel": "拿不准时，发给你用的 AI（换成你卡住的那一格）",
    "copy": "只看这条资料：503 · v1.1.0 · {\"error\":\"feed_unavailable\"}。请帮我检查「/status」该怎样用可复核的证据写清楚，先指出要核对的一项。"
  },
  "verify": {
    "title": "三个常见错误",
    "mistakes": [
      [
        "进程活着就关闭故障",
        "读 /status 的业务错误，恢复前要求 200 和正确版本。"
      ],
      [
        "失败立即重启所有实例",
        "先确认就绪与业务故障的范围；把故障实例从路由中隔离。"
      ],
      [
        "从稳定版采样验证候选",
        "并排保留版本标识，候选状态必须来自候选。"
      ]
    ],
    "note": "可复现方式：在控制台选择业务接口回归，门禁可通过；10% 窗口才暴露间歇性 503。"
  },
  "wrap": {
    "transfer": "邮件查询进程在线但依赖暂时不可读，写出一条就绪策略和一条独立业务检查。"
  }
};

export const slides = buildSlides(DAY);
