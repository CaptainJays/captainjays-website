import { stegaClean } from 'next-sanity'
import { cn } from '@/lib/utils'
import { themeClass } from '@/lib/theme'
import { Module } from '@/modules'
import type { Marquee } from '@/sanity/types'
import { Spark, Stars } from '@/ui/brand/headline'
import { AnchorBadge } from '@/ui/brand/wordmark'
import FoodArt from '@/ui/brand/food-art'

export default function ({ items, separator, speed, reverse, tilted, theme, ...props }: Marquee) {
	if (!items?.length) return null
	const sep = stegaClean(separator)
	const Sep = () =>
		sep === 'anchor' ? (
			<AnchorBadge className="size-9" />
		) : sep === 'fish' ? (
			<FoodArt kind="fish" className="size-12" />
		) : sep === 'star' ? (
			<Stars rating={1} className="text-3xl [&_svg:not(:first-child)]:hidden" />
		) : (
			<Spark className="size-6 text-(--accent)" />
		)

	const row = (hidden?: boolean) => (
		<ul className="flex shrink-0 items-center gap-8 pr-8" aria-hidden={hidden || undefined}>
			{items.map((item, i) => (
				<li key={i} className="flex items-center gap-8">
					<span className="font-display text-3xl whitespace-nowrap uppercase md:text-5xl">{stegaClean(item)}</span>
					<Sep />
				</li>
			))}
		</ul>
	)

	return (
		<Module className={cn('relative z-1 overflow-hidden py-2', tilted && 'py-8')} {...props}>
			<div
				className={cn(
					themeClass(theme, 'gold'),
					'border-y-4 border-navy py-4 shadow-pop',
					tilted && '-mx-4 -rotate-2',
				)}
			>
				<div
					className={cn('marquee-track', stegaClean(reverse) && '[animation-direction:reverse]')}
					style={{ '--marquee-duration': `${Number(stegaClean(speed)) || 35}s` }}
				>
					{row()}
					{row(true)}
				</div>
			</div>
		</Module>
	)
}
