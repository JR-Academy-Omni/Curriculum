import { Page, c, f } from '../kit';

export default function S12_HalfTime() {
	return (
		<Page night style={{ background: '#0d0b1c' }}>
			<div className="aurora" aria-hidden />
			<div className="floor" aria-hidden><div /></div>
			<div style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 140px' }}>
				<p className="cover-in" style={{ fontSize: 24, fontWeight: 700, color: c('sunshine') }}>休息 5 分钟 · 讲师巡场：每个人本机都能打开网站</p>
				<h1 className="cover-in" style={{ fontFamily: f.h, fontWeight: 700, fontSize: 104, lineHeight: 1.1, marginTop: 24, animationDelay: '0.15s' }}>下半场：<span className="shine">部署</span></h1>
				<p className="cover-in" style={{ fontSize: 30, lineHeight: 1.6, marginTop: 26, maxWidth: 1100, color: c('on-night-muted'), animationDelay: '0.3s' }}>50 分钟。目标：每个人拿到一个公开网址，并亲眼看到“改内容 → 推送 → 网站自动更新”。</p>
				<div className="cover-in" style={{ display: 'flex', gap: 16, marginTop: 44, animationDelay: '0.45s' }}>
					{['本机打不开的，先用讲师给的网站仓库模板练部署', '部署环节不能有人卡在开发上'].map((t) => (
						<span key={t} style={{ padding: '12px 22px', borderRadius: 999, background: c('night-2'), border: `1px solid ${c('night-line')}`, fontSize: 21 }}>{t}</span>
					))}
				</div>
			</div>
		</Page>
	);
}
