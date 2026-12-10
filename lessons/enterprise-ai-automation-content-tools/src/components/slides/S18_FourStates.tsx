import { Page, Head, body, c, f } from '../kit';

const states: [string, string, string][] = [
	['本机能打开', '本机浏览器截图', 'slate'],
	['已推送', 'GitHub 上看得到这次提交', 'sky'],
	['已部署', 'Actions 这次运行是绿的', 'mint'],
	['线上验收过', '用公开网址逐条检查通过', 'coral'],
];

export default function S18_FourStates() {
	return (
		<Page dots>
			<div style={{ ...body, gap: 26 }}>
				<Head eyebrow="四 · 部署" title={<>四个状态，<span className="marker">前一个不等于后一个</span></>} lead="“我推了”不等于“上线了”；“Actions 绿了”也不等于“内容对了”。必须打开网址看。" />
				<div style={{ display: 'flex', alignItems: 'flex-end', gap: 20, flex: 1, perspective: 1600, paddingBottom: 10 }}>
					{states.map(([t, ev, tone], i) => (
						<div key={t} className="rise" style={{ flex: 1, height: 250 + i * 70, borderRadius: `${c('r-feature')} ${c('r-feature')} 14px 14px`, padding: '26px 26px', display: 'flex', flexDirection: 'column', background: tone === 'slate' ? c('surface-soft') : c(`grad-${tone}`), color: tone === 'slate' ? c('ink') : '#fff', boxShadow: tone === 'slate' ? c('shadow-card') : c(`shadow-${tone}`), transform: `rotateX(8deg) rotateY(${-6 + i * 4}deg)` }}>
							<div className="mono" style={{ fontSize: 22, fontWeight: 700, opacity: 0.8 }}>{i + 1}</div>
							<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 32, lineHeight: 1.2, marginTop: 10 }}>{t}</div>
							<div style={{ marginTop: 'auto', fontSize: 17, fontWeight: 700, opacity: 0.85 }}>证据</div>
							<div style={{ fontSize: 21, lineHeight: 1.5, marginTop: 4 }}>{ev}</div>
						</div>
					))}
				</div>
			</div>
		</Page>
	);
}
