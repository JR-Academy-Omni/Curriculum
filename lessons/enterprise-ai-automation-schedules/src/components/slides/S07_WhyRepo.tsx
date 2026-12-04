import { Page, Head, body, c, f, grid } from '../kit';

const why: [string, string, string][] = [
	['sunshine', '说明就是文件', '每个 Schedule 的说明放在 PROMPT.md。谁改的、哪天改的，git 历史都看得到，改坏了能退回去。'],
	['sky', '一张总表', 'README 列出全部定时任务：几点跑、谁负责、运行中还是暂停。'],
	['mint', '每次运行都留记录', 'runs/ 里一天一个文件夹。出问题能查到是哪一次、读了什么、写了什么。'],
	['coral', 'Codex 和 Claude 共用', '交接文件夹也在这个仓库，换工具不用搬数据。'],
	['bubblegum', '和网站、产品代码分开', '自动化改动不会混进网站发布；企业资料只读，任务改不坏它。'],
	['sunshine', '一个总开关', 'KILL_SWITCH.md 改一行，所有 Schedule 开头读到就停。'],
];

export default function S07_WhyRepo() {
	return (
		<Page night>
			<div style={{ ...body, gap: 40, justifyContent: 'center' }}>
				<Head night tone="sky" eyebrow="放在哪里" title={<>所有 Schedule 放进<span style={{ color: c('sunshine') }}>一个单独的仓库</span></>} />
				<div style={grid(3, 22)}>
					{why.map(([tone, t, d]) => (
						<div key={t} className="rise" style={{ background: c('night-2'), border: `1px solid ${c('night-line')}`, borderRadius: c('r-card'), padding: '30px 30px', minHeight: 228, borderLeft: `6px solid ${c(tone)}` }}>
							<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 31 }}>{t}</div>
							<p style={{ fontSize: 22, lineHeight: 1.7, color: c('on-night-muted'), marginTop: 12 }}>{d}</p>
						</div>
					))}
				</div>
			</div>
		</Page>
	);
}
