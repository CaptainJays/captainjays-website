import { stegaClean } from 'next-sanity'
import { Fragment } from 'react'
import { cn } from '@/lib/utils'

/**
 * Renders a headline where *starred words* are highlighted in the section accent color.
 * Line breaks (\n) are preserved.
 */
export function Headline({
	text,
	as: As = 'h2',
	className,
	...props
}: { text?: string | null; as?: React.ElementType } & React.HTMLAttributes<HTMLElement>) {
	if (!text) return null
	const clean = stegaClean(text)
	const lines = clean.split('\n')
	const n = { i: 0 }
	return (
		<As className={cn('headline-accent split-words', className)} {...props}>
			{lines.map((line, li) => (
				<Fragment key={li}>
					{li > 0 && <br />}
					{line.split(/(\*[^*]+\*)/g).map((part, i) =>
						part.startsWith('*') && part.endsWith('*') ? (
							<em key={i}>{words(part.slice(1, -1), n)}</em>
						) : (
							<Fragment key={i}>{words(part, n)}</Fragment>
						),
					)}
				</Fragment>
			))}
		</As>
	)
}

/** Each word sits in a mask so it can slide up on reveal (staggered via --w). */
function words(text: string, n: { i: number }) {
	return text.split(/(\s+)/).map((chunk, i) =>
		!chunk ? null : /^\s+$/.test(chunk) ? (
			' '
		) : (
			<span key={i} className="word">
				<span style={{ '--w': n.i++ } as React.CSSProperties}>{marks(chunk)}</span>
			</span>
		),
	)
}

/** Keep ® / ™ small and raised so they don't shout in display type. */
function marks(text: string) {
	if (!/[®™]/.test(text)) return text
	return text.split(/([®™])/g).map((p, i) =>
		p === '®' || p === '™' ? (
			<sup key={i} className="ml-0.5 align-super text-[0.3em]">
				{p}
			</sup>
		) : (
			p
		),
	)
}

export const plain = (text?: string | null) => stegaClean(text ?? '').replace(/\*/g, '')

export function SectionHeader({
	eyebrow,
	title,
	intro,
	align = 'center',
	as = 'h2',
	className,
	children,
}: {
	eyebrow?: string | null
	title?: string | null
	intro?: string | null
	align?: 'center' | 'left'
	as?: React.ElementType
	className?: string
	children?: React.ReactNode
}) {
	if (!eyebrow && !title && !intro && !children) return null
	return (
		<header
			className={cn(
				'space-y-4',
				align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl',
				className,
			)}
		>
			{eyebrow && (
				<p data-reveal className="eyebrow text-(--accent)">
					{stegaClean(eyebrow)}
				</p>
			)}
			<Headline data-reveal as={as} text={title} className="h2" style={{ '--i': 1 }} />
			{intro && (
				<p data-reveal className="text-lg text-balance opacity-80 md:text-xl" style={{ '--i': 2 }}>
					{stegaClean(intro)}
				</p>
			)}
			{children}
		</header>
	)
}

export function Spark({ className }: { className?: string }) {
	return (
		<svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
			<path d="M12 0c.6 5.6 2.9 9.6 12 12-9.1 2.4-11.4 6.4-12 12-.6-5.6-2.9-9.6-12-12C9.1 9.6 11.4 5.6 12 0z" />
		</svg>
	)
}

export function Stars({ rating = 5, className }: { rating?: number | null; className?: string }) {
	const r = Math.max(0, Math.min(5, Number(stegaClean(rating)) || 0))
	return (
		<span className={cn('inline-flex gap-0.5 text-gold', className)} role="img" aria-label={`${r} out of 5 stars`}>
			{[0, 1, 2, 3, 4].map((i) => (
				<svg key={i} viewBox="0 0 20 20" className={cn('size-[1.1em]', i >= Math.round(r) && 'opacity-25')} fill="currentColor" aria-hidden>
					<path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 14.9l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8z" />
				</svg>
			))}
		</span>
	)
}
