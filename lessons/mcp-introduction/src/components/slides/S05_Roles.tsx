import { Page, Head, c, f } from '../kit';

const servers: [string, string][] = [['Notion 的 MCP Server', '查页面、写页面'], ['GitHub 的 MCP Server', '看代码、提修改'], ['自己公司的 MCP Server', '查订单、查库存']];

export default function S05_Roles() {
	return (
		<Page bg={c('wash-sky')}>
			<div style={{ padding: '76px 80px 60px', height: '100%', display: 'flex', flexDirection: 'column', gap: 34 }}>
				<Head eyebrow="二 · MCP 怎么工作" title={<>三个角色：<span className="marker">Host、Client、Server</span></>} lead="你平时只会接触两头：打开的 AI 应用，和要接上的工具。中间的 Client 藏在应用里。" width={1400} />
				<div style={{ position: 'relative', height: 420 }}>
					<div style={{ position: 'absolute', left: 0, top: 0, width: 720, height: 420, borderRadius: c('r-feature'), background: c('canvas-pure'), border: `3px solid ${c('sky')}`, boxShadow: c('shadow-card'), padding: '30px 34px' }}>
						<div className="mono" style={{ fontSize: 20, fontWeight: 700, color: c('sky-deep') }}>Host</div>
						<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 34, marginTop: 4 }}>你打开的 AI 应用</div>
						<p style={{ fontSize: 21, lineHeight: 1.6, color: c('slate'), marginTop: 12, width: 330 }}>例如 Codex、Claude。负责和你对话、决定用哪个工具、动手前问你同不同意。</p>
					</div>
					<svg width={1440} height={420} viewBox="0 0 1440 420" aria-hidden style={{ position: 'absolute', inset: 0 }}>
						{servers.map((s, i) => <line key={s[0]} x1={690} y1={70 + i * 140} x2={960} y2={70 + i * 140} stroke={i === 0 ? c('coral') : c('steel')} strokeWidth={4} className={i === 0 ? 'dash-flow' : undefined} />)}
					</svg>
					{servers.map(([t, d], i) => (
						<div key={t}>
							<div style={{ position: 'absolute', left: 430, top: 22 + i * 140, width: 260, height: 96, borderRadius: 20, background: c('wash-sunshine'), border: `2px solid ${c('sunshine')}`, padding: '17px 22px' }}>
								<div className="mono" style={{ fontSize: 20, fontWeight: 700 }}>Client {i + 1}</div>
								<div style={{ fontSize: 19, marginTop: 4, color: c('ink-soft') }}>专门连右边这一个</div>
							</div>
							<div style={{ position: 'absolute', left: 960, top: 10 + i * 140, width: 480, height: 120 }}>
								<div className="rise" style={{ height: '100%', borderRadius: 24, background: c('canvas-pure'), border: `3px solid ${c('mint')}`, padding: '24px 28px', boxShadow: c('shadow-card') }}>
									<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 27 }}>{t}</div>
									<div style={{ fontSize: 21, marginTop: 4, color: c('slate') }}>{d}</div>
								</div>
							</div>
						</div>
					))}
					<div style={{ position: 'absolute', left: 742, top: 88, width: 196, textAlign: 'center', fontSize: 18, fontWeight: 700, color: c('slate') }}>按 MCP 的格式通话</div>
				</div>
				<div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, fontSize: 21, lineHeight: 1.6 }}>
					<p><b>Host</b>：谁在用工具，能同时接很多个。</p>
					<p><b>Client</b>：应用里的连接员，一对一连 Server。</p>
					<p><b>Server</b>：提供工具的一方，厂商做或自己做。</p>
				</div>
			</div>
		</Page>
	);
}
