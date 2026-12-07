import { type Day, buildSlides } from "./desk";

/* 30 天入门 DevOps · Day 20: the lesson's own material (jr-ai-learning devops-course, status-desk-actionable-alert). */

const DAY: Day = {
  "welcome": {
    "hero": "写一条能采取行动的告警",
    "lead": "值班人看到告警，就知道去哪里取证、先做什么。",
    "outcome": "一张告警卡",
    "items": [
      [
        "范围",
        "v1.1.0 · /status · 10%"
      ],
      [
        "证据",
        "候选 8/20 = 40% · 稳定 0/180"
      ],
      [
        "第一动作",
        "暂停放量 → 核实 → 回切 v1.0.0"
      ]
    ]
  },
  "idea": {
    "title": "半夜看到也知道怎么做",
    "left": [
      {
        "kind": "cards",
        "cols": 2,
        "items": [
          {
            "k": "范围",
            "v": "版本 · 路径 · 受影响流量",
            "tone": "sky",
            "at": 0
          },
          {
            "k": "证据",
            "v": "候选 8/20 · 稳定 0/180，带分母",
            "tone": "coral",
            "at": 1
          },
          {
            "k": "第一动作",
            "v": "暂停放量 → 分版本观测 → 回切 v1.0.0",
            "tone": "sunshine",
            "at": 2
          },
          {
            "k": "关单条件",
            "v": "候选 0% · /status 200 · v1.0.0",
            "tone": "mint",
            "at": 2
          }
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "tone": "warn",
        "text": "告警写现象和证据，不写死原因"
      }
    ]
  },
  "rows": {
    "title": "告警卡四格",
    "caption": "Day 20 练习资料",
    "items": [
      {
        "field": "范围",
        "ev": "GET /status · v1.1.0 · candidate 10%",
        "result": "标题：v1.1.0 状态查询错误率超限，当前接收 10% 流量。",
        "at": 0
      },
      {
        "field": "证据",
        "ev": "candidate 8/20 5xx · stable 0/180",
        "result": "本窗候选 40% 超过 5%，稳定版 0%。高延迟告警按同样结构写：p95 320 ms > 200 ms，5xx 为 0%。",
        "at": 1
      },
      {
        "field": "第一动作",
        "ev": "promotion blocked · stable healthy",
        "result": "值班人暂停放量，打开分版本观测，核实后回切 v1.0.0。",
        "at": 2
      },
      {
        "field": "关单",
        "ev": "candidate 0% · GET /status 200 · v1.0.0",
        "result": "读回路由及业务响应，再关单。根因留待排查。",
        "at": 3
      }
    ]
  },
  "check": {
    "q": [
      "哪个告警标题能让值班的人不用猜？",
      "Which alert title leaves nothing for the on-call person to guess?"
    ],
    "options": [
      {
        "label": [
          "服务异常",
          "Service error"
        ],
        "outcome": "wrong:vague"
      },
      {
        "label": [
          "v1.1.0 状态查询 5xx 40%（8/20），当前接收 10% 流量",
          "v1.1.0 /status 5xx 40% (8/20), taking 10% of traffic"
        ],
        "outcome": "correct"
      },
      {
        "label": [
          "新版本代码有 bug，导致服务失败",
          "A code bug in the new release broke the service"
        ],
        "outcome": "wrong:cause"
      }
    ],
    "right": "版本、路径、流量、证据",
    "retry": "想一想：值班的人需要知道什么？",
    "side": [
      {
        "kind": "table",
        "head": [
          "版本",
          "流量",
          "5xx"
        ],
        "rows": [
          {
            "cells": [
              "v1.0.0",
              "90%",
              "0/180"
            ],
            "mark": "ok"
          },
          {
            "cells": [
              "v1.1.0",
              "10%",
              "8/20"
            ],
            "mark": "bad"
          }
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 核对第一动作",
    "ask": "只看这条资料：promotion blocked · stable healthy。请帮我检查「第一动作」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "marks": [
      "先指出要核对的一项"
    ],
    "reply": [
      {
        "text": "写成：值班人暂停放量，打开分版本观测，核实后回切 v1.0.0。",
        "at": 2
      },
      {
        "text": "告警保留现象和证据，让值班人核实原因。",
        "at": 3
      }
    ]
  },
  "practice": {
    "task": "在 CareerOS 用回归窗口数据写一张告警卡，写清阈值、请求数、版本和影响范围；把第一动作放进正文，再把高延迟场景改写成单独一条告警。",
    "checks": [
      {
        "id": "noguess",
        "text": "接到告警的人不用猜出错版本和下一步"
      },
      {
        "id": "evidence",
        "text": "短窗观测写成证据，没有直接宣称根因"
      },
      {
        "id": "scope",
        "text": "写清了阈值、请求数、版本和影响范围"
      },
      {
        "id": "latency",
        "text": "高延迟告警用同样结构，并注明 0% 5xx"
      }
    ],
    "copyLabel": "拿不准时，发到中间对话框（换成你卡住的那一格）",
    "copy": "只看这条资料：candidate 0% · GET /status 200 · v1.0.0。请帮我检查「关单」该怎样用可复核的证据写清楚，先指出要核对的一项。"
  },
  "verify": {
    "title": "三个常见错误",
    "mistakes": [
      [
        "标题只有“服务异常”",
        "写出版本、路径和受影响流量。"
      ],
      [
        "把故障原因写死",
        "告警保留现象和证据，让值班人核实原因。"
      ],
      [
        "无关单条件",
        "加候选 0%、旧版业务 200 和响应版本。"
      ]
    ],
    "note": "次要告警可按同结构写 p95 320 ms > 200 ms，同时保留 0% 5xx。"
  },
  "wrap": {
    "transfer": "如果稳定版也出现大量 5xx，补一个需要先判断共同依赖再决定回滚的分支。"
  }
};

export const slides = buildSlides(DAY);
