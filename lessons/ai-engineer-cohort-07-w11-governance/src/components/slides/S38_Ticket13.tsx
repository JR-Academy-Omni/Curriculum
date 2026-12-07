import { PartFrame, Ticket, Mark } from './_shared';

// 事故单 #13（虚构）：96 分就上线
export default function S38_Ticket13() {
	return (
		<PartFrame part="gate" title="96 分，能上线吗？">
			<Ticket n={13} title="96 分就上线了"
				lines={[
					<>eval 跑完，总分 <Mark>96%</Mark>。大家觉得挺高，批了上线。</>,
					<>200 个用例里，有 1 个是<Mark>崩溃恢复后重复退款</Mark>，被平均分盖住了。</>,
					<>后来发现，“90 分就能上线”这条线，是<Mark>看到结果之后才定的</Mark>。</>,
				]}
				ask={<>这里有几个错？</>}
			/>
		</PartFrame>
	);
}
