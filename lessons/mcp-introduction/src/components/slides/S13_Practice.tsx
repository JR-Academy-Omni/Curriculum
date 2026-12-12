import { Page, Head, c, f } from '../kit';

const cols = ['要接的系统', '让 AI 读什么', '让 AI 做什么', '谁点头'];
const rows: string[][] = [
	['Notion', '「客户反馈」页面', '新建每周总结', '内容负责人'],
	['邮箱', '本周客户来信', '只写草稿，不发送', '销售本人'],
	['订单表', '某个订单的状态', '不允许修改', '不需要'],
	['', '', '', ''],
];

export default function S13_Practice() {
	return (
		<Page dots>
			<div style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.2fr', gap: 56, padding: '60px 88px', height: '100%', alignItems: 'center' }}>
				<div>
					<Head eyebrow="练习 · 10 分钟" title={<>列出你公司<br />最该接的 3 个系统</>} width={560} />
					<div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 30 }}>
						{[['从复制粘贴找起', '这周你在哪两个软件之间来回搬内容？那就是第一个。'], ['读和做分开写', '先只给“读”，用顺了再给“做”。'], ['每个“做”写一个人名', '没人点头的动作，先不要接。']].map(([t, d], i) => (
							<div key={t} className="rise" style={{ display: 'flex', gap: 16, background: c('canvas-pure'), border: `1px solid ${c('hairline')}`, borderRadius: 20, padding: '18px 22px', boxShadow: c('shadow-card') }}>
								<span className="mono" style={{ width: 40, height: 40, flexShrink: 0, borderRadius: '50%', display: 'grid', placeItems: 'center', background: c('sunshine'), fontWeight: 700, fontSize: 18 }}>{i + 1}</span>
								<div><div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 24 }}>{t}</div><p style={{ fontSize: 20, lineHeight: 1.55, color: c('slate'), marginTop: 4 }}>{d}</p></div>
							</div>
						))}
					</div>
				</div>
				<div className="shot" style={{ borderRadius: c('r-card'), background: c('canvas-pure'), padding: 28 }}>
					<div style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.1fr 1.2fr 0.9fr', gap: 10 }}>
						{cols.map((h) => <div key={h} style={{ fontSize: 19, fontWeight: 700, color: c('slate'), padding: '6px 8px' }}>{h}</div>)}
						{rows.flatMap((r, ri) => r.map((v, ci) => (
							<div key={`${ri}-${ci}`} style={{ minHeight: 82, padding: '14px 14px', borderRadius: 14, fontSize: 20, lineHeight: 1.4, display: 'flex', alignItems: 'center', background: v && ci === 3 ? c('wash-sunshine') : c('surface-soft'), border: ri === 3 ? `2px dashed ${c('hairline')}` : 'none', fontWeight: ci === 0 ? 700 : 400 }}>{v}</div>
						)))}
					</div>
					<p style={{ fontSize: 19, color: c('slate'), marginTop: 18 }}>写完挑一个，今天就用练习账号接上，只让它读。</p>
				</div>
			</div>
		</Page>
	);
}
