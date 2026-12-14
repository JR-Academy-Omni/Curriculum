import { useState, type CSSProperties, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { colors, fonts, radii } from '../ui';
import { DeckFrame, Label, NumberBadge } from '../deck';
import { partById } from '../../data/parts';
import { sections } from '../../data/sections';

// 本讲座内容页共用的小零件（不是 slide，只被 S*.tsx 引用；从 W11 的 _shared 复制，文末是 W12 新增）
// 页面给学生看：一页一件事，几行「大白话 → 术语」。讲法和时间放讲师备注。
// 视觉遵循模板 2.0 的 Register B：DeckFrame 页头 + 圆角容器（禁止直角容器）

export const line = `2px solid ${colors.dark}`;
export const card: CSSProperties = { border: line, borderRadius: radii.card, background: colors.white };
export const softShadow = '5px 5px 0 rgba(255,222,89,.92)';
export const muted = '#514c48';

const isDarkColor = (c: string) => c === colors.red || c === colors.dark || c === colors.purple;

// 重点词：圆角色块（模板 Highlight 是直角，内容层用这个）
export function Mark({ children, color = colors.yellow }: { children: ReactNode; color?: string }) {
	return <span style={{ display: 'inline-block', padding: '1px 12px', borderRadius: radii.label, background: color, color: isDarkColor(color) ? colors.white : colors.black }}>{children}</span>;
}

// 英文术语胶囊
export function TermPill({ children, bg = colors.yellow, fontSize = 21 }: { children: ReactNode; bg?: string; fontSize?: number }) {
	return <span style={{ display: 'inline-flex', alignItems: 'center', flexShrink: 0, fontFamily: fonts.mono, fontSize, fontWeight: 700, padding: '7px 16px', border: line, borderRadius: radii.pill, background: bg, color: isDarkColor(bg) ? colors.white : colors.black, whiteSpace: 'nowrap' }}>{children}</span>;
}

// 页框：左上角写环节名
export function PartFrame({ part, title, subtitle, titleSize = 54, children }: {
	part: string;
	title: ReactNode;
	subtitle?: ReactNode;
	titleSize?: number;
	children: ReactNode;
}) {
	const p = partById(part);
	return <DeckFrame tag={p.tag} title={title} subtitle={subtitle} accent={p.color} titleSize={titleSize}>{children}</DeckFrame>;
}

// 一行「大白话 → 术语」
export interface Row { say: ReactNode; term: string; note?: string; dim?: boolean; hot?: boolean }

export function Rows({ items, color = colors.yellow, fontSize = 29, gap = 12, pad = 13 }: { items: Row[]; color?: string; fontSize?: number; gap?: number; pad?: number }) {
	return (
		<div style={{ display: 'grid', gap }}>
			{items.map((it, i) => (
				<motion.div key={i} initial={{ opacity: 0, x: -18 }} animate={{ opacity: it.dim ? 0.42 : 1, x: 0 }} transition={{ duration: 0.3, delay: 0.15 + i * 0.1 }}
					style={{ ...card, display: 'flex', alignItems: 'center', gap: 16, padding: `${pad}px 24px`, ...(it.hot ? { boxShadow: softShadow, borderWidth: 3 } : {}) }}>
					<span style={{ fontSize, fontWeight: 800, lineHeight: 1.35, flex: 1 }}>{it.say}</span>
					{it.note && <span style={{ fontSize: 18, fontWeight: 700, color: muted, whiteSpace: 'nowrap' }}>{it.note}</span>}
					<TermPill bg={color}>{it.term}</TermPill>
				</motion.div>
			))}
		</div>
	);
}

// 一句话收尾
export function Punch({ children, delay = 0.8, size = 31, mt = 24 }: { children: ReactNode; delay?: number; size?: number; mt?: number }) {
	return <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay }} style={{ marginTop: mt, fontSize: size, fontWeight: 900, lineHeight: 1.45 }}>{children}</motion.div>;
}

// 页脚来源（只用在引用外部资料的页面）
export function SourceLine({ children }: { children: ReactNode }) {
	return <div style={{ marginTop: 14, fontFamily: fonts.mono, fontSize: 15, color: muted, lineHeight: 1.5 }}>来源：{children}</div>;
}

// 「点一下展开」按钮（点完失焦，避免空格键翻页被按钮吃掉）
export function RevealButton({ open, label, onClick }: { open: boolean; label: string; onClick: () => void }) {
	return (
		<button
			onClick={(e) => { onClick(); e.currentTarget.blur(); }}
			style={{
				padding: '10px 24px', background: open ? colors.white : colors.yellow,
				border: line, borderRadius: radii.pill, boxShadow: open ? 'none' : `3px 3px 0 ${colors.dark}`, cursor: 'pointer',
				fontFamily: fonts.body, fontSize: 22, fontWeight: 800, color: colors.black, flexShrink: 0,
			}}
		>
			{open ? '收起' : label}
		</button>
	);
}

