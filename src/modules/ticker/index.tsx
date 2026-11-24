import { stegaClean } from 'next-sanity'
import { cn } from '@/lib/utils'
import { Module } from '@/modules'
import SanityLink, { type SanityLinkType } from '@/ui/sanity-link'
import css from './ticker.module.css'

const TONES = {
	gold: 'bg-gold text-navy',
	blue: 'bg-blue text-white on-dark',
	navy: 'bg-navy text-white on-dark',
	red: 'bg-red text-white on-dark',
} as const

export default function ({
	items = [],
	tone = 'gold',
	...props
}: {
	items?: { _key: string; text?: string; link?: SanityLinkType }[]
	tone?: keyof typeof TONES
	_key?: string
	_type?: string
}) {
	if (!items?.length) return null

	const row = (hidden?: boolean) => (
		<ul className={css.row} aria-hidden={hidden || undefined}>
			{items.map((item) => (
				<li key={item._key} className="flex items-center gap-8">
					{item.link?.type ? (
						<SanityLink
							link={item.link}
							className="text-current hover:underline"
							tabIndex={hidden ? -1 : undefined}
						>
							{item.text}
						</SanityLink>
					) : (
						<span>{item.text}</span>
					)}
					<svg viewBox="0 0 10 10" className="size-2.5 shrink-0" aria-hidden>
						<path d="M5 0 6.4 3.6 10 5 6.4 6.4 5 10 3.6 6.4 0 5 3.6 3.6Z" fill="currentColor" />
					</svg>
				</li>
			))}
		</ul>
	)

	return (
		<Module
			className={cn(css.root, TONES[stegaClean(tone)] ?? TONES.gold)}
			{...props}
		>
			<div className={css.track}>
				{row()}
				{row(true)}
			</div>
		</Module>
	)
}
