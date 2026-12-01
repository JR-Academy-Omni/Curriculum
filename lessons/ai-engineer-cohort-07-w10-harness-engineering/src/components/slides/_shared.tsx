import { useState, type CSSProperties, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { colors, fonts, radii } from '../ui';
import { DeckFrame, Label, NumberBadge } from '../deck';
import { partById } from '../../data/parts';
import { sections } from '../../data/sections';
import { blocks, rules, ruleColor } from '../../data/harness';

// 本讲座内容页共用的小零件（不是 slide，只被 S*/C*.tsx 引用）。从 W6 的 _shared 复制，文末是 W10 新增。
// 页面给学生看：一页一件事，几行「大白话 → 术语」。讲法和时间放讲师备注。
// 全课只用一个类比：客服中心。模型 = 前台客服专员，工具 = 后台自动窗口，harness = 客服中心的运营制度。

export const line = `2px solid ${colors.dark}`;
export const card: CSSProperties = { border: line, borderRadius: radii.card, background: colors.white };
export const softShadow = '5px 5px 0 rgba(255,222,89,.92)';
export const muted = '#514c48';

const isDarkColor = (c: string) => c === colors.red || c === colors.dark || c === colors.purple || c === colors.blue;

// 重点词：圆角色块
export function Mark({ children, color = colors.yellow }: { children: ReactNode; color?: string }) {
	return <span style={{ display: 'inline-block', padding: '1px 12px', borderRadius: radii.label, background: color, color: isDarkColor(color) ? colors.white : colors.black }}>{children}</span>;
}

// 英文术语胶囊
export function TermPill({ children, bg = colors.yellow, fontSize = 21 }: { children: ReactNode; bg?: string; fontSize?: number }) {
	return <span style={{ display: 'inline-flex', alignItems: 'center', flexShrink: 0, fontFamily: fonts.mono, fontSize, fontWeight: 700, padding: '6px 15px', border: line, borderRadius: radii.pill, background: bg, color: isDarkColor(bg) ? colors.white : colors.black, whiteSpace: 'nowrap' }}>{children}</span>;
}

// 页框：左上角写环节名
export function PartFrame({ part, title, subtitle, titleSize = 52, children }: {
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

export function Rows({ items, color = colors.yellow, fontSize = 27, gap = 11, pad = 12 }: { items: Row[]; color?: string; fontSize?: number; gap?: number; pad?: number }) {
	return (
		<div style={{ display: 'grid', gap }}>
			{items.map((it, i) => (
				<motion.div key={i} initial={{ opacity: 0, x: -18 }} animate={{ opacity: it.dim ? 0.42 : 1, x: 0 }} transition={{ duration: 0.3, delay: 0.15 + i * 0.09 }}
					style={{ ...card, display: 'flex', alignItems: 'center', gap: 16, padding: `${pad}px 22px`, ...(it.hot ? { boxShadow: softShadow, borderWidth: 3 } : {}) }}>
					<span style={{ fontSize, fontWeight: 800, lineHeight: 1.35, flex: 1 }}>{it.say}</span>
					{it.note && <span style={{ fontSize: 18, fontWeight: 700, color: muted, whiteSpace: 'nowrap' }}>{it.note}</span>}
					<TermPill bg={color} fontSize={19}>{it.term}</TermPill>
				</motion.div>
			))}
		</div>
	);
}

// 一句话收尾
export function Punch({ children, delay = 0.8, size = 30, mt = 22 }: { children: ReactNode; delay?: number; size?: number; mt?: number }) {
	return <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay }} style={{ marginTop: mt, fontSize: size, fontWeight: 900, lineHeight: 1.45 }}>{children}</motion.div>;
}

// 页脚来源（只用在引用外部资料的页面）
export function SourceLine({ children }: { children: ReactNode }) {
	return <div style={{ marginTop: 12, fontFamily: fonts.mono, fontSize: 15, color: muted, lineHeight: 1.5 }}>来源：{children}</div>;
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

// 一道检查题：选项 + 点开答案（ok=true 是正确选项；multi 时可多个）
export interface Option { text: ReactNode; ok?: boolean; tag?: string }

export function Quiz({ title, options, explain, left, part, leftWidth = '.8fr', optionSize = 25 }: { title: string; options: Option[]; explain: ReactNode; left: ReactNode; part: string; leftWidth?: string; optionSize?: number }) {
	const [open, setOpen] = useState(false);
	return (
		<PartFrame part={part} title={title} titleSize={44} subtitle="先在聊天区写下你的答案。">
			<div style={{ display: 'grid', gridTemplateColumns: `${leftWidth} 1.2fr`, gap: 26, alignItems: 'start' }}>
				<motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: 0.15 }}>{left}</motion.div>
				<div style={{ display: 'grid', gap: 11 }}>
					{options.map((o, i) => {
						const hit = open && o.ok;
						return (
							<motion.div key={i} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, delay: 0.25 + i * 0.09 }}
								style={{ ...card, background: hit ? colors.green : colors.white, display: 'flex', alignItems: 'center', gap: 14, padding: '11px 18px', opacity: open && !o.ok ? 0.55 : 1 }}>
								<NumberBadge bg={hit ? colors.white : colors.yellow}>{String.fromCharCode(65 + i)}</NumberBadge>
								<span style={{ fontSize: optionSize, fontWeight: 800, lineHeight: 1.4, flex: 1 }}>{o.text}</span>
								{open && o.tag && <TermPill bg={o.ok ? colors.white : colors.yellow} fontSize={17}>{o.tag}</TermPill>}
							</motion.div>
						);
					})}
					<div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginTop: 6 }}>
						<RevealButton open={open} label="看答案" onClick={() => setOpen((v) => !v)} />
						{open && <div style={{ fontSize: 23, fontWeight: 800, lineHeight: 1.5, paddingTop: 6 }}>{explain}</div>}
					</div>
				</div>
			</div>
		</PartFrame>
	);
}