// 一条聊天气泡（用户 / 助手）
export function Bubble({ who, children, bg }: { who: string; children: ReactNode; bg?: string }) {
	const user = who === '家属' || who === '用户' || who === '客户';
	return (
		<div style={{ justifySelf: user ? 'end' : 'start', maxWidth: '92%', background: bg ?? (user ? colors.blue : colors.white), color: colors.black, border: line, borderRadius: radii.card, padding: '10px 18px', fontSize: 25, fontWeight: 700, lineHeight: 1.45 }}>
			<span style={{ fontFamily: fonts.mono, fontSize: 15, opacity: .7, marginRight: 8 }}>{who}</span>{children}
		</div>
	);
}

// 一道复习题：选项 + 点开答案
export interface Option { text: string; ok?: boolean; tag?: string }

export function Quiz({ n, q, options, explain, left, part = 'review', title }: { n?: number; q?: string; options: Option[]; explain: ReactNode; left: ReactNode; part?: string; title?: string }) {
	const [open, setOpen] = useState(false);
	return (
		<PartFrame part={part} title={title ?? `第 ${n} 题：${q}`} titleSize={46} subtitle="先在聊天区写下你的答案。">
			<div style={{ display: 'grid', gridTemplateColumns: '.8fr 1.2fr', gap: 26, alignItems: 'start' }}>
				<motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: 0.15 }}>{left}</motion.div>
				<div style={{ display: 'grid', gap: 12 }}>
					{options.map((o, i) => {
						const hit = open && o.ok;
						return (
							<motion.div key={o.text} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, delay: 0.25 + i * 0.1 }}
								style={{ ...card, background: hit ? colors.green : colors.white, display: 'flex', alignItems: 'center', gap: 16, padding: '13px 20px', opacity: open && o.ok === false ? 0.5 : 1 }}>
								<NumberBadge bg={hit ? colors.white : colors.yellow}>{String.fromCharCode(65 + i)}</NumberBadge>
								<span style={{ fontSize: 26, fontWeight: 800, lineHeight: 1.4, flex: 1 }}>{o.text}</span>
								{open && o.tag && <TermPill bg={colors.yellow} fontSize={18}>{o.tag}</TermPill>}
							</motion.div>
						);
					})}
					<div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginTop: 6 }}>
						<RevealButton open={open} label="看答案" onClick={() => setOpen((v) => !v)} />
						{open && <div style={{ fontSize: 24, fontWeight: 800, lineHeight: 1.5, paddingTop: 6 }}>{explain}</div>}
					</div>
				</div>
			</div>
		</PartFrame>
	);
}

// 几张并排的卡片：大白话 + 术语 + 一句例子
export interface CardItem { zh: string; term: string; d: ReactNode; color: string }

export function TermCards({ items, minHeight = 300 }: { items: CardItem[]; minHeight?: number }) {
	return (
		<div style={{ display: 'grid', gridTemplateColumns: `repeat(${items.length}, 1fr)`, gap: 20 }}>
			{items.map((it, i) => (
				<motion.div key={it.term} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.15 + i * 0.1 }}
					style={{ ...card, boxShadow: softShadow, borderTop: `12px solid ${it.color}`, padding: '24px 24px', minHeight, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 14 }}>
					<div style={{ fontSize: 38, fontWeight: 900, lineHeight: 1.25 }}>{it.zh}</div>
					<TermPill bg={it.color}>{it.term}</TermPill>
					<div style={{ fontSize: 24, fontWeight: 600, lineHeight: 1.55, color: muted, marginTop: 6 }}>{it.d}</div>
				</motion.div>
			))}
		</div>
	);
}

// 一排步骤：编号卡片 + 箭头（离线 / 在线流水线）
export interface Step { en: string; zh: ReactNode; d?: ReactNode }

export function Flow({ steps, color, minHeight = 230, zhSize = 30 }: { steps: Step[]; color: string; minHeight?: number; zhSize?: number }) {
	return (
		<div style={{ display: 'flex', alignItems: 'stretch', gap: 8 }}>
			{steps.map((s, i) => (
				<div key={s.en} style={{ display: 'contents' }}>
					{i > 0 && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2, delay: 0.1 + i * 0.12 }} style={{ alignSelf: 'center', fontFamily: fonts.heading, fontSize: 34, fontWeight: 900 }}>→</motion.div>}
					<motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.32, delay: 0.15 + i * 0.12 }}
						style={{ ...card, boxShadow: softShadow, borderTop: `12px solid ${color}`, flex: 1, minWidth: 0, minHeight, padding: '18px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
						<div style={{ fontFamily: fonts.mono, fontSize: 19, fontWeight: 700 }}>{s.en}</div>
						<div style={{ fontSize: zhSize, fontWeight: 900, lineHeight: 1.25 }}>{s.zh}</div>
						{s.d && <div style={{ fontSize: 20, fontWeight: 600, lineHeight: 1.5, color: muted }}>{s.d}</div>}
					</motion.div>
				</div>
			))}
		</div>
	);
}

