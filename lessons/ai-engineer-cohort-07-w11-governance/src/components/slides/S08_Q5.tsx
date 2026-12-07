import { InterviewQ, Mark } from './_shared';

// 复习 5：replay 用录音，不重新问模型（W10 P39）
export default function S08_Q5() {
	return (
		<InterviewQ n={5} title="改了 prompt，replay 全过了"
			scene={<>你改了 system prompt，拿上周的录音 <Mark>replay</Mark> 了一遍，<Mark>全部通过</Mark>。<br /><br />可以上线了吗？</>}
			points={[
				<><b>不能</b>。replay 用的是录下来的模型回复，新 prompt 根本没被调用</>,
				<>它只能证明 <b>harness 的逻辑</b>没改坏</>,
				<>要测新 prompt，得真的重新调模型、工具用 mock：这叫重跑 eval，不叫 replay</>,
			]}
			follow="“那 replay 到底防什么？”"
			followPoints={[
				<>防 harness 改坏：状态机、幂等 key、对账、预算</>,
				<>改 prompt、换模型属于<b>重大变更</b>，今天第 9 部分讲</>,
			]}
		/>
	);
}
