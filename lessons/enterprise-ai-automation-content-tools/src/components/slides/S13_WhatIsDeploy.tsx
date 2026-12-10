import { Page, Head, c, f } from '../kit';
import { useCycle } from '../useCycle';

const stops: [string, string, string, string][] = [
	['本机', '改 contents/*.md\ngit commit', '只有你能看', 'slate'],
	['GitHub 仓库', 'git push 上去', '代码和内容的家', 'sky'],
	['GitHub Actions', '自动构建网站', '绿 = 成功，红 = 看日志', 'mint'],
	['GitHub Pages', '把 HTML 放到一直开着的服务器', '给你一个网址', 'bubblegum'],
	['公开网址', '任何人、任何设备打开', '打开检查才算上线', 'sunshine'],
];

export default function S13_WhatIsDeploy() {
	const { active, hold, release } = useCycle(stops.length, 1700);
	return (
		<Page night>
			<div style={{ padding: '56px 80px', height: '100%', display: 'flex', flexDirection: 'column', gap: 30 }}>
				<Head night tone="coral" eyebrow="四 · 部署" title="部署：把网站放到一直开着的服务器上" lead="再给它一个网址。静态网站不用自己管服务器：你推送到 GitHub，托管平台自动构建、自动发布。" width={1300} />
				<div onMouseLeave={release} style={{ position: 'relative', flex: 1, perspective: 1400 }}>
					<svg width={1440} height={60} viewBox="0 0 1440 60" aria-hidden style={{ position: 'absolute', left: 0, top: 180 }}>
						<line x1={140} y1={30} x2={1300} y2={30} stroke="rgba(214,226,255,.28)" strokeWidth={3} />
						<line x1={140 + active * 290} y1={30} x2={140 + Math.min(active + 1, 4) * 290} y2={30} className="dash-flow" stroke="#ffd43b" strokeWidth={4} />
					</svg>
					<div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 30, position: 'relative', transformStyle: 'preserve-3d', transform: 'rotateX(14deg)' }}>
						{stops.map(([t, d, note, tone], i) => {
							const on = i === active;
							return (
								<div key={t} onMouseEnter={() => hold(i)} className="rise" style={{ height: 400, borderRadius: c('r-feature'), padding: '24px 22px', display: 'flex', flexDirection: 'column', background: on ? c('canvas-pure') : c('night-2'), color: on ? c('ink') : c('on-night'), border: `2px solid ${tone === 'slate' ? c('night-line') : c(tone)}`, transform: on ? 'translateZ(70px) translateY(-18px)' : 'none', boxShadow: on ? '0 40px 60px -20px rgba(255,212,59,.45)' : '0 20px 34px -18px rgba(0,0,0,.8)', transition: 'all .5s var(--jc-ease)' }}>
									<div className="mono" style={{ fontSize: 18, fontWeight: 700, color: on ? c('slate') : c(tone === 'slate' ? 'on-night-muted' : tone) }}>{String(i + 1).padStart(2, '0')}</div>
									<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 30, lineHeight: 1.2, marginTop: 10 }}>{t}</div>
									<div style={{ fontSize: 20, lineHeight: 1.55, marginTop: 14, whiteSpace: 'pre-line' }}>{d}</div>
									<div style={{ marginTop: 'auto', fontSize: 18, fontWeight: 700, color: on ? c('coral-deep') : c('on-night-muted') }}>{note}</div>
								</div>
							);
						})}
					</div>
				</div>
			</div>
		</Page>
	);
}
