import { Page, Head, body, c, f } from '../kit';

const rows: [string, string, string][] = [
	['在哪里跑', '这台电脑上，打开这个仓库文件夹', 'Anthropic 云端，每次从 GitHub 拉这个仓库'],
	['电脑要开着吗', '要，Codex 也要在运行', '不用'],
	['能碰到什么', '本机文件、本机已登录的工具', '仓库里的文件，以及配置给它的连接器'],
	['结果怎么回来', '直接写进本机仓库，再推送', '提交并推回 GitHub'],
	['适合哪一步', '01 资料收集、05 排程、06 回读', '02 选题、04 审稿、07 周报'],
];

export default function S10_CodexClaude() {
	return (
		<Page dots>
			<div style={{ ...body, gap: 28 }}>
				<Head eyebrow="用什么跑" title={<>Codex 和 Claude <span className="marker">可以混用</span></>} lead="两边只靠仓库里的文件交接。规则三条：开始先 pull，只写自己的文件夹，结束 push。" />
				<div style={{ display: 'grid', gridTemplateColumns: '220px 1fr 1fr', gap: 16, perspective: 1600 }}>
					<div />
					{[['Codex 桌面版', 'Automations', 'sky'], ['Claude Code', '云端 Scheduled Task（/schedule）', 'coral']].map(([t, s, tone], i) => (
						<div key={t} className="flip" style={{ animationDelay: `${i * 0.15}s`, background: c(tone), color: '#fff', borderRadius: '24px 24px 12px 12px', padding: '20px 26px', transform: `rotateY(${i ? -4 : 4}deg)` }}>
							<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 32 }}>{t}</div>
							<div style={{ fontSize: 19, fontWeight: 700, opacity: 0.9 }}>{s}</div>
						</div>
					))}
					{rows.map(([k, a, b]) => [
						<div key={k} style={{ fontWeight: 700, fontSize: 21, color: c('slate'), alignSelf: 'center' }}>{k}</div>,
						...[a, b].map((v, j) => <div key={k + j} className="rise" style={{ background: c('canvas-pure'), border: `1px solid ${c('hairline')}`, borderRadius: 14, padding: '14px 22px', fontSize: 21, fontWeight: k === '适合哪一步' ? 700 : 400, boxShadow: c('shadow-card') }}>{v}</div>),
					])}
				</div>
			</div>
		</Page>
	);
}
