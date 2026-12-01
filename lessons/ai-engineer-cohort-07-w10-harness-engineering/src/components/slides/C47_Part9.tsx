import { PartFrame, HarnessMap, Punch } from './_shared';

// 第 9 部分封面：七张事故单贴回总图
export default function C47_Part9() {
	return (
		<PartFrame part="p9" title="第 9 部分 · 评审与面试" subtitle="七张事故单，各自贴回总图上的一块。">
			<div style={{ marginTop: 20 }}>
				<HarnessMap tickets={{ run: '#1', ctx: '#2', reg: '#3', pol: '#4', bud: '#5', int: '#6', trc: '#7' }} />
			</div>
			<Punch delay={1}>一张图，六条规矩，七张事故单。</Punch>
		</PartFrame>
	);
}
