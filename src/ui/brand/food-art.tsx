import { cn } from '@/lib/utils'

/**
 * Original flat illustrations used whenever an editor hasn't uploaded a photo yet.
 * Golden "fried" tones with a navy outline so they sit well on every section theme.
 */
export type FoodKind =
	| 'fish'
	| 'chicken'
	| 'wings'
	| 'shrimp'
	| 'sides'
	| 'combo'
	| 'drink'
	| 'dessert'
	| 'seasoning'
	| 'lemon'

const O = '#0a0c3f' // outline
const F1 = '#f4b544' // fried light
const F2 = '#d98a1f' // fried dark
const S = 3.5 // stroke width

const ART: Record<FoodKind, React.ReactNode> = {
	fish: (
		<g stroke={O} strokeWidth={S} strokeLinejoin="round" strokeLinecap="round">
			<path d="M18 62c14-22 40-32 66-30 18 1 30 8 40 18l18-14c-2 12-2 24 0 36l-18-12c-10 12-24 20-42 21-28 2-52-6-64-19z" fill={F1} />
			<path d="M44 46c6 4 8 10 6 18M64 40c6 6 8 14 6 24M84 40c5 6 7 14 5 22" fill="none" stroke={F2} />
			<circle cx="34" cy="58" r="3.5" fill={O} stroke="none" />
			<path d="M26 70c4 2 8 2 12 0" fill="none" />
		</g>
	),
	chicken: (
		<g stroke={O} strokeWidth={S} strokeLinejoin="round" strokeLinecap="round">
			<path d="M96 30c22 6 32 30 18 48-10 14-30 18-44 10l-20 20c2 6-1 12-7 13-5 1-9-3-9-8-5 0-9-4-8-9 1-6 7-9 13-7l20-20c-8-14-4-34 10-42 8-5 18-7 27-5z" fill={F1} />
			<path d="M84 46c4-4 10-5 15-3M78 62c3 4 8 6 13 6M100 60c3-2 5-6 5-10" fill="none" stroke={F2} />
			<path d="M38 104c-4 0-6-3-5-6" fill="#fff" stroke={O} />
		</g>
	),
	wings: (
		<g stroke={O} strokeWidth={S} strokeLinejoin="round" strokeLinecap="round">
			{[
				'translate(4 14) rotate(-14 64 64) scale(0.72)',
				'translate(30 30) rotate(24 64 64) scale(0.7)',
			].map((t, i) => (
				<g key={i} transform={t}>
					<path d="M96 30c22 6 32 30 18 48-10 14-30 18-44 10l-20 20c2 6-1 12-7 13-5 1-9-3-9-8-5 0-9-4-8-9 1-6 7-9 13-7l20-20c-8-14-4-34 10-42 8-5 18-7 27-5z" fill={i ? F2 : F1} />
					<path d="M84 46c4-4 10-5 15-3M78 62c3 4 8 6 13 6" fill="none" stroke={i ? F1 : F2} />
				</g>
			))}
			<circle cx="40" cy="30" r="3" fill="#e4252b" stroke="none" />
			<circle cx="98" cy="96" r="3" fill="#e4252b" stroke="none" />
		</g>
	),
	shrimp: (
		<g stroke={O} strokeWidth={S} strokeLinejoin="round" strokeLinecap="round">
			<path d="M100 28c-34-8-70 12-72 44-1 18 12 32 30 34 14 1 24-8 24-18 0-8-6-14-14-14" fill={F1} />
			<path d="M100 28c8 4 12 12 10 20l-12-6" fill={F2} />
			<path d="M50 52c4 6 4 14 0 20M64 42c6 8 6 18 2 26M80 36c6 6 8 14 6 22" fill="none" stroke={F2} />
			<path d="M58 106c-6 6-14 8-22 6l6-10" fill={F2} />
		</g>
	),
	sides: (
		<g stroke={O} strokeWidth={S} strokeLinejoin="round" strokeLinecap="round">
			{[34, 46, 58, 70, 82, 94].map((x, i) => (
				<rect key={x} x={x} y={18 + (i % 3) * 6} width="9" height="52" rx="3" fill={i % 2 ? F1 : '#ffd66b'} transform={`rotate(${(i - 2.5) * 6} ${x} 70)`} />
			))}
			<path d="M26 58h76l-8 54H34z" fill="#e4252b" />
			<path d="M42 78c10 6 34 6 44 0" fill="none" stroke="#fff" />
		</g>
	),
	combo: (
		<g stroke={O} strokeWidth={S} strokeLinejoin="round" strokeLinecap="round">
			<path d="M18 52h92l-10 56H28z" fill="#1e22aa" />
			<path d="M18 52l10-14h72l10 14" fill="#4a4fe0" />
			<path d="M34 52c4-16 22-24 34-16 10-12 30-6 30 12" fill={F1} />
			<path d="M40 74h48M46 88h36" fill="none" stroke="#ffc72c" />
		</g>
	),
	drink: (
		<g stroke={O} strokeWidth={S} strokeLinejoin="round" strokeLinecap="round">
			<path d="M72 8l-6 22" fill="none" />
			<path d="M36 30h56l-8 82H44z" fill="#e4252b" />
			<path d="M32 30h64" fill="none" />
			<path d="M40 58h48l-2 22H42z" fill="#fff" />
			<path d="M56 66l4 8 8-12" fill="none" stroke="#1e22aa" />
		</g>
	),
	dessert: (
		<g stroke={O} strokeWidth={S} strokeLinejoin="round" strokeLinecap="round">
			<path d="M24 70h80l-10 40H34z" fill="#1e22aa" />
			<path d="M24 70c0-24 18-42 40-42s40 18 40 42" fill="#ffd66b" />
			<path d="M40 56c6 4 12 4 18 0M70 50c6 4 12 4 18 0" fill="none" stroke={F2} />
			<circle cx="64" cy="24" r="7" fill="#e4252b" />
		</g>
	),
	seasoning: (
		<g stroke={O} strokeWidth={S} strokeLinejoin="round" strokeLinecap="round">
			<rect x="38" y="34" width="52" height="78" rx="10" fill="#ffc72c" />
			<path d="M42 34v-14h44v14" fill="#1e22aa" />
			<circle cx="56" cy="26" r="2" fill="#fff" stroke="none" />
			<circle cx="64" cy="26" r="2" fill="#fff" stroke="none" />
			<circle cx="72" cy="26" r="2" fill="#fff" stroke="none" />
			<rect x="44" y="58" width="40" height="28" rx="4" fill="#fff" />
			<path d="M52 72h24" fill="none" stroke="#1e22aa" />
		</g>
	),
	lemon: (
		<g stroke={O} strokeWidth={S} strokeLinejoin="round" strokeLinecap="round">
			<circle cx="64" cy="64" r="44" fill="#ffe066" />
			<circle cx="64" cy="64" r="34" fill="#fff5bf" />
			{[0, 45, 90, 135].map((a) => (
				<path key={a} d="M64 30v68" transform={`rotate(${a} 64 64)`} fill="none" stroke="#ffc72c" />
			))}
		</g>
	),
}

