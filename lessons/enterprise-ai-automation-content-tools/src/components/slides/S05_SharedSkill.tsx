import { Page, Head, c, f } from '../kit';

// 一个 Skill 被两条 Workflow 共用：上面一条是每周内容，下面一条是临时一句话
const top = ['周一选题', '写稿', '审稿', '人批准'];
const bottom = ['老板一句话：“把这篇也发了”'];

function Node({ t, x, y, tone }: { t: string; x: number; y: number; tone: string }) {
	return <div className="rise" style={{ position: 'absolute', left: x, top: y, transform: 'translate(-50%, -50%)', padding: '14px 22px', borderRadius: c('r-app'), background: c('night-2'), border: `2px solid ${c(tone)}`, fontSize: 20, fontWeight: 700, whiteSpace: 'nowrap', color: c('on-night') }}>{t}</div>;
}

export default function S05_SharedSkill() {
	const SX = 1060, SY = 470;
	return (
		<Page night>
			<div style={{ padding: '56px 80px 0', position: 'relative', zIndex: 2 }}>
				<Head night tone="mint" eyebrow="一 · Skills 和 Workflow" title="同一个 Skill，被多条 Workflow 用" lead="改好一次“多平台同步”或“部署网站”，每周流程和临时任务一起变好。" width={1200} />
			</div>
			<svg width={1600} height={900} viewBox="0 0 1600 900" aria-hidden style={{ position: 'absolute', inset: 0 }}>
				<path d="M 150 640 C 400 640, 560 470, 880 470" fill="none" stroke="#5daeff" strokeWidth={3} opacity={0.7} />
				<path d="M 300 760 C 600 760, 700 520, 880 490" className="dash-flow" fill="none" stroke="#ffd43b" strokeWidth={3} />
				<path d="M 1240 470 C 1340 470, 1400 640, 1500 640" fill="none" stroke="rgba(214,226,255,.35)" strokeWidth={3} />
			</svg>
			{top.map((t, i) => <Node key={t} t={t} x={[150, 330, 500, 680][i]} y={[640, 610, 560, 500][i]} tone={t === '人批准' ? 'sunshine' : 'sky'} />)}
			<Node t={bottom[0]} x={300} y={760} tone="sunshine" />
			<div className="float" style={{ position: 'absolute', left: SX - 180, top: SY - 120, width: 360, padding: '26px 30px', borderRadius: c('r-feature'), background: c('grad-mint'), color: '#fff', boxShadow: '0 40px 70px -20px rgba(61,217,169,.55)', transform: 'perspective(1000px) rotateY(-10deg)' }}>
				<div style={{ fontSize: 17, fontWeight: 700, opacity: 0.9 }}>Skill</div>
				<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 36, lineHeight: 1.2, marginTop: 6 }}>多平台同步 /<br />部署网站</div>
				<div style={{ fontSize: 18, marginTop: 12, opacity: 0.95 }}>规矩只写一次：账号、平台限制、停下来的条件</div>
			</div>
			<Node t="网站 + 各平台" x={1460} y={640} tone="mint" />
			<div style={{ position: 'absolute', left: 80, right: 80, bottom: 78, display: 'flex', gap: 28, fontSize: 19, color: c('on-night-muted') }}>
				<span><b style={{ color: c('sky') }}>蓝线</b> 每周内容 Workflow</span>
				<span><b style={{ color: c('sunshine') }}>黄线</b> 临时一句话，直接叫 Skill</span>
				<span style={{ marginLeft: 'auto' }}>匠人自己的社媒：一个 Skill 管所有平台，每天的定时任务只负责按时叫它</span>
			</div>
		</Page>
	);
}
