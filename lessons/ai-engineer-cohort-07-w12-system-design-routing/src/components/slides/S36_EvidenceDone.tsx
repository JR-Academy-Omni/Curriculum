import { PartFrame, Punch, EvidenceList } from './_shared';

// 证据清单全部打勾 → W13 evidence pack
export default function S36_EvidenceDone() {
	return (
		<PartFrame part="mock" title="七样证据，今天都补上了" titleSize={52} subtitle="W13 实践课：把这七样做成 release evidence pack，做最终答辩。">
			<EvidenceList done />
			<Punch delay={0.9} size={30} mt={18}>工业级不是你说的，是你拿得出的证据。</Punch>
		</PartFrame>
	);
}