// 一排步骤：编号卡片 + 箭头
export interface Step { en: string; zh: ReactNode; d?: ReactNode }

export function Flow({ steps, color, minHeight = 210, zhSize = 27, enSize = 17 }: { steps: Step[]; color: string; minHeight?: number; zhSize?: number; enSize?: number }) {
	return (
		<div style={{ display: 'flex', alignItems: 'stretch', gap: 6 }}>
			{steps.map((s, i) => (
				<div key={s.en} style={{ display: 'contents' }}>
					{i > 0 && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2, delay: 0.1 + i * 0.1 }} style={{ alignSelf: 'center', fontFamily: fonts.heading, fontSize: 30, fontWeight: 900 }}>→</motion.div>}
					<motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.32, delay: 0.15 + i * 0.1 }}
						style={{ ...card, boxShadow: softShadow, borderTop: `12px solid ${color}`, flex: 1, minWidth: 0, minHeight, padding: '16px 14px', display: 'flex', flexDirection: 'column', gap: 9 }}>
						<div style={{ fontFamily: fonts.mono, fontSize: enSize, fontWeight: 700 }}>{s.en}</div>
						<div style={{ fontSize: zhSize, fontWeight: 900, lineHeight: 1.25 }}>{s.zh}</div>
						{s.d && <div style={{ fontSize: 19, fontWeight: 600, lineHeight: 1.5, color: muted }}>{s.d}</div>}
					</motion.div>
				</div>
			))}
		</div>
	);
}

// 一张对比卡：标签 + 正文
export function Side({ label, labelBg, dark, children, delay = 0.15, minHeight, style }: { label: string; labelBg: string; dark?: boolean; children: ReactNode; delay?: number; minHeight?: number; style?: CSSProperties }) {
	return (
		<motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay }}
			style={{ ...card, background: dark ? colors.dark : colors.white, color: dark ? colors.white : colors.black, boxShadow: dark ? 'none' : softShadow, padding: '20px 24px', minHeight, display: 'flex', flexDirection: 'column', gap: 13, ...style }}>
			<div><Label bg={labelBg} color={isDarkColor(labelBg) ? colors.white : colors.black}>{label}</Label></div>
			{children}
		</motion.div>
	);
}

// 目录：current 为空时是总目录；有值时高亮当前部分
export function Agenda({ current }: { current?: number }) {
	return (
		<div style={{ display: 'grid', gap: 7 }}>
			{sections.map((s, i) => {
				const hot = s.n === current;
				const done = current !== undefined && s.n < current;
				const later = current !== undefined && s.n > current;
				const color = partById(s.part).color;
				return (
					<motion.div key={s.n} initial={{ opacity: 0, x: -16 }} animate={{ opacity: done ? 0.5 : later ? 0.38 : 1, x: 0 }} transition={{ duration: 0.28, delay: 0.1 + i * 0.05 }}
						style={{ ...card, display: 'grid', gridTemplateColumns: '58px 190px 1fr auto', alignItems: 'center', gap: 16, padding: hot ? '10px 22px' : '6px 22px', borderLeft: `12px solid ${color}`, ...(hot ? { boxShadow: softShadow, borderWidth: 3, borderLeftWidth: 12 } : {}) }}>
						<span style={{ fontFamily: fonts.mono, fontSize: 21, fontWeight: 700 }}>{done ? '✓' : String(s.n).padStart(2, '0')}</span>
						<span style={{ fontSize: hot ? 31 : 25, fontWeight: 900 }}>{s.zh}</span>
						<span style={{ fontSize: hot ? 26 : 22, fontWeight: 800 }}>{s.q}</span>
						<span style={{ fontSize: 17, fontWeight: 700, color: muted, whiteSpace: 'nowrap' }}>{s.back ?? ''}</span>
					</motion.div>
				);
			})}
		</div>
	);
}