// 一张对比卡：标签 + 正文（左右对照用）
export function Side({ label, labelBg, dark, children, delay = 0.15, minHeight }: { label: string; labelBg: string; dark?: boolean; children: ReactNode; delay?: number; minHeight?: number }) {
	return (
		<motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay }}
			style={{ ...card, background: dark ? colors.dark : colors.white, color: dark ? colors.white : colors.black, boxShadow: dark ? 'none' : softShadow, padding: '22px 26px', minHeight, display: 'flex', flexDirection: 'column', gap: 14 }}>
			<div><Label bg={labelBg} color={isDarkColor(labelBg) ? colors.white : colors.black}>{label}</Label></div>
			{children}
		</motion.div>
	);
}

// 一块证据（chunk）：编号 + 原文
export function Chunk({ id, children, faded }: { id: string; children: ReactNode; faded?: boolean }) {
	return (
		<div style={{ border: line, borderRadius: radii.label + 4, background: faded ? '#f3ece6' : colors.white, padding: '8px 14px', display: 'flex', gap: 12, alignItems: 'baseline', opacity: faded ? 0.75 : 1 }}>
			<span style={{ fontFamily: fonts.mono, fontSize: 16, fontWeight: 700, whiteSpace: 'nowrap' }}>{id}</span>
			<span style={{ fontSize: 21, fontWeight: 700, lineHeight: 1.45, color: colors.black }}>{children}</span>
		</div>
	);
}

// 目录：current 为空时是总目录；有值时是章节过渡页（当前部分亮，讲过的打勾，没讲的变淡）
export function Agenda({ current }: { current?: number }) {
	return (
		<div style={{ display: 'grid', gap: 8 }}>
			{sections.map((s, i) => {
				const hot = s.n === current;
				const done = current !== undefined && s.n < current;
				const later = current !== undefined && s.n > current;
				const color = partById(s.part).color;
				return (
					<motion.div key={s.n} initial={{ opacity: 0, x: -16 }} animate={{ opacity: done ? 0.5 : later ? 0.38 : 1, x: 0 }} transition={{ duration: 0.28, delay: 0.1 + i * 0.05 }}
						style={{ ...card, display: 'grid', gridTemplateColumns: '64px 200px 1fr auto', alignItems: 'center', gap: 16, padding: hot ? '11px 22px' : '6px 22px', borderLeft: `12px solid ${color}`, ...(hot ? { boxShadow: softShadow, borderWidth: 3, borderLeftWidth: 12 } : {}) }}>
						<span style={{ fontFamily: fonts.mono, fontSize: 22, fontWeight: 700 }}>{done ? '✓' : String(s.n).padStart(2, '0')}</span>
						<span style={{ fontSize: hot ? 34 : 27, fontWeight: 900 }}>{s.zh}</span>
						<span style={{ fontSize: hot ? 28 : 23, fontWeight: 800 }}>{s.q}</span>
						<span style={{ fontSize: 17, fontWeight: 700, color: muted, whiteSpace: 'nowrap' }}>{s.back ?? ''}</span>
					</motion.div>
				);
			})}
		</div>
	);
}

// 章节过渡页：标题写第几部分，下面是高亮当前部分的目录
export function SectionCover({ n }: { n: number }) {
	const s = sections.find((x) => x.n === n)!;
	return (
		<PartFrame part={s.part} title={`第 ${n} 部分 · ${s.zh}`}>
			<Agenda current={n} />
		</PartFrame>
	);
}

// —— W5 新增 ——

// 一个检索结果 / 证据块：编号 + 状态 + 原文（过期版本加删除线标签）
export function Evidence({ id, stale, gold, children }: { id: string; stale?: boolean; gold?: boolean; children: ReactNode }) {
	return (
		<div style={{ border: line, borderRadius: radii.label + 4, background: stale ? '#f3ece6' : colors.white, padding: '8px 14px', display: 'grid', gap: 4, ...(gold ? { boxShadow: `4px 4px 0 ${colors.green}` } : {}) }}>
			<div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
				<span style={{ fontFamily: fonts.mono, fontSize: 16, fontWeight: 700 }}>{id}</span>
				{stale && <span style={{ fontSize: 15, fontWeight: 800, background: colors.red, color: colors.white, borderRadius: radii.pill, padding: '1px 10px' }}>已作废</span>}
				{gold && <span style={{ fontSize: 15, fontWeight: 800, background: colors.green, borderRadius: radii.pill, padding: '1px 10px' }}>要找的证据</span>}
			</div>
			<span style={{ fontSize: 21, fontWeight: 700, lineHeight: 1.45 }}>{children}</span>
		</div>
	);
}

