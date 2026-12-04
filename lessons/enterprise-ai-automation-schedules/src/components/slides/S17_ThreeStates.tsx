import { Page, Head, Card, body, c, f, grid, type Tone } from '../kit';

const s: [Tone, string, string, string, string][] = [
	['sky', 'reviewed', '≠ 可以发', '审稿通过只说明稿子没问题。', '只有人改成 approved_to_publish，才会进排程。'],
	['sunshine', 'scheduled', '≠ 已发布', '发布工具显示“已排程”，只说明它打算发。', '到点可能失败、可能被暂停、可能发错号。'],
	['mint', 'published', '= 有公开链接', '工具显示已发出、没有报错，并且拿到能打开的公开链接。', '打开确认是正确的账号、正确的正文，才能写 published。'],
];

export default function S17_ThreeStates() {
	return (
		<Page dots>
			<div style={{ ...body, gap: 44, justifyContent: 'center' }}>
				<Head eyebrow="最容易混的三个状态" title={<>排上了不等于发出去了</>} />
				<div style={grid(3, 28)}>
					{s.map(([tone, k, eq, a, b]) => (
						<Card key={k} style={{ borderTop: `10px solid ${c(tone)}`, padding: '36px 34px', minHeight: 440, display: 'flex', flexDirection: 'column' }}>
							<div className="mono" style={{ fontSize: 40, fontWeight: 700, color: c(`${tone}-deep`) }}>{k}</div>
							<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 44, marginTop: 8 }}>{eq}</div>
							<p style={{ fontSize: 25, lineHeight: 1.65, marginTop: 24 }}>{a}</p>
							<p style={{ fontSize: 22, lineHeight: 1.65, color: c('slate'), marginTop: 14 }}>{b}</p>
						</Card>
					))}
				</div>
			</div>
		</Page>
	);
}
