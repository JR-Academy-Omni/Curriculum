import { Page, Head, c, f } from '../kit';

const steps: [string, string][] = [
	['添加 Server', '把 Notion 官方网址写进 Codex 的设置文件。'],
	['用自己的账号登录', '浏览器弹出 Notion 授权页。先用一个练习工作区，不用公司正式的。'],
	['确认接上了', '在 Codex 里输入 /mcp，看到 notion 就对了。'],
	['先读，再写', '先让它查一页；查对了，再让它新建一页。'],
];

export default function S11_ConnectNotion() {
	return (
		<Page dots>
			<div style={{ display: 'grid', gridTemplateColumns: '0.95fr 1.05fr', gap: 60, padding: '56px 80px', height: '100%', alignItems: 'center' }}>
				<div>
					<Head eyebrow="四 · 动手接第一个" title="把 Notion 接到 Codex" width={640} />
					<div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 28 }}>
						{steps.map(([t, d], i) => (
							<div key={t} className="rise" style={{ display: 'flex', gap: 18, background: c('canvas-pure'), border: `1px solid ${c('hairline')}`, borderRadius: 20, padding: '18px 24px', boxShadow: c('shadow-card') }}>
								<span className="mono" style={{ width: 42, height: 42, flexShrink: 0, borderRadius: '50%', display: 'grid', placeItems: 'center', background: c('sunshine'), fontWeight: 700, fontSize: 19 }}>{i + 1}</span>
								<div><div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 25 }}>{t}</div><p style={{ fontSize: 20, lineHeight: 1.5, color: c('slate'), marginTop: 4 }}>{d}</p></div>
							</div>
						))}
					</div>
				</div>
				<div className="shot" style={{ borderRadius: c('r-card') }}>
					<div className="code-panel" style={{ fontSize: 21, padding: '32px 36px' }}>
						<div className="dim"># 1 写进 ~/.codex/config.toml</div>
						<div className="mono">[mcp_servers.<span className="hl">notion</span>]</div>
						<div className="mono">url = <span className="ok">"https://mcp.notion.com/mcp"</span></div>
						<div className="dim" style={{ marginTop: 22 }}># 2 登录授权</div>
						<div className="mono">codex mcp login <span className="hl">notion</span></div>
						<div className="dim" style={{ marginTop: 22 }}># 4 第一句话</div>
						<div>在 Notion 里找到「客户反馈」这一页，</div>
						<div>告诉我里面有几条，<span className="hl">先不要改任何内容</span>。</div>
					</div>
					<div style={{ marginTop: 22, padding: '18px 26px', borderRadius: 20, background: c('wash-sky'), fontSize: 19, lineHeight: 1.6 }}>
						<b>用 Claude Code：</b>运行下面这行，再输入 /mcp 登录。
						<div className="mono" style={{ fontSize: 16, marginTop: 6, whiteSpace: 'nowrap' }}>claude mcp add --transport http notion https://mcp.notion.com/mcp</div>
					</div>
				</div>
			</div>
		</Page>
	);
}
