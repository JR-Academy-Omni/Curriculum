import { Page, Head, c, f } from '../kit';

const cols = ['第几步', '做什么', '用哪个 Skill', '谁触发 / 几点', '产出放哪'];
const rows: string[][] = [
	['1', '收集本周资料', '资料整理 Skill', '周一 08:00 定时', 'work/01-brief/'],
	['2', '老板勾选题', '—（人）', '周一 10:00 前', '选题文件 status'],
	['3', '部署到网站', '待做 Skill', '内容被批准后', '公开网址'],
	['', '', '', '', ''],
];

export default function S07_Practice1() {
	return (
		<Page dots>
			<div style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.2fr', gap: 56, padding: '60px 88px', height: '100%', alignItems: 'center' }}>
				<div>
					<Head eyebrow="练习 1 · 8 分钟" title="拆一条自己公司的 Workflow" width={560} />
					<div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 30 }}>
						{[['选一件每周都做的事', '发周报、更新官网案例、回复常见问题都行。'], ['一步一行', '每一步写清用哪个 Skill；还没有就写“待做 Skill”。'], ['人工节点也写时间', '不写时间的“人工审核”，最后都会变成没人审核。']].map(([t, d], i) => (
							<div key={t} className="rise" style={{ display: 'flex', gap: 16, background: c('canvas-pure'), border: `1px solid ${c('hairline')}`, borderRadius: 20, padding: '18px 22px', boxShadow: c('shadow-card') }}>
								<span className="mono" style={{ width: 40, height: 40, flexShrink: 0, borderRadius: '50%', display: 'grid', placeItems: 'center', background: c('sunshine'), fontWeight: 700, fontSize: 18 }}>{i + 1}</span>
								<div>
									<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 23 }}>{t}</div>
									<p style={{ fontSize: 18, lineHeight: 1.6, color: c('slate'), marginTop: 4 }}>{d}</p>
								</div>
							</div>
						))}
					</div>
				</div>
				<div className="shot" style={{ borderRadius: c('r-card'), background: c('canvas-pure'), padding: 26 }}>
					<div style={{ display: 'grid', gridTemplateColumns: '70px 1.1fr 1fr 1fr 1fr', gap: 8 }}>
						{cols.map((h) => <div key={h} style={{ fontSize: 17, fontWeight: 700, color: c('slate'), padding: '6px 8px' }}>{h}</div>)}
						{rows.flatMap((r, ri) => r.map((v, ci) => (
							<div key={`${ri}-${ci}`} style={{ minHeight: 58, padding: '12px 10px', borderRadius: 12, fontSize: 18, lineHeight: 1.4, background: r[2] === '—（人）' ? c('wash-sunshine') : r[2] === '待做 Skill' && ci === 2 ? c('wash-coral') : c('surface-soft'), border: ri === 3 ? `2px dashed ${c('hairline')}` : 'none', fontWeight: ci === 2 ? 700 : 400 }}>{v}</div>
						)))}
					</div>
					<p style={{ fontSize: 17, color: c('slate'), marginTop: 14 }}>表在工作单第 1 页。前 3 行是课堂公司拾序工作室的写法。</p>
				</div>
			</div>
		</Page>
	);
}
