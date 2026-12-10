import { Page, Head, body, c, f, grid } from '../kit';
import { Browser, PostRow } from '../parts';

export default function S16_ThreeChecks() {
	const url = '你的账号.github.io/company-site';
	return (
		<Page dots>
			<div style={{ ...body, gap: 30 }}>
				<Head eyebrow="四 · 部署" title={<>Actions 绿了，<span className="marker">打开网址验证三件事</span></>} lead="用公开网址检查，不用本机地址。电脑一次，手机一次。" />
				<div style={{ ...grid(3, 30), perspective: 1500, flex: 1, alignItems: 'start' }}>
					<div className="flip" style={{ transform: 'rotateY(6deg)' }}>
						<Browser url={url} style={{ boxShadow: c('shadow-pop') }}>
							<PostRow date="12-05" title="价格常见问题" />
							<PostRow date="12-01" title="办公室常用 AI 工具" />
						</Browser>
						<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 26, marginTop: 22 }}>① 已批准的都在</div>
						<p style={{ fontSize: 19, color: c('slate'), marginTop: 6 }}>首页文章数 = approved 的数量。</p>
					</div>
					<div className="flip">
						<Browser url="…/company-site/case-study" style={{ boxShadow: c('shadow-pop') }}>
							<div style={{ padding: '26px 0', textAlign: 'center' }}>
								<div className="mono" style={{ fontSize: 40, fontWeight: 700, color: c('slate') }}>404</div>
								<div style={{ fontSize: 19, color: c('slate'), marginTop: 6 }}>页面不存在</div>
							</div>
						</Browser>
						<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 26, marginTop: 22 }}>② 草稿不在</div>
						<p style={{ fontSize: 19, color: c('slate'), marginTop: 6 }}>列表里没有，直接输入它的网址也打不开。</p>
					</div>
					<div className="flip" style={{ transform: 'rotateY(-6deg)' }}>
						<Browser url="…/company-site/ai-tools" style={{ boxShadow: c('shadow-pop') }}>
							<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 21 }}>办公室常用的 5 个 AI 工具</div>
							<div style={{ height: 96, borderRadius: 12, marginTop: 12, background: c('grad-sky') }} />
							<div style={{ height: 10, borderRadius: 5, marginTop: 12, width: '90%', background: c('surface-soft') }} />
							<div style={{ height: 10, borderRadius: 5, marginTop: 8, width: '70%', background: c('surface-soft') }} />
						</Browser>
						<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 26, marginTop: 22 }}>③ 图片和样式正常</div>
						<p style={{ fontSize: 19, color: c('slate'), marginTop: 6 }}>线上图片不裂、样式不丢，正文没有 #、** 原始符号。</p>
					</div>
				</div>
			</div>
		</Page>
	);
}
