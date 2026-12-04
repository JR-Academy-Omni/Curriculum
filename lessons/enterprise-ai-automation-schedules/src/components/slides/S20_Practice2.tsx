import { Page, Head, body, c, f } from '../kit';

const steps = ['写 source.md：事实、来源、待确认', '写两份 variant：一个中文平台，一个英文平台', '让审稿 Agent 按清单检查，拿到通过或打回', '填发布记录表'];
const head = ['内容编号', '平台', '状态', '计划时间', '公开链接', '证据 / 原因'];
const rows = [['2026-W49-xhs-01', '小红书', 'approved', '周三 12:00', '—', '审稿通过，老板 12/02 批准'], ['', '', '', '', '', ''], ['', '', '', '', '', '']];

export default function S20_Practice2() {
	return (
		<Page dots>
			<div style={{ ...body, gap: 30, justifyContent: 'center' }}>
				<Head eyebrow="课堂练习 2 · 15 分钟" title={<>拿 L03 的内容包，选一条<span className="marker">走完全程</span></>} />
				<div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 16 }}>
					{steps.map((s, i) => (
						<div key={s} className="rise" style={{ background: c('canvas-pure'), border: `1px solid ${c('hairline')}`, borderRadius: 20, padding: '18px 22px', boxShadow: c('shadow-card') }}>
							<div className="mono" style={{ fontSize: 20, fontWeight: 700, color: c('coral-deep') }}>0{i + 1}</div>
							<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 22, lineHeight: 1.45, marginTop: 6 }}>{s}</div>
						</div>
					))}
				</div>
				<div className="rise" style={{ background: c('canvas-pure'), borderRadius: c('r-card'), boxShadow: c('shadow-card'), overflow: 'hidden', border: `1px solid ${c('hairline')}` }}>
					{[head, ...rows].map((r, i) => (
						<div key={i} style={{ display: 'grid', gridTemplateColumns: '1.4fr 0.8fr 1fr 1fr 1fr 2fr', background: i === 0 ? c('night') : undefined, color: i === 0 ? c('on-night') : c('ink'), borderTop: i > 1 ? `1px solid ${c('hairline')}` : undefined, minHeight: i === 0 ? undefined : 60 }}>
							{r.map((v, j) => <div key={j} className={i > 0 && (j === 0 || j === 2) ? 'mono' : undefined} style={{ padding: '14px 16px', fontSize: i === 0 ? 18 : 18, fontWeight: i === 0 ? 700 : 400 }}>{v}</div>)}
						</div>
					))}
				</div>
				<p style={{ fontSize: 21, color: c('slate') }}>课堂上停在 approved，不发到自己公司的真实账号。</p>
			</div>
		</Page>
	);
}
