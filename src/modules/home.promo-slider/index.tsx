import { stegaClean } from 'next-sanity'
import { cn } from '@/lib/utils'
import { Module } from '@/modules'
import type { Cta } from '@/sanity/types'
import Img from '@/ui/img'
import SanityLink, { type SanityLinkType } from '@/ui/sanity-link'
import Track from './track'

type Slide = {
	_key: string
	image?: any
	studio?: boolean
	eyebrow?: string
	heading?: string
	text?: string
	ctas?: Cta[]
	tone?: string
}

export default function ({
	slides,
	...props
}: {
	slides?: Slide[]
	_key?: string
	_type?: string
}) {
	if (!slides?.length) return null

	return (
		<Module className="hp-promo" {...props}>
			<Track label="Promotions">
				{slides.map((slide) => {
					const cta = slide.ctas?.[0]
					const tone = stegaClean(slide.tone) || 'gold'
					const onDark = tone === 'blue' || tone === 'red'
					return (
						<div key={slide._key} className="hp-promo__slide" data-tone={tone}>
							<div className={cn('hp-promo__media', slide.studio && 'hp-promo__media--studio')}>
								<Img
									image={slide.image}
									width={1000}
									sizes="(max-width: 767px) 85vw, 40vw"
									alt={stegaClean(slide.image?.alt) ?? ''}
									draggable={false}
								/>
							</div>
							<div className="hp-promo__copy">
								{slide.eyebrow && <p className="hp-promo__eyebrow">{slide.eyebrow}</p>}
								<h2 className="hp-serif">{slide.heading}</h2>
								{slide.text && <p className="hp-body">{slide.text}</p>}
								{cta?.link && (
									<SanityLink
										link={cta.link as SanityLinkType}
										className={cn(
											'hp-btn hp-btn--lg',
											onDark || tone === 'gold' ? 'hp-btn--secondary' : 'hp-btn--primary',
										)}
										draggable={false}
									/>
								)}
							</div>
						</div>
					)
				})}
			</Track>
		</Module>
	)
}
