import { Page, Head, body, c, f } from '../kit';
import { useCycle } from '../useCycle';

const steps: [string, string, string][] = [
	['写一页 PRD', '别人只看 PRD，能说出做完长什么样', 'bubblegum'],
	['交给 Codex 做', '“按 PRD 做第一版”', 'sky'],
	['本机打开看', '浏览器能打开首页和文章页', 'sky'],
	['对着验收清单查', '没过的写回 PRD，不在聊天里零碎补', 'bubblegum'],
	['提交到 git', 'git log 看得到这次改动', 'mint'],
	['推送并部署', '第 6 部分', 'coral'],
	['上线后再查一次', '用手机打开公开网址', 'coral'],
];

export default function S10_DevFlow() {
	const { active, hold, release } = useCycle(steps.length, 1500);
	return (
		<Page dots>
			<div style={{ ...body, gap: 30 }}>
				<Head eyebrow="三 · AI 开发流程" title={<>AI 开发最小流程：<span className="marker">七步</span></>} lead="第 4 步没过，就回到第 1 步改 PRD，再让 AI 按新 PRD 改。聊天记录会丢，PRD 留在仓库里。" />
				<div style={{ position: 'relative' }} onMouseLeave={release}>
					<ol style={{ listStyle: 'none', display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', columnGap: 16, perspective: 1300 }}>
						{steps.map(([t, d, tone], i) => {
							const on = i === active;
							return (
								<li key={t} onMouseEnter={() => hold(i)} className="rise" style={{ height: 340, padding: '22px 16px', borderRadius: c('r-card'), display: 'flex', flexDirection: 'column', background: on ? c('canvas-pure') : c(`wash-${tone}`), border: `2px solid ${c(tone)}`, transform: on ? 'translateY(-16px) translateZ(40px)' : `translateY(${i * -6}px)`, boxShadow: on ? c('shadow-pop') : c('shadow-card'), transition: 'all .5s var(--jc-ease)' }}>
									<div className="mono" style={{ fontSize: 34, fontWeight: 700, color: c(`${tone}-deep`) }}>{i + 1}</div>
									<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 24, lineHeight: 1.3, marginTop: 8 }}>{t}</div>
									<div style={{ fontSize: 17, lineHeight: 1.55, marginTop: 'auto', color: c('ink-soft') }}>{d}</div>
								</li>
							);
						})}
					</ol>
					<svg width="100%" height={90} viewBox="0 0 1408 90" preserveAspectRatio="none" aria-hidden style={{ display: 'block', marginTop: 8 }}>
						<path d="M 692 6 C 692 70, 100 70, 100 6" className="dash-flow" fill="none" stroke="#ff6ba9" strokeWidth={3} />
						<path d="M 92 16 L 100 4 L 108 16" fill="none" stroke="#ff6ba9" strokeWidth={3} />
					</svg>
					<div style={{ textAlign: 'center', fontSize: 19, fontWeight: 700, color: c('bubblegum-deep'), marginTop: -26 }}>没过 → 改 PRD → 重做</div>
				</div>
				<div style={{ marginTop: 'auto', display: 'flex', gap: 20, fontSize: 20 }}>
					<span style={{ fontWeight: 700 }}>技术选择写进 PRD：</span>
					<span style={{ color: c('slate') }}>纯静态网站，构建后就是 HTML 文件；不要登录、数据库、后端。部署最简单，也最不容易出事。</span>
				</div>
			</div>
		</Page>
	);
}
