import { Fragment } from 'react';
import { Page, Head, c, f } from '../kit';
import { useCycle } from '../useCycle';

// 文件从改动到团队共用的四站；cmd 是走到下一站的命令
const stops: { name: string; note: string; tone: string; cmd?: string }[] = [
	{ name: '工作文件夹', note: '你和 AI 正在改的 .md', tone: 'sunshine', cmd: 'git add' },
	{ name: '暂存区', note: '挑出这次要存的改动', tone: 'bubblegum', cmd: 'git commit' },
	{ name: '本机仓库', note: '存成一个新版本', tone: 'sky', cmd: 'git push' },
	{ name: 'GitHub 仓库', note: '团队共用，也是备份', tone: 'mint' },
];

const commits: [string, string, string][] = [
	['3f9c2e1', '12-01', '新增 AI 工具文章'],
	['7b04d8a', '12-05', '新增价格常见问题'],
	['c52e6f0', '12-08', '新增客户案例草稿'],
	['a1b2c3d', '12-08', '上线客户案例'],
	['e8d17b4', '12-09', '撤回“上线客户案例”'],
];

// 每份文件在每次提交里的状态：new = 这次有改动，same = 沿用上一版，back = 内容退回，none = 还没有这份文件
type Cell = ['new' | 'same' | 'back' | 'none', string];
const none: Cell = ['none', ''];
const same: Cell = ['same', '沿用'];
const files: [string, Cell[]][] = [
	['ai-tools-for-office.md', [['new', '第 1 稿'], same, same, same, same]],
	['faq-pricing.md', [none, ['new', '第 1 稿'], same, same, same]],
	['case-study.md', [none, none, ['new', '第 1 稿 draft'], ['new', '第 2 稿 approved'], ['back', '回到第 1 稿']]],
];

export default function S09b_GitVersions() {
	const { active, hold, release } = useCycle(commits.length, 2200);
	return (
		<Page bg={c('wash-sky')}>
			<div style={{ padding: '66px 80px 60px', height: '100%', display: 'flex', flexDirection: 'column', gap: 28 }}>
				<Head eyebrow="二 · MD 和 contents" title={<>Git 管文档：<span className="marker">每次提交，存下整个文件夹的一个版本</span></>} lead="文件始终只有一份，不用再另存“最终版 v3”。旧版本都在历史里，谁改的、哪天改的、为什么改都查得到。" width={1440} />

				<div style={{ display: 'grid', gridTemplateColumns: '255px 140px 255px 140px 255px 140px 255px', alignItems: 'center' }}>
					{stops.map((s) => (
						<Fragment key={s.name}>
							<div style={{ background: c('canvas-pure'), border: `2px solid ${c(s.tone)}`, borderRadius: 20, padding: '16px 20px', boxShadow: c('shadow-card') }}>
								<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 25 }}>{s.name}</div>
								<div style={{ fontSize: 18, color: c('slate'), marginTop: 4 }}>{s.note}</div>
							</div>
							{s.cmd && (
								<div style={{ textAlign: 'center' }}>
									<div className="mono" style={{ fontSize: 18, fontWeight: 700 }}>{s.cmd}</div>
									<svg width={116} height={18} viewBox="0 0 116 18" aria-hidden style={{ display: 'block', margin: '4px auto 0' }}>
										<path d="M 2 9 H 108 M 100 2 L 110 9 L 100 16" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
									</svg>
								</div>
							)}
						</Fragment>
					))}
				</div>

				<div onMouseLeave={release} style={{ display: 'grid', gridTemplateColumns: '270px repeat(5, 1fr)', columnGap: 16, background: c('canvas-pure'), borderRadius: c('r-feature'), padding: '22px 26px', boxShadow: c('shadow-card') }}>
					<div style={{ alignSelf: 'center' }}>
						<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 24 }}>仓库里的版本历史</div>
						<div style={{ fontSize: 18, color: c('slate'), marginTop: 4 }}>一列是一次提交 →</div>
					</div>
					{commits.map(([id, date, msg], i) => (
						<div key={id} onMouseEnter={() => hold(i)} style={{ padding: '12px 14px', borderRadius: 16, background: i === active ? c('night') : c('surface-soft'), color: i === active ? c('on-night') : c('ink'), transition: 'all .4s var(--jc-ease)' }}>
							<div className="mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: 17, fontWeight: 700 }}>
								<span style={{ color: i === active ? c('sunshine') : c('sky-deep') }}>{id}</span><span>{date}</span>
							</div>
							<div style={{ fontSize: 18, fontWeight: 700, marginTop: 6, whiteSpace: 'nowrap' }}>{msg}</div>
						</div>
					))}

					{files.map(([name, cells]) => (
						<Fragment key={name}>
							<div className="mono" style={{ alignSelf: 'center', fontSize: 18, fontWeight: 700, whiteSpace: 'nowrap' }}>{name}</div>
							{cells.map(([kind, label], i) => {
								const on = i === active;
								const tone = kind === 'back' ? 'coral' : 'mint';
								const solid = kind === 'new' || kind === 'back';
								return (
									<div key={commits[i][0]} onMouseEnter={() => hold(i)} style={{ height: 80, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
										{/* 沿用的版本用虚线连回上一稿 */}
										{kind !== 'none' && !(kind === 'new' && label.startsWith('第 1 稿')) && <span aria-hidden style={{ position: 'absolute', left: -16, right: solid ? '50%' : 0, top: '50%', borderTop: `3px dashed ${c('sky')}` }} />}
										{kind !== 'none' && (
											<span style={{ position: 'relative', width: solid ? '100%' : 'auto', textAlign: 'center', padding: solid ? '13px 6px' : '5px 16px', borderRadius: solid ? 14 : 999, fontSize: solid ? 19 : 17, fontWeight: 700, whiteSpace: 'nowrap', background: solid ? c(`wash-${tone}`) : c('canvas-pure'), color: solid ? c(`${tone}-deep`) : c('slate'), border: solid ? `2px solid ${c(tone)}` : `1px solid ${c('hairline')}`, transform: on ? 'translateY(-5px)' : 'none', boxShadow: on ? c('shadow-pop') : 'none', transition: 'all .4s var(--jc-ease)' }}>{label}</span>
										)}
									</div>
								);
							})}
						</Fragment>
					))}
				</div>

				<div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, auto)', justifyContent: 'space-between', fontSize: 20 }}>
					<span><b>改了的文件</b>：存下新的一稿</span>
					<span><b>没改的文件</b>：直接沿用，不重复存</span>
					<span><b>撤回</b>：新增一个版本把内容退回去，历史不会丢</span>
				</div>
			</div>
		</Page>
	);
}
