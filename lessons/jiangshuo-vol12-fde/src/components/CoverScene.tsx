import { useEffect, useRef } from 'react';
import Globe from './Globe';
const orbit = ['客户需求', '项目交付', '工程能力', '职业转型', '模型评估', '求职简历'];
const CX = 1178, CY = 452, GLOBE = 765;

/** 星空：星点朝观众方向飞来。 */
function Stars() {
	const ref = useRef<HTMLCanvasElement>(null);
	useEffect(() => {
		const cv = ref.current!, ctx = cv.getContext('2d')!;
		cv.width = 1600; cv.height = 900;
		const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const stars = Array.from({ length: 420 }, (_, i) => ({ x: ((i * 7919) % 2000) - 1000, y: ((i * 6151) % 1200) - 600, z: ((i * 4231) % 1000) + 1 }));
		let frame = 0;
		const draw = () => {
			ctx.clearRect(0, 0, 1600, 900);
			for (const s of stars) {
				if (!still) { s.z -= 1.1; if (s.z < 1) s.z = 1000; }
				const k = 420 / s.z, x = CX + s.x * k, y = CY + s.y * k;
				if (x < 0 || x > 1600 || y < 0 || y > 900) continue;
				const near = 1 - s.z / 1000;
				ctx.fillStyle = `rgba(214,226,255,${0.15 + near * 0.75})`;
				ctx.beginPath(); ctx.arc(x, y, 0.6 + near * 1.7, 0, 7); ctx.fill();
			}
			if (!still) frame = requestAnimationFrame(draw);
		};
		frame = requestAnimationFrame(draw);
		return () => cancelAnimationFrame(frame);
	}, []);
	return <canvas ref={ref} aria-hidden style={{ position: 'absolute', inset: 0, width: 1600, height: 900 }} />;
}

/** 讨论关键词沿倾斜轨道环绕地球：近处放大在前，远处缩小转到地球背后。 */
function Orbit() {
	const ref = useRef<HTMLDivElement>(null);
	useEffect(() => {
		const nodes = Array.from(ref.current!.children) as HTMLElement[];
		const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let frame = 0, start = 0;
		const draw = (ms: number) => {
			start ||= ms;
			nodes.forEach((el, i) => {
				const a = (still ? 0 : (ms - start) / 14800) + (i / nodes.length) * Math.PI * 2 + 0.49;
				const depth = Math.sin(a); // -1 最远，1 最近
				const x = CX + Math.cos(a) * 312, y = CY + depth * 194 - Math.cos(a) * 92;
				el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${0.74 + depth * 0.26})`;
				el.style.zIndex = depth > -.02 ? '4' : '1';
				el.style.opacity = String(Math.max(0, Math.min(1, (depth + .02) * 7)));
			});
			if (!still) frame = requestAnimationFrame(draw);
		};
		draw(0);
		if (!still) frame = requestAnimationFrame(draw);
		return () => cancelAnimationFrame(frame);
	}, []);
	return (
		<div ref={ref}>
			{orbit.map((o,i) => (
        <div className="orbitWord" key={o}><i style={{background:['#ffd43b','#5daeff','#3dd9a9'][i%3]}} />{o}</div>
      ))}
</div>
	);
}

export default function CoverScene() {
	return (
		<>
			<div className="aurora" aria-hidden />
			<Stars />
			<div className="floor" aria-hidden><div /></div>
			<div style={{ position: 'absolute', left: CX - GLOBE / 2, top: CY - GLOBE / 2, zIndex: 2 }}><Globe size={GLOBE} /></div>
			<Orbit />
		</>
	);
}
