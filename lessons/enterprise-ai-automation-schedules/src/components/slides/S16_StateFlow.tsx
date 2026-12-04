import { Page, Head, c, f } from '../kit';
import { useCycle } from '../useCycle';

const states: [string, string, string, string][] = [
	['topic', '选题', '编辑', '一句话选题，用到哪几条事实'], ['source', '事实', '资料员', 'source.md：事实、证据、素材'], ['variant', '平台稿', '编辑', '每个平台一份完整正文'], ['reviewed', '审过', '审稿员', '清单逐条通过'],
	['approved', '批准', '人', '老板确认能发，写上时间'], ['scheduled', '已排程', '发布员', '发布工具收下，带固定编号'], ['published', '已发布', '发布员', '有能打开的公开链接'], ['measured', '有数据', '周报', '阅读、互动写进周报'],
];

export default function S16_StateFlow() {
	const { active, hold, release } = useCycle(states.length, 1800);
	return (
		<Page night>
			<div style={{ padding: '56px 72px', height: '100%', display: 'flex', flexDirection: 'column', gap: 30 }}>
				<Head night tone="sky" eyebrow="内容上网流程" title="一条内容的状态，一格一格往前走" lead="每个文件开头一行 status。只有前一格完成，下一个 Agent 才会接。" />
				<ol style={{ listStyle: 'none', display: 'grid', gridTemplateColumns: 'repeat(8, minmax(0, 1fr))', columnGap: 18, perspective: 1300, marginTop: 10 }} onMouseLeave={release}>
					{states.map(([en, zh, who, d], i) => {
						const on = i === active, human = who === '人';
						return (
							<li key={en} className="flip" style={{ position: 'relative' }}>
								<div onMouseEnter={() => hold(i)} style={{ height: 300, padding: '18px 14px', borderRadius: c('r-app'), display: 'flex', flexDirection: 'column', background: on ? c('canvas-pure') : c('night-2'), color: on ? c('ink') : c('on-night'), border: `2px solid ${on ? c('sky') : human ? c('sunshine') : c('night-line')}`, transform: on ? 'translateY(-14px) translateZ(44px)' : 'rotateY(-6deg)', boxShadow: on ? '0 30px 50px -16px rgba(93,174,255,0.5)' : '0 18px 30px -16px rgba(0,0,0,0.7)', transition: 'all 0.5s var(--jc-ease)' }}>
									<div className="mono" style={{ fontSize: 17, fontWeight: 700, color: on ? c('sky-deep') : c('sky') }}>{en}</div>
									<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 30, marginTop: 10 }}>{zh}</div>
									<div style={{ fontSize: 17, lineHeight: 1.55, marginTop: 10, color: on ? c('ink-soft') : c('on-night-muted') }}>{d}</div>
									<div style={{ marginTop: 'auto', fontSize: 17, fontWeight: 700, color: human ? c('sunshine') : on ? c('slate') : c('on-night-muted') }}>{who}</div>
								</div>
								{i < states.length - 1 && <span aria-hidden style={{ position: 'absolute', right: -16, top: 136, fontSize: 20, fontWeight: 700, color: c('on-night-muted') }}>→</span>}
							</li>
						);
					})}
				</ol>
				<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginTop: 'auto' }}>
					{[['blocked', '缺东西：缺日期、缺图、缺授权。写清缺什么，等人补。', 'sunshine'], ['failed', '做了但没成功：发布工具报错。原样记下错误，不自动重发。', 'coral']].map(([k, d, tone]) => (
						<div key={k} className="rise" style={{ display: 'flex', gap: 18, alignItems: 'center', background: c('night-2'), border: `2px solid ${c(tone)}`, borderRadius: c('r-card'), padding: '20px 26px' }}>
							<span className="mono" style={{ padding: '6px 16px', borderRadius: 999, background: c(tone), color: c('ink'), fontWeight: 700, fontSize: 18 }}>{k}</span>
							<span style={{ fontSize: 21, lineHeight: 1.55 }}>{d}</span>
						</div>
					))}
				</div>
			</div>
		</Page>
	);
}
