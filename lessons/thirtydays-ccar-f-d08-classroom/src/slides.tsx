import { useEffect, useState } from "react";

import { ClosingSlide } from "./components/lesson";
import { Builder, Check, Cover, Pits, Sorter, Steps, Switch, Tabs, Verdict, Wrap } from "./components/play";
import { Frame } from "./kit";
import { useStep } from "./lessonContext";

// Day 8 facts: cca-f-cert-pack/thirty-days/day-08.md, Claude docs "Define tools" (Best practices for tool definitions),
// Anthropic "Writing effective tools for agents".

/* ───────────── 一句话，两个工具抢 ───────────── */

function Pull({ ask, left, right, win, code = true }: { ask: string; left: [string, string]; right: [string, string]; win?: 0 | 1; code?: boolean }) {
  return (
    <div className={`pull${win === undefined ? " torn" : ` win${win}`}`}>
      <p className="pull-ask">{ask}</p>
      <div className="pull-ropes" aria-hidden><i /><i /></div>
      <div className="pull-tools">{[left, right].map(([name, text], i) => <p key={name} className={win === i ? "picked" : ""}><b className={code ? "" : "cn"}>{name}</b><span>{text}</span></p>)}</div>
    </div>
  );
}
const SHORT: [[string, string], [string, string]] = [["query_member_profile", "查会员资料"], ["query_learning_progress", "查学习进度"]];
const FULL: [[string, string], [string, string]] = [["query_member_profile", "查档位、到期日、邮箱。问上到第几课，去找隔壁。"], ["query_learning_progress", "查上到第几课、完课率。问会员到期，去找隔壁。"]];
function TugSlide() {
  const step = useStep("tug");
  const [mode, setMode] = useState("short");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "full" : "short"); }, [step]);
  const ok = mode === "full", [a, b] = ok ? FULL : SHORT;
  return (
    <Frame slideId="tug" eyebrow="讲解" title="“我的课上到哪了？”该拿哪一个" tone="night">
      <div className="duo wide">
        <Pull key={mode} ask="我的课上到哪了？" left={a} right={b} win={ok ? 1 : undefined} />
        <div className="side-col"><Switch value={mode} onChange={setMode} options={[{ id: "short", label: "只写几个字", good: false }, { id: "full", label: "写清边界", good: true }]} /><Verdict good={ok} big={ok ? "一下指对" : "只能猜"}>{ok ? "两边都写了，什么别找我，该去找谁。" : "算资料，还是算进度？两边都沾一点。"}</Verdict></div>
      </div>
    </Frame>
  );
}

/* ───────────── 五个小工具，合成一个 ───────────── */

const ACTIONS = ["create", "update", "close", "reopen", "assign"];
function MergeSlide() {
  const step = useStep("merge");
  const [mode, setMode] = useState("many");
  useEffect(() => { if (Number.isFinite(step)) setMode(step >= 2 ? "one" : "many"); }, [step]);
  const one = mode === "one";
  return (
    <Frame slideId="merge" eyebrow="讲解" title="少一点，强一点">
      <div className="duo wide">
        <div className={`fuse ${mode}`} key={mode}>{one ? <div className="fused"><b>ticket</b><p>action</p><span>{ACTIONS.map((a) => <i key={a}>{a}</i>)}</span></div> : ACTIONS.map((a) => <b key={a}>{a}_ticket</b>)}</div>
        <div className="side-col"><Switch value={mode} onChange={setMode} options={[{ id: "many", label: "一个动作一个", good: false }, { id: "one", label: "合成一个", good: true }]} /><Verdict good={one} big={one ? "只挑一次" : "挑花眼"}>{one ? "先选中工单，再用 action 说清要干什么。" : "五张卡长得差不多，拿错的机会就多。"}</Verdict></div>
      </div>
    </Frame>
  );
}

