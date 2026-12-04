import { Page, Head, c, f } from '../kit';
import { useCycle } from '../useCycle';

// [时间, 名称, 读 → 写, 谁来跑, 是人工节点]
const steps: [string, string, string, string, boolean][] = [
	['08:00', '01 资料收集', '本周更新 → 简报 + 缺什么', 'Codex', false],
	['08:30', '02 选题', '简报 → 3 个候选选题', 'Codex / Claude', false],
	['10:00', '老板勾选题', '把要做的改成 approved', '人', true],
	['13:00', '03 写稿', '只写 approved 的选题', 'Codex / Claude', false],
	['16:00', '04 审稿', '逐条过清单：通过或打回', '换一个 Agent', false],
	['09:00', '批准发布', '确认能发，写上时间', '人', true],
	['09:30', '05 排程', '放进发布工具，记编号', '有发布权限的一方', false],
	['21:30', '06 回读', '核对发没发出去，拿公开链接', '同上', false],
	['17:00', '07 周报', '一页：发了什么、卡在哪', 'Codex / Claude', false],
];
const zones: [string, number, number, string][] = [['周一', 1, 5, 'sky'], ['周二', 6, 1, 'bubblegum'], ['每天', 7, 2, 'mint'], ['周五', 9, 1, 'coral']];

export default function S04_WeekRelay() {
	const { active, hold, release } = useCycle(steps.length, 2000);
	const cols = { display: 'grid', gridTemplateColumns: 'repeat(9, minmax(0, 1fr))', columnGap: 14 } as const;
	return (
		<Page dots>
			<div style={{ padding: '64px 72px 0' }}>
				<Head eyebrow="一周的接力时间表 · 拾序工作室 · Australia/Brisbane" title={<>7 个 Schedule + 2 个人工节点，<span className="marker">各管一段</span></>} />
				<div style={{ ...cols, marginTop: 34 }}>
					{zones.map(([n, s, span, tone]) => <div key={n} style={{ gridColumn: `${s} / span ${span}`, gridRow: 1, borderTop: `4px solid ${c(tone)}`, paddingTop: 8, textAlign: 'center', fontSize: 20, fontWeight: 700, color: c(`${tone}-deep`) }}>{n}</div>)}
				</div>
				<ol style={{ ...cols, listStyle: 'none', marginTop: 16, perspective: 1400 }} onMouseLeave={release}>
					{steps.map(([t, n, io, who, human], i) => {
						const on = active === -1 || i === active;
						return (
							<li key={n} className="flip">
								<div onMouseEnter={() => hold(i)} style={{ height: 380, display: 'flex', flexDirection: 'column', padding: '18px 14px', borderRadius: c('r-app'), background: human ? c('wash-sunshine') : c('canvas-pure'), border: `2px solid ${i === active ? c('ink') : human ? c('sunshine') : c('hairline')}`, transform: i === active ? 'translateY(-18px) translateZ(50px)' : 'rotateY(-6deg)', boxShadow: i === active ? '0 34px 50px -18px rgba(31,27,45,0.45)' : c('shadow-card'), opacity: on ? 1 : 0.82, transition: 'all 0.5s var(--jc-ease)' }}>
									<div className="mono" style={{ fontSize: 24, fontWeight: 700 }}>{t}</div>
									<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 23, lineHeight: 1.3, marginTop: 12 }}>{n}</div>
									<p style={{ fontSize: 19, lineHeight: 1.6, marginTop: 12, color: c('ink-soft') }}>{io}</p>
									<div style={{ marginTop: 'auto', paddingTop: 10, borderTop: `1px solid ${c('hairline')}` }}>
										<div style={{ fontSize: 13, color: c('slate') }}>谁来做</div>
										<div style={{ fontSize: 17, fontWeight: 700, color: human ? c('sunshine-deep') : c('ink') }}>{who}</div>
									</div>
								</div>
							</li>
						);
					})}
				</ol>
				<p style={{ fontSize: 21, color: c('slate'), marginTop: 34 }}>相邻两个 Schedule 至少隔 30 分钟。人工节点也写进时间表，否则“人工审核”最后没人做。</p>
			</div>
		</Page>
	);
}
