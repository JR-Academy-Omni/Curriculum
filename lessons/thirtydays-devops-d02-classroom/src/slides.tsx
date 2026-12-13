import { type Day, buildSlides } from "./desk";

/* 30 天入门 DevOps · Day 2: the lesson's own material (jr-ai-learning devops-course, status-desk-http-contract). */

const DAY: Day = {
  "welcome": {
    "hero": "写下 HTTP 响应约定",
    "lead": "让验收发现错误状态码、错版本和无效的业务响应。",
    "outcome": "一张三条验收的接口表",
    "items": [
      [
        "成功",
        "/status → 200 · operational · 版本"
      ],
      [
        "未知路径",
        "→ 404"
      ],
      [
        "数据源不可用",
        "/status → 503"
      ]
    ]
  },
  "idea": {
    "title": "一张接口表",
    "left": [
      {
        "kind": "table",
        "at": 0,
        "caption": "接口表",
        "head": [
          "请求路径",
          "预期状态码",
          "业务字段",
          "响应版本"
        ],
        "rows": [
          {
            "cells": [
              "GET /status",
              "200",
              "state operational · feed current",
              "v1.1.0"
            ],
            "mark": "ok",
            "at": 1
          },
          {
            "cells": [
              "GET /missing",
              "404",
              "error not_found",
              "v1.1.0"
            ],
            "mark": "warn",
            "at": 1
          },
          {
            "cells": [
              "GET /status",
              "503",
              "error feed_unavailable",
              "v1.1.0"
            ],
            "mark": "bad",
            "at": 2
          }
        ]
      },
      {
        "kind": "formula",
        "at": 3,
        "small": "验收次序",
        "text": "路径 → 状态码 → 版本 → 业务字段",
        "hi": "任何一项不符就暂停"
      }
    ]
  },
  "rows": {
    "title": "四行验收",
    "caption": "Day 2 练习资料",
    "items": [
      {
        "field": "GET /status",
        "ev": "healthy · v1.1.0 · 200 · {\"state\":\"operational\",\"feed\":\"current\"}",
        "result": "接受：200，版本是候选 v1.1.0，state 与 feed 都符合约定。",
        "at": 0
      },
      {
        "field": "GET /missing",
        "ev": "v1.1.0 · 404 · {\"error\":\"not_found\"}",
        "result": "拒绝未知路径，保留 404 并检查请求路由。",
        "at": 1
      },
      {
        "field": "GET /status",
        "ev": "v1.1.0 · 503 · {\"error\":\"feed_unavailable\"}",
        "result": "业务暂不可用；保留 503，检查数据来源和出错版本。",
        "at": 2
      },
      {
        "field": "错误版本",
        "ev": "expected v1.1.0 · received 200 from v1.0.0",
        "result": "验收失败；确认请求直接送到了候选，而非稳定版。",
        "at": 3
      }
    ]
  },
  "check": {
    "q": [
      "候选版验收：返回 200、字段都对，可响应版本是 v1.0.0。能通过吗？",
      "Candidate acceptance: 200 and correct fields, but the response release is v1.0.0. Does it pass?"
    ],
    "options": [
      {
        "label": [
          "能，200 就是成功",
          "Yes, 200 means success"
        ],
        "outcome": "wrong:only200"
      },
      {
        "label": [
          "能，业务字段都对就行",
          "Yes, the business fields are right"
        ],
        "outcome": "wrong:fields"
      },
      {
        "label": [
          "不能，版本不对，要直连候选版再验",
          "No. The release is wrong; probe the candidate directly"
        ],
        "outcome": "correct"
      }
    ],
    "right": "版本不对，验收失败",
    "retry": "看右边：期望的版本和收到的版本一样吗？",
    "side": [
      {
        "kind": "code",
        "caption": "第四行资料",
        "text": "expected  v1.1.0\nreceived  200 from v1.0.0"
      }
    ]
  },
  "demo": {
    "title": "请 AI 审一行",
    "ask": "只看这条资料：expected v1.1.0 · received 200 from v1.0.0。请帮我检查「错误版本」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "marks": [
      "先指出要核对的一项"
    ],
    "reply": [
      {
        "text": "写成：验收失败；确认请求直接送到了候选，而非稳定版。",
        "at": 2
      },
      {
        "text": "回到直连候选地址验证，回执保留期望与实际版本。",
        "at": 3
      }
    ]
  },
  "practice": {
    "task": "打开 Status Desk 发布控制台读发布清单，填好接口表四列和三条验收，再审一个版本错误的 200。",
    "checks": [
      {
        "id": "version",
        "text": "200 但版本错误的那一行，结论是验收失败"
      },
      {
        "id": "split",
        "text": "404 和 503 分开写原因和排查方向"
      },
      {
        "id": "columns",
        "text": "每行都有路径、状态码、业务字段、响应版本"
      },
      {
        "id": "fields",
        "text": "成功那行不只断言 200，还查了 state 和 feed"
      }
    ],
    "copyLabel": "拿不准时，发给你用的 AI（换成你卡住的那一行）",
    "copy": "只看这条资料：v1.1.0 · 503 · {\"error\":\"feed_unavailable\"}。请帮我检查「GET /status」该怎样用可复核的证据写清楚，先指出要核对的一项。"
  },
  "verify": {
    "title": "三个常见错误",
    "mistakes": [
      [
        "只断言 200",
        "增加版本、state 和 feed 的检查。"
      ],
      [
        "404 和 503 合并成失败",
        "按路径不存在和上游不可用分开分类。"
      ],
      [
        "把错版本的 200 当候选证据",
        "回到直连候选地址验证，回执保留期望与实际版本。"
      ]
    ],
    "note": "验收次序：路径 → 状态码 → 版本 → 业务字段。任何一项不符都暂停候选验收。"
  },
  "wrap": {
    "transfer": "给库存查询增加一条“库存为零仍应返回 200”的验收。"
  }
};

export const slides = buildSlides(DAY);
