import { Page, Head, body, c, f } from '../kit';

const before = ['打开邮箱，找出本周客户来信', '一封封复制进聊天框', 'AI 写好总结，再复制出来', '打开 Notion，新建页面粘贴', '下周，从头再来一遍'];

export default function S02_CopyPaste() {
	return (
		<Page dots>
			<div style={{ ...body, paddingTop: 76, gap: 34 }}>
				<Head eyebrow="一 · 为什么需要 MCP" title={<>AI 很会写，但它<span className="marker">够不着你的系统</span></>} lead="任务：把本周的客户来信整理成一页总结，放进 Notion。" />
				<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 44, perspective: 1500 }}>
					<div className="flip" style={{ borderRadius: c('r-feature'), background: c('canvas-pure'), border: `2px solid ${c('hairline')}`, padding: '28px 34px', boxShadow: c('shadow-card') }}>
						<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 30 }}>没接工具：你是搬运工</div>
						<ol style={{ listStyle: 'none', marginTop: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
							{before.map((t, i) => (
								<li key={t} style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 24, padding: '17px 22px', borderRadius: 16, background: c('surface-soft') }}>
									<span className="mono" style={{ fontWeight: 700, color: c('slate') }}>{i + 1}</span>{t}
								</li>
							))}
						</ol>
					</div>
					<div className="flip" style={{ borderRadius: c('r-feature'), background: c('night'), color: c('on-night'), padding: '28px 34px', boxShadow: c('shadow-pop') }}>
						<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 30 }}>接上工具：你只说一句话</div>
						<div style={{ marginTop: 22, marginLeft: 60, padding: '18px 24px', borderRadius: '24px 24px 6px 24px', background: c('sunshine'), color: c('ink'), fontSize: 25, lineHeight: 1.55, fontWeight: 700 }}>把本周客户来信整理成一页总结，放进 Notion 的「客户反馈」。</div>
						<div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 16, fontSize: 23 }}>
							{[['读邮件', '本周客户来信', 'sky'], ['写总结', '按问题归类', 'mint'], ['写进 Notion', '先问你：可以新建这一页吗？', 'sunshine']].map(([k, d, tone]) => (
								<div key={k} style={{ display: 'flex', gap: 16, alignItems: 'center', padding: '18px 22px', borderRadius: 16, background: c('night-2'), borderLeft: `6px solid ${c(tone)}` }}><b style={{ width: 150 }}>{k}</b><span style={{ color: c('on-night-muted') }}>{d}</span></div>
							))}
						</div>
					</div>
				</div>
			</div>
		</Page>
	);
}
