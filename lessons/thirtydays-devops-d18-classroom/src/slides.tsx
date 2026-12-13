import { type Day, buildSlides } from "./desk";

/* 30 天入门 DevOps · Day 18: the lesson's own material (jr-ai-learning devops-course, status-desk-p95-latency). */

const DAY: Day = {
  "welcome": {
    "hero": "用 p95 发现慢请求",
    "lead": "在没有 5xx 的情况下，识别用户仍会遇到的延迟。",
    "outcome": "一张延迟判定",
    "items": [
      [
        "候选 v1.1.0",
        "20 次 · 0 次 5xx · p95 320 ms"
      ],
      [
        "稳定 v1.0.0",
        "p95 72 ms"
      ],
      [
        "判定",
        "超过 200 ms，停止放量"
      ]
    ]
  },
  "idea": {
    "title": "没报错，也可能很慢",
    "left": [
      {
        "kind": "formula",
        "at": 0,
        "small": "p95 的位置",
        "text": "rank = ceil(n × 0.95)"
      },
      {
        "kind": "formula",
        "at": 1,
        "small": "候选 20 次",
        "text": "ceil(20 × 0.95) = 19 → 第 19 位 = 320 ms"
      }
    ],
    "right": [
      {
        "kind": "table",
        "at": 2,
        "caption": "同一窗口 · GET /status",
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
              "72 ms"
            ],
            "mark": "ok"
          },
          {
            "cells": [
              "v1.1.0",
              "20",
              "0/20",
              "320 ms"
            ],
            "mark": "bad"
          }
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "tone": "warn",
        "text": "门禁：错误率和延迟同时通过，0% 错误也救不了慢"
      }
    ]
  },
  "rows": {
    "title": "延迟判定四格",
    "caption": "Day 18 练习资料",
    "items": [
      {
        "field": "稳定延迟",
        "ev": "v1.0.0 · 180 × 72 ms",
        "result": "p95 = 72 ms",
        "at": 0
      },
      {
        "field": "候选延迟",
        "ev": "v1.1.0 · 20 × 320 ms",
        "result": "rank ceil(20 × 0.95) = 19 · p95 = 320 ms",
        "at": 1
      },
      {
        "field": "错误信号",
        "ev": "v1.1.0 · 0/20 5xx",
        "result": "错误率通过，延迟失败。",
        "at": 2
      },
      {
        "field": "处置",
        "ev": "320 ms > 200 ms · stable 72 ms",
        "result": "停止放量并回滚，用 /status 复核旧版本。",
        "at": 3
      }
    ]
  },
  "check": {
    "q": [
      "候选 0 次错误，p95 320 ms，门槛 200 ms。能继续放量吗？",
      "The candidate has 0 errors and p95 320 ms; the threshold is 200 ms. Can it continue?"
    ],
    "options": [
      {
        "label": [
          "能，0% 错误就够了",
          "Yes, 0% errors is enough"
        ],
        "outcome": "wrong:errorsonly"
      },
      {
        "label": [
          "不能，p95 超过 200 ms，停止放量",
          "No. p95 is over 200 ms, so stop"
        ],
        "outcome": "correct"
      },
      {
        "label": [
          "先拿另一个窗口的稳定版延迟来比",
          "Compare with stable from another window first"
        ],
        "outcome": "wrong:window"
      }
    ],
    "right": "延迟没过，也得停",
    "retry": "想一想：门禁要求几项同时通过？",
    "side": [
      {
        "kind": "table",
        "head": [
          "指标",
          "候选",
          "门槛"
        ],
        "rows": [
          {
            "cells": [
              "5xx",
              "0/20",
              "≤ 5%"
            ],
            "mark": "ok"
          },
          {
            "cells": [
              "p95",
              "320 ms",
              "≤ 200 ms"
            ],
            "mark": "bad"
          }
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 核对候选延迟",
    "ask": "只看这条资料：v1.1.0 · 20 × 320 ms。请帮我检查「候选延迟」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "marks": [
      "先指出要核对的一项"
    ],
    "reply": [
      {
        "text": "写成：rank ceil(20 × 0.95) = 19 · p95 = 320 ms",
        "at": 2
      },
      {
        "text": "按延迟排序取上整后的第 95 百分位位置，不用平均值。",
        "at": 3
      }
    ]
  },
  "practice": {
    "task": "打开 Status Desk 发布控制台，重新开始，选高延迟；完成门禁和 10% 切流后采样，把错误和延迟分开抄入判定表。",
    "checks": [
      {
        "id": "latency",
        "text": "即使 5xx 为 0%，仍因 p95 判失败"
      },
      {
        "id": "same",
        "text": "写清比较的版本、请求路径和同一观察窗"
      },
      {
        "id": "split",
        "text": "错误和延迟分两列抄，没有混成一个结论"
      },
      {
        "id": "retest",
        "text": "写了回滚后用 /status 复测同一路径"
      }
    ],
    "copyLabel": "拿不准时，发给你用的 AI（换成你卡住的那一格）",
    "copy": "只看这条资料：320 ms > 200 ms · stable 72 ms。请帮我检查「处置」该怎样用可复核的证据写清楚，先指出要核对的一项。"
  },
  "verify": {
    "title": "三个常见错误",
    "mistakes": [
      [
        "用平均值代替 p95",
        "按延迟排序，取上整后的第 95 百分位位置。"
      ],
      [
        "因为 0% 错误继续",
        "门禁要求延迟和错误率同时通过。"
      ],
      [
        "比较不同窗口",
        "保留两版同一次窗口和同一路径。"
      ]
    ],
    "note": "本窗延迟由课堂服务条件确定；真实监控必须从实际请求测量延迟。"
  },
  "wrap": {
    "transfer": "如果拿不到延迟指标，写出如何暂停放量并恢复采样。"
  }
};

export const slides = buildSlides(DAY);
