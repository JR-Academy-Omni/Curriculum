import { type Day, buildSlides } from "./desk";

/* 30 天入门 DevOps · Day 27: the lesson's own material (jr-ai-learning devops-course, status-desk-healthy-release). */

const DAY: Day = {
  "welcome": {
    "hero": "走完正常发布并留下三段证据",
    "lead": "把一次从门禁到全量的发布，交给别人复核。",
    "outcome": "一份发布交付记录",
    "items": [
      [
        "10%",
        "候选 20 次"
      ],
      [
        "50%",
        "候选 100 次"
      ],
      [
        "100%",
        "候选 200 次 · 三窗都 0% 5xx、p95 86 ms"
      ]
    ]
  },
  "idea": {
    "title": "一道门禁，三个窗口",
    "left": [
      {
        "kind": "flow",
        "chains": [
          {
            "nodes": [
              {
                "t": "门禁",
                "s": "200 / 200",
                "tone": "sky"
              },
              {
                "t": "10%",
                "s": "候选 20",
                "tone": "mint"
              },
              {
                "t": "50%",
                "s": "候选 100",
                "tone": "mint"
              },
              {
                "t": "100%",
                "s": "候选 200",
                "tone": "mint"
              }
            ],
            "edges": [
              "",
              "通过",
              "通过"
            ],
            "at": 0
          }
        ]
      },
      {
        "kind": "formula",
        "at": 2,
        "small": "每窗判定",
        "text": "n ≥ 20 且 errors/n ≤ 0.05 且 p95 ≤ 200 ms"
      }
    ],
    "right": [
      {
        "kind": "table",
        "at": 1,
        "caption": "healthy-release.csv",
        "head": [
          "权重",
          "稳定",
          "候选",
          "5xx",
          "p95"
        ],
        "rows": [
          {
            "cells": [
              "10%",
              "180",
              "20",
              "0",
              "86"
            ],
            "mark": "ok"
          },
          {
            "cells": [
              "50%",
              "100",
              "100",
              "0",
              "86"
            ],
            "mark": "ok"
          },
          {
            "cells": [
              "100%",
              "0",
              "200",
              "0",
              "86"
            ],
            "mark": "ok"
          }
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "tone": "sun",
        "text": "完成状态看 100% 那一窗；v1.0.0 回退位保留"
      }
    ]
  },
  "rows": {
    "title": "发布交付四格",
    "caption": "Day 27 练习资料",
    "items": [
      {
        "field": "门禁",
        "ev": "v1.1.0 · /readyz 200 · /status 200",
        "result": "通过，候选仍为 0%。回退位 v1.0.0：候选 5xx 超 5% 或 p95 超 200 ms 即回切，再核对 /status 200 · v1.0.0。",
        "at": 0
      },
      {
        "field": "10%",
        "ev": "stable 180 · candidate 20 · 0/20 · 86 ms",
        "result": "第一次观察通过，允许 50%。",
        "at": 1
      },
      {
        "field": "50%",
        "ev": "stable 100 · candidate 100 · 0/100 · 86 ms",
        "result": "第二次观察通过，允许 100%。",
        "at": 2
      },
      {
        "field": "100%",
        "ev": "stable 0 · candidate 200 · 0/200 · 86 ms",
        "result": "第三次观察通过，v1.1.0 发布已复核。稳定版本窗 0 次请求，5xx 和 p95 记无数据。",
        "at": 3
      }
    ]
  },
  "check": {
    "q": [
      "交接记录只留 100% 那一窗，够吗？",
      "Is keeping only the 100% window enough for the handover?"
    ],
    "options": [
      {
        "label": [
          "够，最后一窗通过就行",
          "Yes, the last window passing is enough"
        ],
        "outcome": "wrong:lastonly"
      },
      {
        "label": [
          "不够，三窗都留，各自绑权重和分母",
          "No. Keep all three, each with weight and denominator"
        ],
        "outcome": "correct"
      },
      {
        "label": [
          "把三窗合成 320 次一起报",
          "Merge the windows into one 320-request total"
        ],
        "outcome": "wrong:merge"
      }
    ],
    "right": "三窗各证明一档",
    "retry": "想一想：复核的人怎么知道前两档观察过？",
    "side": [
      {
        "kind": "table",
        "head": [
          "权重",
          "候选请求",
          "判定"
        ],
        "rows": [
          {
            "cells": [
              "10%",
              "20",
              "通过"
            ],
            "mark": "ok"
          },
          {
            "cells": [
              "50%",
              "100",
              "通过"
            ],
            "mark": "ok"
          },
          {
            "cells": [
              "100%",
              "200",
              "通过"
            ],
            "mark": "ok"
          }
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 核对全量窗",
    "ask": "只看这条资料：stable 0 · candidate 200 · 0/200 · 86 ms。请帮我检查「100%」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "marks": [
      "先指出要核对的一项"
    ],
    "reply": [
      {
        "text": "写成：第三次观察通过，v1.1.0 发布已复核，保留 v1.0.0 回退位。",
        "at": 2
      },
      {
        "text": "该窗无稳定版分母，留无数据，不报 0%。",
        "at": 3
      }
    ]
  },
  "practice": {
    "task": "打开 Status Desk 发布控制台，选正常候选版，通过门禁后按顺序切入三个权重；每次切流后采样记录当前窗数据和判定，再给交接人附上原稳定版、回滚触发规则和恢复核对方式。",
    "checks": [
      {
        "id": "bind",
        "text": "三个观察窗都与对应权重和候选版本绑定"
      },
      {
        "id": "final",
        "text": "完成状态建立在 100% 的最后一次采样上"
      },
      {
        "id": "nodata",
        "text": "全量窗稳定版零请求写无数据"
      },
      {
        "id": "handover",
        "text": "附了原稳定版、回滚触发规则和恢复核对方式"
      }
    ],
    "copyLabel": "拿不准时，发给你用的 AI（换成你卡住的那一格）",
    "copy": "只看这条资料：stable 100 · candidate 100 · 0/100 · 86 ms。请帮我检查「50%」该怎样用可复核的证据写清楚，先指出要核对的一项。"
  },
  "verify": {
    "title": "三个常见错误",
    "mistakes": [
      [
        "只保存最后一窗",
        "交接保留三份独立观测。"
      ],
      [
        "稳定无流量时报 0%",
        "该窗无稳定版分母，留无数据。"
      ],
      [
        "验收后立即删除旧版本",
        "保留可复核回退位，待明确关闭窗口。"
      ]
    ],
    "note": "三窗顺序和分母都要能读回。自建候选时替换为实际登记的版本和摘要。"
  },
  "wrap": {
    "transfer": "如果 50% 窗口突然超过错误门槛，标出停止点并重写最终回执。"
  }
};

export const slides = buildSlides(DAY);
