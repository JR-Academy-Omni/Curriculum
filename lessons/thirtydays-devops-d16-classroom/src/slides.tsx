import { type Day, buildSlides } from "./desk";

/* 30 天入门 DevOps · Day 16: the lesson's own material (jr-ai-learning devops-course, status-desk-release-events). */

const DAY: Day = {
  "welcome": {
    "hero": "读发布事件记录",
    "lead": "把操作、观测和判定连起来，给接手的人留证据。",
    "outcome": "一段事件记录",
    "items": [
      [
        "门禁通过",
        "→ v1.1.0 切到 10%"
      ],
      [
        "观察",
        "候选 20 次 / 8 次 5xx / p95 86 ms"
      ],
      [
        "结论",
        "暂停放量"
      ]
    ]
  },
  "idea": {
    "title": "四个事件，一条时间线",
    "left": [
      {
        "kind": "flow",
        "chains": [
          {
            "nodes": [
              {
                "t": "01 gate",
                "s": "200 / 200",
                "tone": "mint"
              },
              {
                "t": "02 route",
                "s": "90 : 10",
                "tone": "sky"
              },
              {
                "t": "03 observe",
                "s": "8/20 5xx",
                "tone": "coral"
              },
              {
                "t": "04 hold",
                "s": "promote disabled",
                "tone": "sunshine"
              }
            ],
            "edges": [
              "",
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
        "at": 3,
        "items": [
          {
            "k": "控制台实际执行",
            "v": "门禁 · 切流 · 观察 · 暂停，带版本和分母",
            "tone": "mint"
          },
          {
            "k": "你写下的原因假设",
            "v": "可能的根因：标“待验证”，不写成事实",
            "tone": "sunshine"
          }
        ]
      }
    ]
  },
  "rows": {
    "title": "事件记录四条",
    "caption": "Day 16 练习资料",
    "items": [
      {
        "field": "01 · gate",
        "ev": "v1.1.0 · /readyz 200 · /status 200",
        "result": "直连候选的两条探测通过。",
        "at": 0
      },
      {
        "field": "02 · route",
        "ev": "v1.0.0 90% · v1.1.0 10%",
        "result": "发布人完成首档切流，未验证健康。",
        "at": 1
      },
      {
        "field": "03 · observe",
        "ev": "v1.1.0 · 20 requests · 8 5xx · 86 ms",
        "result": "候选错误率 40%，超过放量阈值。",
        "at": 2
      },
      {
        "field": "04 · hold",
        "ev": "promote disabled",
        "result": "暂停放量。只凭响应证据不能确认底层根因。交接日志每条记时间、事件、版本、权重、结果、原因。",
        "at": 3
      }
    ]
  },
  "check": {
    "q": [
      "门禁通过、切 10% 后出现 8 次错误。日志里能写“根因是切流引起的”吗？",
      "After the gate passed and 10% was routed, 8 errors appeared. Can the log say routing caused it?"
    ],
    "options": [
      {
        "label": [
          "不能，写观察到的事实，根因标待验证",
          "No. Record what was observed and mark the cause as unverified"
        ],
        "outcome": "correct"
      },
      {
        "label": [
          "能，时间上就紧跟在切流之后",
          "Yes, it came right after routing"
        ],
        "outcome": "wrong:sequence"
      },
      {
        "label": [
          "能，写得越肯定越好交接",
          "Yes, a confident note is easier to hand over"
        ],
        "outcome": "wrong:confident"
      }
    ],
    "right": "事实和猜测分开写",
    "retry": "想一想：先后发生，就一定是因果吗？",
    "side": [
      {
        "kind": "cards",
        "items": [
          {
            "k": "看到的",
            "v": "02 route 90:10 → 03 observe 8/20 5xx",
            "tone": "mint"
          },
          {
            "k": "猜的",
            "v": "根因？还没有证据",
            "tone": "sunshine"
          }
        ]
      }
    ]
  },
  "demo": {
    "title": "请 AI 核对暂停那一条",
    "ask": "只看这条资料：promote disabled。请帮我检查「04 · hold」该怎样用可复核的证据写清楚，先指出要核对的一项。",
    "marks": [
      "先指出要核对的一项"
    ],
    "reply": [
      {
        "text": "写成：暂停放量。只凭响应证据不能确认底层根因。",
        "at": 2
      },
      {
        "text": "分开记录可见事件和待验证假设。",
        "at": 3
      }
    ]
  },
  "practice": {
    "task": "打开 Status Desk 发布控制台，选业务接口回归，运行门禁、切入 10%、观察 200 次；按顺序抄下四个事件并标版本。",
    "checks": [
      {
        "id": "trace",
        "text": "能从失败判定追溯到具体的观察窗口"
      },
      {
        "id": "nocause",
        "text": "没有把可能的根因写成已证实的事实"
      },
      {
        "id": "version",
        "text": "每条事件都标了版本，错误写成 8/20"
      },
      {
        "id": "fields",
        "text": "交接日志有时间、事件、版本、权重、结果、原因"
      }
    ],
    "copyLabel": "拿不准时，发给你用的 AI（换成你卡住的那一条）",
    "copy": "只看这条资料：v1.1.0 · 20 requests · 8 5xx · 86 ms。请帮我检查「03 · observe」该怎样用可复核的证据写清楚，先指出要核对的一项。"
  },
  "verify": {
    "title": "三个常见错误",
    "mistakes": [
      [
        "用时间顺序推断根因",
        "分开记录可见事件和待验证假设。"
      ],
      [
        "日志不写版本",
        "每条事件附 v1.1.0 或 v1.0.0。"
      ],
      [
        "省掉错误分母",
        "写 8/20，保留可重算比例。"
      ]
    ],
    "note": "如果要给每条记录加时间，请用这次实际操作记录的时间，材料只提供事件序号。"
  },
  "wrap": {
    "transfer": "如果同一时间段存在两次发布，给事件加发布 ID，避免串错证据。"
  }
};

export const slides = buildSlides(DAY);
