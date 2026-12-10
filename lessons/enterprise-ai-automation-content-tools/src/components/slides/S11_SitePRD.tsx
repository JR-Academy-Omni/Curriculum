import { Page, Head, c, f } from '../kit';

const prd: [string, string][] = [
	['一句话', '把 contents/ 里已批准的文章做成公开网站，改文章推送后自动更新'],
	['输入', 'contents/*.md（title / date / status / summary）+ assets/ 图片'],
	['输出', '首页：公司名、介绍、文章列表（新到旧）；文章页：标题、日期、正文'],
	['形式', '纯静态网站，构建结果是 HTML；不要登录、数据库、后端'],
	['部署', '推送主分支 → GitHub Actions 构建 → 发布到 GitHub Pages'],
	['不做', '评论、搜索、登录、表单、统计代码'],
];
const checks = [
	'首页文章数 = approved 的数量',
	'draft 不在列表，直接输网址也打不开',
	'正文看不到 #、** 这类原始符号',
	'图片能显示',
	'手机宽度不横向滚动',
	'线上网址把 1–5 再查一遍',
	'draft 改 approved 推送，几分钟内线上出现',
];

export default function S11_SitePRD() {
	return (
		<Page night>
			<div style={{ padding: '52px 80px', height: '100%', display: 'flex', flexDirection: 'column', gap: 26 }}>
				<Head night tone="bubblegum" eyebrow="三 · AI 开发流程 · 演示" title="交给 Codex 的就是这一页 PRD" lead="现场把 PRD 和 contents/ 交给 Codex：“按 PRD 做第一版”。学员可以改网站名和颜色，其余照用。" />
				<div style={{ display: 'grid', gridTemplateColumns: '1.25fr 0.75fr', gap: 36, flex: 1, minHeight: 0 }}>
					<div className="shot left" style={{ borderRadius: c('r-card'), background: c('canvas-pure'), color: c('ink'), padding: '24px 30px' }}>
						<div className="mono" style={{ fontSize: 17, fontWeight: 700, color: c('bubblegum-deep') }}>company-site/PRD.md</div>
						<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 28, margin: '6px 0 10px' }}>公司内容网站</div>
						{prd.map(([k, v]) => (
							<div key={k} style={{ display: 'grid', gridTemplateColumns: '100px 1fr', gap: 14, padding: '15px 0', borderTop: `1px solid ${c('hairline')}`, fontSize: 21, lineHeight: 1.5 }}>
								<span style={{ fontWeight: 700, color: c('slate') }}>{k}</span><span>{v}</span>
							</div>
						))}
					</div>
					<div className="rise" style={{ borderRadius: c('r-card'), background: c('night-2'), border: `2px solid ${c('bubblegum')}`, padding: '22px 24px' }}>
						<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 28, color: c('bubblegum') }}>验收清单</div>
						<ol style={{ listStyle: 'none', marginTop: 18, display: 'flex', flexDirection: 'column', gap: 18 }}>
							{checks.map((t, i) => (
								<li key={t} style={{ display: 'flex', gap: 12, fontSize: 21, lineHeight: 1.45 }}>
									<span className="mono" style={{ color: c('sunshine'), fontWeight: 700 }}>{i + 1}</span><span>{t}</span>
								</li>
							))}
						</ol>
					</div>
				</div>
			</div>
		</Page>
	);
}
