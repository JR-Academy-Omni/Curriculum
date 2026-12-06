import { type Day, buildSlides } from "./desk";

/* 30 天入门 DevOps · Day 23: the lesson's own material (jr-ai-learning devops-course, status-desk-incident-review). */

const DAY: Day = {
  "welcome": {
    "hero": "用证据写故障复盘",
    "lead": "让下一次门禁覆盖这次遗漏的风险。",
    "outcome": "一页复盘",
    "items": [
      [
        "候选窗",
        "8/20 次失败"
      ],
      [
        "回切 v1.0.0",
        "业务查询恢复"
      ],
      [
        "改进",
        "覆盖多次请求的回归检查"
      ]
    ]
  },
  "idea": {
    "title": "三段时间线，一项改进",
    "left": [
      {
        "kind": "flow",
        "chains": [
          {
            "nodes": [
              {
                "t": "发现",
                "s": "event 03 · 8/20",
                "tone": "coral"
              },
              {
                "t": "止损",
                "s": "回切 v1.0.0",
                "tone": "sunshine"
              },
              {
                "t": "恢复",
                "s": "/status 200 · v1.0.0",
                "tone": "mint"
              }
            ],
            "edges": [
              "",
              ""
            ],
            "at": 0
          }
        ]
      },
      {
        "kind": "cards",
        "cols": 2,
        "items": [
          {
            "k": "影响",
            "v": "本窗 8/200 · 候选 8/20，不外推",
            "tone": "sky",
            "at": 1
          },
          {
            "k": "改进",
            "v": "谁做 · 查多少次 · 何时必须失败",
            "tone": "mint",
            "at": 2
          }
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "tone": "sun",
        "text": "根因：等待核实，不写成结论"
      }
    ]
  },
  "rows": {
    "title": "复盘四格",
    "caption": "Day 23 练习资料",
    "items": [
      {
        "field": "发现",
        "ev": "event 03 · v1.1.0 10% · 8/20 5xx",
        "result": "直连门禁通过后，首个流量窗识别 8 次失败。",
        "at": 0
      },
      {
        "field": "影响",
        "ev": "8 candidate failures · 200 total requests",
        "result": "观测窗整体失败 8/200，候选失败 8/20，不能外推为全站长期比例。",
        "at": 1
      },
      {
        "field": "止损与恢复",
        "ev": "candidate 0% · /status 200 v1.0.0",
        "result": "回切旧版后完成独立业务核对。",
        "at": 2
      },
      {
        "field": "防复发",
        "ev": "one smoke probe missed intermittent errors",
        "result": "发布人在下次发布前新增至少 20 次业务请求回归检查，故障条件须触发失败。根因另行核实。",
        "at": 3
      }
    ]
  },
  "check": {
    "q": [
      "复盘里写这次故障的影响，哪一种写法对？",
      "Which way of stating the impact is right?"
    ],
    "options": [
      {
        "label": [
          "全站长期有 4% 的请求失败",
          "4% of all requests fail long term"
        ],
        "outcome": "wrong:extrapolate"
      },
      {
        "label": [
          "本窗合并 8/200，候选 8/20，只限这个观测窗",
          "8/200 overall and 8/20 candidate, in this window only"
        ],
        "outcome": "correct"
      },
      {
        "label": [
          "出现了 8 个错误",
          "There were 8 errors"
        ],
        "outcome": "wrong:nodenom"
      }
    ],
    "right": "带分母，只说本窗",
    "retry": "想一想：这份证据覆盖了多大范围？",
    "side": [
      {
        "kind": "table",
        "caption": "回归观测窗",
        "head": [
          "版本",
          "请求",
          "5xx"
        ],
        "rows": [
          {
            "cells": [
              "v1.0.0",
              "180",
              "0"
            ],
            "mark": "ok"
          },
          {
            "cells": [
              "v1.1.0",
              "20",
              "8"
            ],
            "mark": "bad"
          },
          {
            "cells": [
              "合计",
              "200",
              "8"
            ],
            "mark": ""
          }
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 核对防复发",
    "ask": "只看这条资料：one smoke probe missed intermittent errors。请帮我检查「防复发」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "marks": [
      "先指出要核对的一项"
    ],
    "reply": [
      {
        "text": "写成：发布人在下次发布前新增至少 20 次业务请求回归检查，故障条件须触发失败。根因另行核实。",
        "at": 2
      },
      {
        "text": "指定责任角色、检查覆盖和可观察失败条件。",
        "at": 3
      }
    ]
  },
  "practice": {
    "task": "在 CareerOS 打开业务接口回归的发布记录，按发现、止损和恢复写三段时间线；影响只限本观测窗并留分母，再写一项预防措施、一个验证方式和一个待核实的根因问题。",
    "checks": [
      {
        "id": "fact",
        "text": "复盘区分了观察到的响应和对原因的判断"
      },
      {
        "id": "prevent",
        "text": "预防措施能挡住单次探测漏掉的间歇性回归"
      },
      {
        "id": "timeline",
        "text": "时间线按事件顺序分发现、止损、恢复三段"
      },
      {
        "id": "denominator",
        "text": "影响写了 8/20 和 8/200，没有外推"
      }
    ],
    "copyLabel": "拿不准时，发到中间对话框（换成你卡住的那一格）",
    "copy": "只看这条资料：8 candidate failures · 200 total requests。请帮我检查「影响」该怎样用可复核的证据写清楚，先指出要核对的一项。"
  },
  "verify": {
    "title": "三个常见错误",
    "mistakes": [
      [
        "将怀疑写成确认根因",
        "写待验证并保留需收集的来源证据。"
      ],
      [
        "没有分母地汇报 8 个错误",
        "区分 8/20 候选与 8/200 合并。"
      ],
      [
        "改进项只说增加监控",
        "指定责任角色、检查覆盖和可观察失败条件。"
      ]
    ],
    "note": "复盘用事件顺序陈述事实。材料没有生产影响、时间戳或独立根因证据。"
  },
  "wrap": {
    "transfer": "换成慢请求，写一个能检测尾部延迟的回归检查及其验收条件。"
  }
};

export const slides = buildSlides(DAY);
