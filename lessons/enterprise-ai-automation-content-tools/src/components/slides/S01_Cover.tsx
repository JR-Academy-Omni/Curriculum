import { useEffect, useRef } from 'react';
import { Page, asset, c, f, parallax } from '../kit';
import { Browser, PostRow } from '../parts';

const CX = 1110, CY = 430;
// 绕着网站转的，是内容上网经过的每一步
const chips: [string, string, boolean][] = [
	['01', '写 contents/*.md', false], ['02', '人批准 approved', true], ['03', 'git commit', false],
	['04', 'git push', false], ['05', 'Actions 构建', false], ['06', 'Pages 发布', false], ['07', '打开网址检查', true],
];

function Stars() {
	const ref = useRef<HTMLCanvasElement>(null);
	useEffect(() => {
		const cv = ref.current!, ctx = cv.getContext('2d')!;
		cv.width = 1600; cv.height = 900;
		const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const stars = Array.from({ length: 380 }, (_, i) => ({ x: ((i * 7919) % 2000) - 1000, y: ((i * 6151) % 1200) - 600, z: ((i * 4231) % 1000) + 1 }));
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

function Orbit() {
	const ref = useRef<HTMLDivElement>(null);
	useEffect(() => {
		const nodes = Array.from(ref.current!.children) as HTMLElement[];
		const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let frame = 0, start = 0;
		const draw = (ms: number) => {
			start ||= ms;
			nodes.forEach((el, i) => {
				const a = (still ? 0 : (ms - start) / 7500) + (i / nodes.length) * Math.PI * 2;
				const depth = Math.sin(a);
				const x = CX + Math.cos(a) * 330, y = CY + depth * 200 - Math.cos(a) * 60;
				el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${0.74 + depth * 0.26})`;
				el.style.zIndex = depth > 0 ? '4' : '1';
				el.style.opacity = String(depth > 0 ? 1 : 0.45 + (1 + depth) * 0.45);
			});
			if (!still) frame = requestAnimationFrame(draw);
		};
		draw(0);
		if (!still) frame = requestAnimationFrame(draw);
		return () => cancelAnimationFrame(frame);
	}, []);
	return (
		<div ref={ref}>
			{chips.map(([n, t, human]) => (
				<div key={n} style={{ position: 'absolute', left: 0, top: 0, padding: '10px 20px', borderRadius: 999, whiteSpace: 'nowrap', background: human ? c('sunshine') : 'rgba(255,255,255,0.96)', color: c('ink'), boxShadow: '0 14px 34px -8px rgba(0,0,0,0.65), 0 0 26px rgba(93,174,255,0.3)' }}>
					<span className="mono" style={{ fontSize: 15, fontWeight: 700, opacity: 0.6 }}>{n}</span>
					<span style={{ fontSize: 19, fontWeight: 700, marginLeft: 10 }}>{t}</span>
				</div>
			))}
		</div>
	);
}

export default function S01_Cover() {
	return (
		<Page night style={{ background: '#0d0b1c' }}>
			<div className="scene" {...parallax} style={{ position: 'absolute', inset: 0 }}>
				<div className="aurora" aria-hidden />
				<Stars />
				<div className="floor" aria-hidden><div /></div>
				<div style={{ position: 'absolute', left: CX - 215, top: CY - 150, width: 430, zIndex: 2, transform: 'perspective(1200px) rotateY(-14deg) rotateX(6deg)', boxShadow: '0 40px 80px -20px rgba(0,0,0,0.8), 0 0 60px rgba(93,174,255,0.35)', borderRadius: 18 }}>
					<Browser url="你的账号.github.io/company-site">
						<div style={{ fontFamily: f.h, fontWeight: 700, fontSize: 24, marginBottom: 6 }}>拾序工作室 · 内容</div>
						<PostRow date="12-08" title="一个客户案例" fresh />
						<PostRow date="12-05" title="价格常见问题" />
						<PostRow date="12-01" title="办公室常用 AI 工具" />
					</Browser>
				</div>
				<Orbit />
				<div className="stage" style={{ zIndex: 6, pointerEvents: 'none' }}>
					<div style={{ position: 'absolute', left: 120, top: 140, width: 600, transform: 'translateZ(90px)' }}>
						<p className="cover-in" style={{ fontSize: 22, fontWeight: 700, color: c('sunshine') }}>企业 AI 自动化实战营 · 第四次课</p>
						<h1 className="cover-in" style={{ fontFamily: f.h, fontWeight: 700, fontSize: 76, lineHeight: 1.2, marginTop: 22, animationDelay: '0.15s' }}>把内容<br /><span className="shine">部署上网</span></h1>
						<div className="cover-in" style={{ animationDelay: '0.35s', display: 'flex', flexDirection: 'column', gap: 14, marginTop: 40 }}>
							{['Skills 和 Workflow 是什么关系', '用 AI 做出一个内容网站', '部署上线，改内容网站自动更新'].map((t, i) => (
								<div key={t} style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 24 }}>
									<span className="mono" style={{ width: 40, height: 40, borderRadius: '50%', display: 'grid', placeItems: 'center', background: c('night-line'), color: c('sunshine'), fontWeight: 700, fontSize: 18 }}>{i + 1}</span>{t}
								</div>
							))}
						</div>
						<div className="slab cover-in" style={{ animationDelay: '0.55s', marginTop: 48, padding: '20px 30px 16px' }}>
							<img src={asset('brand/tagline-xueai-laijiangren.png')} alt="学 AI 来匠人" style={{ width: 300, display: 'block' }} />
						</div>
					</div>
				</div>
			</div>
		</Page>
	);
}
