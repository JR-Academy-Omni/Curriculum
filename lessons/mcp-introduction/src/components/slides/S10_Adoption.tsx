import { Page, Head, body, c, f } from '../kit';

const events: [string, string, string, string][] = [
	['2024-11-25', 'Anthropic 发布 MCP', '一开始就是开源标准，任何公司都能用。', 'sky'],
	['2025-12-09', '交给 Linux 基金会旗下的 AAIF', 'Anthropic、Block、OpenAI 共同发起，不再由一家公司管。', 'mint'],
	['2026-07-28', '发布新版规范', '在线版更容易大规模部署；日常使用方式不变。', 'sunshine'],
];

export default function S10_Adoption() {
	return (
		<Page>
			<div style={{ ...body, paddingTop: 76, gap: 40 }}>
				<Head eyebrow="三 · 放进日常工作" title={<>现在学它值不值：<span className="marker">它已经是行业共用的标准</span></>} width={1400} />
				<div style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 30 }}>
					<div aria-hidden style={{ position: 'absolute', left: 0, right: 0, top: 15, height: 5, borderRadius: 5, background: c('ink') }} />
					{events.map(([d, t, n, tone]) => (
						<div key={d} style={{ position: 'relative' }}>
							<div style={{ width: 34, height: 34, borderRadius: '50%', background: c(tone), border: `6px solid ${c('ink')}` }} />
							<div className="rise" style={{ marginTop: 20, minHeight: 220, background: c('canvas-pure'), borderRadius: c('r-card'), border: `2px solid ${c(tone)}`, padding: '24px 28px', boxShadow: c('shadow-card') }}>
								<div className="mono" style={{ fontSize: 22, fontWeight: 700, color: c(`${tone}-deep`) }}>{d}</div>
								<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 28, lineHeight: 1.3, marginTop: 8 }}>{t}</div>
								<p style={{ fontSize: 21, lineHeight: 1.55, color: c('slate'), marginTop: 10 }}>{n}</p>
							</div>
						</div>
					))}
				</div>
				<div style={{ display: 'grid', gridTemplateColumns: '430px 1fr', gap: 30, alignItems: 'stretch' }}>
					<div style={{ borderRadius: c('r-feature'), background: c('night'), color: c('on-night'), padding: '28px 34px' }}>
						<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 62, lineHeight: 1.1, color: c('sunshine') }}>10,000+</div>
						<div style={{ fontSize: 21, marginTop: 8 }}>个公开的 MCP Server 在运行<br />截至 2025 年 12 月</div>
					</div>
					<div style={{ borderRadius: c('r-feature'), background: c('canvas-pure'), border: `1px solid ${c('hairline')}`, padding: '28px 34px' }}>
						<div style={{ fontSize: 22, fontWeight: 700 }}>这些产品都支持 MCP</div>
						<div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 22 }}>
							{['Claude', 'ChatGPT', 'Gemini', 'Microsoft Copilot', 'Cursor', 'VS Code'].map((p) => <span key={p} style={{ padding: '10px 17px', borderRadius: 999, background: c('wash-sky'), fontSize: 20, fontWeight: 700 }}>{p}</span>)}
						</div>
					</div>
				</div>
				<p style={{ fontSize: 17, color: c('slate'), marginTop: -18 }}>来源：anthropic.com、modelcontextprotocol.io</p>
			</div>
		</Page>
	);
}
