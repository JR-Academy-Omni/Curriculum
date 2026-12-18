import { buildSlides, type LessonSpec } from "./lesson";
import { ASK_AFTER, ASK_BEFORE, ASK_BEFORE_SHOWN, BAD_DEF, CSV_1044, CSV_HEAD, GOOD_DEF, MAP, MAP_LINES, REFERENCE, STARTER, TABLE_BA, TABLE_SHORT, TRANSFER } from "./material";

/* Day 2 · 给 Agent 写第一个工具说明 (lookup-order-tool.json, qingyou-orders.csv). */

/** "- “…”解决了第 2 条。" -> { n: "2", text: "…" } */
const fixes = MAP_LINES.map((row) => {
  const m = row.match(/^- “?(.*?)”?(?:一起)?解决了第 (\d) 条。$/);
  if (!m) throw new Error(`cannot read: ${row}`);
  return { n: m[2], text: m[1] };
});

const spec: LessonSpec = {
  welcome: {
    title: "给 Agent 写第一个工具说明",
    lead: "模型看不到你的代码，只看得到工具的名字、说明和参数。说明含糊，它就乱调、漏调。今天把写得很差的 lookup_order 改好，再用 6 句客户来信去测。",
    orbit: [
      { text: "name", code: true },
      { text: "description", code: true },
      { text: "input_schema", code: true },
      { text: "order_id", code: true },
      { text: "required", code: true },
      { text: "6 句来信" }
    ],
    outcomeTitle: "改好的 lookup_order 和 6 条测试",
    outcome: [{ kind: "md", text: TABLE_SHORT, small: true }]
  },
  idea: {
    title: "模型只看得到名字、说明和参数",
    left: [{ kind: "code", label: "lookup-order-tool.json（写得很差的）", lang: "json", text: BAD_DEF, hot: [3, 7], hotAt: 1 }],
    right: [
      {
        kind: "steps",
        items: [
          { text: "名字 name：lookup_order", sub: "模型靠它认出这个工具", at: 0 },
          { text: "说明 description：只有“查订单”两个字", sub: "没写返回什么，没写什么时候用", at: 1, flag: true },
          { text: "参数 id：类型是 string，没有任何说明", sub: "没说格式，也没有 required", at: 2 }
        ]
      }
    ]
  },
  method: {
    title: "说明里写三件事：返回什么、什么时候用、什么时候不用",
    compact: true,
    wide: "left",
    left: [{ kind: "code", label: "改好的 lookup_order", lang: "json", text: GOOD_DEF, hot: [3], hotAt: 0 }],
    right: [
      {
        kind: "steps",
        items: [
          { text: "它返回什么", sub: "客户名、下单日期、商品、金额、状态、送达日期", at: 0 },
          { text: "什么时候该用", sub: "客户给了订单号，并且问的是这张订单", at: 1 },
          { text: "什么时候不该用", sub: "没给订单号：先问，不要猜；问发货时间、退货规则：不调用", at: 2, flag: true }
        ]
      },
      { kind: "note", at: 2, tone: "ask", text: "pattern 里的反斜杠，在 JSON 里要写两个，写一个会报错。" }
    ]
  },
  check: {
    id: "check-no-order-id",
    question: ["客户说“我上周买的地毯还没到”，没有给订单号。工具说明该让模型怎么做？", "The customer says “the rug I bought last week hasn't arrived” and gives no order number. What should the tool description make the model do?"],
    options: [
      { label: ["猜一张：订单表里只有一张地毯，就是 QY-1044", "Guess: there is only one rug in the table, QY-1044"], outcome: "wrong:guess" },
      { label: ["不调用工具，先问客户要订单号", "Do not call the tool; ask the customer for the order number"], outcome: "correct" },
      { label: ["调用工具，订单号留空", "Call the tool with the order number left empty"], outcome: "wrong:empty" }
    ],
    rightNote: "对：没给订单号就不调用，也不猜，先问客户",
    retryNote: "想一想：看右边订单表，QY-1044 是什么状态？客户说的是“还没到”",
    side: [{ kind: "code", label: "订单表里的地毯", lang: "terminal", text: `${CSV_HEAD}\n${CSV_1044}`, hot: [2] }]
  },
  demo: {
    title: "改好之后，新开对话把 6 句再测一遍",
    mode: "chat",
    ask: ASK_AFTER.replace(/\n\n/g, "\n"),
    marks: ["只输出一行", "一句话里有几张订单就输出几行", "不要回答客户"],
    resultLabel: "AI 的 6 行输出，对照这张表看",
    result: [
      { kind: "md", at: 1, label: "改之后应该是这样", text: TABLE_SHORT, hot: [1, 3], hotAt: 1, small: true },
      { kind: "note", at: 2, tone: "ask", text: "哪条不对，改说明里对应的那一句，再开新对话重测。" }
    ]
  },
  practice: {
    id: "tool-def",
    task: "先让 AI 扮演模型，用写得很差的定义测 6 句并记下输出；对照订单表找问题；改一份定义；开新对话再测；最后写出哪一句解决了哪一条。",
    checks: [
      { id: "def", text: "参数名是 order_id，pattern 是 ^QY-\\d{4}$，required 里写了 order_id" },
      { id: "before", text: "改之前 6 条输出都记了，指出第 2、4 条出了问题" },
      { id: "after", text: "改之后：第 2 条 QY-1045，第 4 条不调用，第 5 条两行，第 6 条不调用" },
      { id: "map", text: "至少写出 3 条“说明里哪一句解决了哪一条”" }
    ],
    copies: [
      { label: "① 改之前：用写得很差的定义测 6 句", text: ASK_BEFORE, preview: ASK_BEFORE_SHOWN.split("\n")[0] },
      { label: "② 改之后：新开对话，贴上你改好的定义", text: ASK_AFTER, preview: ASK_AFTER.split("\n")[0] },
      { label: "③ 作业单", text: STARTER, preview: "改好的工具定义 · 6 条测试 · 哪一句解决了哪一条" }
    ],
    finished: [{ kind: "md", text: TABLE_BA, small: true }, { kind: "md", text: MAP, small: true }]
  },
  verify: {
    title: "改之后：说明里哪一句管哪一条",
    left: [
      {
        kind: "sources",
        items: fixes.map((fix, i) => ({ id: `测试 ${fix.n}`, text: fix.text, flag: "key" as const, at: i === 0 ? 0 : i === 3 ? 2 : 1 }))
      }
    ],
    right: [
      {
        kind: "vs",
        at: 2,
        goodAt: 2,
        bad: ["碰巧对的", "说不出是说明里哪句话管的", "把那句删掉重测，看它会不会又错"],
        good: ["站得住的", "能指到说明里的原话", "每改一次，开新对话重测"]
      }
    ]
  },
  wrap: { transfer: TRANSFER }
};

export const slides = buildSlides(spec);
