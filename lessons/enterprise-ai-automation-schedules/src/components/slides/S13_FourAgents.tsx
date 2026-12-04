import { Page, Head, c, f } from '../kit';
import { useCycle } from '../useCycle';

const agents: [string, string, string, string, string][] = [
	['资料员', '整理本周事实，列出缺什么', 'sot/ · inbox/', 'work/01-brief/', 'sky'],
	['编辑', '先出选题，老板勾完再按平台写稿', '简报、选题记录、打回意见', 'work/02-topics/ · 03-drafts/', 'coral'],
	['审稿员', '按清单逐条检查，不动手改', '草稿、审稿清单、资料', 'work/04-reviewed/', 'mint'],
	['发布员', '排程、回读、记公开链接', '已批准发布的稿', 'work/05-scheduled/ · 06-published/', 'bubblegum'],
];
const gates = ['', '', '', '老板批准发布'];

export default function S13_FourAgents() {
	const { active, hold, release } = useCycle(agents.length, 2400);
	return (
		<Page dots>
			<div style={{ padding: '56px 84px', height: '100%', display: 'flex', flexDirection: 'column', gap: 30 }}>
				<Head eyebrow="中小企业版 · 4 个 Agent 就够" title={<>每个 Agent 只认<span className="marker">读什么、写什么、交给谁</span></>} />
				<div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', columnGap: 46, perspective: 1400 }} onMouseLeave={release}>
					{agents.map(([n, job, r, w, tone], i) => {
						const on = i === active;
						return (
							<div key={n} className="flip" style={{ position: 'relative' }}>
								<div onMouseEnter={() => hold(i)} style={{ height: 370, display: 'flex', flexDirection: 'column', borderRadius: c('r-card'), overflow: 'hidden', background: c('canvas-pure'), border: `2px solid ${on ? c('ink') : c('hairline')}`, transform: on ? 'translateY(-16px) translateZ(46px)' : 'rotateY(-6deg)', boxShadow: on ? '0 34px 50px -18px rgba(31,27,45,0.45)' : c('shadow-card'), transition: 'all 0.5s var(--jc-ease)' }}>
									<div style={{ background: c(tone), color: tone === 'sunshine' ? c('ink') : '#fff', padding: '18px 22px' }}>
										<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 32 }}>{n}</div>
										<div style={{ fontSize: 18, fontWeight: 700, opacity: 0.92 }}>{job}</div>
									</div>
									<div style={{ padding: '18px 22px', display: 'flex', flexDirection: 'column', gap: 14 }}>
										<div><div style={{ fontSize: 15, color: c('slate'), fontWeight: 700 }}>读</div><div style={{ fontSize: 21, lineHeight: 1.55 }}>{r}</div></div>
										<div><div style={{ fontSize: 15, color: c('slate'), fontWeight: 700 }}>写</div>{w.split(' · ').map((x) => <div key={x} className="mono" style={{ fontSize: 17, lineHeight: 1.6 }}>{x.startsWith('work/') ? x : `work/${x}`}</div>)}</div>
									</div>
								</div>
								{i < 3 && <span aria-hidden style={{ position: 'absolute', right: -36, top: 170, fontSize: 28, fontWeight: 700, color: c('steel') }}>→</span>}
								{gates[i + 1] && i < 3 && <span style={{ position: 'absolute', right: -86, top: 392, zIndex: 3, padding: '6px 14px', borderRadius: 999, background: c('sunshine'), fontWeight: 700, fontSize: 16, whiteSpace: 'nowrap' }}>{gates[i + 1]}</span>}
							</div>
						);
					})}
				</div>
				<p style={{ fontSize: 22, color: c('slate'), marginTop: 30 }}>写稿的编辑和审稿员必须是两个不同的 Agent：例如编辑用 Codex，审稿员用 Claude。</p>
			</div>
		</Page>
	);
}
