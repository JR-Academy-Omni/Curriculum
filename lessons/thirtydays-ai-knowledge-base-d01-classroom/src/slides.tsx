import { buildSlides, type LessonSpec } from "./kb";

/* The lesson's own material (jr-ai-learning ai-knowledge-base Day 1 · scope). */

const STARTER = "# 纸港范围卡\n\n读者与用途：\n\n| 支持的任务 | 原文编号 |\n| --- | --- |\n| | |\n\n| 资料缺口 | 需要的文件 |\n| --- | --- |\n| | |";
const COVERED = "# 纸港访客自助范围卡\n\n给准备第一次到馆的访客核对手续和设备条件。\n\n| 可核对 | 依据 |\n| --- | --- |\n| 预约额度、取消、迟到 | BOOK-01～03 |\n| 开放时段、陪同、签到 | VISIT-01～03 |\n| 设备培训、材料和故障 | EQUIP-01～03 |\n| 文件清理和隐私 | FILES-01～02 |";
const GAPS = "| 缺口 | 应补资料 |\n| --- | --- |\n| 收费 | 现行费用表 |\n| 停车 | 到访交通指南 |\n| 节假日 | 特殊开放日历 |";
const REFERENCE = `${COVERED}\n\n${GAPS}`;
const MATERIAL = [
  ["BOOK-01", "工位可提前 7 天预约。每位访客每天可预约 1 个时段，每个时段 60 分钟。"],
  ["BOOK-02", "访客可在预约开始前至少 2 小时自行取消。距开始不足 2 小时时，请联系服务台处理。"],
  ["BOOK-03", "预约开始后保留 10 分钟。超过 10 分钟仍未签到时，工位释放给候补。"],
  ["VISIT-01", "开放时段为周二至周六 10:00–18:00，纸港时间（AEST）。周日、周一闭馆。"],
  ["VISIT-02", "未满 16 岁的访客须由一名年满 18 岁的成人全程陪同。成人陪同条件不能替代设备培训要求。"],
  ["VISIT-03", "首次到馆请在服务台出示预约确认，完成签到后领取工位编号。"],
  ["EQUIP-01", "首次使用 3D 打印机前须完成打印机培训。开放时段只允许使用馆内提供的 PLA 耗材。"],
  ["EQUIP-02", "激光切割机只在工作人员在场时开放。访客须先完成培训，并请工作人员确认材料；PVC 禁止使用。"],
  ["EQUIP-03", "遇到设备异常，立即停止当前操作，通知现场工作人员。设备故障由工作人员登记。"],
  ["FILES-01", "打印项目完成后，请从公共电脑移除自己的文件。留在打印队列的文件会在当日闭馆后清除。"],
  ["FILES-02", "请勿将姓名、联系方式或未经授权的第三方资料写入公共设备的文件名与任务备注。"],
  ["BOOK-OLD-02", "旧版规定在预约开始前至少 24 小时自行取消。2.1 版生效后，取消规则以 2.1 版为准。"]
] as const;
const MATERIAL_TEXT = MATERIAL.map(([id, text]) => `${id}\n${text}`).join("\n\n");
const CHECK_PROMPT = "用我提供的材料核对这一步的成果。预期是「四行主题和出处」。检查「每行有现行段落」。只列能定位到材料的依据，缺项请指出。";

