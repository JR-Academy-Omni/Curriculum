import { Page, Head, c, f } from '../kit';

const devices: [string, string, number][] = [['Notion', '查页面、写页面', 250], ['GitHub', '看代码、提修改', 430], ['公司数据库', '查订单、查库存', 610]];

export default function S03_UsbC() {
	return (
		<Page night>
			<div style={{ padding: '76px 80px 0', position: 'relative', zIndex: 2 }}>
				<Head night tone="sunshine" eyebrow="一 · 为什么需要 MCP" title="MCP 就像 AI 的 USB-C 接口" width={1200} />
			</div>
			<svg width={1600} height={900} viewBox="0 0 1600 900" aria-hidden style={{ position: 'absolute', inset: 0 }}>
				{devices.map(([k, , y], i) => <path key={k} d={`M 480 490 C 640 490, 660 ${y + 60}, 800 ${y + 60}`} fill="none" stroke={i === 0 ? '#ffd43b' : 'rgba(214,226,255,.35)'} strokeWidth={i === 0 ? 5 : 4} className={i === 0 ? 'dash-flow' : undefined} />)}
			</svg>
			<div className="float" style={{ position: 'absolute', left: 120, top: 350, width: 340, height: 280, borderRadius: 36, background: c('grad-sky'), color: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', transform: 'perspective(1000px) rotateY(14deg)', boxShadow: '0 40px 70px -20px rgba(93,174,255,.55)' }}>
				<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 48 }}>AI 应用</div>
				<div style={{ fontSize: 21, marginTop: 8 }}>Codex、Claude、ChatGPT</div>
				<div style={{ position: 'absolute', right: -14, top: 112, width: 28, height: 64, borderRadius: 14, background: c('night'), border: '5px solid #fff' }} />
			</div>
			{devices.map(([k, d, y]) => (
				<div key={k} style={{ position: 'absolute', left: 800, top: y, width: 290 }}>
					<div className="rise" style={{ height: 124, borderRadius: 24, background: c('night-2'), border: `2px solid ${c('night-line')}`, padding: '22px 28px' }}>
						<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 28 }}>{k}</div>
						<div style={{ fontSize: 20, marginTop: 6, color: c('on-night-muted') }}>{d}</div>
					</div>
				</div>
			))}
			<div style={{ position: 'absolute', left: 1150, top: 250, width: 370, display: 'flex', flexDirection: 'column', gap: 24 }}>
				{[['以前', '每种设备一个充电口，线不通用。'], ['USB-C', '口统一了，插上就能用。'], ['MCP', '接法统一了。工具按 MCP 做一次，支持 MCP 的 AI 都能接。']].map(([k, d]) => (
					<div key={k} style={{ borderLeft: `5px solid ${c('sunshine')}`, paddingLeft: 22 }}>
						<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 28 }}>{k}</div>
						<p style={{ fontSize: 22, lineHeight: 1.55, marginTop: 4, color: c('on-night-muted') }}>{d}</p>
					</div>
				))}
			</div>
			<div style={{ position: 'absolute', left: 80, right: 80, bottom: 72, fontSize: 21, color: c('on-night') }}>
				<b>MCP</b> = Model Context Protocol，连接 AI 应用和外部系统的开源标准。
				<span style={{ color: c('on-night-muted'), marginLeft: 12, fontSize: 18 }}>来源：modelcontextprotocol.io</span>
			</div>
		</Page>
	);
}