export const slides = [
  <Cover title={["它挑错了", "先改说明书"]} lead="模型从一堆工具里挑一个，靠的就是你写的那几句描述。" chips={["2 次提问", "动手写 1 段描述"]} orbit={["name", "description", "input_schema", "action"]} art={<Pull ask="我该拿哪个？" left={["查会员资料", "？"]} right={["查学习进度", "？"]} code={false} />} />,
  <Frame slideId="tell" eyebrow="讲解" title="一段描述，说清四件事"><Tabs slideId="tell" follow={[0, 0, 1, 2, 3]} side panels={[
    { tab: "做什么", big: "返回什么", text: "按会员编号查账户：档位、到期日、绑定邮箱。", tone: "sky" }, { tab: "什么时候用", big: "他会怎么问", text: "“我是不是会员？”“什么时候到期？”", tone: "mint" }, { tab: "参数", big: "长什么样", text: "member_id，M 开头，后面八位数字。", tone: "sun" }, { tab: "边界", big: "别来找我", text: "问上到第几课，去找 query_learning_progress。", tone: "coral" }
  ]} /></Frame>,
  <TugSlide />, <MergeSlide />,
  <Frame slideId="names" eyebrow="讲解" title="名字和返回，也帮它一把" tone="night"><Tabs slideId="names" panels={[
    { tab: "名字", big: "写上是哪家的", text: "两边都有搜索，加了前缀就不会撞。", tone: "sky", code: "github_search   slack_search" }, { tab: "返回", big: "只给用得上的", text: "课名、日期、状态，留下。内部编号，拿掉。", tone: "mint", code: "{ course, start_date, status }" }
  ]} /></Frame>,
  <Frame slideId="order" eyebrow="讲解" title="挑错了，按这个顺序查"><Steps slideId="order" look="path" follow={[0, 0, 1, 2]} rows={[
    { k: "改描述", v: "写清返回什么、怎么问、和隔壁怎么分", tone: "mint", note: "多数到这就好" }, { k: "查 system prompt", v: "找找有没有哪句话，在把它往别处拉", tone: "sun", note: "还偶尔出错" }, { k: "再说别的", v: "合并工具，加例子，重新设计", tone: "sky", note: "最后才轮到" }
  ]} says={["成本最低，最管用。", "“先查账户状态”，它就被拉走了。", "别一上来就动大手术。"]} /></Frame>,
  <Frame slideId="cheap" eyebrow="讲解" title="为什么不先做那两件事"><Tabs slideId="cheap" follow={[0, 1, 1]} panels={[
    { tab: "“多加几个例子吧”", big: "根子没动", text: "描述还是糊的，token 倒多了一堆。", tone: "coral" }, { tab: "“加个分类器吧”", big: "多养一套", text: "它本来就听得懂人话，你却绕过了它。", tone: "coral" }
  ]} /></Frame>,
  <Check slideId="check" practiceId="best-sentence" question="Which sentence in the description of get_refund_status does most to prevent wrong calls?" options={[
    ["“This is a vital tool. Use it often.”", "wrong:vital"], ["“get_refund_status(id) -> string”", "wrong:sign"], ["“For order status, use get_order.”", "correct"], ["“Written by the payments team.”", "wrong:team"]
  ]} art={<Pull ask="我的退款到哪了？" left={["get_refund_status", "退款"]} right={["get_order", "订单"]} />} />,
  <Check slideId="check2" practiceId="same-tool-name" question="Your agent uses GitHub and Slack, and both have a tool called “search”. It mixes them up. What should you do first?" options={[
    ["Add the service name as a prefix.", "correct"], ["Remove one of the two tools.", "wrong:drop"], ["Switch to a larger model.", "wrong:model"], ["Raise the number of loops.", "wrong:loops"]
  ]} art={<div className="twins"><p>search</p><p>search</p></div>} />,
  <Frame slideId="demo" eyebrow="老师演示" title="“订单 74620，开通了没？”" tone="night"><Steps slideId="demo" look="rows" rows={[
    { k: "原来", v: "查订单信息", tone: "coral", note: "太短" }, { k: "什么时候用", v: "用户给了订单号，想知道开通没有", tone: "mint" }, { k: "参数", v: "order_id，纯数字", tone: "mint" }, { k: "边界", v: "会员等级、手机号，找 get_member_profile", tone: "mint" }, { k: "隔壁也回一句", v: "订单开没开通，去找 get_course_order", tone: "sky", note: "两边都写" }
  ]} says={["它没提到订单号，模型就对不上。", "把他的原话放进来。", "参数写清，它就不会乱塞。", "指一条路，比说“别用”管用。", "最后看一眼 system prompt。"]} /></Frame>,
  <Frame slideId="practice" eyebrow="你来做" title="写一段模型看得懂的描述"><Builder practiceId="write-description" name="query_learning_progress" slots={[
    { id: "what", label: "做什么", ask: "第一句：它返回什么？", right: "返回一个学员上到第几课、完课率、上次学习时间", wrong: ["查询学习相关的各种信息", "学习进度工具，非常好用"], seat: 2 },
    { id: "when", label: "何时用", ask: "第二句：什么时候用？", right: "学员问“我上到哪了”“还剩几节”时用", wrong: ["需要的时候就可以使用", "请优先使用这个工具"], seat: 0 },
    { id: "param", label: "参数", ask: "第三句：参数长什么样？", right: "member_id：M 开头，后面八位数字", wrong: ["member_id：会员的标识", "传入学员就可以"], seat: 1 },
    { id: "edge", label: "边界", ask: "第四句：什么别来找我？", right: "会员到期日、绑定邮箱，去找 query_member_profile", wrong: ["请不要在不合适的时候使用", "其他问题不归它管"], seat: 2 }
  ]} /></Frame>,
  <Frame slideId="practice2" eyebrow="你来做" title="这回，你来当模型"><Sorter practiceId="be-the-model" ask="你会拿起哪一个？点下面的格子。" done="要一串，还是盯着某一个" bins={[{ id: "list", label: "搜职位列表", sub: "给关键词，返回一串。看某一个，找隔壁。", tone: "sky" }, { id: "one", label: "看职位详情", sub: "给职位编号，返回一个。找新职位，找隔壁。", tone: "pink" }]} items={[
    { id: "brisbane", text: "“布里斯班有哪些数据分析的工作？”", tag: "布里斯班", bin: "list", why: "对，给的是关键词。" }, { id: "id", text: "“J-3391 这个职位要几年经验？”", tag: "J-3391", bin: "one", why: "对，编号都有了。" }, { id: "new", text: "“这周新出了哪些前端岗位？”", tag: "这周新出的", bin: "list", why: "对，他要的是一串。" }, { id: "salary", text: "“第二个那家，薪水写了吗？”", tag: "第二个的薪水", bin: "one", why: "对，他盯着某一个。" }, { id: "apply", text: "“J-3391 哪天截止？”", tag: "截止日期", bin: "one", why: "" }
  ]} /></Frame>,
  <Pits title="三句话，你说对不对" play="judge" pits={[
    { short: "名字就够", wrong: "名字起得好，描述就不用写了。", right: "描述是它的说明书", why: "你们团队的叫法和缩写，它一个也不知道。" },
    { short: "先加例子", wrong: "挑错了，先加几个例子。", right: "先改描述", why: "例子只是多花 token，糊的地方还是糊的。" },
    { short: "改完收工", wrong: "描述改好了，事情就结束了。", right: "再看 system prompt", why: "偶尔出错，常常是里面有一句在拉着它走。" }
  ]} />,
  <Wrap lines={[["写清边界", "做什么、何时用、参数、什么别找我"], ["先改描述", "再看 system prompt，别的往后放"], ["少而强", "相关的合成一个，用 action 区分"]]} tomorrow="查不到，和查失败，是一回事吗？" />,
  <ClosingSlide links={[
    { kind: "官方文档", title: "Define tools", why: "看 Best practices for tool definitions，一条条对着查", time: "10 分钟", url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools" },
    { kind: "官方文章", title: "Writing effective tools for agents", why: "看 Choosing the right tools，该合并还是该拆开", time: "10 分钟", url: "https://www.anthropic.com/engineering/writing-tools-for-agents" },
    { kind: "推荐观看", title: "Creating tools that Claude picks", why: "Anthropic 官方 YouTube，把改写前后真的跑了一遍，选看", time: "3 分钟", url: "https://www.youtube.com/watch?v=GqHhQGou3sE", pick: true }
  ]} />
];
