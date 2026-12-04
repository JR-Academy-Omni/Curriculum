import { Page, Head, Card, body, c, f, grid, type Tone } from '../kit';

const breaks: [Tone, string, string][] = [
	['coral', '资料没更新，照样写', '本周没有新资料，任务把上周的活动又写了一遍。'],
	['sunshine', '等不了老板拍板', '选题要老板点头，任务不会等人：要么直接发出去，要么卡死。'],
	['sky', '自己写、自己审', '写稿和审稿是同一个 Agent，它很难挑出自己的错。'],
	['bubblegum', '一步失败，全部重来', '中间一步出错，整个任务失败，不知道断在哪，也没法只重跑那一步。'],
	['mint', '按了发布，没人回头看', '排程工具显示“已排程”，到底发没发出去、发到哪个号，没人确认。'],
];

export default function S02_Breaks() {
	return (
		<Page dots>
			<div style={{ ...body, gap: 44, justifyContent: 'center' }}>
				<Head eyebrow="先想一想" title={<>只配一个“每周一 9 点<span className="marker">全部搞定</span>”的任务，会断在哪？</>} />
				<div style={grid(5, 22)}>
					{breaks.map(([tone, t, d], i) => (
						<Card key={t} style={{ borderTop: `10px solid ${c(tone)}`, display: 'flex', flexDirection: 'column', padding: '32px 26px', minHeight: 400 }}>
							<div className="mono" style={{ fontSize: 44, fontWeight: 700, color: c(`${tone}-deep`) }}>0{i + 1}</div>
							<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 30, lineHeight: 1.35, marginTop: 16 }}>{t}</div>
							<p style={{ fontSize: 22, lineHeight: 1.7, color: c('slate'), marginTop: 16 }}>{d}</p>
						</Card>
					))}
				</div>
				<p style={{ fontSize: 22, color: c('slate') }}>请大家说一说：你自己的工作，最常断在第几条？</p>
			</div>
		</Page>
	);
}
