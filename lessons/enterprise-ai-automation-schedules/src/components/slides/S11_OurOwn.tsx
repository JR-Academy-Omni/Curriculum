import { Page, Head, c, f } from '../kit';

// 匠人运营仓库里的两个真实 Schedule（Codex Automations），以及每日各平台发布时段
const hours = [['10:00', 'Facebook 中文', 'sky'], ['11:00', 'LinkedIn 英文技术图', 'mint'], ['21:00', 'Instagram 英文', 'bubblegum'], ['21:30', '每日内容任务开跑', 'sunshine']] as const;

export default function S11_OurOwn() {
	return (
		<Page night>
			<div style={{ padding: '56px 84px', height: '100%', display: 'flex', flexDirection: 'column', gap: 30 }}>
				<Head night tone="sunshine" eyebrow="匠人自己就是这么跑社媒的" title="两个 Schedule，各平台各管各的" />
				<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26 }}>
					{[['每天 21:30', '每日内容任务', '选题、做图、写各平台的稿，放进发布工具的固定时段。'], ['每周一 08:30', '每周复盘任务', '只看上周结果，写复盘；不生产内容。']].map(([t, n, d], i) => (
						<div key={n} className="flip" style={{ animationDelay: `${i * 0.15}s`, background: c('canvas-pure'), color: c('ink'), borderRadius: c('r-card'), padding: '26px 30px', boxShadow: '0 30px 50px -22px rgba(0,0,0,0.8)' }}>
							<div style={{ fontSize: 22, fontWeight: 700, color: c('sunshine-deep') }}>{t}</div>
							<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 32, marginTop: 6 }}>{n}</div>
							<p style={{ fontSize: 20, lineHeight: 1.65, color: c('slate'), marginTop: 8 }}>{d}</p>
						</div>
					))}
				</div>
				<div>
					<div style={{ fontSize: 19, fontWeight: 700, color: c('on-night-muted'), marginBottom: 12 }}>每天的发布时段（Australia/Brisbane），每个平台单独一格</div>
					<div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 16 }}>
						{hours.map(([h, n, tone]) => (
							<div key={h} className="rise" style={{ background: c('night-2'), border: `1px solid ${c('night-line')}`, borderTop: `5px solid ${c(tone)}`, borderRadius: 18, padding: '16px 20px' }}>
								<div className="mono" style={{ fontSize: 26, fontWeight: 700, color: c(tone) }}>{h}</div>
								<div style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>{n}</div>
							</div>
						))}
					</div>
				</div>
				<div className="rise" style={{ marginTop: 14, display: 'flex', gap: 24, alignItems: 'center', background: c('night-2'), border: `2px solid ${c('coral')}`, borderRadius: c('r-card'), padding: '22px 30px' }}>
					<div className="mono" style={{ flexShrink: 0, padding: '8px 18px', borderRadius: 999, background: c('coral'), color: '#fff', fontWeight: 700, fontSize: 18 }}>blocked</div>
					<p style={{ fontSize: 22, lineHeight: 1.6 }}>有一晚任务发现 Instagram 的发布通道没准备好，就把原因原样记进运行记录：没有假装发了，也没有换别的号去发。规则是一个平台卡住，只停那一个平台。</p>
				</div>
			</div>
		</Page>
	);
}
