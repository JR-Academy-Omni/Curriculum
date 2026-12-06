import { buildSlides, type DeckSpec } from "./blocks";
import { inLang } from "./kit";

/* The lesson's own material (jr-ai-learning ai-job-search-sprint Day 20: ajs-referral). */

const DECK: DeckSpec = {
  check: {
    practiceId: "check-request",
    question: inLang("哪一种请求最容易被接受？", "Which request is the easiest to accept?"),
    options: [
      { label: inLang("请帮我内推这个岗位。", "Please refer me for this role."), outcome: "wrong:refer" },
      { label: inLang("能不能花一两分钟看一眼？不方便也完全没关系。", "Could you take a minute or two to look? No problem at all if not."), outcome: "correct" },
      { label: inLang("求你了，这是我最后的机会。", "Please, this is my last chance."), outcome: "wrong:pressure" }
    ],
    rightNote: "一件小事，加一条退路",
    retryNote: "想一想：哪一种让对方最容易回？",
    side: [
      {
        "kind": "note",
        "text": "消息越短越好，三四句就够",
        "tone": "sky"
      }
    ]
  },
  "welcome": {
    "title": "内推请求草稿",
    "lead": "请熟人看一眼岗位，比直接请人内推更容易被接受。写得具体、让对方容易拒绝，对方才愿意回你。",
    "outcome": "一条请熟人看一眼岗位的消息草稿",
    "visual": {
      "kind": "doc",
      "label": "内推请求草稿（岗位 A，不发送）",
      "marks": [
        "花一两分钟看一眼",
        "不方便也完全没关系，我会自己正常申请。"
      ],
      "markAt": 0,
      "lines": [
        "你好〈对方称呼〉，",
        "〈你们怎么认识，由我自己写〉。我在看蓝岸仓储的运营分析师岗位（链接：〈岗位链接〉）。",
        "如果你方便，能不能花一两分钟看一眼，告诉我你觉得这个岗位适不适合我？不方便也完全没关系，我会自己正常申请。",
        "谢谢你。林舟",
        "（草稿，没有发送。是否发送由我自己决定。）"
      ]
    }
  },
  "explain": [
    {
      "eyebrow": "讲解",
      "title": "开头：对方记得你",
      "left": [
        {
          "kind": "doc",
          "label": "开头一句",
          "lines": [
            "〈你们怎么认识，由我自己写〉。"
          ],
          "marks": [
            "由我自己写"
          ],
          "markAt": 0
        }
      ],
      "right": [
        {
          "kind": "note",
          "at": 1,
          "text": "这句必须是真的；想不出就不写这个人",
          "tone": "coral"
        },
        {
          "kind": "note",
          "at": 2,
          "text": "不熟的人，先看官方渠道",
          "tone": "sky"
        }
      ]
    },
    {
      "eyebrow": "讲解 · 第一步",
      "title": "一件小事，加一条退路",
      "left": [
        {
          "kind": "doc",
          "label": "请求和退路",
          "lines": [
            "如果你方便，能不能花一两分钟看一眼，告诉我你觉得这个岗位适不适合我？不方便也完全没关系，我会自己正常申请。"
          ],
          "marks": [
            "花一两分钟看一眼",
            "不方便也完全没关系"
          ],
          "markAt": 0
        }
      ],
      "right": [
        {
          "kind": "vs",
          "at": 1,
          "bad": {
            "label": "难拒绝",
            "text": "请帮我内推",
            "why": "一上来就是大事，没有退路"
          },
          "good": {
            "label": "容易回",
            "text": "看一眼岗位，说说适不适合",
            "why": "一两分钟能做完"
          }
        }
      ]
    }
  ],
  "demo": {
    "title": "请 AI 检查两件事",
    "ask": "我在做这一步：请 AI 检查两件事：请求是否具体、是否留了退路。把草稿存成文件，由你自己决定发不发。\n请只用我贴出的材料帮我做。做完请告诉我：两件事都是“是”。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
    "marks": [
      "每一处改动都写出它依据我材料里的哪一句",
      "不要补充，也不要编数字"
    ],
    "result": [
      {
        "kind": "table",
        "at": 2,
        "nowrap": true,
        "head": [
          "检查",
          "结果"
        ],
        "rows": [
          [
            "请求具体吗",
            "是"
          ],
          [
            "留了退路吗",
            "是"
          ]
        ]
      },
      {
        "kind": "note",
        "at": 3,
        "text": "不要让 AI 替你发消息",
        "tone": "coral"
      }
    ]
  },
  "practice": {
    "practiceId": "referral-check",
    "task": "为一位你真认识的人写三四句：关系、请求、退路。再把右边这段发给 AI，贴上草稿。",
    "checks": [
      {
        "id": "real",
        "text": "开头一句写明你们怎么认识，而且是真的"
      },
      {
        "id": "one",
        "text": "请求只有一件小事，附岗位链接"
      },
      {
        "id": "exit",
        "text": "有一句明确的退路"
      },
      {
        "id": "check",
        "text": "AI 对“具体”和“退路”都答“是”"
      }
    ],
    "ask": "我在做这一步：请 AI 检查两件事：请求是否具体、是否留了退路。把草稿存成文件，由你自己决定发不发。\n请只用我贴出的材料帮我做。做完请告诉我：两件事都是“是”。\n每一处改动都写出它依据我材料里的哪一句；材料里没有的就写“材料里没有”，不要补充，也不要编数字。只写草稿，不要替我发送或提交任何东西。",
    "answer": {
      "kind": "doc",
      "label": "内推请求草稿（岗位 A，不发送）",
      "marks": [
        "花一两分钟看一眼",
        "不方便也完全没关系，我会自己正常申请。"
      ],
      "markAt": 0,
      "lines": [
        "你好〈对方称呼〉，",
        "〈你们怎么认识，由我自己写〉。我在看蓝岸仓储的运营分析师岗位（链接：〈岗位链接〉）。",
        "如果你方便，能不能花一两分钟看一眼，告诉我你觉得这个岗位适不适合我？不方便也完全没关系，我会自己正常申请。",
        "谢谢你。林舟",
        "（草稿，没有发送。是否发送由我自己决定。）"
      ]
    }
  },
  "verify": {
    "eyebrow": "讲解 · 核对",
    "title": "越短越好",
    "left": [
      {
        "kind": "doc",
        "label": "内推请求草稿（岗位 A，不发送）",
        "marks": [
          "花一两分钟看一眼",
          "不方便也完全没关系，我会自己正常申请。"
        ],
        "markAt": 0,
        "lines": [
          "你好〈对方称呼〉，",
          "〈你们怎么认识，由我自己写〉。我在看蓝岸仓储的运营分析师岗位（链接：〈岗位链接〉）。",
          "如果你方便，能不能花一两分钟看一眼，告诉我你觉得这个岗位适不适合我？不方便也完全没关系，我会自己正常申请。",
          "谢谢你。林舟",
          "（草稿，没有发送。是否发送由我自己决定。）"
        ],
        "size": "compact"
      }
    ],
    "right": [
      {
        "kind": "list",
        "items": [
          {
            "text": "三四句就够",
            "at": 0,
            "flag": "good"
          },
          {
            "text": "只放岗位链接，不塞简历",
            "at": 1,
            "flag": "good"
          },
          {
            "text": "不写你对这个岗位的全部理由",
            "at": 2,
            "flag": "good"
          }
        ]
      }
    ]
  },
  "wrap": {
    "transfer": "为你自己认识的一个人，写同样的草稿。"
  }
};

export const slides = buildSlides(DECK);
