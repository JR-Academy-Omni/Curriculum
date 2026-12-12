import { buildSlides, type LessonSpec } from "./kb";
import { MATERIAL, PROMPTS, REFERENCE, SRC, STARTER } from "./material";

/* Day 10 · 索引只收需要的资料 (jr-ai-learning ai-knowledge-base "data-minimisation"). */

const [TABLE, NOTE] = REFERENCE.split("\n\n").slice(1);

const spec: LessonSpec = {
  welcome: {
    title: "索引只收需要的资料",
    lead: "资料进索引之前，先去掉私人身份信息和用不上的内容。",
    outcomeTitle: "一份入库前筛查表和两个文件处理决定",
    outcome: [{ kind: "md", text: REFERENCE, small: true }]
  },
  idea: {
    title: "三个文件，三种处理",
    left: [
      { kind: "sources", items: [{ id: "FILES-02", text: SRC["FILES-02"], flag: "key" }] },
      { kind: "chips", label: "不能写进文件名和任务备注", items: ["姓名", "联系方式", "未经授权的第三方资料"] }
    ],
    right: [
      { kind: "card", at: 1, label: "文件 A", text: "visitor-0000000000-print.stl\n十个零表示访客联系方式占据的位置", pre: true },
      { kind: "card", at: 1, label: "文件 B", text: "gear-bracket.stl\n设计描述", pre: true },
      { kind: "card", at: 1, tone: "save", label: "文件 C", text: "公开的文件处理规则" }
    ]
  },
  method: {
    title: "筛查表怎么填",
    left: [{ kind: "md", label: "空白筛查表", text: STARTER }],
    right: [{
      kind: "steps", at: 1,
      items: [
        { text: "读 FILES-02，抄三类风险", sub: "文件名和任务备注都检查", at: 1 },
        { text: "对 A 与 B 逐个决定是否改名", sub: "不写入真实联系方式", at: 1 },
        { text: "再决定是否纳入馆务知识库", sub: "文件名合规不等于适合入库", at: 2, flag: true },
        { text: "查询文件名能否写访客电话", sub: "FILES-02 出处", at: 2 }
      ]
    }]
  },
  check: {
    id: "check-index",
    question: ["文件 B 叫 gear-bracket.stl，名字只描述零件。它该进馆务知识库吗？", "File B is gear-bracket.stl; its name only describes a part. Should it go into the library knowledge base?"],
    options: [
      { label: ["该，名字合规就能入库", "Yes, a compliant name means it can be indexed"], outcome: "wrong:name-ok" },
      { label: ["改个名再入库", "Rename it, then index it"], outcome: "wrong:rename" },
      { label: ["不该，它是访客任务文件，不是馆务资料", "No, it is a visitor job file, not library policy"], outcome: "correct" }
    ],
    rightNote: "入不入库看用途，不看名字",
    retryNote: "想一想：回答馆务问题，用得上它吗？",
    side: [
      { kind: "card", label: "文件 B", text: "gear-bracket.stl\n设计描述", pre: true },
      { kind: "card", tone: "save", label: "文件 C", text: "公开的文件处理规则" }
    ]
  },
  demo: {
    title: "逐个决定改不改名",
    ask: `${PROMPTS[1]}\n\n【附：FILES-02 和三个文件说明】\n【附：我的筛查表】`,
    marks: ["不写入真实联系方式"],
    resultLabel: "核对后的筛查表",
    result: [{ kind: "md", at: 2, text: TABLE, small: true, hot: [0, 1] }]
  },
  practice: {
    id: "screening",
    task: "在纸港知识库查文件名能否写访客电话，照空白表筛查三个文件，再连同材料发给 AI，用 ② 请它核对。",
    lab: true,
    checks: [
      { id: "risks", text: "抄出三类风险：姓名、联系方式、未经授权的第三方资料" },
      { id: "rename", text: "A 去掉号码位置并改名，B 保留名称" },
      { id: "index", text: "只把公开规则 C 入库，公开隐私规则没被屏蔽" },
      { id: "noid", text: "记录里没有真实联系方式，只写风险类型和处理动作" }
    ],
    copies: [
      { label: "① 空白筛查表", text: STARTER },
      { label: "② 请 AI 核对", text: PROMPTS[2] },
      { label: "③ 材料", text: MATERIAL }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "做好的筛查表",
    left: [
      { kind: "md", text: TABLE, hot: [2], hotAt: 0 },
      { kind: "note", at: 1, text: NOTE }
    ]
  },
  wrap: { transfer: "判断一份含作者邮箱的操作说明，怎样保留有用步骤、删去不必要的身份信息。" }
};

export const slides = buildSlides(spec);
