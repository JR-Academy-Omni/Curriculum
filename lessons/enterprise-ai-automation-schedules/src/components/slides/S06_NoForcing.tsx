import { Page, Head, Card, body, c, f, grid, type Tone } from '../kit';

const cases: [Tone, string, string, string][] = [
	['sunshine', '老板 10:00 没勾选题', '13:00 写稿任务打开 02-topics，没有 approved 的选题。', '写一行 nothing to do，退出。不替老板挑。'],
	['coral', '审稿打回', '审稿员写 needs-fix 和原因，稿件留在 03-drafts。', '下一次写稿任务按意见改，保留同一个内容编号。'],
	['sky', '本周 inbox 是空的', '资料收集任务找不到新文件。', '简报写 blocked：本周没有新资料。不拿旧资料凑。'],
];

export default function S06_NoForcing() {
	return (
		<Page dots>
			<div style={{ ...body, gap: 40, justifyContent: 'center' }}>
				<Head eyebrow="接力的规矩" title={<>上一步没完成，<span className="marker">下一步不硬做</span></>} lead="每个 Schedule 开头先问：有没有我要处理的东西？没有就记一笔然后退出，这不是报错。" />
				<div style={grid(3, 26)}>
					{cases.map(([tone, t, what, then]) => (
						<Card key={t} style={{ display: 'flex', flexDirection: 'column', gap: 18, padding: '32px 30px', minHeight: 400 }}>
							<div style={{ alignSelf: 'flex-start', padding: '6px 16px', borderRadius: 999, background: c(`wash-${tone}`), color: c(`${tone}-deep`), fontWeight: 700, fontSize: 18 }}>情况</div>
							<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 32 }}>{t}</div>
							<p style={{ fontSize: 23, lineHeight: 1.7, color: c('slate') }}>{what}</p>
							<div style={{ marginTop: 'auto', background: c('surface-soft'), borderRadius: 16, padding: '18px 20px' }}>
								<div style={{ fontSize: 15, color: c('slate'), fontWeight: 700 }}>任务怎么做</div>
								<div style={{ fontSize: 23, fontWeight: 700, lineHeight: 1.55, marginTop: 6 }}>{then}</div>
							</div>
						</Card>
					))}
				</div>
			</div>
		</Page>
	);
}