// 实验前后对比：一行一个指标，base → exp；good=true 变好（绿），false 变坏（红），不填为持平
export interface Delta { label: string; base: string; exp: string; good?: boolean }

export function DeltaTable({ rows, fontSize = 25 }: { rows: Delta[]; fontSize?: number }) {
	return (
		<div style={{ display: 'grid', gap: 9 }}>
			{rows.map((r, i) => {
				const bg = r.good === true ? colors.green : r.good === false ? colors.red : '#efe7df';
				return (
					<motion.div key={r.label} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.28, delay: 0.15 + i * 0.08 }}
						style={{ ...card, display: 'grid', gridTemplateColumns: '1fr 120px 40px 150px', alignItems: 'center', gap: 10, padding: '9px 20px' }}>
						<span style={{ fontSize, fontWeight: 800 }}>{r.label}</span>
						<span style={{ fontFamily: fonts.mono, fontSize: fontSize - 2, fontWeight: 700, textAlign: 'right', color: muted }}>{r.base}</span>
						<span style={{ fontFamily: fonts.heading, fontSize: fontSize, fontWeight: 900, textAlign: 'center' }}>{r.base ? '→' : ''}</span>
						<span style={{ fontFamily: fonts.mono, fontSize: fontSize - 2, fontWeight: 700, textAlign: 'center', background: bg, color: r.good === false ? colors.white : colors.black, borderRadius: radii.pill, padding: '2px 12px' }}>{r.exp}</span>
					</motion.div>
				);
			})}
		</div>
	);
}

// 修好的 / 新坏的 case
export function CaseChips({ label, ids, color }: { label: string; ids: string[]; color: string }) {
	return (
		<div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
			<span style={{ fontSize: 23, fontWeight: 900 }}>{label}</span>
			{ids.length === 0
				? <span style={{ fontFamily: fonts.mono, fontSize: 21, fontWeight: 700, color: muted }}>无</span>
				: ids.map((id) => <TermPill key={id} bg={color} fontSize={19}>{id}</TermPill>)}
		</div>
	);
}

// 页脚：数据来自哪次运行
export function RunLine({ children }: { children: ReactNode }) {
	return <div style={{ marginTop: 12, fontFamily: fonts.mono, fontSize: 15, color: muted, lineHeight: 1.5 }}>数据：{children}</div>;
}

export const DEMO_RUN = '本机实测 · FastMCP 4.1.4 · MCP Python SDK 2.3.0 · 2026-10-30';

// —— W6 新增 ——

// 三列定义表：术语 · 大白话 · 在公司里（全课只用这一套类比）
export interface TermRow { term: string; say: ReactNode; co: ReactNode }

export function TermTable({ rows, color = colors.orange, coHead = '在公司里' }: { rows: TermRow[]; color?: string; coHead?: string }) {
	return (
		<div style={{ display: 'grid', gap: 10 }}>
			<div style={{ display: 'grid', gridTemplateColumns: '230px 1fr 1fr', gap: 16, padding: '0 22px', fontSize: 18, fontWeight: 800, color: muted }}>
				<span>术语</span><span>大白话</span><span>{coHead}</span>
			</div>
			{rows.map((r, i) => (
				<motion.div key={r.term} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.28, delay: 0.15 + i * 0.1 }}
					style={{ ...card, display: 'grid', gridTemplateColumns: '230px 1fr 1fr', alignItems: 'center', gap: 16, padding: '13px 22px' }}>
					<span style={{ justifySelf: 'start' }}><TermPill bg={color} fontSize={20}>{r.term}</TermPill></span>
					<span style={{ fontSize: 23, fontWeight: 800, lineHeight: 1.45 }}>{r.say}</span>
					<span style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.45, color: muted }}>{r.co}</span>
				</motion.div>
			))}
		</div>
	);
}

// —— W11 新增 ——

