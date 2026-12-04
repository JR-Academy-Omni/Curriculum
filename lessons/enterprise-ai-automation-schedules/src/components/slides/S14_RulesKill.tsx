import { Page, Head, c, f } from '../kit';

const rules: [string, string][] = [
	['靠文件交接，不靠聊天', 'Agent 之间不互相调用，只看文件夹和文件开头的 status。'],
	['写的和审的分开', '审稿员只写“通过”或“打回 + 原因”，不动手改稿。'],
	['完成标准写清楚', '例：每个事实对得上资料，没有编造日期和价格，正文完整。'],
	['卡住就叫人', '缺日期写 blocked：缺活动日期，等人补，不猜。'],
	['人能随时停', '总开关分三级：全部停、停某个任务、撤回某一条。'],
];

export default function S14_RulesKill() {
	return (
		<Page night>
			<div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 54, padding: '56px 84px', height: '100%' }}>
				<div>
					<Head night tone="mint" eyebrow="协作规则 · shared/RULES.md" title="五条规则，所有 Agent 都遵守" width={760} />
					<ol style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12, marginTop: 28 }}>
						{rules.map(([t, d], i) => (
							<li key={t} className="flip" style={{ display: 'flex', gap: 18, alignItems: 'flex-start', background: c('night-2'), border: `1px solid ${c('night-line')}`, borderRadius: 18, padding: '14px 20px' }}>
								<span className="mono" style={{ fontSize: 22, fontWeight: 700, color: c('mint') }}>{i + 1}</span>
								<div><div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 23 }}>{t}</div><div style={{ fontSize: 18, lineHeight: 1.6, color: c('on-night-muted'), marginTop: 2 }}>{d}</div></div>
							</li>
						))}
					</ol>
				</div>
				<div style={{ alignSelf: 'center' }}>
					<div className="shot" style={{ background: c('canvas-pure'), color: c('ink'), borderRadius: c('r-card'), padding: '28px 32px' }}>
						<div className="mono" style={{ fontSize: 18, fontWeight: 700, color: c('coral-deep') }}>KILL_SWITCH.md</div>
						<div className="mono" style={{ fontSize: 21, lineHeight: 2, marginTop: 14, background: c('surface-soft'), borderRadius: 14, padding: '14px 20px' }}>
							<div>all: <b>on</b></div>
							<div>paused: [05-schedule]</div>
							<div>withdrawn: [2026-W49-xhs-01]</div>
						</div>
						<div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 18, fontSize: 19 }}>
							<div><b>all: off</b> · 所有任务停</div>
							<div><b>paused</b> · 只停这几个任务</div>
							<div><b>withdrawn</b> · 只撤回这几条内容</div>
						</div>
						<p style={{ fontSize: 17, color: c('slate'), marginTop: 16 }}>每个 Schedule 开头都先读这个文件。谁停的、为什么停，写在文件下面。</p>
					</div>
				</div>
			</div>
		</Page>
	);
}
