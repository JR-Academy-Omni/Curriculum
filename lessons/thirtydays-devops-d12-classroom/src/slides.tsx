import { type Day, buildSlides } from "./desk";

/* 30 天入门 DevOps · Day 12: the lesson's own material (jr-ai-learning devops-course, status-desk-promotion-rule). */

const DAY: Day = {
  "welcome": {
    "hero": "写出放量判定式",
    "lead": "用能核算的指标和最低样本量来做决定。",
    "outcome": "一张放量判定表",
    "items": [
      [
        "20 次 · 1 次 5xx · 200 ms",
        "继续"
      ],
      [
        "20 次 · 2 次 5xx · 180 ms",
        "停止"
      ],
      [
        "10 次 · 0 次 5xx · 80 ms",
        "补样"
      ]
    ]
  },
  "idea": {
    "title": "三个条件，同时满足",
    "left": [
      {
        "kind": "formula",
        "at": 0,
        "small": "判定式",
        "text": "n ≥ 20 且 errors/n ≤ 0.05 且 p95 ≤ 200 ms"
      },
      {
        "kind": "cards",
        "cols": 3,
        "at": 1,
        "items": [
          {
            "k": "样本",
            "v": "候选至少 20 次请求",
            "tone": "sky"
          },
          {
            "k": "错误比例",
            "v": "分母 = 候选收到的请求数",
            "tone": "coral",
            "at": 2
          },
          {
            "k": "慢请求",
            "v": "p95 不超过 200 ms",
            "tone": "sunshine"
          }
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "tone": "mint",
        "text": "等于门槛算通过；超过任一门槛就停止"
      }
    ]
  },
  "rows": {
    "title": "判定表四行",
    "caption": "Day 12 练习资料",
    "items": [
      {
        "field": "阈值边界",
        "ev": "20 requests · 1 error · 200 ms",
        "result": "1/20 = 5%；三项恰好达标，继续。",
        "at": 0
      },
      {
        "field": "错误率超限",
        "ev": "20 requests · 2 errors · 180 ms",
        "result": "2/20 = 10%；p95 虽达标也须停止。",
        "at": 1
      },
      {
        "field": "样本不足",
        "ev": "10 requests · 0 errors · 80 ms",
        "result": "只收到 10 次，补样后再判；本窗不放量。",
        "at": 2
      },
      {
        "field": "正常候选",
        "ev": "20 requests · 0 errors · 86 ms",
        "result": "20 ≥ 20，0% ≤ 5%，86 ≤ 200；可到 50%。",
        "at": 3
      }
    ]
  },
  "check": {
    "q": [
      "候选 20 次请求、1 次错误、p95 正好 200 ms。能继续吗？",
      "Candidate: 20 requests, 1 error, p95 exactly 200 ms. Can it continue?"
    ],
    "options": [
      {
        "label": [
          "能，三项都没超过门槛",
          "Yes, none of the three exceeds its threshold"
        ],
        "outcome": "correct"
      },
      {
        "label": [
          "不能，正好 5% 就算超了",
          "No, exactly 5% counts as over"
        ],
        "outcome": "wrong:edge"
      },
      {
        "label": [
          "不能，20 次样本不够",
          "No, 20 requests is too few"
        ],
        "outcome": "wrong:sample"
      }
    ],
    "right": "等于门槛，算通过",
    "retry": "再对一遍：规则写的是“不超过”",
    "side": [
      {
        "kind": "table",
        "head": [
          "指标",
          "观测",
          "门槛"
        ],
        "rows": [
          {
            "cells": [
              "请求数",
              "20",
              "≥ 20"
            ],
            "mark": ""
          },
          {
            "cells": [
              "5xx",
              "1/20 = 5%",
              "≤ 5%"
            ],
            "mark": ""
          },
          {
            "cells": [
              "p95",
              "200 ms",
              "≤ 200 ms"
            ],
            "mark": ""
          }
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 核对边界一行",
    "ask": "只看这条资料：20 requests · 1 error · 200 ms。请帮我检查「阈值边界」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "marks": [
      "先指出要核对的一项"
    ],
    "reply": [
      {
        "text": "写成：1/20 = 5%；三项恰好达标，继续。",
        "at": 2
      },
      {
        "text": "样本少且无错误不能直接通过：先核对至少 20 次。",
        "at": 3
      }
    ]
  },
  "practice": {
    "task": "在 CareerOS 打开判定表，写出三项同时满足的规则；用候选请求数作分母逐行算 5xx 比例，再带入正常候选的首次观察。",
    "checks": [
      {
        "id": "edge",
        "text": "等于阈值判通过，超过任一阈值判停止"
      },
      {
        "id": "sample",
        "text": "样本不足那行写补样，没有把 0 次错误当通过"
      },
      {
        "id": "denominator",
        "text": "每行比例都用候选请求数做分母"
      },
      {
        "id": "reason",
        "text": "正常候选那行写了三项各自的理由"
      }
    ],
    "copyLabel": "拿不准时，发到中间对话框（换成你卡住的那一行）",
    "copy": "只看这条资料：10 requests · 0 errors · 80 ms。请帮我检查「样本不足」该怎样用可复核的证据写清楚，先指出要核对的一项。"
  },
  "verify": {
    "title": "三个常见错误",
    "mistakes": [
      [
        "用 200 次作候选分母",
        "用当前候选请求数计算。"
      ],
      [
        "刚好 5% 判失败",
        "规则是 ≤，边界可通过。"
      ],
      [
        "样本少且无错误就通过",
        "先核对至少 20 次。"
      ]
    ],
    "note": "判定式为 n ≥ 20 且 errors/n ≤ 0.05 且 p95 ≤ 200 ms。"
  },
  "wrap": {
    "transfer": "将观察窗口变为 100 次，计算首批 10% 要累计几个等量窗口才能达到最低样本。"
  }
};

export const slides = buildSlides(DAY);
