import { Page, Head, c, f } from '../kit';

const rules: [string, string, string][] = [
	['只用一个发布工具', '所有平台从同一个排程工具走。不要这个平台用工具、那个平台登后台手动发。', 'sky'],
	['发之前核对目标', '账号对不对、时区对不对、队列是不是暂停中。有一项不确定就不发。', 'mint'],
	['防止重复发', '每条内容一个固定编号，例如 2026-W49-xhs-01。超时了先拿同一个编号去查，不换编号重发。', 'sunshine'],
	['分清两种授权', '自家资料改写的低风险内容可以长期授权自动排程；外部新闻、价格、承诺、个人账号，每条都要人批。', 'bubblegum'],
	['失败只停自己', '小红书失败不影响公众号。原因写进记录，当晚的回读任务还会看到它。', 'coral'],
];

export default function S19_PublishRules() {
	return (
		<Page night>
			<div style={{ padding: '56px 84px', height: '100%', display: 'flex', flexDirection: 'column', gap: 40, justifyContent: 'center' }}>
				<Head night tone="sunshine" eyebrow="发布这一步" title="五条硬规则" />
				<div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 18, perspective: 1400 }}>
					{rules.map(([t, d, tone], i) => (
						<div key={t} className="rise" style={{ background: c('canvas-pure'), color: c('ink'), borderRadius: c('r-card'), padding: '28px 22px', minHeight: 420, display: 'flex', flexDirection: 'column', gap: 14, transform: `rotateY(${(2 - i) * 4}deg)`, boxShadow: '0 30px 50px -22px rgba(0,0,0,0.8)' }}>
							<div style={{ width: 52, height: 52, borderRadius: '50%', background: c(tone), display: 'grid', placeItems: 'center', fontFamily: f.h, fontWeight: 700, fontSize: 24, color: c('ink') }}>{i + 1}</div>
							<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 27, lineHeight: 1.3 }}>{t}</div>
							<p style={{ fontSize: 21, lineHeight: 1.7, color: c('slate') }}>{d}</p>
						</div>
					))}
				</div>
			</div>
		</Page>
	);
}
