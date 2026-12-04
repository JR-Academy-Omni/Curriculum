import SlideEngine from './components/SlideEngine';
import { notes } from './data/notes';
import S01 from './components/slides/S01_Cover';
import S02 from './components/slides/S02_Breaks';
import S03 from './components/slides/S03_Principle';
import S04 from './components/slides/S04_WeekRelay';
import S05 from './components/slides/S05_HandoffBoard';
import S06 from './components/slides/S06_NoForcing';
import S07 from './components/slides/S07_WhyRepo';
import S08 from './components/slides/S08_RepoTree';
import S09 from './components/slides/S09_RunContract';
import S10 from './components/slides/S10_CodexClaude';
import S11 from './components/slides/S11_OurOwn';
import S12 from './components/slides/S12_Layouts';
import S13 from './components/slides/S13_FourAgents';
import S14 from './components/slides/S14_RulesKill';
import S15 from './components/slides/S15_Practice1';
import S16 from './components/slides/S16_StateFlow';
import S17 from './components/slides/S17_ThreeStates';
import S18 from './components/slides/S18_FanOut';
import S19 from './components/slides/S19_PublishRules';
import S20 from './components/slides/S20_Practice2';
import S21 from './components/slides/S21_LiveSetup';
import S22 from './components/slides/S22_AfterClass';

export default function App() {
	return (
		<SlideEngine notes={notes}>
			{/* 开场 */}
			<S01 />
			<S02 />
			<S03 />
			{/* 一 · 多时段 Schedule 接力 */}
			<S04 />
			<S05 />
			<S06 />
			<S07 />
			<S08 />
			<S09 />
			<S10 />
			<S11 />
			{/* 二 · 多 Agent 的布局与协作 */}
			<S12 />
			<S13 />
			<S14 />
			<S15 />
			{/* 三 · 内容上网流程 */}
			<S16 />
			<S17 />
			<S18 />
			<S19 />
			<S20 />
			{/* 收尾 · 现场动手与课后 */}
			<S21 />
			<S22 />
		</SlideEngine>
	);
}
