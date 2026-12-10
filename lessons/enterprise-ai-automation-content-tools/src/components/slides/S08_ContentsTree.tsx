import { Page, Head, c, f } from '../kit';

const tree: [string, string, number][] = [
	['company-site/', '', 0],
	['contents/', '所有文章，一篇一个 .md', 1],
	['2026-12-01-ai-tools-for-office.md', 'approved', 2],
	['2026-12-05-faq-pricing.md', 'approved', 2],
	['2026-12-08-case-study.md', 'draft', 2],
	['assets/', '有使用权的图片', 1],
	['PRD.md', '网站需求（第 4 部分写）', 1],
	['.github/workflows/deploy.yml', '部署文件（第 6 部分加）', 1],
	['README.md', '这个仓库是什么、怎么改内容', 1],
];
const points: [string, string][] = [
	['纯文本，AI 直接读写', '不用导出导入。Codex、Claude、以后换的任何工具都能读。'],
	['放在 git 里', '谁改了哪句话、哪天改的都查得到，改坏了能退回。'],
	['一份内容，多处用', '同一篇 .md 既生成网站，也能交给同步 Skill 发到其他平台。'],
];

export default function S08_ContentsTree() {
	return (
		<Page dots>
			<div style={{ display: 'grid', gridTemplateColumns: '1.05fr 0.95fr', gap: 56, padding: '60px 88px', height: '100%', alignItems: 'center' }}>
				<div className="shot left" style={{ borderRadius: c('r-card') }}>
					<div className="code-panel" style={{ padding: '30px 34px' }}>
						{tree.map(([name, note, depth]) => (
							<div key={name} style={{ display: 'flex', alignItems: 'baseline', gap: 14, paddingLeft: depth * 30 }}>
								<span className="mono" style={{ fontSize: depth === 2 ? 17 : 19, fontWeight: 700, color: depth === 0 ? c('sunshine') : depth === 2 ? c('on-night-muted') : c('on-night') }}>{name}</span>
								{note && <span style={{ fontSize: 16, color: note === 'draft' ? c('sunshine') : c('mint'), whiteSpace: 'nowrap' }}>{note}</span>}
							</div>
						))}
					</div>
				</div>
				<div>
					<Head eyebrow="二 · MD 和 contents" title="内容放在 contents/，一篇一个文件" width={680} />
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
