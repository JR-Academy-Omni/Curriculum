import { PartFrame, HarnessMap, Punch } from './_shared';

// Harness 总图：全课回指（每部分封面右侧放它的缩略版）
export default function S10_HarnessMap() {
	return (
		<PartFrame part="p1" title="一张总图：harness 里有什么" subtitle="模型在左，工具在右；中间七块都是你的代码。后面每部分开头，都回到这张图。">
			<div style={{ marginTop: 18 }}><HarnessMap /></div>
			<Punch delay={1.0}>每块右上角的编号，是它守的那条规矩（下一页）。</Punch>
		</PartFrame>
	);
}
