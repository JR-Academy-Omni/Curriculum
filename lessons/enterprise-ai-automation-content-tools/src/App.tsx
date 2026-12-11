import SlideEngine from './components/SlideEngine';
import { notes } from './data/notes';
import S01 from './components/slides/S01_Cover';
import S02 from './components/slides/S02_Outcomes';
import S03 from './components/slides/S03_SkillVsWorkflow';
import S04 from './components/slides/S04_CompareTable';
import S05 from './components/slides/S05_SharedSkill';
import S06 from './components/slides/S06_ThisWorkflow';
import S07 from './components/slides/S07_Practice1';
import S08 from './components/slides/S08_ContentsTree';
import S09 from './components/slides/S09_Frontmatter';
import S09b from './components/slides/S09b_GitVersions';
import S10 from './components/slides/S10_DevFlow';
import S11 from './components/slides/S11_SitePRD';
import S12 from './components/slides/S12_HalfTime';
import S13 from './components/slides/S13_WhatIsDeploy';
import S14 from './components/slides/S14_Hosts';
import S15 from './components/slides/S15_SixSteps';
import S16 from './components/slides/S16_ThreeChecks';
import S17 from './components/slides/S17_AutoUpdate';
import S18 from './components/slides/S18_FourStates';
import S19 from './components/slides/S19_Rollback';
import S20 from './components/slides/S20_Stuck';
import S21 from './components/slides/S21_AfterClass';

export default function App() {
	return (
		<SlideEngine notes={notes}>
			<S01 />
			<S02 />
			<S03 />
			<S04 />
			<S05 />
			<S06 />
			<S07 />
			<S08 />
			<S09 />
			<S09b />
			<S10 />
			<S11 />
			<S12 />
			<S13 />
			<S14 />
			<S15 />
			<S16 />
			<S17 />
			<S18 />
			<S19 />
			<S20 />
			<S21 />
		</SlideEngine>
	);
}
