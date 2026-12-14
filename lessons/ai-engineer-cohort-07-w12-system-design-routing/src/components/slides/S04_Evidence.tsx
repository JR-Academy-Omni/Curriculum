import { PartFrame, Punch, EvidenceList } from './_shared';

export default function S04_Evidence() {
	return (
		<PartFrame part="open" title="“凭什么说是工业级？”——拿出这七样" subtitle="一句说法，对应一份证据。今天每一段补上几样，最后一页全部打勾。">
			<EvidenceList />
			<Punch delay={0.9} size={28} mt={18}>W13 实践课交的 release evidence pack，就是这张清单。</Punch>
		</PartFrame>
	);
}
