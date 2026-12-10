import { Page, Head, c, f } from '../kit';
import { useCycle } from '../useCycle';

const steps: [string, string][] = [
	['新建仓库，推上去', '在 GitHub 新建仓库 company-site，把本机文件夹推上去。'],
	['让 Codex 加部署文件', '“按 PRD 的部署一节，加 .github/workflows/deploy.yml”'],
	['打开 Pages', '仓库 Settings → Pages，来源选 GitHub Actions。'],
	['推送，看 Actions', '仓库的 Actions 页：绿了才算部署成功，红了点进去看哪一步。'],
	['打开公开网址', 'Pages 页面给出的网址，电脑打开一次，手机再打开一次。'],
	['验证三件事', '已批准的在、草稿不在、图片能显示。'],
];

export default function S15_SixSteps() {
	const { active, hold, release } = useCycle(steps.length, 2000);
	return (
		<Page dots>
			<div style={{ display: 'grid', gridTemplateColumns: '1fr 560px', gap: 56, padding: '56px 88px', height: '100%', alignItems: 'center' }}>
				<div>
					<Head eyebrow="四 · 部署 · 跟做 20 分钟" title="现场部署一次：六步" width={820} />
					<ol onMouseLeave={release} style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12, marginTop: 26 }}>
						{steps.map(([t, d], i) => {
							const on = i === active;
							return (
								<li key={t} onMouseEnter={() => hold(i)} className="rise" style={{ display: 'flex', gap: 18, alignItems: 'center', padding: '14px 20px', borderRadius: 18, background: on ? c('canvas-pure') : 'transparent', border: `2px solid ${on ? c('coral') : 'transparent'}`, boxShadow: on ? c('shadow-pop') : 'none', transform: on ? 'translateX(12px)' : 'none', transition: 'all .4s var(--jc-ease)' }}>
									<span className="mono" style={{ width: 44, height: 44, flexShrink: 0, borderRadius: '50%', display: 'grid', placeItems: 'center', background: on ? c('coral') : c('surface-soft'), color: on ? '#fff' : c('ink'), fontWeight: 700, fontSize: 19 }}>{i + 1}</span>
									<div>
										<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 24 }}>{t}</div>
										<div style={{ fontSize: 18, lineHeight: 1.5, color: c('slate'), marginTop: 2 }}>{d}</div>
									</div>
								</li>
							);
						})}
					</ol>
				</div>
				<div className="shot" style={{ borderRadius: c('r-card') }}>
					<div className="code-panel" style={{ fontSize: 17, lineHeight: 1.7 }}>
						<div className="hl" style={{ fontWeight: 700 }}>.github/workflows/deploy.yml（要点）</div>
						<div style={{ marginTop: 8 }}><span className="dim">on:</span> push 到 main</div>
						<div><span className="dim">build:</span></div>
						<div style={{ paddingLeft: 24 }}>拉代码 → 构建网站 → 打包 HTML</div>
						<div><span className="dim">deploy:</span></div>
						<div style={{ paddingLeft: 24 }}>发布到 GitHub Pages</div>
						<div style={{ marginTop: 16, paddingTop: 14, borderTop: `1px solid ${c('night-line')}` }}>
							<div className="dim">Actions 页面上你会看到：</div>
							{[['build', '构建'], ['deploy', '发布']].map(([k, d]) => (
								<div key={k} style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8 }}>
									<span style={{ width: 22, height: 22, borderRadius: '50%', background: c('mint'), display: 'grid', placeItems: 'center', color: c('ink'), fontWeight: 700, fontSize: 14 }}>✓</span>
									<span className="mono">{k}</span><span className="dim">{d}</span>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</Page>
	);
}
