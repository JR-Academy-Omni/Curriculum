import { Page, Head, c, f } from '../kit';
import { useCycle } from '../useCycle';

// 五步与下方分支图的五列对齐
const steps: [string, string][] = [
	['开 branch', '从 main 分出一条线'],
	['各改各的', '改一点，commit 一次'],
	['提 Pull Request', 'push 上去，请负责人看'],
	['负责人审', '能看到改了哪几句'],
	['合进 main', '合并后网站才更新'],
];

const LEFT = 220;
const COL = 233;
const Y = { a: 62, main: 190, b: 318 };

// 一次提交：圆点 + 下方说明
function Commit({ x, y, label, tone }: { x: number; y: number; label: string; tone: string }) {
	return (
		<g>
			<circle cx={x} cy={y} r={12} fill={c('canvas-pure')} stroke={c(tone)} strokeWidth={6} />
			<text x={x} y={y + 40} textAnchor="middle" fontSize={18} fontWeight={700} fill={c('ink')}>{label}</text>
		</g>
	);
}

function Tag({ x, y, label, tone, w = 150 }: { x: number; y: number; label: string; tone: string; w?: number }) {
	return (
		<g>
			<rect x={x - w / 2} y={y - 21} width={w} height={42} rx={21} fill={c(`wash-${tone}`)} stroke={c(tone)} strokeWidth={2} />
			<text x={x} y={y + 6} textAnchor="middle" fontSize={18} fontWeight={700} fill={c(`${tone}-deep`)}>{label}</text>
		</g>
	);
}

function Lane({ y, who, branch, tone }: { y: number; who: string; branch: string; tone: string }) {
	return (
		<g>
			<text x={0} y={y - 4} fontSize={23} fontWeight={700} fill={c('ink')}>{who}</text>
			<text x={0} y={y + 24} fontSize={18} fontWeight={700} fill={c(`${tone}-deep`)} className="mono">{branch}</text>
		</g>
	);
}

const points: [string, string, string][] = [
	['互不影响', '两个人同时改，谁都不会盖掉谁的。没合并之前，网站还是原来的样子。', 'sky'],
	['合并前有人看', '没通过就在同一条 branch 上接着改，改完再看。main 里只有批准过的内容。', 'mint'],
	['改到同一句怎么办', 'Git 会停下来提示“冲突”，两个写法都列出来，由人决定留哪句。', 'sunshine'],
];

export default function S09b_Branches() {
	const { active, hold, release } = useCycle(steps.length, 2400);
	return (
		<Page bg={c('wash-sky')}>
			<div style={{ padding: '62px 80px 56px', height: '100%', display: 'flex', flexDirection: 'column', gap: 22 }}>
				<Head eyebrow="二 · MD 和 contents" title={<>多人一起改内容：<span className="marker">各开一条 branch，看过再合进 main</span></>} width={1440} />

				<div onMouseLeave={release} style={{ background: c('canvas-pure'), borderRadius: c('r-feature'), padding: '20px 26px 14px', boxShadow: c('shadow-card') }}>
					<div style={{ display: 'grid', gridTemplateColumns: `${LEFT}px repeat(5, ${COL}px)` }}>
						<div style={{ alignSelf: 'center', fontFamily: f.h, fontWeight: 700, fontSize: 23 }}>谁在哪条线上改</div>
						{steps.map(([t, d], i) => (
							<div key={t} onMouseEnter={() => hold(i)} style={{ margin: '0 6px', padding: '11px 14px', borderRadius: 16, background: i === active ? c('night') : c('surface-soft'), color: i === active ? c('on-night') : c('ink'), transition: 'all .4s var(--jc-ease)' }}>
								<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 21, whiteSpace: 'nowrap' }}><span className="mono" style={{ color: i === active ? c('sunshine') : c('sky-deep'), marginRight: 8 }}>{i + 1}</span>{t}</div>
								<div style={{ fontSize: 17, marginTop: 3, whiteSpace: 'nowrap', color: i === active ? c('on-night-muted') : c('slate') }}>{d}</div>
							</div>
						))}
					</div>
					<svg width={1388} height={384} viewBox="0 0 1388 384" role="img" aria-label="两位同事从 main 各开一条 branch 修改内容，经负责人审核后先后合并回 main" style={{ display: 'block', marginTop: 8, fontFamily: f.b }}>
						{active >= 0 && <rect x={LEFT + 6} y={0} width={COL - 12} height={384} rx={18} style={{ fill: c('wash-sunshine'), transform: `translateX(${active * COL}px)`, transition: 'transform .5s var(--jc-ease)' }} />}

						<path d={`M 270 ${Y.main} C 340 ${Y.main}, 330 ${Y.a}, 410 ${Y.a} H 1080 C 1150 ${Y.a}, 1130 ${Y.main}, 1205 ${Y.main}`} fill="none" stroke={c('bubblegum')} strokeWidth={6} />
						<path d={`M 270 ${Y.main} C 340 ${Y.main}, 330 ${Y.b}, 410 ${Y.b} H 1180 C 1260 ${Y.b}, 1240 ${Y.main}, 1325 ${Y.main}`} fill="none" stroke={c('mint')} strokeWidth={6} />
						<path d={`M 232 ${Y.main} H 1388`} fill="none" stroke={c('ink')} strokeWidth={8} />

						<Lane y={Y.a} who="内容同事" branch="update-pricing" tone="bubblegum" />
						<Lane y={Y.main} who="网站正式内容" branch="main" tone="sky" />
						<Lane y={Y.b} who="销售同事" branch="case-study" tone="mint" />

						<Commit x={516} y={Y.a} label="改价格说明" tone="bubblegum" />
						<Commit x={624} y={Y.a} label="补退款问题" tone="bubblegum" />
						<Tag x={802} y={Y.a} label="Pull Request" tone="bubblegum" />
						<Tag x={1035} y={Y.a} label="通过" tone="bubblegum" w={90} />

						<Commit x={516} y={Y.b} label="写案例草稿" tone="mint" />
						<Commit x={624} y={Y.b} label="补上图片" tone="mint" />
						<Tag x={802} y={Y.b} label="Pull Request" tone="mint" />
						<Commit x={972} y={Y.b} label="按意见改标题" tone="mint" />
						<Tag x={1090} y={Y.b} label="通过" tone="mint" w={90} />

						<Commit x={270} y={Y.main} label="第 1 版" tone="ink" />
						<text x={686} y={Y.main - 18} textAnchor="middle" fontSize={19} fontWeight={700} fill={c('slate')}>这段时间 main 没动，网站照常打开</text>
						<Commit x={1205} y={Y.main} label="第 2 版" tone="ink" />
						<circle cx={1325} cy={Y.main} r={12} fill={c('canvas-pure')} stroke={c('ink')} strokeWidth={6} />
						<text x={1325} y={Y.main - 54} textAnchor="middle" fontSize={18} fontWeight={700} fill={c('ink')}>第 3 版</text>
						<text x={1325} y={Y.main - 28} textAnchor="middle" fontSize={17} fill={c('slate')}>两人的都在</text>
					</svg>
				</div>

				<div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22 }}>
					{points.map(([t, d, tone]) => (
						<div key={t} style={{ background: c('canvas-pure'), borderRadius: 20, border: `2px solid ${c(tone)}`, padding: '14px 20px' }}>
							<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 23 }}>{t}</div>
							<p style={{ fontSize: 18, lineHeight: 1.5, color: c('slate'), marginTop: 4 }}>{d}</p>
						</div>
					))}
				</div>
			</div>
		</Page>
	);
}
