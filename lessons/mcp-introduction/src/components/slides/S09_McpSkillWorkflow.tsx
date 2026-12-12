import { Page, Head, c, f } from '../kit';

const parts: [string, string, string, string, string][] = [
	['MCP', '手：能碰到什么系统', '能读邮箱、能在 Notion 新建页面', '没有它，AI 只能出主意', 'sky'],
	['Skill', '做法：这件事怎么做', '客户反馈按问题归类，每类附原话', '没有它，每次做出来都不一样', 'mint'],
	['Workflow', '顺序：几点、谁先谁后、谁批', '周五整理，老板看过再发团队', '没有它，每次都要你来催', 'sunshine'],
];

export default function S09_McpSkillWorkflow() {
	return (
		<Page night>
			<div style={{ padding: '76px 84px 60px', height: '100%', display: 'flex', flexDirection: 'column', gap: 34 }}>
				<Head night tone="mint" eyebrow="三 · 放进日常工作" title="MCP、Skill、Workflow 各管一段" lead="同一件事：每周把客户反馈整理成一页，发给团队。" width={1300} />
				<div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 30, perspective: 1500 }}>
					{parts.map(([k, role, ex, without, tone], i) => (
						<div key={k} className="flip" style={{ height: 390, borderRadius: c('r-feature'), background: c('night-2'), border: `3px solid ${c(tone)}`, padding: '30px 32px', display: 'flex', flexDirection: 'column', transform: `rotateY(${(1 - i) * 3}deg)` }}>
							<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 46, color: c(tone) }}>{k}</div>
							<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 27, marginTop: 8 }}>{role}</div>
							<div style={{ marginTop: 24, padding: '18px 22px', borderRadius: 18, background: c('canvas-pure'), color: c('ink'), fontSize: 22, lineHeight: 1.55 }}>{ex}</div>
							<div style={{ marginTop: 'auto', fontSize: 21, color: c('on-night-muted') }}>{without}</div>
						</div>
					))}
				</div>
				<p style={{ fontSize: 24, lineHeight: 1.6 }}><b style={{ color: c('sunshine') }}>接了 MCP，AI 不会自动就懂你的做事规矩。</b>规矩写进 Skill，时间和审批写进 Workflow。</p>
			</div>
		</Page>
	);
}
