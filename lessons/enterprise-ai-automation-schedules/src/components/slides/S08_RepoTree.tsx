import { Page, Head, c, f } from '../kit';

const tree: [string, string, number][] = [
	['company-schedules/', '', 0],
	['README.md', '定时任务总表', 1],
	['KILL_SWITCH.md', '总开关', 1],
	['sot/', '企业资料，只读', 1],
	['inbox/', '人往这里放本周更新', 1],
	['shared/', 'RULES.md · REVIEW_CHECKLIST.md', 1],
	['schedules/', '每个任务一个 PROMPT.md', 1],
	['01-intake/ … 07-weekly-report/', '', 2],
	['work/', '交接文件夹', 1],
	['01-brief → 02-topics → 03-drafts', '', 2],
	['04-reviewed → 05-scheduled → 06-published', '', 2],
	['runs/2026-12-08/', '每次运行一份记录', 1],
	['reports/', '周报 + 已用选题', 1],
];
const points: [string, string][] = [
	['任务只写自己那一格', '01 只写 work/01-brief，04 只写 work/04-reviewed。谁也不改 sot/。'],
	['人也在这个仓库里干活', '老板勾选题、批准发布，就是把文件开头的 status 改掉。'],
	['inbox 是人和 AI 的入口', '新活动、新 FAQ、新截图，丢进 inbox，下周一 08:00 自动被收走。'],
];

export default function S08_RepoTree() {
	return (
		<Page dots>
			<div style={{ display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: 56, padding: '60px 88px', height: '100%', alignItems: 'center' }}>
				<div className="shot left" style={{ borderRadius: c('r-card') }}>
					<div className="code-panel" style={{ padding: '30px 34px' }}>
						{tree.map(([name, note, depth]) => (
							<div key={name} style={{ display: 'flex', alignItems: 'baseline', gap: 14, paddingLeft: depth * 30 }}>
								<span className="mono" style={{ fontSize: depth === 2 ? 17 : 19, fontWeight: 700, color: depth === 0 ? c('sunshine') : depth === 2 ? c('on-night-muted') : c('on-night') }}>{name}</span>
								{note && <span style={{ fontSize: 16, color: c('mint') }}>{note}</span>}
							</div>
						))}
					</div>
				</div>
				<div>
					<Head eyebrow="仓库结构" title="一个文件夹一种职责" width={680} />
					<div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 30 }}>
						{points.map(([t, d]) => (
							<div key={t} className="rise" style={{ background: c('canvas-pure'), border: `1px solid ${c('hairline')}`, borderRadius: 20, padding: '20px 24px', boxShadow: c('shadow-card') }}>
								<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 25 }}>{t}</div>
								<p style={{ fontSize: 19, lineHeight: 1.65, color: c('slate'), marginTop: 6 }}>{d}</p>
							</div>
						))}
					</div>
				</div>
			</div>
		</Page>
	);
}
