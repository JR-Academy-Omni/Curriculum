import { Page, Head, asset, c, f, grid } from '../kit';

const tasks: [string, string, string, string][] = [
	['1', '网站上线', '交公开网址 + Actions 绿色运行截图。', 'coral'],
	['2', '再写 2 篇', '走一次：draft → 人批准 → 推送 → 打开网址确认。', 'mint'],
	['3', '写“部署网站” Skill', 'SKILL.md 写清：什么时候用、读什么、做哪几步、什么情况停、做完写回公开网址和检查结果。', 'sky'],
];

export default function S21_AfterClass() {
	return (
		<Page dots>
			<div style={{ display: 'grid', gridTemplateColumns: '1.3fr 0.7fr', gap: 56, padding: '64px 96px', height: '100%', alignItems: 'center' }}>
				<div>
					<Head eyebrow="课后一周" title="把今晚的线接上：内容一批准，网站就更新" width={880} />
					<div style={{ ...grid(1, 16), marginTop: 30 }}>
						{tasks.map(([n, t, d, tone]) => (
							<div key={n} className="rise" style={{ display: 'flex', gap: 20, alignItems: 'center', background: c('canvas-pure'), border: `1px solid ${c('hairline')}`, borderRadius: c('r-card'), padding: '20px 26px', boxShadow: c('shadow-card') }}>
								<span className="mono" style={{ width: 54, height: 54, flexShrink: 0, borderRadius: '50%', display: 'grid', placeItems: 'center', background: c(tone), color: '#fff', fontWeight: 700, fontSize: 22 }}>{n}</span>
								<div>
									<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 26 }}>{t}</div>
									<p style={{ fontSize: 19, lineHeight: 1.6, color: c('slate'), marginTop: 4 }}>{d}</p>
								</div>
							</div>
						))}
					</div>
				</div>
				<div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26 }}>
					<div className="float" style={{ width: 340, padding: '30px 30px', borderRadius: c('r-program'), background: c('grad-coral'), color: '#fff', boxShadow: c('shadow-coral'), transform: 'perspective(1000px) rotateY(-10deg)' }}>
						<div style={{ fontSize: 18, fontWeight: 700, opacity: 0.9 }}>下次课带来</div>
						<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 32, lineHeight: 1.3, marginTop: 10 }}>公开网址<br />+ 你的部署 Skill</div>
					</div>
					<div className="slab" style={{ padding: '18px 28px 14px' }}>
						<img src={asset('brand/tagline-xueai-laijiangren.png')} alt="学 AI 来匠人" style={{ width: 240, display: 'block' }} />
					</div>
				</div>
			</div>
		</Page>
	);
}
