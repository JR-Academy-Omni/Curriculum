import { Page, Head, body, c, f } from '../kit';

const items: [string, string, string, string, string[], string][] = [
	['Tools', '工具：能做的动作', 'AI 决定什么时候用', 'coral', ['新建一页文档', '发一封邮件', '查一个订单'], '有些会真的改东西，所以要审批'],
	['Resources', '资料：能读的内容', 'AI 应用决定读哪些', 'sky', ['产品说明书', '退款政策', '项目文件'], '只能读，不能改'],
	['Prompts', '模板：写好的提问方式', '你主动选来用', 'mint', ['按固定格式写周报', '按清单审合同', '整理会议纪要'], '省得每次重新描述'],
];

export default function S07_ThreeThings() {
	return (
		<Page dots>
			<div style={{ ...body, paddingTop: 76, gap: 34 }}>
				<Head eyebrow="二 · MCP 怎么工作" title={<>一个 Server 能提供<span className="marker">三种东西</span></>} lead="大多数时候你用到的是 Tools。分清“谁来决定用它”，就不会混。" />
				<div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 30, perspective: 1500 }}>
					{items.map(([en, zh, who, tone, ex, note]) => (
						<div key={en} className="flip" style={{ borderRadius: c('r-feature'), background: c('canvas-pure'), border: `2px solid ${c(tone)}`, boxShadow: c('shadow-card'), overflow: 'hidden' }}>
							<div style={{ background: c(`wash-${tone}`), padding: '24px 30px' }}>
								<div className="mono" style={{ fontSize: 22, fontWeight: 700, color: c(`${tone}-deep`) }}>{en}</div>
								<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 31, marginTop: 4 }}>{zh}</div>
							</div>
							<div style={{ padding: '24px 30px 28px' }}>
								<ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
									{ex.map((e) => <li key={e} style={{ fontSize: 23, padding: '14px 20px', borderRadius: 14, background: c('surface-soft') }}>{e}</li>)}
								</ul>
								<div style={{ fontSize: 22, fontWeight: 700, marginTop: 22 }}>{who}</div>
								<div style={{ fontSize: 20, color: c('slate'), marginTop: 4 }}>{note}</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</Page>
	);
}
