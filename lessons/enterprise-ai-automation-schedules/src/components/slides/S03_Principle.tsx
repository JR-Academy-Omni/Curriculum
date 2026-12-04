import { Page, Head, body, c, f } from '../kit';

const steps = [
	['只做一件事', '一个 Schedule 只负责一步：收资料、选题、写稿、审稿、排程、回读、周报，各是各的。'],
	['写进下一个文件夹', '做完把结果写成文件，放进约定好的文件夹，文件开头写清状态。'],
	['然后退出', '不等人、不往下多做。下一个 Schedule 在约定的时间来接。'],
];

export default function S03_Principle() {
	return (
		<Page night>
			<div style={{ ...body, gap: 56, justifyContent: 'center' }}>
				<Head night tone="sunshine" eyebrow="核心原则" title={<>不是一个任务一次搞定，<br />是好几个 Schedule <span style={{ color: c('sunshine') }}>按时间接力</span></>} />
				<div style={{ display: 'grid', gridTemplateColumns: '1fr 70px 1fr 70px 1fr', alignItems: 'center', perspective: 1400 }}>
					{steps.map(([t, d], i) => [
						<div key={t} className="flip" style={{ animationDelay: `${i * 0.18}s` }}>
							<div style={{ background: i === 0 ? c('sunshine') : c('canvas-pure'), color: c('ink'), borderRadius: c('r-card'), padding: '34px 32px', minHeight: 270, transform: `rotateY(${(1 - i) * 8}deg)`, boxShadow: '0 34px 60px -20px rgba(0,0,0,0.75)' }}>
								<div className="mono" style={{ fontSize: 20, fontWeight: 700, opacity: 0.6 }}>STEP {i + 1}</div>
								<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 40, marginTop: 10 }}>{t}</div>
								<p style={{ fontSize: 21, lineHeight: 1.7, marginTop: 14, color: c('ink-soft') }}>{d}</p>
							</div>
						</div>,
						i < 2 && <svg key={`a${i}`} viewBox="0 0 70 40" style={{ width: 70 }} aria-hidden><path d="M6 20 H58 M46 8 L60 20 L46 32" fill="none" stroke="#ffd43b" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /></svg>,
					])}
				</div>
				<div style={{ display: 'flex', gap: 24 }}>
					{[['时间', '就是协调员'], ['文件夹', '就是交接单'], ['状态行', '告诉下一步能不能接']].map(([a, b]) => (
						<div key={a} style={{ flex: 1, borderLeft: `4px solid ${c('sunshine')}`, paddingLeft: 20 }}>
							<span style={{ fontFamily: f.h, fontWeight: 700, fontSize: 30 }}>{a}</span>
							<span style={{ fontSize: 24, color: c('on-night-muted'), marginLeft: 12 }}>{b}</span>
						</div>
					))}
				</div>
			</div>
		</Page>
	);
}
