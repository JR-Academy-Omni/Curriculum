import { Page, Head, c, f } from '../kit';
import { Browser, PostRow, FmLine } from '../parts';

export default function S09_Frontmatter() {
	return (
		<Page night>
			<div style={{ padding: '56px 80px', height: '100%', display: 'flex', flexDirection: 'column', gap: 30 }}>
				<Head night tone="sunshine" eyebrow="二 · MD 和 contents" title={<>文件开头一行 status，<br />决定这篇上不上网站</>} />
				<div style={{ display: 'grid', gridTemplateColumns: '520px 1fr', gap: 60, alignItems: 'center', flex: 1 }}>
					<div className="shot left" style={{ borderRadius: c('r-card') }}>
						<div className="code-panel" style={{ fontSize: 20, background: c('night-2'), border: `2px solid ${c('night-line')}` }}>
							<div className="dim">---</div>
							<FmLine k="title" v="办公室常用的 5 个 AI 工具" />
							<FmLine k="date" v="2026-12-01" />
							<FmLine k="status" v="approved" hl="hl" />
							<FmLine k="summary" v="一句话摘要，列表页用" />
							<div className="dim">---</div>
							<div style={{ marginTop: 12 }}>正文从这里开始……</div>
						</div>
						<div style={{ display: 'flex', gap: 12, marginTop: 20, flexWrap: 'wrap' }}>
							{[['draft', '草稿：留在仓库，不上网', 'on-night-muted'], ['approved', '只有人能改成它', 'sunshine']].map(([k, d, tone]) => (
								<div key={k} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 19 }}>
									<span className="mono" style={{ padding: '4px 14px', borderRadius: 999, background: c(tone), color: c('ink'), fontWeight: 700 }}>{k}</span>
									<span style={{ color: c('on-night') }}>{d}</span>
								</div>
							))}
						</div>
					</div>
					<div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
						<Browser url="你的账号.github.io/company-site" className="rise" style={{ boxShadow: '0 30px 60px -20px rgba(0,0,0,.7)' }}>
							<div style={{ fontSize: 17, fontWeight: 700, color: c('slate'), marginBottom: 4 }}>网站首页：只列 approved</div>
							<PostRow date="12-05" title="价格常见问题" />
							<PostRow date="12-01" title="办公室常用的 5 个 AI 工具" />
						</Browser>
						<div className="rise" style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '18px 24px', borderRadius: c('r-card'), border: `2px dashed ${c('night-line')}`, color: c('on-night-muted'), fontSize: 20 }}>
							<span className="mono" style={{ color: c('sunshine'), fontWeight: 700 }}>12-08 一个客户案例</span>
							<span>status: draft → 不生成页面，直接输网址也打不开</span>
						</div>
						<p style={{ fontFamily: f.h, fontWeight: 700, fontSize: 24, color: c('on-night') }}>网站任何人都能打开：不放客户资料、内部价格、员工信息。</p>
					</div>
				</div>
			</div>
		</Page>
	);
}
