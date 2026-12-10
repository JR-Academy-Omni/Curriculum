import { Page, Head, body, c, f, grid } from '../kit';

const cases: [string, string, string, string][] = [
	['网址打开了，但没有样式、图片裂了', '网站放在 /company-site/ 下面，代码里却按根目录 / 找文件。', '告诉 Codex：“网站部署在仓库名路径下，修正所有资源路径”，推送后再查。', 'coral'],
	['推送了，网址还是 404', 'Pages 来源没选 GitHub Actions，或 Actions 还没跑完。', '去 Settings → Pages 看来源；去 Actions 看这次运行状态。', 'sky'],
	['Actions 红了', '构建或发布某一步出错。', '点进红的那一步，把错误原文复制给 Codex，让它改。不看日志直接重试，通常还是红。', 'bubblegum'],
	['改了内容，网站没变', '浏览器缓存，或改的文件 status 还是 draft。', '先强制刷新；再确认这次 Actions 是绿的、文件头是 approved。', 'mint'],
];

export default function S20_Stuck() {
	return (
		<Page dots>
			<div style={{ ...body, gap: 28 }}>
				<Head eyebrow="四 · 部署 · 巡场用" title="最常见的四个卡点" lead="先说现象，再查原因。把错误原文交给 Codex，比自己猜快。" />
				<div style={{ ...grid(2, 24), perspective: 1500, flex: 1 }}>
					{cases.map(([t, why, fix, tone]) => (
						<div key={t} className="rise" style={{ background: c('canvas-pure'), borderRadius: c('r-card'), border: `1px solid ${c('hairline')}`, borderLeft: `10px solid ${c(tone)}`, padding: '22px 26px', boxShadow: c('shadow-card') }}>
							<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 28 }}>{t}</div>
							<div style={{ display: 'grid', gridTemplateColumns: '72px 1fr', gap: '8px 12px', marginTop: 16, fontSize: 21, lineHeight: 1.6 }}>
								<span style={{ fontWeight: 700, color: c('slate') }}>原因</span><span>{why}</span>
								<span style={{ fontWeight: 700, color: c(`${tone}-deep`) }}>怎么办</span><span>{fix}</span>
							</div>
						</div>
					))}
				</div>
			</div>
		</Page>
	);
}
