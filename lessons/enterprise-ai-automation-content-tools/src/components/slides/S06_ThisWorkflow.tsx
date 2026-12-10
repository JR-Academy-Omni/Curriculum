import { Page, Head, body, c, f } from '../kit';
import { useCycle } from '../useCycle';

const steps: [string, string, string, string][] = [
	['写内容', '人 / AI', 'contents/*.md，status: draft', '第 3 部分'],
	['审稿', '审稿 Skill', '通过，或打回 + 原因', '上一讲'],
	['人批准', '人', '把 draft 改成 approved', '只有人能改'],
	['推送到仓库', '部署网站 Skill', 'git commit + git push', '第 6 部分'],
	['自动构建部署', 'GitHub Actions', '构建网站，发布到 Pages', '第 6 部分'],
	['打开网址回看', '人 / Skill', '线上逐条检查，写回结果', '不看不算上线'],
];

export default function S06_ThisWorkflow() {
	const { active, hold, release } = useCycle(steps.length, 1700);
	return (
		<Page dots>
			<div style={{ ...body, gap: 36 }}>
				<Head eyebrow="一 · Skills 和 Workflow" title={<>今晚贯穿全课的 <span className="marker">一条 Workflow</span></>} lead="后面每一部分，都是在把这条线上的某一格做出来。" />
				<ol onMouseLeave={release} style={{ listStyle: 'none', display: 'grid', gridTemplateColumns: 'repeat(6, minmax(0, 1fr))', columnGap: 22, perspective: 1300 }}>
					{steps.map(([t, who, out, note], i) => {
						const on = i === active, human = who === '人';
						return (
							<li key={t} style={{ position: 'relative' }}>
								<div onMouseEnter={() => hold(i)} className="flip" style={{ height: 400, padding: '24px 20px', borderRadius: c('r-card'), display: 'flex', flexDirection: 'column', background: on ? c('canvas-pure') : human ? c('wash-sunshine') : c('surface-soft'), border: `2px solid ${human ? c('sunshine') : on ? c('coral') : c('hairline')}`, transform: on ? 'translateY(-16px) translateZ(40px)' : 'rotateY(-5deg)', boxShadow: on ? c('shadow-pop') : c('shadow-card'), transition: 'all .5s var(--jc-ease)' }}>
									<div className="mono" style={{ fontSize: 30, fontWeight: 700, color: c('coral-deep') }}>{String(i + 1).padStart(2, '0')}</div>
									<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 27, lineHeight: 1.25, marginTop: 10 }}>{t}</div>
									<div style={{ fontSize: 18, fontWeight: 700, marginTop: 12, color: human ? c('sunshine-deep') : c('sky-deep') }}>{who}</div>
									<div style={{ fontSize: 18, lineHeight: 1.55, marginTop: 8, color: c('ink-soft') }}>{out}</div>
									<div style={{ marginTop: 'auto', fontSize: 16, color: c('slate') }}>{note}</div>
								</div>
								{i < steps.length - 1 && <span aria-hidden style={{ position: 'absolute', right: -19, top: 185, fontSize: 22, fontWeight: 700, color: c('slate') }}>→</span>}
							</li>
						);
					})}
				</ol>
				<div style={{ marginTop: 'auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
					{[['前 3 格：内容怎么进来', '写好、审过、人批准。第 3 格只有人能做。', 'sunshine'], ['后 3 格：内容怎么上网', '推送、自动部署、打开网址回看。今晚下半场就做这三格。', 'coral']].map(([t, d, tone]) => (
						<div key={t} className="rise" style={{ padding: '18px 24px', borderRadius: c('r-card'), background: c(`wash-${tone}`), border: `2px solid ${c(tone)}` }}>
							<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 24 }}>{t}</div>
							<div style={{ fontSize: 19, color: c('ink-soft'), marginTop: 4 }}>{d}</div>
						</div>
					))}
				</div>
			</div>
		</Page>
	);
}
