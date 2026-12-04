import { Page, Head, c, f } from '../kit';

const steps: [string, string, string][] = [
	['开始', 'git pull，读 KILL_SWITCH.md', '被停了就只写运行记录，然后退出'],
	['找活', '只找状态对得上的文件', '没有就写 nothing to do'],
	['干活', '只写自己负责的文件夹', '缺信息写 blocked，不补、不猜'],
	['收尾', 'runs/今天/ 写运行记录', '提交并推送，提交信息写任务编号 + 日期'],
];

export default function S09_RunContract() {
	return (
		<Page night>
			<div style={{ display: 'grid', gridTemplateColumns: '0.9fr 1.1fr', gap: 54, padding: '56px 84px', height: '100%' }}>
				<div style={{ display: 'flex', flexDirection: 'column' }}>
					<Head night tone="mint" eyebrow="每个 Schedule 都一样" title="固定的开头和结尾" width={620} lead="中间做什么各不相同，开头和结尾全部一样。新加一个任务，只写中间那段。" />
					<ol style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 14, marginTop: 30 }}>
						{steps.map(([k, a, b], i) => (
							<li key={k} className="flip" style={{ display: 'flex', gap: 18, alignItems: 'center', background: c('night-2'), border: `1px solid ${c('night-line')}`, borderRadius: 18, padding: '14px 20px' }}>
								<span style={{ width: 66, flexShrink: 0, textAlign: 'center', padding: '6px 0', borderRadius: 999, background: i === 0 || i === 3 ? c('mint') : c('night-line'), color: i === 0 || i === 3 ? c('ink') : c('on-night'), fontWeight: 700, fontSize: 18 }}>{k}</span>
								<div><div style={{ fontWeight: 700, fontSize: 21 }}>{a}</div><div style={{ fontSize: 17, color: c('on-night-muted'), marginTop: 2 }}>{b}</div></div>
							</li>
						))}
					</ol>
				</div>
				<div className="shot" style={{ alignSelf: 'center', borderRadius: c('r-card'), background: c('canvas-pure'), color: c('ink'), padding: '30px 34px' }}>
					<div className="mono" style={{ fontSize: 16, color: c('slate'), fontWeight: 700 }}>schedules/04-review/PROMPT.md</div>
					<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 30, marginTop: 8 }}>04 审稿 · 每周一 16:00</div>
					<div style={{ fontSize: 19, lineHeight: 1.75, marginTop: 16, color: c('ink-soft') }}>
						<p style={{ color: c('slate') }}>开始前：git pull；读 KILL_SWITCH.md……</p>
						<p style={{ marginTop: 12, fontWeight: 700, color: c('ink') }}>你是审稿员，不是作者。不要改写草稿正文。</p>
						<p>1. 逐条过审稿清单，每条写“通过”或“不通过 + 原句 + 原因”。</p>
						<p>2. 全部通过：结论 reviewed，复制到 work/04-reviewed/。</p>
						<p>3. 有一条不通过：结论 needs-fix，留在 work/03-drafts/。</p>
						<p>4. 末尾留一行给老板：可以发的改成 approved_to_publish。</p>
						<p style={{ marginTop: 12, color: c('slate') }}>结束前：在 runs/今天/ 写运行记录，提交并推送……</p>
					</div>
				</div>
			</div>
		</Page>
	);
}
