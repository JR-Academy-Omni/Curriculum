import { Page, Head, c, f } from '../kit';

const steps: [string, string][] = [
	['复制模板', 'schedules-repo-template/ 复制成你自己的仓库'],
	['配 01 资料收集', '每周一 08:00 · Codex Automations · 打开这个仓库 · 粘 01-intake/PROMPT.md'],
	['配 04 审稿', '每周一 16:00 · Claude 云端或 Codex · 粘 04-review/PROMPT.md'],
	['各手动跑一次', '打开 runs/ 看记录：读了哪些文件、写进了哪个文件夹'],
	['填总表', 'README 里填这两行：时间、负责人、状态、下次运行时间'],
];
const proof: [string, string, string][] = [
	['手动跑通了', '课上完成', 'mint'],
	['定时已配置', '课上完成，记下次运行时间', 'sky'],
	['真的按时自动跑过', '到那个时间之后才有，课后补', 'sunshine'],
];

export default function S21_LiveSetup() {
	return (
		<Page night>
			<div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 50, padding: '56px 84px', height: '100%' }}>
				<div>
					<Head night tone="mint" eyebrow="现场动手 · 15 分钟" title="配两个 Schedule，各手动跑一次" width={780} />
					<ol style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12, marginTop: 28 }}>
						{steps.map(([t, d], i) => (
							<li key={t} className="flip" style={{ display: 'flex', gap: 18, alignItems: 'center', background: c('night-2'), border: `1px solid ${c('night-line')}`, borderRadius: 18, padding: '14px 20px' }}>
								<span style={{ width: 44, height: 44, flexShrink: 0, borderRadius: '50%', display: 'grid', placeItems: 'center', background: c('mint'), color: c('ink'), fontWeight: 700, fontSize: 20 }}>{i + 1}</span>
								<div><div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 23 }}>{t}</div><div style={{ fontSize: 18, color: c('on-night-muted'), marginTop: 2 }}>{d}</div></div>
							</li>
						))}
					</ol>
				</div>
				<div style={{ alignSelf: 'center', display: 'flex', flexDirection: 'column', gap: 16, perspective: 1300 }}>
					<div style={{ fontSize: 22, fontWeight: 700, color: c('sunshine') }}>三件事分开记，不能混成“自动化做好了”</div>
					{proof.map(([t, d, tone], i) => (
						<div key={t} className="rise" style={{ animationDelay: `${0.2 + i * 0.15}s`, background: c('canvas-pure'), color: c('ink'), borderRadius: c('r-card'), padding: '22px 26px', borderLeft: `10px solid ${c(tone)}`, transform: `rotateY(-${6 - i * 2}deg)`, boxShadow: '0 26px 44px -20px rgba(0,0,0,0.8)' }}>
							<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 28 }}>{t}</div>
							<div style={{ fontSize: 19, color: c('slate'), marginTop: 4 }}>{d}</div>
						</div>
					))}
				</div>
			</div>
		</Page>
	);
}