export default function FoodArt({
	kind = 'chicken',
	className,
	title,
}: {
	kind?: FoodKind | string | null
	className?: string
	title?: string
}) {
	const k = (kind && kind in ART ? kind : 'chicken') as FoodKind
	return (
		<svg
			viewBox="0 0 128 128"
			className={cn('drop-shadow-[0_14px_18px_rgb(10_12_63/0.28)]', className)}
			role={title ? 'img' : undefined}
			aria-hidden={title ? undefined : true}
			aria-label={title}
		>
			{ART[k]}
		</svg>
	)
}

/** Guess an illustration from a dish or category name. */
export function guessFoodKind(name?: string | null): FoodKind {
	const n = (name ?? '').toLowerCase()
	if (/shrimp|prawn|scallop|crab|lobster|oyster/.test(n)) return 'shrimp'
	if (/wing/.test(n)) return 'wings'
	if (/fish|whiting|perch|catfish|tilapia|cod|salmon|seafood|walleye|smelt/.test(n)) return 'fish'
	if (/fries|side|mac|okra|slaw|bread|corn|rice|bean/.test(n)) return 'sides'
	if (/combo|meal|family|box|dinner|platter|bucket/.test(n)) return 'combo'
	if (/drink|lemonade|soda|tea|juice/.test(n)) return 'drink'
	if (/cake|cobbler|pie|dessert|pudding|sweet/.test(n)) return 'dessert'
	if (/season|spice|sauce|mix|rub/.test(n)) return 'seasoning'
	if (/lemon/.test(n) && !/chicken/.test(n)) return 'lemon'
	return 'chicken'
}