const spec: LessonSpec = {
  welcome: {
    title: "给知识库划出服务范围",
    lead: "把访客会问的事和资料库能覆盖的事实对齐：能查的写出处，查不到的写缺口。",
    outcomeTitle: "一张纸港访客自助范围卡",
    outcome: [{ kind: "md", text: REFERENCE, small: true }]
  },
  idea: {
    title: "四类手册，各管一摊",
    wide: "left",
    left: [{
      kind: "steps",
      items: [
        { text: "预约手册：预约额度、取消、迟到", sub: "BOOK-01～03" },
        { text: "入场手册：开放时段、陪同、签到", sub: "VISIT-01～03" },
        { text: "设备使用手册：培训、耗材、故障", sub: "EQUIP-01～03" },
        { text: "文件处理规则：文件清理和隐私", sub: "FILES-01～02" }
      ]
    }, { kind: "note", at: 1, text: "出处 = 段落编号，例如 BOOK-02 管取消预约" }],
    right: [
      { kind: "sources", at: 1, items: [{ id: "BOOK-02", text: MATERIAL[1][1], flag: "key" }] },
      { kind: "card", at: 2, tone: "case", label: "范围卡第一件事：定读者", text: "第一次到馆的访客：要核对手续和设备条件。" }
    ]
  },
  method: {
    title: "范围卡怎么填",
    left: [{ kind: "md", label: "空白范围卡", text: STARTER }],
    right: [{
      kind: "steps", at: 1,
      items: [
        { text: "读四类手册的标题和第一段", sub: "预约和入场分开", at: 1 },
        { text: "写读者与用途", sub: "用途包含入场和设备条件", at: 1 },
        { text: "每类能查的事填一行，写上段落编号", sub: "每行有现行段落", at: 2 },
        { text: "收费、停车、节假日挪到缺口表", sub: "缺口没有默认答案", at: 2, flag: true }
      ]
    }]
  },
  check: {
    id: "check-parking",
    question: ["访客问能不能免费停车，可四类手册里没有一段讲停车。范围卡上该怎么写？", "A visitor asks whether parking is free, but none of the four guides mentions parking. What goes on the scope card?"],
    options: [
      { label: ["写：馆内不提供停车", "Write: no parking is provided"], outcome: "wrong:ban" },
      { label: ["写成缺口，应补到访交通指南", "List it as a gap: obtain the visitor transport guide"], outcome: "correct" },
      { label: ["写：可以免费停车", "Write: parking is free"], outcome: "wrong:free" }
    ],
    rightNote: "没写不等于禁止，也不等于免费",
    retryNote: "想一想：手册里有停车的依据吗？",
    side: [
      { kind: "chips", label: "资料库里的四类现行手册", items: ["预约 BOOK", "入场 VISIT", "设备 EQUIP", "文件 FILES"] },
      { kind: "note", tone: "ask", text: "访客：能免费停车吗？四类手册里没有一段讲停车" }
    ]
  },
  demo: {
    title: "让 AI 核对能查的事",
    ask: `${CHECK_PROMPT}\n\n【附：纸港资料全文】\n【附：我填好的范围卡】`,
    marks: ["每行有现行段落", "缺项请指出"],
    resultLabel: "核对后的四行",
    result: [
      { kind: "md", at: 2, text: COVERED.split("\n\n").slice(2).join("\n\n") },
      { kind: "note", at: 2, text: "四行主题，每行都指向现行段落" }
    ]
  },
  practice: {
    id: "scope-card",
    task: "打开纸港知识库看四份资料，照空白卡自己填，再把卡和资料一起发给 AI，用 ② 请它核对。",
    lab: true,
    checks: [
      { id: "reader", text: "写明读者与用途：第一次到馆访客自助查询，包含入场和设备条件" },
      { id: "rows", text: "四类能查的事各一行，每行都写了现行段落编号" },
      { id: "old", text: "历史 24 小时取消规则没有放进当前范围" },
      { id: "gaps", text: "收费、停车、节假日写成缺口，各写应补资料，没写默认答案" }
    ],
    copies: [
      { label: "① 空白范围卡", text: STARTER },
      { label: "② 请 AI 核对", text: CHECK_PROMPT },
      { label: "③ 纸港资料全文", text: MATERIAL_TEXT }
    ],
    finished: [{ kind: "md", text: REFERENCE, small: true }]
  },
  verify: {
    title: "做好的范围卡",
    wide: "left",
    left: [{ kind: "md", text: COVERED }],
    right: [
      { kind: "md", at: 1, label: "资料缺口", text: GAPS },
      { kind: "sources", at: 2, items: [{ id: "BOOK-OLD-02", tag: "历史 · 仅供追溯", text: MATERIAL[11][1], flag: "old" }] }
    ]
  },
  wrap: { transfer: "换成团队入职手册，列出两类能回答的问题，和一个应转给人力团队的问题。" }
};

export const slides = buildSlides(spec);
