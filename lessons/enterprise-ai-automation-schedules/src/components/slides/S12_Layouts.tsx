import { Page, Head, body, c, f, grid } from '../kit';

const Box = ({ x, y, w = 96, label, fill = '#fffef7' }: { x: number; y: number; w?: number; label: string; fill?: string }) => (
	<g><rect x={x} y={y} width={w} height={40} rx={12} fill={fill} /><text x={x + w / 2} y={y + 26} textAnchor="middle" fontSize={16} fontWeight={700} fill="#1f1b2d">{label}</text></g>
);
const A = ({ d }: { d: string }) => <path d={d} fill="none" stroke="#9c95ab" strokeWidth={2.5} markerEnd="url(#ah)" />;

function Pipeline() {
	return <svg viewBox="0 0 400 190" style={{ width: '100%' }}><Box x={4} y={20} label="资料" /><Box x={152} y={20} label="选题" /><Box x={300} y={20} label="写稿" /><Box x={300} y={120} label="审稿" /><Box x={152} y={120} label="排程" /><Box x={4} y={120} label="回读" /><A d="M100 40 H148" /><A d="M248 40 H296" /><A d="M348 60 V116" /><A d="M300 140 H252" /><A d="M152 140 H104" /></svg>;
}
function FanOut() {
	return <svg viewBox="0 0 400 190" style={{ width: '100%' }}><Box x={4} y={75} w={110} label="source.md" fill="#ffd43b" /><Box x={270} y={8} w={126} label="小红书稿" /><Box x={270} y={75} w={126} label="公众号稿" /><Box x={270} y={142} w={126} label="LinkedIn 稿" /><A d="M114 95 C190 95 190 28 266 28" /><A d="M114 95 H266" /><A d="M114 95 C190 95 190 162 266 162" /></svg>;
}
function Loop() {
	return <svg viewBox="0 0 400 190" style={{ width: '100%' }}><Box x={4} y={20} label="资料" /><Box x={152} y={20} label="写稿" /><Box x={300} y={20} label="发布" /><Box x={152} y={130} label="周报" fill="#3dd9a9" /><A d="M100 40 H148" /><A d="M248 40 H296" /><A d="M348 60 C348 150 300 150 252 150" /><path d="M152 150 C52 150 52 110 52 64" fill="none" stroke="#ffd43b" strokeWidth={3} className="dash-flow" markerEnd="url(#ahy)" /></svg>;
}

const layouts = [
	['一个接一个', '流水线', '上一步的输出是下一步的输入。每周固定要做的工作都用这种。', Pipeline],
	['一份资料，分给几个平台', '分叉', '同一份事实交给 3 个写稿 Agent，各写各的平台；一个失败不影响另外两个。', FanOut],
	['结果回到开头', '闭环', '周报写“上周哪类选题没人看”，放进下周的 inbox，周一的资料收集会读到。', Loop],
] as const;

export default function S12_Layouts() {
	return (
		<Page night>
			<svg width={0} height={0} style={{ position: 'absolute' }} aria-hidden><defs>
				<marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#9c95ab" /></marker>
				<marker id="ahy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#ffd43b" /></marker>
			</defs></svg>
			<div style={{ ...body, gap: 40, justifyContent: 'center' }}>
				<Head night tone="bubblegum" eyebrow="多 Agent 的布局" title="三种排法，按工作的样子选" />
				<div style={{ ...grid(3, 26), perspective: 1500 }}>
					{layouts.map(([sub, name, d, Fig], i) => (
						<div key={name} className="flip" style={{ animationDelay: `${i * 0.15}s`, background: c('night-2'), border: `1px solid ${c('night-line')}`, borderRadius: c('r-card'), padding: '28px 28px', display: 'flex', flexDirection: 'column', gap: 18 }}>
							<div><span style={{ fontFamily: f.h, fontWeight: 700, fontSize: 36 }}>{name}</span><span style={{ fontSize: 19, color: c('on-night-muted'), marginLeft: 12 }}>{sub}</span></div>
							<div style={{ background: c('night'), borderRadius: 18, padding: '18px 14px' }}><Fig /></div>
							<p style={{ fontSize: 22, lineHeight: 1.7, color: c('on-night-muted') }}>{d}</p>
						</div>
					))}
				</div>
			</div>
		</Page>
	);
}
