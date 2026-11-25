import { stegaClean } from 'next-sanity'
import { cn } from '@/lib/utils'
import { themeClass } from '@/lib/theme'
import { Module } from '@/modules'
import type { Marquee } from '@/sanity/types'
import { Spark, Stars } from '@/ui/brand/headline'
import { AnchorBadge } from '@/ui/brand/wordmark'

export default function ({ items, separator, speed, reverse, tilted, theme, ...props }: Marquee) {
	if (!items?.length) return null
	const sep = stegaClean(separator)
	const Sep = () =>
		sep === 'anchor' ? (
			<AnchorBadge className="size-9" />
		) : sep === 'fish' ? (
			<Spark className="size-5 text-(--accent)" />
		) : sep === 'star' ? (
			<Stars rating={1} className="text-3xl [&_svg:not(:first-child)]:hidden" />
		) : (
			<Spark className="size-6 text-(--accent)" />
		)

	const row = (hidden?: boolean, outline?: boolean) => (
		<ul className="flex shrink-0 items-center gap-8 pr-8" aria-hidden={hidden || undefined}>
			{items.map((item, i) => (
				<li key={i} className="flex items-center gap-8">
					<span className={cn('font-display text-2xl tracking-wide whitespace-nowrap uppercase md:text-4xl', outline && 'text-transparent [-webkit-text-stroke:1px_var(--color-gold)] opacity-80')}>{stegaClean(item)}</span>
					<Sep />
				</li>
			))}
		</ul>
	)

	return (
		<Module className={cn(themeClass(theme, 'gold'), 'relative z-1 overflow-hidden', tilted && 'py-8')} {...props}>
			<div className={cn('marquee-skew space-y-3 border-y border-current/10 py-5', tilted && '-mx-4 -rotate-2')}>
				<div
					className={cn('marquee-track', stegaClean(reverse) && '[animation-direction:reverse]')}
					style={{ '--marquee-duration': `${Number(stegaClean(speed)) || 35}s` }}
				>
					{row()}
					{row(true)}
				</div>
				<div
					aria-hidden
					className={cn('marquee-track', !stegaClean(reverse) && '[animation-direction:reverse]')}
					style={{ '--marquee-duration': `${(Number(stegaClean(speed)) || 35) * 1.3}s` }}
				>
					{row(true, true)}
					{row(true, true)}
				</div>
			</div>
		</Module>
	)
}
