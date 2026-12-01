import { colors, fonts } from '../ui';
import { Quiz, Mark, card, muted } from './_shared';

// 检查点 1：五个能力各归哪一层（全部是“正确选项”，点开后显示归属）
export default function S12_Check1() {
	return (
		<Quiz part="p1" title="检查点 1：这件事归哪一层？" leftWidth=".62fr" optionSize={24}
			left={
				<div style={{ ...card, padding: '16px 20px', display: 'grid', gap: 10 }}>
					<div style={{ fontSize: 20, fontWeight: 800, color: muted }}>四个选项</div>
					{['Model API', 'Agent SDK', 'Framework', 'Harness'].map((x) => <div key={x} style={{ fontFamily: fonts.mono, fontSize: 24, fontWeight: 700 }}>{x}</div>)}
					<div style={{ fontSize: 19, fontWeight: 700, color: muted, lineHeight: 1.45, marginTop: 6 }}>在聊天区按顺序写，例如：A-Model API …</div>
				</div>
			}
			options={[
				{ text: '生成一段文字', ok: true, tag: 'Model API' },
				{ text: '跑 tool loop：调工具、拿结果、再决定', ok: true, tag: 'Agent SDK' },
				{ text: '用状态图和节点编排步骤', ok: true, tag: 'Framework' },
				{ text: '“退款超过 500 元，暂停等主管批”', ok: true, tag: 'Harness' },
				{ text: '上下文快满时压缩', ok: true, tag: 'SDK 机制 · Harness 定时机' },
			]}
			explain={<>D 是<Mark color={colors.red}>策略</Mark>，只能你来写。E 两层都有：SDK 会压，<Mark>harness 决定什么时候压、钉住什么</Mark>。</>}
		/>
	);
}
