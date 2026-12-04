import { Page, Head, c, f } from '../kit';

const variants: [string, string, string[]][] = [
	['小红书', 'coral', ['中文短文 + 3:4 配图', '标题要有具体问题', '不写站外导流的话']],
	['公众号', 'mint', ['中文长文，分小标题', '每段都能对上事实编号', '文末一个行动号召']],
	['LinkedIn', 'sky', ['英文', '一张技术图 + 短正文', '语气是同行交流']],
];

export default function S18_FanOut() {
	return (
		<Page dots>
			<div style={{ padding: '56px 84px', height: '100%', display: 'flex', flexDirection: 'column', gap: 24 }}>
				<Head eyebrow="一份事实，多份平台稿" title={<>source.md 是<span className="marker">唯一的事实</span>，平台稿只管表达</>} />
				<div style={{ position: 'relative', flex: 1, display: 'grid', gridTemplateColumns: '0.9fr 1.1fr', gap: 90, alignItems: 'center' }}>
					<svg viewBox="0 0 200 520" preserveAspectRatio="none" aria-hidden style={{ position: 'absolute', left: 'calc(45% - 70px)', top: 0, width: 180, height: '100%' }}>
						{[90, 260, 430].map((y) => <path key={y} d={`M0 260 C100 260 100 ${y} 200 ${y}`} fill="none" stroke="#9c95ab" strokeWidth={3} />)}
					</svg>
					<div className="shot left" style={{ background: c('canvas-pure'), borderRadius: c('r-card'), padding: '28px 32px', border: `3px solid ${c('sunshine')}`, position: 'relative' }}>
						<div className="mono" style={{ fontSize: 22, fontWeight: 700, color: c('sunshine-deep') }}>queue/2026-W49-01/source.md</div>
						<div style={{ fontSize: 19, lineHeight: 1.8, marginTop: 14 }}>
							<div><b>要讲什么：</b>FAQ 模板怎么用</div>
							<div><b>事实：</b>W2-01 新增 FAQ 模板，覆盖服务范围、合作步骤、材料准备</div>
							<div><b>没有的：</b>活动日期、名额、优惠价格</div>
							<div><b>素材：</b>模板截图 1 张（自有）</div>
							<div><b>行动号召：</b>下载模板，自己填一遍</div>
						</div>
					</div>
					<div style={{ display: 'flex', flexDirection: 'column', gap: 18, perspective: 1300 }}>
						{variants.map(([n, tone, pts], i) => (
							<div key={n} className="flip" style={{ animationDelay: `${0.2 + i * 0.15}s`, display: 'flex', gap: 20, alignItems: 'center', background: c('canvas-pure'), borderRadius: 22, padding: '18px 24px', boxShadow: c('shadow-card'), borderLeft: `8px solid ${c(tone)}` }}>
								<div style={{ width: 150, flexShrink: 0 }}>
									<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 28 }}>{n}</div>
									<div className="mono" style={{ fontSize: 14, color: c('slate') }}>variants/{n === 'LinkedIn' ? 'linkedin' : n === '小红书' ? 'xhs' : 'wechat'}.md</div>
								</div>
								<div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>{pts.map((p) => <span key={p} style={{ padding: '6px 14px', borderRadius: 999, background: c(`wash-${tone}`), color: c(`${tone}-deep`), fontWeight: 700, fontSize: 17 }}>{p}</span>)}</div>
							</div>
						))}
					</div>
				</div>
				<p style={{ fontSize: 21, color: c('slate') }}>平台稿里不能出现 source 里没有的事实。每个平台的规矩写进审稿清单，不同平台不直接复制同一份稿。</p>
			</div>
		</Page>
	);
}
