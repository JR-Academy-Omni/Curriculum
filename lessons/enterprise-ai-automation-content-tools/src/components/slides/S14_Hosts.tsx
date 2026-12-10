import { Page, Head, body, c, f, grid } from '../kit';

const hosts: [string, string, string[], boolean, string][] = [
	['GitHub Pages', '课堂用', ['静态内容网站、文档站', '和仓库在同一处，不用注册新平台', '推送后由 GitHub Actions 构建发布', '免费账号用公开仓库'], true, 'coral'],
	['Vercel', '只介绍', ['以后要加更多交互的网站', '每个分支有预览网址', '主分支是正式网址'], false, 'sky'],
	['Cloudflare Pages', '只介绍', ['想用自己的域名、要访问快', '和 Vercel 类似，也有预览网址'], false, 'mint'],
];

export default function S14_Hosts() {
	return (
		<Page dots>
			<div style={{ ...body, gap: 30 }}>
				<Head eyebrow="四 · 部署" title={<>选一个托管平台：今晚统一用 <span className="marker">GitHub Pages</span></>} lead="三个都是“推送 → 自动构建 → 发布”。先学会一个，换平台只是换个设置页面。" />
				<div style={{ ...grid(3, 28), perspective: 1500, flex: 1, alignItems: 'start' }}>
					{hosts.map(([t, tag, items, main, tone]) => (
						<div key={t} className="flip" style={{ borderRadius: c('r-program'), padding: '30px 32px', minHeight: main ? 420 : 360, background: main ? c(`grad-${tone}`) : c('canvas-pure'), color: main ? '#fff' : c('ink'), border: main ? 'none' : `1px solid ${c('hairline')}`, boxShadow: main ? c('shadow-coral') : c('shadow-card'), transform: main ? 'translateY(-14px) rotateY(4deg)' : 'rotateY(-4deg)' }}>
							<span style={{ display: 'inline-block', padding: '5px 14px', borderRadius: 999, fontSize: 17, fontWeight: 700, background: main ? 'rgba(255,255,255,.25)' : c(`wash-${tone}`), color: main ? '#fff' : c(`${tone}-deep`) }}>{tag}</span>
							<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 38, marginTop: 16 }}>{t}</div>
							<ul style={{ listStyle: 'none', marginTop: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
								{items.map((it) => <li key={it} style={{ fontSize: 21, lineHeight: 1.5, display: 'flex', gap: 10 }}><span aria-hidden>·</span>{it}</li>)}
							</ul>
						</div>
					))}
				</div>
				<p style={{ fontSize: 18, color: c('slate') }}>菜单名称以当天 GitHub 界面为准。</p>
			</div>
		</Page>
	);
}
