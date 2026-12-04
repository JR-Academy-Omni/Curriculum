import { Page, Head, Card, body, c, f, grid, type Tone } from '../kit';

const week: [Tone, string, string][] = [
	['sky', '周一 08:00 之后', '打开 runs/，01 资料收集有没有按时跑、简报写了什么。'],
	['mint', '周一 16:00 之后', '04 审稿有没有跑；它挑出来的问题，你同不同意。'],
	['sunshine', '本周任意一天', '再加一个 Schedule：02 选题或 06 回读，接到前后两个中间。'],
	['coral', '周五', '数一数：哪一步卡住最多。下周先改那一步的 PROMPT.md。'],
];

export default function S22_AfterClass() {
	return (
		<Page dots>
			<div style={{ ...body, gap: 44, justifyContent: 'center' }}>
				<Head eyebrow="课后这一周" title={<>让两个 Schedule <span className="marker">真的按时跑一周</span></>} lead="下次上课带着 runs/ 里的记录来。没跑起来的，带着出错的那一份记录来。" />
				<div style={grid(4, 22)}>
					{week.map(([tone, t, d]) => (
						<Card key={t} style={{ borderTop: `10px solid ${c(tone)}`, padding: '32px 28px', minHeight: 330 }}>
							<div style={{ fontSize: 24, fontWeight: 700, color: c(`${tone}-deep`) }}>{t}</div>
							<p style={{ fontSize: 24, lineHeight: 1.65, marginTop: 16, fontFamily: f.b }}>{d}</p>
						</Card>
					))}
				</div>
			</div>
		</Page>
	);
}
