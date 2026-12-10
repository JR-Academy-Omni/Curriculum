import { Page, Head, c, f } from '../kit';
import { Browser, PostRow, FmLine } from '../parts';

const flow: [string, string][] = [
	['改一行', 'status: draft → approved'],
	['提交并推送', 'git commit · git push'],
	['Actions 跑完', '几分钟，变绿'],
	['刷新网址', '这篇出现了'],
];

export default function S17_AutoUpdate() {
	const url = '你的账号.github.io/company-site';
	return (
		<Page night>
			<div style={{ padding: '54px 80px', height: '100%', display: 'flex', flexDirection: 'column', gap: 28 }}>
				<Head night tone="mint" eyebrow="四 · 部署 · 10 分钟" title="以后内容上网，就是一个动作：改 .md，推送" />
				<div style={{ display: 'flex', gap: 14 }}>
					{flow.map(([t, d], i) => (
						<div key={t} style={{ display: 'flex', alignItems: 'center', gap: 14, flex: 1 }}>
							<div className="rise" style={{ flex: 1, padding: '16px 20px', borderRadius: c('r-app'), background: c('night-2'), border: `2px solid ${i === 3 ? c('mint') : c('night-line')}` }}>
								<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 23 }}>{t}</div>
								<div className="mono" style={{ fontSize: 16, color: c('on-night-muted'), marginTop: 4 }}>{d}</div>
							</div>
							{i < flow.length - 1 && <span aria-hidden style={{ fontSize: 22, color: c('on-night-muted') }}>→</span>}
						</div>
					))}
				</div>
				<div style={{ display: 'grid', gridTemplateColumns: '0.8fr 1fr 1fr', gap: 34, alignItems: 'center', flex: 1, perspective: 1500 }}>
					<div className="code-panel shot left" style={{ background: c('night-2'), border: `2px solid ${c('night-line')}`, fontSize: 19 }}>
						<div className="hl" style={{ fontWeight: 700 }}>2026-12-08-case-study.md</div>
						<div className="dim" style={{ marginTop: 8 }}>---</div>
						<FmLine k="title" v="一个客户案例" />
						<div><span className="dim">status:</span> <s style={{ color: c('on-night-muted') }}>draft</s> <span className="ok">approved</span></div>
						<div className="dim">---</div>
					</div>
					<div className="rise" style={{ transform: 'rotateY(8deg)', opacity: 0.75 }}>
						<div style={{ fontSize: 18, fontWeight: 700, color: c('on-night-muted'), marginBottom: 10 }}>推送前</div>
						<Browser url={url}><PostRow date="12-05" title="价格常见问题" /><PostRow date="12-01" title="办公室常用 AI 工具" /></Browser>
					</div>
					<div className="rise" style={{ transform: 'rotateY(-8deg) translateZ(40px)' }}>
						<div style={{ fontSize: 18, fontWeight: 700, color: c('mint'), marginBottom: 10 }}>几分钟后刷新</div>
						<Browser url={url} style={{ boxShadow: '0 30px 60px -16px rgba(61,217,169,.5)' }}><PostRow date="12-08" title="一个客户案例" fresh /><PostRow date="12-05" title="价格常见问题" /><PostRow date="12-01" title="办公室常用 AI 工具" /></Browser>
					</div>
				</div>
				<p style={{ fontSize: 20, lineHeight: 1.6, color: c('on-night-muted') }}>这一步可以交给 Workflow：审稿通过、人批准之后，“部署网站” Skill 负责提交推送，再打开网址确认上线，把结果写回来。</p>
			</div>
		</Page>
	);
}
