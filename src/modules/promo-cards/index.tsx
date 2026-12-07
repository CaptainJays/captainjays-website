import { stegaClean } from 'next-sanity'
import { cn } from '@/lib/utils'
import { Module } from '@/modules'
import Img from '@/ui/img'
import SanityLink, { type SanityLinkType } from '@/ui/sanity-link'

const TONES = {
	navy: 'bg-navy text-white on-dark',
	blue: 'bg-blue text-white on-dark',
	gold: 'bg-gold text-navy',
	red: 'bg-red text-white on-dark',
	cream: 'bg-transparent text-navy', // cream page + nautical backdrop
} as const

type Card = {
	_key: string
	heading?: string
	text?: string
	image?: any
	cta?: { link?: SanityLinkType; theme?: string }
	tone?: keyof typeof TONES
}

export default function ({
	heading,
	cards = [],
	...props
}: {
	heading?: string
	cards?: Card[]
	_key?: string
	_type?: string
}) {
	if (!cards?.length) return null

	return (
		<Module className="bg-mist" {...props}>
			<div className="section space-y-8">
			{heading && <h2 className="h1">{heading}</h2>}
			<ul className="grid gap-5 md:grid-cols-2">
				{cards.map((card) => (
					<li
						key={card._key}
						className={cn(
							'group/promo relative isolate flex flex-col overflow-hidden rounded-3xl',
							TONES[stegaClean(card.tone) ?? 'navy'] ?? TONES.navy,
						)}
					>
						{card.image?.asset && (
							<div className="aspect-[2/1] overflow-hidden bg-white">
								<Img
									image={card.image}
									width={1100}
									sizes="(min-width: 768px) 45vw, 92vw"
									alt={stegaClean(card.image.alt) ?? ''}
									className="size-full object-cover transition-[scale] duration-700 group-hover/promo:scale-[1.04]"
								/>
							</div>
						)}
						<div className="flex grow flex-col items-start gap-3 p-7 md:p-9">
							<h3 className="h2">{card.heading}</h3>
							{card.text && (
								<p className="max-w-[44ch] text-base leading-relaxed md:text-lg">{card.text}</p>
							)}
							{card.cta?.link && (
								<SanityLink
									link={card.cta.link}
									className={cn(
										'mt-auto after:absolute after:inset-0 after:content-[""]',
										stegaClean(card.cta.theme) || 'action',
									)}
								/>
							)}
						</div>
					</li>
				))}
			</ul>
			</div>
		</Module>
	)
}
