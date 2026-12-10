import { Page, Head, body, c, f, grid } from '../kit';

const outcomes: [string, string, string, string][] = [
	['1', '一张 Workflow 拆 Skill 图', '每一步用哪个 Skill、谁触发、产出放哪', 'sky'],
	['2', 'contents/ 里 3 篇内容', '每篇有文件头：标题、日期、状态', 'mint'],
	['3', '本机能打开的内容网站', 'AI 按 PRD 做，首页列文章，点进去看全文', 'bubblegum'],
	['4', '一个公开网址', '手机能打开；改一篇内容推送，网站跟着变', 'coral'],
];
const time: [string, number, string][] = [
	['开场', 5, 'slate'], ['Skills 和 Workflow', 20, 'sky'], ['MD 和 contents', 15, 'mint'], ['AI 开发流程', 20, 'bubblegum'],
	['休息', 5, 'slate'], ['部署：内容怎么上网', 50, 'coral'], ['作业', 5, 'slate'],
];

export default function S02_Outcomes() {
	return (
		<Page dots>
			<div style={body}>
				<Head eyebrow="今晚终点" title={<>下课时，你手里有<span className="marker">一个公开网址</span></>} lead="前三件是为第四件铺路。做不完第四件，至少做到第三件并推送到 GitHub，课后补上线。" />
				<div style={{ ...grid(4, 22), perspective: 1400, flex: 1, maxHeight: 400 }}>
					{outcomes.map(([n, t, d, tone]) => (
						<div key={n} className="rise" style={{ background: c('canvas-pure'), borderRadius: c('r-card'), border: `1px solid ${c('hairline')}`, borderTop: `10px solid ${c(tone)}`, padding: '24px 24px 28px', boxShadow: n === '4' ? c('shadow-coral') : c('shadow-card'), transform: n === '4' ? 'translateY(-10px)' : undefined }}>
							<div className="mono" style={{ fontSize: 40, fontWeight: 700, color: c(`${tone}-deep`) }}>{n}</div>
							<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 27, lineHeight: 1.3, marginTop: 8 }}>{t}</div>
							<p style={{ fontSize: 19, lineHeight: 1.6, color: c('slate'), marginTop: 10 }}>{d}</p>
						</div>
					))}
				</div>
				<div style={{ marginTop: 'auto' }}>
					<div style={{ fontSize: 18, fontWeight: 700, color: c('slate'), marginBottom: 10 }}>120 分钟怎么分</div>
					<div style={{ display: 'flex', gap: 6, height: 74 }}>
						{time.map(([t, m, tone]) => (
							<div key={t} className="rise" style={{ flex: m, minWidth: 0, borderRadius: 14, background: tone === 'slate' ? c('surface-soft') : c(`wash-${tone}`), border: `2px solid ${tone === 'slate' ? c('hairline') : c(tone)}`, padding: m >= 15 ? '8px 12px' : '8px 6px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
								<div style={{ fontSize: m >= 15 ? 19 : 15, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden' }}>{t}</div>
								<div className="mono" style={{ fontSize: 15, color: c('slate') }}>{m}′</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</Page>
	);
}
