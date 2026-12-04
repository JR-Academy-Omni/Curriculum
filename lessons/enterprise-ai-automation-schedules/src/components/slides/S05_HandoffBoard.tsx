import { useEffect, useState } from 'react';
import { Page, Head, body, c } from '../kit';

const folders = ['01-brief', '02-topics', '03-drafts', '04-reviewed', '05-scheduled', '06-published'];
const items = ['W49 小红书 01', 'W49 公众号 01', 'W49 LinkedIn 01'];
// 每一帧各条内容所在的文件夹。小红书那条审稿被打回一次：04 → 03 → 04。
const frames = [[0, 0, 0], [1, 1, 1], [2, 2, 2], [3, 3, 3], [2, 4, 4], [3, 4, 5], [4, 5, 5], [5, 5, 5]];
const notes = ['周一 08:00 简报写好', '08:30 选题写好，等老板勾', '13:00 写稿任务接走 approved 的选题', '16:00 审稿任务接手', '小红书稿被打回，回到 03-drafts', '下一次写稿改完，重新送审', '每天 09:30 排程', '21:30 回读：拿到公开链接'];
const COL = 236;

export default function S05_HandoffBoard() {
	const [tick, setTick] = useState(frames.length - 1);
	useEffect(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		setTick(0);
		const id = window.setInterval(() => setTick((t) => (t + 1) % frames.length), 1700);
		return () => window.clearInterval(id);
	}, []);
	const state = frames[tick];
	return (
		<Page night>
			<div style={{ ...body, paddingTop: 52, gap: 26 }}>
				<Head night tone="mint" eyebrow="文件夹就是交接单" title="内容在文件夹之间往前走，打回就往回走" lead="每个 Schedule 只看自己那一格，看到状态对得上的文件才处理。" />
				<div style={{ perspective: 1600, marginTop: 10 }}>
					<div style={{ position: 'relative', height: 380, transform: 'rotateX(16deg)', transformOrigin: '50% 100%' }}>
						{folders.map((n, i) => (
							<div key={n} style={{ position: 'absolute', left: i * COL, top: 0, width: COL - 14, height: '100%', borderRadius: c('r-app'), background: i === 5 ? 'rgba(61,217,169,0.13)' : c('night-2'), border: `1px solid ${c(i === 5 ? 'mint' : 'night-line')}`, padding: '12px 16px' }}>
								<div className="mono" style={{ fontSize: 17, fontWeight: 700, color: c(i === 5 ? 'mint' : 'on-night-muted') }}>work/{n}</div>
							</div>
						))}
						{items.map((t, i) => {
							const back = tick === 4 && i === 0;
							return (
								<div key={t} style={{ position: 'absolute', left: 12, top: 64 + i * 92, width: COL - 38, height: 64, borderRadius: 12, background: back ? c('coral') : c('canvas-pure'), color: back ? '#fff' : c('ink'), display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 14px', fontWeight: 700, fontSize: 17, gap: 8, boxShadow: '0 14px 22px -10px rgba(0,0,0,0.7)', transform: `translateX(${state[i] * COL}px)`, transition: 'transform 0.8s var(--jc-ease), background 0.4s' }}>
									<span>{t}</span><span aria-hidden>{state[i] === 5 ? '✓' : back ? '↩' : '●'}</span>
								</div>
							);
						})}
					</div>
				</div>
				<div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 26, marginTop: 14 }}>
					<span className="mono" style={{ padding: '8px 18px', borderRadius: 999, background: c('mint'), color: c('ink'), fontWeight: 700, fontSize: 19 }}>{tick + 1} / {frames.length}</span>
					<span style={{ fontWeight: 700 }}>{notes[tick]}</span>
				</div>
			</div>
		</Page>
	);
}
