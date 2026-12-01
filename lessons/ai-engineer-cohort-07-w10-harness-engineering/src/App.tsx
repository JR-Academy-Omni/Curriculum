import SlideEngine from './components/SlideEngine';
import { notes } from './data/notes';

// 每页一个组件；顺序 = 放映顺序 = PRD 逐页规格页码（文件名数字即页码）
import S01 from './components/slides/S01_Cover';
import S02 from './components/slides/S02_Agenda';
import S03 from './components/slides/S03_Footprint';
import S04 from './components/slides/S04_Review1';
import S05 from './components/slides/S05_Review2';
import S06 from './components/slides/S06_Review3';
import C07 from './components/slides/C07_Part1';
import S08 from './components/slides/S08_FourWords';
import S09 from './components/slides/S09_WhoOwns';
import S10 from './components/slides/S10_HarnessMap';
import S11 from './components/slides/S11_SixRules';
import S12 from './components/slides/S12_Check1';
import C13 from './components/slides/C13_Part2';
import S14 from './components/slides/S14_RunStates';
import S15 from './components/slides/S15_StepLoop';
import C16 from './components/slides/C16_Part3';
import S17 from './components/slides/S17_Assembly';
import S18 from './components/slides/S18_WhenCompact';
import S19 from './components/slides/S19_Injection';
import S20 from './components/slides/S20_Check2';
import C21 from './components/slides/C21_Part4';
import S22 from './components/slides/S22_Registry';
import S23 from './components/slides/S23_Pipeline';
import S24 from './components/slides/S24_HookRules';
import C25 from './components/slides/C25_Part5';
import S26 from './components/slides/S26_SideEffects';
import S27 from './components/slides/S27_Sandbox';
import S28 from './components/slides/S28_DurableApproval';
import S29 from './components/slides/S29_ApprovalBinding';
import S30 from './components/slides/S30_Check3';
import C31 from './components/slides/C31_Part6';
import S32 from './components/slides/S32_FourBudgets';
import S33 from './components/slides/S33_Termination';
import C34 from './components/slides/C34_Part7';
import S35 from './components/slides/S35_FourWords';
import S36 from './components/slides/S36_CrashWindow';
import S37 from './components/slides/S37_IntentLog';
import S38 from './components/slides/S38_WhoMakesKey';
import S39 from './components/slides/S39_Replay';
import S40 from './components/slides/S40_RetryMatrix';
import S41 from './components/slides/S41_Check4';
import C42 from './components/slides/C42_Part8';
import S43 from './components/slides/S43_SpanTree';
import S44 from './components/slides/S44_Metrics';
import S45 from './components/slides/S45_EvalHooks';
import S46 from './components/slides/S46_RoutingPoint';
import C47 from './components/slides/C47_Part9';
import S48 from './components/slides/S48_SixQuestions';
import S49 from './components/slides/S49_Check5';
import S50 from './components/slides/S50_Interview';
import S51 from './components/slides/S51_Tradeoffs';
import S52 from './components/slides/S52_Next';

export default function App() {
	return (
		<SlideEngine notes={notes}>
			{/* 开场 */}
			<S01 />
			<S02 />
			<S03 />
			<S04 />
			<S05 />
			<S06 />
			{/* 第 1 部分 · 四个词 */}
			<C07 />
			<S08 />
			<S09 />
			<S10 />
			<S11 />
			<S12 />
			{/* 第 2 部分 · Loop */}
			<C13 />
			<S14 />
			<S15 />
			{/* 第 3 部分 · Context */}
			<C16 />
			<S17 />
			<S18 />
			<S19 />
			<S20 />
			{/* 第 4 部分 · Registry */}
			<C21 />
			<S22 />
			<S23 />
			<S24 />
			{/* 第 5 部分 · 权限与审批 */}
			<C25 />
			<S26 />
			<S27 />
			<S28 />
			<S29 />
			<S30 />
			{/* 第 6 部分 · 预算 */}
			<C31 />
			<S32 />
			<S33 />
			{/* 第 7 部分 · 断了能接 */}
			<C34 />
			<S35 />
			<S36 />
			<S37 />
			<S38 />
			<S39 />
			<S40 />
			<S41 />
			{/* 第 8 部分 · 留下记录 */}
			<C42 />
			<S43 />
			<S44 />
			<S45 />
			<S46 />
			{/* 第 9 部分 · 评审与面试 */}
			<C47 />
			<S48 />
			<S49 />
			<S50 />
			<S51 />
			<S52 />
		</SlideEngine>
	);
}
