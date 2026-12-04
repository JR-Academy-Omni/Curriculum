import { Page, Head, body, c } from '../kit';

const cols = ['Agent', '只做一件事', '读', '写', '交给谁', '人工节点：谁批、几点、没批怎么办'];

export default function S15_Practice1() {
	return (
		<Page dots>
			<div style={{ ...body, gap: 28 }}>
				<Head eyebrow="课堂练习 1 · 10 分钟" title={<>按你自己的公司，填一张<span className="marker">Agent 分工表</span></>} lead="先写 4 行。人工节点那一列写清楚时间，不写时间的审核最后没人做。" />
				<div className="rise" style={{ background: c('canvas-pure'), borderRadius: c('r-card'), boxShadow: c('shadow-card'), overflow: 'hidden', border: `1px solid ${c('hairline')}` }}>
					<div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr 1.1fr 1.1fr 0.9fr 1.8fr', background: c('night'), color: c('on-night') }}>
						{cols.map((h) => <div key={h} style={{ padding: '16px 18px', fontWeight: 700, fontSize: 19 }}>{h}</div>)}
					</div>
					{[['资料员', '整理本周事实', 'sot/ · inbox/', 'work/01-brief/', '编辑', '—'], ['编辑', '', '', '', '', ''], ['审稿员', '', '', '', '', ''], ['发布员', '', '', '', '', '']].map((r, i) => (
						<div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr 1.1fr 1.1fr 0.9fr 1.8fr', borderTop: `1px solid ${c('hairline')}`, minHeight: 74 }}>
							{r.map((v, j) => <div key={j} className={j === 2 || j === 3 ? 'mono' : undefined} style={{ padding: '18px', fontSize: j === 2 || j === 3 ? 17 : 20, fontWeight: j === 0 ? 700 : 400, color: i === 0 ? c('ink') : c('slate'), borderLeft: j ? `1px solid ${c('hairline')}` : undefined }}>{v}</div>)}
						</div>
					))}
				</div>
				<p style={{ fontSize: 21, color: c('slate') }}>第一行是拾序工作室的写法，照着填。写完和旁边同学交换，互相找一处“两个 Agent 写同一个文件夹”的地方。</p>
			</div>
		</Page>
	);
}
