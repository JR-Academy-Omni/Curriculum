import { Page, Head, c, f } from '../kit';
import { useCycle } from '../useCycle';

const stops: [string, string, string, string][] = [
	['你说一句话', '“查一下本周的客户反馈，写成一页放进 Notion。”', '你', 'slate'],
	['AI 挑工具', '看每个工具的说明，选中「新建页面」，填好标题和正文', 'AI 应用', 'sky'],
	['问你同不同意', '“要在「客户反馈」下新建这一页，可以吗？”', '你来点头', 'sunshine'],
	['Server 去办', 'Notion 的 MCP Server 真的把页面建出来', 'MCP Server', 'mint'],
	['带着结果回来', 'AI 拿到新页面链接，告诉你办好了', 'AI 应用', 'bubblegum'],
];

export default function S06_OneCall() {
	const { active, hold, release } = useCycle(stops.length, 2000);
	return (
		<Page night>
			<div style={{ padding: '76px 84px 60px', height: '100%', display: 'flex', flexDirection: 'column', gap: 30 }}>
				<Head night tone="sunshine" eyebrow="二 · MCP 怎么工作" title="一次调用，走这五步" lead="AI 只负责“提出要用哪个工具、填什么内容”，真正动手的是 MCP Server。" width={1300} />
				<div onMouseLeave={release} style={{ position: 'relative', height: 470, perspective: 1400 }}>
					<div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 26, transformStyle: 'preserve-3d', transform: 'rotateX(10deg)' }}>
						{stops.map(([t, d, who, tone], i) => {
							const on = i === active;
							return (
								<div key={t} onMouseEnter={() => hold(i)} style={{ height: 400, borderRadius: c('r-feature'), padding: '26px 24px', display: 'flex', flexDirection: 'column', background: on ? c('canvas-pure') : c('night-2'), color: on ? c('ink') : c('on-night'), border: `2px solid ${tone === 'slate' ? c('night-line') : c(tone)}`, transform: on ? 'translateZ(60px) translateY(-12px)' : 'none', boxShadow: on ? '0 40px 60px -20px rgba(255,212,59,.45)' : '0 20px 34px -18px rgba(0,0,0,.8)', transition: 'all .5s var(--jc-ease)' }}>
									<div className="mono" style={{ fontSize: 22, fontWeight: 700, color: on ? c('slate') : c(tone === 'slate' ? 'on-night-muted' : tone) }}>{i + 1}</div>
									<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 31, lineHeight: 1.25, marginTop: 10 }}>{t}</div>
									<p style={{ fontSize: 21, lineHeight: 1.6, marginTop: 14 }}>{d}</p>
									<div style={{ marginTop: 'auto', fontSize: 19, fontWeight: 700, color: on ? c('slate') : c('on-night-muted') }}>谁在做：{who}</div>
								</div>
							);
						})}
					</div>
				</div>
				<p style={{ fontSize: 23, lineHeight: 1.6 }}><b style={{ color: c('sunshine') }}>第 3 步不能省：</b>MCP 规范要求，调用工具前要先得到用户明确同意。</p>
			</div>
		</Page>
	);
}