// 三列定义表：术语 · 大白话 · 在客服中心（全课只用这一套类比）
export interface TermRow { term: string; say: ReactNode; co: ReactNode; eg?: ReactNode }

export function TermTable({ rows, color = colors.orange, head = ['术语', '大白话', '在客服中心'] }: { rows: TermRow[]; color?: string; head?: string[] }) {
	const cols = rows.some((r) => r.eg) ? '210px 1.15fr 1fr .9fr' : '210px 1fr 1fr';
	return (
		<div style={{ display: 'grid', gap: 10 }}>
			<div style={{ display: 'grid', gridTemplateColumns: cols, gap: 16, padding: '0 22px', fontSize: 18, fontWeight: 800, color: muted }}>
				{head.map((h) => <span key={h}>{h}</span>)}
			</div>
			{rows.map((r, i) => (
				<motion.div key={r.term} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.28, delay: 0.15 + i * 0.1 }}
					style={{ ...card, display: 'grid', gridTemplateColumns: cols, alignItems: 'center', gap: 16, padding: '13px 22px' }}>
					<span style={{ justifySelf: 'start' }}><TermPill bg={color} fontSize={19}>{r.term}</TermPill></span>
					<span style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.45 }}>{r.say}</span>
					<span style={{ fontSize: 21, fontWeight: 700, lineHeight: 1.45, color: muted }}>{r.co}</span>
					{r.eg !== undefined && <span style={{ fontSize: 19, fontWeight: 700, lineHeight: 1.45, color: muted, fontFamily: fonts.mono }}>{r.eg}</span>}
				</motion.div>
			))}
		</div>
	);
}

