import { type Day, buildSlides } from "./desk";

/* 30 天入门 DevOps · Day 7: the lesson's own material (jr-ai-learning devops-course, status-desk-release-identity). */

const DAY: Day = {
  "welcome": {
    "hero": "固定发布身份",
    "lead": "让检查和回滚，都指向同一份明确的制品。",
    "outcome": "一份双版本交付清单",
    "items": [
      [
        "当前版",
        "回滚目标 · 制品摘要"
      ],
      [
        "候选版",
        "验证目标 · 制品摘要"
      ],
      [
        "摘要未知",
        "留空，阻断正式发布"
      ]
    ]
  },
  "idea": {
    "title": "版本号加文件指纹",
    "left": [
      {
        "kind": "code",
        "at": 0,
        "caption": "status-desk-v1.2.0.json · 97 bytes",
        "text": "{\n  \"service\": \"Status Desk\",\n  \"version\": \"v1.2.0\",\n  \"feed\": \"north\",\n  \"behavior\": \"healthy\"\n}"
      }
    ],
    "right": [
      {
        "kind": "cards",
        "items": [
          {
            "k": "版本号",
            "v": "认出这一份发布制品：v1.2.0",
            "tone": "sky",
            "at": 1
          },
          {
            "k": "SHA-256",
            "v": "用文件内容算出的指纹：d29d328f…484956b",
            "tone": "mint",
            "at": 1
          },
          {
            "k": "内容一变",
            "v": "指纹完全不同；标签相同也不算同一份",
            "tone": "coral",
            "at": 2
          }
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "tone": "sun",
        "text": "摘要未知 → 留空，阻断正式发布，不能杜撰"
      }
    ]
  },
  "rows": {
    "title": "双版本交付清单",
    "caption": "Day 7 练习资料",
    "items": [
      {
        "field": "稳定制品",
        "ev": "status-desk-v1.0.0.json · 99 bytes",
        "result": "v1.0.0 · SHA-256 fcb08564726b4235cde2711cfd5585df369b39b01c168f9003cd19e737327a39",
        "at": 0
      },
      {
        "field": "候选制品",
        "ev": "status-desk-v1.2.0.json · 97 bytes",
        "result": "v1.2.0 · SHA-256 d29d328f64441f40ff83e808cf449cc722c09674d88f7f0c27c406d75484956b",
        "at": 1
      },
      {
        "field": "同名改版",
        "ev": "v1.2.0 · east · SHA-256 ed176a596f38683e9d2aeda8cc1dcc8856c9a9524dd2108cd1d424dec12821df",
        "result": "拒绝覆盖 north 对应的 v1.2.0，改用新版本。",
        "at": 2
      },
      {
        "field": "保留与核验",
        "ev": "v1.0.0 current · v1.2.0 north",
        "result": "将稳定原件留作回退；门禁回执应来自 v1.2.0 且 feed 为 north。",
        "at": 3
      }
    ]
  },
  "check": {
    "q": [
      "v1.2.0 已用 north 登记。现在想用 east 再做一个 v1.2.0，怎么办？",
      "v1.2.0 is registered with feed north. You want another v1.2.0 with feed east. What do you do?"
    ],
    "options": [
      {
        "label": [
          "覆盖原来的 v1.2.0",
          "Overwrite the existing v1.2.0"
        ],
        "outcome": "wrong:overwrite"
      },
      {
        "label": [
          "摘要先随便写一个，以后再改",
          "Write any digest now and fix it later"
        ],
        "outcome": "wrong:invent"
      },
      {
        "label": [
          "改用新版本号，重新登记",
          "Use a new release number and register again"
        ],
        "outcome": "correct"
      }
    ],
    "right": "新内容，新版本号",
    "retry": "看右边：两份内容的指纹一样吗？",
    "side": [
      {
        "kind": "table",
        "head": [
          "版本",
          "feed",
          "SHA-256"
        ],
        "rows": [
          {
            "cells": [
              "v1.2.0",
              "north",
              "d29d328f…484956b"
            ],
            "mark": "ok"
          },
          {
            "cells": [
              "v1.2.0",
              "east",
              "ed176a59…12821df"
            ],
            "mark": "bad"
          }
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 核对同名改版",
    "ask": "只看这条资料：v1.2.0 · east · SHA-256 ed176a596f38683e9d2aeda8cc1dcc8856c9a9524dd2108cd1d424dec12821df。请帮我检查「同名改版」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "marks": [
      "先指出要核对的一项"
    ],
    "reply": [
      {
        "text": "写成：拒绝覆盖 north 对应的 v1.2.0，改用新版本。",
        "at": 2
      },
      {
        "text": "在构建器改用新版本后重新登记；原 v1.2.0 保持不变。",
        "at": 3
      }
    ]
  },
  "practice": {
    "task": "打开 Status Desk 发布控制台，抄下当前版和候选版，分别标成回滚目标和验证目标，每版留一个 SHA-256 字段。",
    "checks": [
      {
        "id": "noinvent",
        "text": "没有杜撰摘要；未知就留空，正式发布前实际计算并核对"
      },
      {
        "id": "original",
        "text": "回滚目标是原制品，没有用重建的同名版本代替"
      },
      {
        "id": "targets",
        "text": "当前版标为回滚目标，候选版标为验证目标"
      },
      {
        "id": "samelabel",
        "text": "写了标签相同、摘要不同时：拒绝覆盖，改用新版本"
      }
    ],
    "copyLabel": "拿不准时，发给你用的 AI（换成你卡住的那一格）",
    "copy": "只看这条资料：v1.0.0 current · v1.2.0 north。请帮我检查「保留与核验」该怎样用可复核的证据写清楚，先指出要核对的一项。"
  },
  "verify": {
    "title": "三个常见错误",
    "mistakes": [
      [
        "只固定标签",
        "保留实际制品和完整 SHA-256；分别记录当前版和候选版。"
      ],
      [
        "同版本覆盖不同 feed",
        "在构建器改用新版本后重新登记。"
      ],
      [
        "重建同名制品作为回退",
        "保留原始稳定版字节，回退后核对响应版本。"
      ]
    ],
    "note": "在构建器输入 v1.2.0、north、正常候选版，可生成与材料逐字相同的 JSON 和摘要。不要在制品正文末尾加入换行。"
  },
  "wrap": {
    "transfer": "改成交付文档站，写出如何将内容归档与版本号一起固定。"
  }
};

export const slides = buildSlides(DAY);
