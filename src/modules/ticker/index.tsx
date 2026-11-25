import { stegaClean } from 'next-sanity'
import { cn } from '@/lib/utils'
import { Module } from '@/modules'
import { ArrowIcon } from '@/ui/home/icons'
import SanityLink, { type SanityLinkType } from '@/ui/sanity-link'
import TickerPause from './pause'

const TONES = {
	gold: '',
	blue: 'hp-ticker--blue',
	navy: 'hp-ticker--navy',
	red: 'hp-ticker--red',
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

	// repeat the phrases so one half of the track always fills the widest screen
	const loop = Array.from({ length: Math.max(2, Math.ceil(8 / items.length)) }, () => items).flat()

	const row = (hidden: boolean) =>
		loop.map((item, i) => (
			<li key={`${hidden ? 'b' : 'a'}-${item._key}-${i}`} aria-hidden={hidden || i >= items.length || undefined}>
				{item.link?.type ? (
					<SanityLink link={item.link} tabIndex={hidden || i >= items.length ? -1 : undefined}>
						{item.text}
					</SanityLink>
				) : (
					<span>{item.text}</span>
				)}
				<ArrowIcon />
			</li>
		))

	return (
		<Module className={cn('hp-ticker', TONES[stegaClean(tone)] ?? '')} aria-label="Announcements" {...props}>
			<div className="hp-ticker__row">
				<div className="hp-ticker__viewport">
					<ul className="hp-ticker__track">
						{row(false)}
						{row(true)}
					</ul>
				</div>
				<TickerPause />
			</div>
			<div className="hp-ticker__wave" aria-hidden="true" />
		</Module>
	)
}