// 终端框：$ 开头是命令（黄），# 开头是注释（灰），其余是输出（白）；hot 为要强调的行号
export function Terminal({ lines, fontSize = 18, title, hot = [] }: { lines: string[]; fontSize?: number; title?: string; hot?: number[] }) {
	return (
		<div style={{ background: colors.dark, borderRadius: radii.card, padding: '14px 20px', border: line }}>
			{title && <div style={{ fontFamily: fonts.mono, fontSize: 15, color: '#9aa0b4', marginBottom: 8 }}>{title}</div>}
			<pre style={{ margin: 0, fontFamily: fonts.mono, fontSize, lineHeight: 1.5, whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}>
				{lines.map((l, i) => <div key={i} style={{ color: hot.includes(i) ? colors.dark : l.startsWith('$') ? colors.yellow : l.startsWith('#') ? '#9aa0b4' : colors.white, background: hot.includes(i) ? colors.yellow : 'transparent', borderRadius: 6, padding: '0 6px' }}>{l || ' '}</div>)}
			</pre>
		</div>
	);
}

// 代码框（浅底）：hot 是要强调的行号（从 0 开始）
export function Code({ lines, hot = [], fontSize = 19, title }: { lines: string[]; hot?: number[]; fontSize?: number; title?: string }) {
	return (
		<div style={{ ...card, padding: '12px 16px' }}>
			{title && <div style={{ fontFamily: fonts.mono, fontSize: 15, color: muted, marginBottom: 6 }}>{title}</div>}
			<pre style={{ margin: 0, fontFamily: fonts.mono, fontSize, lineHeight: 1.55, whiteSpace: 'pre-wrap' }}>
				{lines.map((l, i) => <div key={i} style={{ background: hot.includes(i) ? 'rgba(255,222,89,.6)' : 'transparent', borderRadius: 6, padding: '0 6px' }}>{l || ' '}</div>)}
			</pre>
		</div>
	);
}

// —— W10 新增 ——

// 角标：教学示例 / 示意 / W7 原文 / 真实运行
export function Badge({ children, bg = '#efe7df' }: { children: ReactNode; bg?: string }) {
	return <span style={{ display: 'inline-flex', alignItems: 'center', fontSize: 16, fontWeight: 800, background: bg, color: isDarkColor(bg) ? colors.white : colors.black, border: line, borderRadius: radii.pill, padding: '2px 12px', whiteSpace: 'nowrap' }}>{children}</span>;
}

// 不变量徽章：① ~ ⑥
export function RuleBadge({ n, size = 44, withText }: { n: string; size?: number; withText?: boolean }) {
	const r = rules.find((x) => x.n === n)!;
	return (
		<span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
			<span style={{ width: size, height: size, borderRadius: '50%', border: line, background: r.color, color: isDarkColor(r.color) ? colors.white : colors.black, display: 'inline-grid', placeItems: 'center', fontSize: size * 0.55, fontWeight: 900, flexShrink: 0 }}>{n}</span>
			{withText && <span style={{ fontSize: 24, fontWeight: 900 }}>{r.zh}</span>}
		</span>
	);
}

// Harness 总图：左边模型，右边工具，中间七个方块。hot 高亮方块；tickets 在方块上贴事故单号
export function HarnessMap({ hot, compact, tickets, delay = 0.15 }: { hot?: string[]; compact?: boolean; tickets?: Record<string, string>; delay?: number }) {
	const on = (id: string) => !hot || hot.includes(id);
	const side = (en: string, zh: string, co: string, bg: string, d: number) => (
		<motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: d }}
			style={{ ...card, background: bg, padding: compact ? '10px 8px' : '18px 14px', display: 'grid', placeItems: 'center', textAlign: 'center', gap: 6, alignSelf: 'center' }}>
			<span style={{ fontFamily: fonts.mono, fontSize: compact ? 14 : 18, fontWeight: 700 }}>{en}</span>
			<span style={{ fontSize: compact ? 17 : 25, fontWeight: 900 }}>{zh}</span>
			{!compact && <span style={{ fontSize: 18, fontWeight: 700, color: muted }}>{co}</span>}
		</motion.div>
	);
	const arrow = <span style={{ alignSelf: 'center', textAlign: 'center', fontFamily: fonts.heading, fontSize: compact ? 22 : 34, fontWeight: 900 }}>⇄</span>;
	return (
		<div style={{ display: 'grid', gridTemplateColumns: compact ? '78px 22px 1fr 22px 78px' : '170px 46px 1fr 46px 170px', alignItems: 'stretch' }}>
			{side('Model', '模型', '前台客服专员', '#f3ece6', delay)}
			{arrow}
			<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, delay: delay + 0.05 }}
				style={{ border: `3px dashed ${colors.dark}`, borderRadius: radii.panel, padding: compact ? 10 : 18, background: 'rgba(255,255,255,.55)' }}>
				<div style={{ fontFamily: fonts.mono, fontSize: compact ? 13 : 17, fontWeight: 700, marginBottom: compact ? 6 : 12 }}>HARNESS · 客服中心的运营制度</div>
				<div style={{ display: 'grid', gridTemplateColumns: compact ? '1fr 1fr' : 'repeat(4, 1fr)', gap: compact ? 6 : 12 }}>
					{blocks.map((b, i) => (
						<motion.div key={b.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: on(b.id) ? 1 : 0.32, y: 0 }} transition={{ duration: 0.28, delay: delay + 0.1 + i * 0.06 }}
							style={{ ...card, position: 'relative', padding: compact ? '6px 8px' : '12px 12px', display: 'flex', flexDirection: 'column', gap: compact ? 2 : 6, borderLeft: `${compact ? 7 : 10}px solid ${ruleColor(b.rule)}`, ...(hot && hot.includes(b.id) ? { boxShadow: softShadow, borderWidth: 3, borderLeftWidth: compact ? 7 : 10 } : {}) }}>
							<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
								<span style={{ fontFamily: fonts.mono, fontSize: compact ? 13 : 15, fontWeight: 700 }}>{b.en}</span>
								<span style={{ fontSize: compact ? 14 : 19, fontWeight: 900 }}>{b.rule}</span>
							</div>
							<span style={{ fontSize: compact ? 17 : 22, fontWeight: 900, lineHeight: 1.2 }}>{b.zh}</span>
							{!compact && <span style={{ fontSize: 17, fontWeight: 700, color: muted }}>{b.co}</span>}
							{tickets?.[b.id] && <span style={{ position: 'absolute', bottom: -12, right: -8, background: colors.red, color: colors.white, border: line, borderRadius: radii.pill, padding: '0 9px', fontSize: 15, fontWeight: 900 }}>{tickets[b.id]}</span>}
						</motion.div>
					))}
				</div>
			</motion.div>
			{arrow}
			{side('Tools', '工具', '后台自动窗口', '#f3ece6', delay + 0.1)}
		</div>
	);
}