// 事故单：编号 + 标题 + 经过 + 一个问题（全部虚构，发生在 W10 的退款客服中心）
export function Ticket({ n, title, lines, ask, children }: { n: number; title: string; lines: ReactNode[]; ask: ReactNode; children?: ReactNode }) {
	return (
		<div style={{ display: 'grid', gridTemplateColumns: children ? '1.15fr .85fr' : '1fr', gap: 26, alignItems: 'start' }}>
			<motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.15 }}
				style={{ ...card, borderTop: `14px solid ${colors.red}`, boxShadow: softShadow, padding: '20px 28px', display: 'grid', gap: 14 }}>
				<div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
					<span style={{ fontFamily: fonts.mono, fontSize: 24, fontWeight: 700, background: colors.red, color: colors.white, borderRadius: radii.pill, padding: '3px 16px' }}>事故单 #{n}</span>
					<span style={{ fontSize: 34, fontWeight: 900 }}>{title}</span>
					<span style={{ marginLeft: 'auto', fontSize: 15, fontWeight: 700, color: muted }}>教学示例 · 虚构</span>
				</div>
				{lines.map((l, i) => (
					<motion.div key={i} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, delay: 0.3 + i * 0.12 }}
						style={{ display: 'flex', gap: 14, fontSize: 26, fontWeight: 700, lineHeight: 1.5 }}>
						<span style={{ fontFamily: fonts.mono, fontSize: 18, color: muted, paddingTop: 6 }}>{String(i + 1).padStart(2, '0')}</span>
						<span>{l}</span>
					</motion.div>
				))}
			</motion.div>
			{children && <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, delay: 0.4 }}>{children}</motion.div>}
			<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.9 }}
				style={{ gridColumn: '1 / -1', display: 'flex', alignItems: 'center', gap: 16, fontSize: 30, fontWeight: 900 }}>
				<TermPill bg={colors.yellow}>问题</TermPill>{ask}
			</motion.div>
		</div>
	);
}

// 面试题：左边题目，右边“看要点”“追问”两个展开
export function InterviewQ({ n, title, scene, points, follow, followPoints }: {
	n: number; title: string; scene: ReactNode; points: ReactNode[]; follow: ReactNode; followPoints: ReactNode[];
}) {
	const [a, setA] = useState(false);
	const [b, setB] = useState(false);
	const list = (items: ReactNode[], color: string) => (
		<div style={{ display: 'grid', gap: 8 }}>
			{items.map((it, i) => (
				<motion.div key={i} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25, delay: i * 0.08 }}
					style={{ display: 'flex', gap: 10, fontSize: 22, fontWeight: 700, lineHeight: 1.45 }}>
					<span style={{ width: 10, height: 10, borderRadius: '50%', background: color, flexShrink: 0, marginTop: 12 }} />
					<span>{it}</span>
				</motion.div>
			))}
		</div>
	);
	return (
		<PartFrame part="review" title={`第 ${n} 题：${title}`} titleSize={46}>
			<div style={{ display: 'grid', gridTemplateColumns: '.9fr 1.1fr', gap: 26, alignItems: 'start' }}>
				<motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: 0.15 }}
					style={{ ...card, background: colors.dark, color: colors.white, padding: '22px 26px', display: 'grid', gap: 14 }}>
					<div><Label bg={colors.yellow} color={colors.black}>面试官</Label></div>
					<div style={{ fontSize: 27, fontWeight: 800, lineHeight: 1.55 }}>{scene}</div>
				</motion.div>
				<div style={{ display: 'grid', gap: 14 }}>
					<div style={{ ...card, padding: '14px 20px', display: 'grid', gap: 12 }}>
						<div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
							<RevealButton open={a} label="要点" onClick={() => setA((v) => !v)} />
						</div>
						{a && list(points, colors.green)}
					</div>
					<div style={{ ...card, padding: '14px 20px', display: 'grid', gap: 12, borderLeft: `10px solid ${colors.red}` }}>
						<div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
							<RevealButton open={b} label="追问" onClick={() => setB((v) => !v)} />
						</div>
						{b && <>
							<div style={{ fontSize: 24, fontWeight: 900, lineHeight: 1.45 }}>{follow}</div>
							{list(followPoints, colors.red)}
						</>}
					</div>
				</div>
			</div>
		</PartFrame>
	);
}

// ADLC 六道关卡总图：hot 是要高亮的关卡下标（0–5）
export const gatePicture = [
	{ zh: '立项', en: 'intake', q: '该不该做？会伤到谁？', co: '开窗口前评估', color: colors.blue },
	{ zh: '设计', en: 'design', q: '数据、供应商，谁负责？', co: '定规矩、挂名字', color: colors.orange },
	{ zh: '开发', en: 'build', q: '控制做进系统', co: 'W5–W10 学的', color: colors.purple },
	{ zh: '发布', en: 'release', q: '证据够不够？谁签字？', co: '开业验收', color: colors.red },
	{ zh: '运行', en: 'operate', q: '怎么看？怎么停？改了怎么办？', co: '质检、一键关窗口', color: colors.green },
	{ zh: '退出', en: 'retire', q: '怎么关？留什么？', co: '撤窗口、收钥匙', color: colors.dark },
];

