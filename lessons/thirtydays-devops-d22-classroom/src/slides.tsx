import { type Day, buildSlides } from "./desk";

/* 30 天入门 DevOps · Day 22: the lesson's own material (jr-ai-learning devops-course, status-desk-verify-recovery). */

const DAY: Day = {
  "welcome": {
    "hero": "核对回滚后服务恢复",
    "lead": "复查用户路径和实际服务版本，并留下回执。",
    "outcome": "一份恢复回执",
    "items": [
      [
        "候选流量",
        "0%"
      ],
      [
        "/status",
        "200 · v1.0.0"
      ],
      [
        "失败窗口",
        "仍然保留"
      ]
    ]
  },
  "idea": {
    "title": "关单要三样同时成立",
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
            "tone": "plain",
            "note": "已退出"
          }
        ]
      },
      {
        "kind": "code",
        "at": 1,
        "caption": "核对恢复",
        "text": "GET /status → 200\nrelease: v1.0.0"
      }
    ],
    "right": [
      {
        "kind": "formula",
        "at": 2,
        "small": "关单条件",
        "text": "候选 0% + /status 200 + v1.0.0"
      },
      {
        "kind": "note",
        "at": 3,
        "tone": "sun",
        "text": "失败窗口和恢复事件分开留，恢复不覆盖失败"
      }
    ]
  },
  "rows": {
    "title": "恢复回执四格",
    "caption": "Day 22 练习资料",
    "items": [
      {
        "field": "故障窗",
        "ev": "v1.1.0 · 10% · 8/20 5xx",
        "result": "失败窗留档，不能被恢复状态覆盖。",
        "at": 0
      },
      {
        "field": "路由读回",
        "ev": "v1.0.0 100% · v1.1.0 0%",
        "result": "确认流量回到 v1.0.0，候选已退出。",
        "at": 1
      },
      {
        "field": "业务读回",
        "ev": "GET /status · 200 · v1.0.0",
        "result": "用用户查询验证旧版真正响应。",
        "at": 2
      },
      {
        "field": "拒绝关单",
        "ev": "200 · v1.1.0",
        "result": "HTTP 成功但版本错误，不关单。检查权重、缓存和查询目标。",
        "at": 3
      }
    ]
  },
  "check": {
    "q": [
      "/status 返回 200，响应版本却是 v1.1.0。能关单吗？",
      "/status returns 200 but the response release is v1.1.0. Can you close?"
    ],
    "options": [
      {
        "label": [
          "不能，版本不对，先查权重、缓存和查询目标",
          "No. The release is wrong; check weights, cache, and target"
        ],
        "outcome": "correct"
      },
      {
        "label": [
          "能，200 就是成功",
          "Yes, 200 means success"
        ],
        "outcome": "wrong:200"
      },
      {
        "label": [
          "能，路由表上候选已经是 0%",
          "Yes, the route table shows the candidate at 0%"
        ],
        "outcome": "wrong:route"
      }
    ],
    "right": "两百之外，还要看是谁在答",
    "retry": "看右边：关单三样，这次少了哪一样？",
    "side": [
      {
        "kind": "table",
        "head": [
          "关单条件",
          "读回"
        ],
        "rows": [
          {
            "cells": [
              "候选 0%",
              "0%"
            ],
            "mark": "ok"
          },
          {
            "cells": [
              "/status",
              "200"
            ],
            "mark": "ok"
          },
          {
            "cells": [
              "响应版本",
              "v1.1.0"
            ],
            "mark": "bad"
          }
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 核对拒绝关单",
    "ask": "只看这条资料：200 · v1.1.0。请帮我检查「拒绝关单」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "marks": [
      "先指出要核对的一项"
    ],
    "reply": [
      {
        "text": "写成：HTTP 成功但版本错误，不关单。检查权重、缓存和查询目标。",
        "at": 2
      },
      {
        "text": "把目标 v1.0.0 写入验证条件。",
        "at": 3
      }
    ]
  },
  "practice": {
    "task": "打开 Status Desk 发布控制台，选业务接口回归，观察失败后回滚到 v1.0.0；查看两版路由比例，点核对恢复，读出路径、状态码和版本。",
    "checks": [
      {
        "id": "actual",
        "text": "同一回执证实旧版本实际响应业务路径"
      },
      {
        "id": "trace",
        "text": "恢复后没有候选流量，且能追溯回滚触发证据"
      },
      {
        "id": "version",
        "text": "目标版本 v1.0.0 写进了验证条件"
      },
      {
        "id": "twoevents",
        "text": "回滚和恢复是两条事件，失败观测没被覆盖"
      }
    ],
    "copyLabel": "拿不准时，发给你用的 AI（换成你卡住的那一格）",
    "copy": "只看这条资料：GET /status · 200 · v1.0.0。请帮我检查「业务读回」该怎样用可复核的证据写清楚，先指出要核对的一项。"
  },
  "verify": {
    "title": "三个常见错误",
    "mistakes": [
      [
        "只查候选 0%",
        "补业务 /status 的实际响应。"
      ],
      [
        "响应正确但版本不核对",
        "把目标 v1.0.0 写入验证条件。"
      ],
      [
        "覆盖失败观测",
        "回滚和恢复另写两条事件。"
      ]
    ],
    "note": "关单同时要求候选权重 0%、业务 200 和稳定版 v1.0.0。"
  },
  "wrap": {
    "transfer": "如果读到 HTTP 200 但版本仍为 v1.1.0，写出拒绝关单和下一项排查。"
  }
};

export const slides = buildSlides(DAY);