// 部分封面 = 事故单：左边是单子，右边是这一部分守的规矩和总图位置
export interface Incident { no: string; title: ReactNode; lines: ReactNode[]; order?: string; ask: ReactNode; quote?: ReactNode }

export function IncidentCover({ n, incident, hot, rule }: { n: number; incident: Incident; hot: string[]; rule: string[] }) {
	const s = sections.find((x) => x.n === n)!;
	return (
		<PartFrame part={s.part} title={`第 ${n} 部分 · ${s.zh}`} subtitle={s.q} titleSize={50}>
			<div style={{ display: 'grid', gridTemplateColumns: '1.12fr .88fr', gap: 26, alignItems: 'start' }}>
				<motion.div initial={{ opacity: 0, rotate: -1.2, y: 14 }} animate={{ opacity: 1, rotate: -0.6, y: 0 }} transition={{ duration: 0.4, delay: 0.12 }}
					style={{ ...card, background: '#fffdf8', boxShadow: `8px 8px 0 ${colors.red}`, borderWidth: 3, padding: '20px 26px', display: 'flex', flexDirection: 'column', gap: 12 }}>
					<div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
						<span style={{ fontFamily: fonts.mono, fontSize: 19, fontWeight: 700, background: colors.red, color: colors.white, borderRadius: radii.label, padding: '4px 12px' }}>事故单 {incident.no}</span>
						{incident.order && <TermPill bg={colors.white} fontSize={17}>{incident.order}</TermPill>}
						<Badge>教学示例</Badge>
					</div>
					<div style={{ fontSize: 33, fontWeight: 900, lineHeight: 1.3 }}>{incident.title}</div>
					<div style={{ display: 'grid', gap: 8 }}>
						{incident.lines.map((l, i) => (
							<motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, delay: 0.35 + i * 0.12 }}
								style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.5, color: muted, display: 'flex', gap: 10 }}>
								<span style={{ fontFamily: fonts.mono, color: colors.red }}>›</span><span>{l}</span>
							</motion.div>
						))}
					</div>
					{incident.quote}
					<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35, delay: 0.8 }}
						style={{ marginTop: 4, padding: '12px 16px', borderRadius: radii.card, background: colors.yellow, fontSize: 24, fontWeight: 900, lineHeight: 1.4 }}>
						{incident.ask}
					</motion.div>
				</motion.div>
				<div style={{ display: 'grid', gap: 16 }}>
					<motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.3 }}
						style={{ ...card, padding: '16px 20px', display: 'grid', gap: 12, boxShadow: softShadow }}>
						<span style={{ fontSize: 18, fontWeight: 800, color: muted }}>这一部分守的规矩</span>
						{rule.map((r) => <RuleBadge key={r} n={r} withText />)}
					</motion.div>
					<div style={{ fontSize: 18, fontWeight: 800, color: muted }}>在总图上的位置</div>
					<HarnessMap hot={hot} compact delay={0.4} />
				</div>
			</div>
		</PartFrame>
	);
}

// 两列对照表：左列一类、右列一类，一行一组
export function TwoCol({ left, right, rows, leftBg = colors.blue, rightBg = colors.yellow, fontSize = 22 }: { left: string; right: string; rows: [ReactNode, ReactNode][]; leftBg?: string; rightBg?: string; fontSize?: number }) {
	return (
		<div style={{ display: 'grid', gap: 9 }}>
			<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
				<Label bg={leftBg} color={isDarkColor(leftBg) ? colors.white : colors.black}>{left}</Label>
				<Label bg={rightBg} color={isDarkColor(rightBg) ? colors.white : colors.black}>{right}</Label>
			</div>
			{rows.map(([a, b], i) => (
				<motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, delay: 0.15 + i * 0.08 }}
					style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
					<div style={{ ...card, padding: '10px 18px', fontSize, fontWeight: 800, lineHeight: 1.4 }}>{a}</div>
					<div style={{ ...card, padding: '10px 18px', fontSize, fontWeight: 800, lineHeight: 1.4, background: '#fffbe8' }}>{b}</div>
				</motion.div>
			))}
		</div>
	);
}

// 圆形编号（同 NumberBadge，便于本地使用）
export function NumberBadgeLike({ n, bg = colors.yellow }: { n: number | string; bg?: string }) {
	return <NumberBadge bg={bg}>{n}</NumberBadge>;
}