export function GatesPicture({ hot, delay = 0.15, showCo = true }: { hot?: number[]; delay?: number; showCo?: boolean }) {
	const on = (i: number) => !hot || hot.includes(i);
	return (
		<div style={{ display: 'grid', gridTemplateColumns: gatePicture.map(() => '1fr').join(' 30px '), alignItems: 'stretch' }}>
			{gatePicture.flatMap((g, i) => [
				...(i > 0 ? [<motion.div key={`a${i}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2, delay: delay + i * 0.08 }}
					style={{ alignSelf: 'center', textAlign: 'center', fontFamily: fonts.heading, fontSize: 28, fontWeight: 900 }}>→</motion.div>] : []),
				<motion.div key={g.en} initial={{ opacity: 0, y: 14 }} animate={{ opacity: on(i) ? 1 : 0.35, y: 0 }} transition={{ duration: 0.3, delay: delay + i * 0.08 }}
					style={{ ...card, borderTop: `12px solid ${g.color}`, padding: '14px 14px', display: 'flex', flexDirection: 'column', gap: 10, minHeight: 230, ...(hot && hot.includes(i) ? { boxShadow: softShadow, borderWidth: 3, borderTopWidth: 12 } : {}) }}>
					<div style={{ fontSize: 34, fontWeight: 900 }}>{g.zh}</div>
					<span style={{ fontFamily: fonts.mono, fontSize: 15, fontWeight: 700, color: muted }}>{g.en}</span>
					<div style={{ fontSize: 21, fontWeight: 800, lineHeight: 1.4 }}>{g.q}</div>
					{showCo && <div style={{ marginTop: 'auto', fontSize: 17, fontWeight: 700, color: muted, borderTop: `1px dashed ${colors.dark}`, paddingTop: 8 }}>{g.co}</div>}
				</motion.div>,
			])}
		</div>
	);
}

// 一张小表：表头 + 行（risk register、清单类页面用）
export function Table({ head, rows, cols, fontSize = 20, hotCol }: { head: string[]; rows: ReactNode[][]; cols: string; fontSize?: number; hotCol?: number }) {
	return (
		<div style={{ display: 'grid', gap: 7 }}>
			<div style={{ display: 'grid', gridTemplateColumns: cols, gap: 12, padding: '0 18px', fontSize: 16, fontWeight: 800, color: muted }}>
				{head.map((h) => <span key={h}>{h}</span>)}
			</div>
			{rows.map((r, i) => (
				<motion.div key={i} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25, delay: 0.15 + i * 0.07 }}
					style={{ ...card, display: 'grid', gridTemplateColumns: cols, gap: 12, alignItems: 'center', padding: '8px 18px' }}>
					{r.map((c, j) => <span key={j} style={{ fontSize, fontWeight: j === 0 || j === hotCol ? 800 : 600, lineHeight: 1.4, color: j === 0 || j === hotCol ? colors.black : muted }}>{c}</span>)}
				</motion.div>
			))}
		</div>
	);
}

// 一张勾选清单
export function Checklist({ items, color = colors.green, fontSize = 25 }: { items: { t: ReactNode; d?: ReactNode }[]; color?: string; fontSize?: number }) {
	return (
		<div style={{ display: 'grid', gap: 10 }}>
			{items.map((it, i) => (
				<motion.div key={i} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.28, delay: 0.15 + i * 0.09 }}
					style={{ ...card, display: 'flex', alignItems: 'center', gap: 16, padding: '11px 20px' }}>
					<span style={{ width: 34, height: 34, borderRadius: 10, border: line, background: color, display: 'grid', placeItems: 'center', fontWeight: 900, flexShrink: 0 }}>✓</span>
					<span style={{ fontSize, fontWeight: 800, lineHeight: 1.4 }}>{it.t}</span>
					{it.d && <span style={{ marginLeft: 'auto', fontSize: fontSize - 5, fontWeight: 700, color: muted, textAlign: 'right' }}>{it.d}</span>}
				</motion.div>
			))}
		</div>
	);
}

// 代码框（浅底）：hot 是要强调的行号（从 0 开始）
export function Code({ lines, hot = [], fontSize = 20 }: { lines: string[]; hot?: number[]; fontSize?: number }) {
	return (
		<pre style={{ margin: 0, ...card, padding: '14px 18px', fontFamily: fonts.mono, fontSize, lineHeight: 1.55, whiteSpace: 'pre-wrap' }}>
			{lines.map((l, i) => <div key={i} style={{ background: hot.includes(i) ? 'rgba(255,222,89,.55)' : 'transparent', borderRadius: 6, padding: '0 6px' }}>{l || ' '}</div>)}
		</pre>
	);
}


// —— W12 新增 ——

// 面试官的六个追问方向（第 5 页讲一次，之后各段按提示级别出现）
export const directions = [
	{ k: '量化', q: '怎么衡量？线在哪？', s: '“这个数在什么数据上测的？”', color: colors.blue },
	{ k: '失败', q: '坏了会怎样？怎么兜？', s: '“如果……挂了，会怎样？”', color: colors.red },
	{ k: '追溯', q: '出了事查得到吗？', s: '“出了错，怎么找到是哪一步？”', color: colors.orange },
	{ k: '治理', q: '谁负责？能停吗？', s: '“谁签字？谁能把它停下？”', color: colors.purple },
	{ k: '成本', q: '一次多少钱？', s: '“一个月花多少，怎么算的？”', color: colors.green },
	{ k: '演进', q: '改了怎么证明没变差？', s: '“换了模型，怎么知道没变差？”', color: colors.yellow },
];

export type HintLevel = 'full' | 'names' | 'none';

// 提示条：full = 方向 + 句子开头；names = 只有方向名；none = 不给提示
export function HintBar({ level }: { level: HintLevel }) {
	if (level === 'none') {
		return <div style={{ ...card, padding: '12px 18px', fontSize: 21, fontWeight: 800, color: muted, borderStyle: 'dashed' }}>这一段不给提示，像真实面试一样。</div>;
	}
	return (
		<div style={{ display: 'grid', gridTemplateColumns: level === 'full' ? '1fr 1fr' : 'repeat(6, auto)', gap: 8, justifyContent: 'start' }}>
			{directions.map((d) => level === 'full'
				? <div key={d.k} style={{ ...card, padding: '7px 12px', display: 'flex', gap: 10, alignItems: 'center' }}>
					<TermPill bg={d.color} fontSize={16}>{d.k}</TermPill>
					<span style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.35 }}>{d.s}</span>
				</div>
				: <TermPill key={d.k} bg={d.color} fontSize={18}>{d.k}</TermPill>)}
		</div>
	);
}

// 点一下展开的一块内容
export function Reveal({ label, children, style }: { label: string; children: ReactNode; style?: CSSProperties }) {
	const [open, setOpen] = useState(false);
	return (
		<div style={{ display: 'grid', gap: 12, alignContent: 'start', ...style }}>
			<div><RevealButton open={open} label={label} onClick={() => setOpen((v) => !v)} /></div>
			{open && <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>{children}</motion.div>}
		</div>
	);
}

// 候选人的一句话（深色气泡）
export function Claim({ children, who = '候选人说' }: { children: ReactNode; who?: string }) {
	return (
		<div style={{ ...card, background: colors.dark, color: colors.white, padding: '18px 24px', display: 'grid', gap: 10 }}>
			<div><Label bg={colors.yellow} color={colors.black}>{who}</Label></div>
			<div style={{ fontSize: 27, fontWeight: 800, lineHeight: 1.5 }}>{children}</div>
		</div>
	);
}

// 追问链：三层，每层写“问什么”和“在测什么”
export interface ChainStep { q: ReactNode; tests: ReactNode }

export function ChainList({ steps, prefix = '第', suffix = '层', indent = true }: { steps: ChainStep[]; prefix?: string; suffix?: string; indent?: boolean }) {
	return (
		<div style={{ display: 'grid', gap: 10 }}>
			{steps.map((s, i) => (
				<motion.div key={i} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25, delay: i * 0.12 }}
					style={{ ...card, display: 'grid', gridTemplateColumns: '58px 1fr', gap: 12, padding: '10px 16px', marginLeft: indent ? i * 26 : 0, borderLeft: `10px solid ${colors.red}` }}>
					<span style={{ fontFamily: fonts.mono, fontSize: 18, fontWeight: 700, paddingTop: 4 }}>{prefix}{i + 1}{suffix}</span>
					<div style={{ display: 'grid', gap: 4 }}>
						<span style={{ fontSize: 23, fontWeight: 900, lineHeight: 1.4 }}>{s.q}</span>
						<span style={{ fontSize: 18, fontWeight: 700, color: muted, lineHeight: 1.4 }}>在测：{s.tests}</span>
					</div>
				</motion.div>
			))}
		</div>
	);
}

// 当面试官的一页：左边是候选人的话 + 提示，右边是任务 + 看追问链
export function ChainPage({ part, title, claim, level, steps, task = '你是面试官：写一个问题，再往下追一层。' }: {
	part: string; title: ReactNode; claim: ReactNode; level: HintLevel; steps: ChainStep[]; task?: ReactNode;
}) {
	return (
		<PartFrame part={part} title={title} titleSize={46}>
			<div style={{ display: 'grid', gridTemplateColumns: '.85fr 1.15fr', gap: 24, alignItems: 'start' }}>
				<motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, delay: 0.15 }} style={{ display: 'grid', gap: 14 }}>
					<Claim>{claim}</Claim>
					<HintBar level={level} />
				</motion.div>
				<motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, delay: 0.25 }} style={{ display: 'grid', gap: 14 }}>
					<div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 26, fontWeight: 900 }}><TermPill bg={colors.red}>面试官</TermPill>{task}</div>
					<Reveal label="看追问链"><ChainList steps={steps} /></Reveal>
				</motion.div>
			</div>
		</PartFrame>
	);
}

// 答题四步
export const answerSteps = ['结论 + 机制', '数字或门槛', '坏了怎么兜', '取舍'];

export function Answer4({ items, fontSize = 22 }: { items: ReactNode[]; fontSize?: number }) {
	const tint = [colors.blue, colors.yellow, colors.red, colors.green];
	return (
		<div style={{ display: 'grid', gap: 9 }}>
			{items.map((t, i) => (
				<motion.div key={i} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25, delay: 0.15 + i * 0.1 }}
					style={{ ...card, display: 'grid', gridTemplateColumns: '140px 1fr', gap: 12, alignItems: 'center', padding: '7px 14px' }}>
					<span><TermPill bg={tint[i]} fontSize={16}>{answerSteps[i]}</TermPill></span>
					<span style={{ fontSize, fontWeight: 700, lineHeight: 1.45 }}>{t}</span>
				</motion.div>
			))}
		</div>
	);
}

// 当候选人的一页：左弱答，右强答（四步，点开）
export function AnswerPage({ part, title, question, weak, weakWhy, strong, footer }: {
	part: string; title: ReactNode; question: ReactNode; weak: ReactNode; weakWhy: ReactNode; strong: ReactNode[]; footer?: ReactNode;
}) {
	return (
		<PartFrame part={part} title={title} titleSize={46}>
			<div style={{ display: 'grid', gap: 14 }}>
				<motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.1 }}
					style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 25, fontWeight: 900 }}><TermPill bg={colors.red}>面试官</TermPill>{question}</motion.div>
				<div style={{ display: 'grid', gridTemplateColumns: '.7fr 1.3fr', gap: 20, alignItems: 'start' }}>
					<Side label="弱回答" labelBg={colors.red} delay={0.2}>
						<div style={{ fontSize: 23, fontWeight: 800, lineHeight: 1.5 }}>{weak}</div>
						<div style={{ fontSize: 19, fontWeight: 700, color: muted, lineHeight: 1.45, borderTop: `1px dashed ${colors.dark}`, paddingTop: 10 }}>扣分在：{weakWhy}</div>
					</Side>
					<Side label="强回答 · 四步" labelBg={colors.green} delay={0.3}>
						<Reveal label="看强回答"><Answer4 items={strong} fontSize={20} /></Reveal>
					</Side>
				</div>
				{footer}
			</div>
		</PartFrame>
	);
}

// 证据清单：全课主线。done = 已经补上的项（第 36 页全部打勾）
export const evidence = [
	{ t: '架构图', d: '每一块防什么失败', seg: '第 1 段' },
	{ t: '门槛表', d: '指标 + 线，事先定好', seg: '第 1 / 3 段' },
	{ t: '按切片的 eval 报告', d: '不只看平均分', seg: '第 3 段' },
	{ t: '路由表 + router 评测', d: '每类任务交给谁，凭什么', seg: '第 2 / 3 段' },
	{ t: '故障演练记录', d: '主模型挂了，系统怎么做', seg: '第 3 段' },
	{ t: 'trace 样例', d: '一次 routing decision 留下了什么', seg: '第 3 段' },
	{ t: '风险台账 + 负责人', d: '谁签字，谁能停（W11）', seg: '第 3 段' },
];

export function EvidenceList({ done = false }: { done?: boolean }) {
	return (
		<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
			{evidence.map((e, i) => (
				<motion.div key={e.t} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, delay: 0.15 + i * 0.08 }}
					style={{ ...card, display: 'flex', alignItems: 'center', gap: 14, padding: '12px 18px', ...(i === 6 ? { gridColumn: '1 / -1' } : {}) }}>
					<span style={{ width: 38, height: 38, borderRadius: 10, border: `2px solid ${colors.dark}`, background: done ? colors.green : colors.white, display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: 22, flexShrink: 0 }}>{done ? '✓' : i + 1}</span>
					<div style={{ display: 'grid', gap: 2 }}>
						<span style={{ fontSize: 27, fontWeight: 900 }}>{e.t}</span>
						<span style={{ fontSize: 19, fontWeight: 700, color: muted }}>{e.d}</span>
					</div>
					<span style={{ marginLeft: 'auto', fontFamily: fonts.mono, fontSize: 15, fontWeight: 700, color: muted, whiteSpace: 'nowrap' }}>{e.seg}</span>
				</motion.div>
			))}
		</div>
	);
}

