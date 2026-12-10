import { Page, Head, c, f } from '../kit';
import { useCycle } from '../useCycle';

const chain: [string, string, 'skill' | 'human' | 'trigger'][] = [
	['周一 08:00', '定时触发', 'trigger'], ['写稿 Skill', '按品牌语气写', 'skill'], ['审稿 Skill', '按清单逐条查', 'skill'],
	['人批准', 'status: approved', 'human'], ['部署网站 Skill', '提交、推送、回看', 'skill'],
];

export default function S03_SkillVsWorkflow() {
	const { active, hold, release } = useCycle(chain.length, 1600);
	return (
		<Page night>
			<div style={{ padding: '56px 80px', height: '100%', display: 'flex', flexDirection: 'column', gap: 34 }}>
				<Head night tone="sunshine" eyebrow="一 · Skills 和 Workflow" title={<>Skill 是一件事怎么做，<br />Workflow 是几件事按什么顺序做完</>} />
				<div style={{ display: 'grid', gridTemplateColumns: '440px 1fr', gap: 56, alignItems: 'center', flex: 1 }}>
					<div className="shot left" style={{ borderRadius: c('r-card') }}>
						<div className="code-panel" style={{ padding: '26px 30px', fontSize: 18 }}>
							<div className="hl" style={{ fontWeight: 700 }}>.claude/skills/review/SKILL.md</div>
							<div style={{ marginTop: 10 }}><span className="dim">什么时候用：</span>用户说“审一下这篇”</div>
							<div><span className="dim">读：</span>文章 + 审稿清单</div>
							<div><span className="dim">做：</span>逐条检查事实和红线</div>
							<div><span className="dim">停：</span>找不到出处就打回</div>
							<div><span className="dim">写回：</span><span className="ok">通过</span> / 打回 + 原因</div>
						</div>
						<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 26, marginTop: 18, color: c('on-night') }}>一个 Skill = 一份做法说明</div>
					</div>
					<div onMouseLeave={release}>
						<div style={{ display: 'flex', alignItems: 'stretch', gap: 14, perspective: 1300 }}>
							{chain.map(([t, d, kind], i) => {
								const on = i === active, tone = kind === 'human' ? 'sunshine' : kind === 'trigger' ? 'sky' : 'mint';
								return (
									<div key={t} style={{ display: 'flex', alignItems: 'center', gap: 14, flex: 1 }}>
										<div onMouseEnter={() => hold(i)} className="flip" style={{ flex: 1, height: 200, padding: '18px 16px', borderRadius: c('r-app'), display: 'flex', flexDirection: 'column', background: on ? c('canvas-pure') : c('night-2'), color: on ? c('ink') : c('on-night'), border: `2px solid ${c(tone)}`, transform: on ? 'translateY(-14px) translateZ(40px)' : 'rotateY(-6deg)', boxShadow: on ? `0 30px 50px -16px ${kind === 'human' ? 'rgba(255,212,59,.5)' : 'rgba(61,217,169,.45)'}` : '0 18px 30px -16px rgba(0,0,0,.7)', transition: 'all .5s var(--jc-ease)' }}>
											<span style={{ alignSelf: 'flex-start', fontSize: 15, fontWeight: 700, padding: '3px 10px', borderRadius: 999, background: c(tone), color: c('ink') }}>{kind === 'skill' ? 'Skill' : kind === 'human' ? '人' : '触发'}</span>
											<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 24, lineHeight: 1.25, marginTop: 14 }}>{t}</div>
											<div style={{ fontSize: 17, lineHeight: 1.5, marginTop: 'auto', color: on ? c('slate') : c('on-night-muted') }}>{d}</div>
										</div>
										{i < chain.length - 1 && <span aria-hidden style={{ fontSize: 22, fontWeight: 700, color: c('on-night-muted') }}>→</span>}
									</div>
								);
							})}
						</div>
						<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 26, marginTop: 30 }}>一条 Workflow = 触发 + 几个 Skill + 人工节点，按顺序接力</div>
						<p style={{ fontSize: 20, lineHeight: 1.6, marginTop: 8, color: c('on-night-muted') }}>每一步要么是一个 Skill，要么是一个人。没有“让 AI 看着办”的步骤。</p>
					</div>
				</div>
			</div>
		</Page>
	);
}
