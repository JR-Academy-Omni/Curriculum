import { Page, Head, body, c, f } from '../kit';

const ais = ['Codex', 'Claude', 'ChatGPT'];
const tools = ['文档', '邮件', '代码仓库', '数据库'];
const ay = (i: number) => 70 + i * 120;
const ty = (i: number) => 40 + i * 100;

function Box({ x, y, t, tone }: { x: number; y: number; t: string; tone: string }) {
	return <g><rect x={x} y={y - 28} width={130} height={56} rx={16} fill={c(`wash-${tone}`)} stroke={c(tone)} strokeWidth={2} /><text x={x + 65} y={y + 7} textAnchor="middle" fontSize={20} fontWeight={700} fill={c('ink')}>{t}</text></g>;
}

export default function S04_NxM() {
	return (
		<Page>
			<div style={{ ...body, paddingTop: 76, gap: 30 }}>
				<Head eyebrow="一 · 为什么需要 MCP" title={<>3 个 AI 接 4 个工具：<span className="marker">12 套接法变成 7 个接口</span></>} lead="没有统一接法，每换一个 AI、每加一个工具都要重新开发。有了 MCP，两边各做一次。" width={1400} />
				<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
					{[false, true].map((mcp) => (
						<div key={String(mcp)} className="rise" style={{ background: c('canvas-pure'), borderRadius: c('r-feature'), border: `2px solid ${mcp ? c('mint') : c('hairline')}`, padding: '24px 32px', boxShadow: c('shadow-card') }}>
							<div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
								<span style={{ fontFamily: f.h, fontWeight: 700, fontSize: 28 }}>{mcp ? '都按 MCP 接' : '各接各的'}</span>
								<span style={{ fontSize: 22, fontWeight: 700, color: mcp ? c('mint-deep') : c('slate') }}>{mcp ? '3 + 4 = 7 个接口' : '3 × 4 = 12 套接法'}</span>
							</div>
							<svg width={600} height={380} viewBox="0 0 600 380" aria-hidden style={{ display: 'block', margin: '16px auto 0', fontFamily: f.b }}>
								{mcp ? <>
									{ais.map((a, i) => <line key={a} x1={130} y1={ay(i)} x2={300} y2={190} stroke={c('sky')} strokeWidth={4} />)}
									{tools.map((t, i) => <line key={t} x1={300} y1={190} x2={470} y2={ty(i)} stroke={c('mint')} strokeWidth={4} />)}
									<rect x={235} y={145} width={130} height={90} rx={24} fill={c('night')} /><text x={300} y={201} textAnchor="middle" fontSize={32} fontWeight={700} fill={c('sunshine')}>MCP</text>
								</> : ais.flatMap((a, i) => tools.map((t, j) => <line key={a + t} x1={130} y1={ay(i)} x2={470} y2={ty(j)} stroke={c('steel')} strokeWidth={2.5} />))}
								{ais.map((a, i) => <Box key={a} x={0} y={ay(i)} t={a} tone="sky" />)}
								{tools.map((t, i) => <Box key={t} x={470} y={ty(i)} t={t} tone="mint" />)}
							</svg>
						</div>
					))}
				</div>
				<p style={{ fontSize: 22, lineHeight: 1.6 }}><b>对公司的意思：</b>换 AI 工具时，已经做好的 MCP 接口可以接着用，不用推倒重来。</p>
			</div>
		</Page>
	);
}
