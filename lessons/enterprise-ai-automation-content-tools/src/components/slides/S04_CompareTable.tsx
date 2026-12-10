import { Page, Head, body, c, f } from '../kit';

const rows: [string, string, string][] = [
	['是什么', '一份固定做法说明（SKILL.md）', '一条从开始到结束的流程'],
	['管多大', '一件事：写稿、审稿、同步各平台、部署网站', '多件事串起来：选题 → 写 → 审 → 批准 → 上网站 → 回看'],
	['怎么触发', '一句话叫它，或被 Workflow 某一步调用', '定时（Schedule），或一个事件：内容被批准'],
	['放在哪', '仓库里 .claude/skills/ 或 .agents/skills/', '仓库 README 的总表 + 各 Schedule 的 Prompt'],
	['改了影响什么', '改一个 Skill，用到它的 Workflow 一起变好', '只改顺序和时间，不用重写每一步'],
];

export default function S04_CompareTable() {
	return (
		<Page dots>
			<div style={{ ...body, gap: 28 }}>
				<Head eyebrow="一 · Skills 和 Workflow" title={<>先有稳定的 Skill，<span className="marker">再串成 Workflow</span></>} lead="一件事每次做法都不一样，就还没到写进 Workflow 的时候。先把它写成 Skill，跑顺了再串。" />
				<div style={{ display: 'grid', gridTemplateColumns: '200px 1fr 1fr', gap: 14, perspective: 1600 }}>
					<div />
					{[['Skill', '一件事怎么做', 'mint'], ['Workflow', '几件事怎么串', 'sky']].map(([t, s, tone], i) => (
						<div key={t} className="flip" style={{ animationDelay: `${i * 0.15}s`, background: c(`grad-${tone}`), color: '#fff', borderRadius: '24px 24px 12px 12px', padding: '18px 26px', transform: `rotateY(${i ? -4 : 4}deg)` }}>
							<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 32 }}>{t}</div>
							<div style={{ fontSize: 19, fontWeight: 700, opacity: 0.92 }}>{s}</div>
						</div>
					))}
					{rows.map(([k, a, b]) => [
						<div key={k} style={{ fontWeight: 700, fontSize: 21, color: c('slate'), alignSelf: 'center' }}>{k}</div>,
						...[a, b].map((v, j) => <div key={k + j} className="rise" style={{ background: c('canvas-pure'), border: `1px solid ${c('hairline')}`, borderRadius: 14, padding: '14px 22px', fontSize: 20, lineHeight: 1.5, boxShadow: c('shadow-card') }}>{v}</div>),
					])}
				</div>
			</div>
		</Page>
	);
}
