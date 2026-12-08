import { stegaClean } from 'next-sanity'
import { Module } from '@/modules'
import type { Cta } from '@/sanity/types'
import Img from '@/ui/img'
import SanityLink, { type SanityLinkType } from '@/ui/sanity-link'

type Card = {
	_key: string
	image?: any
	heading?: string
	text?: string
	ctas?: Cta[]
}

/**
 * Catering + Shop: two open columns on the page, split by one line like You Buy We Fry.
 * Photo first, then title, text and one square button. No card frames; nothing slides.
 */
export default function ({
	slides,
	...props
}: {
	slides?: Card[]
	_key?: string
	_type?: string
}) {
	if (!slides?.length) return null

	return (
		<Module className="hp-pcards" {...props}>
			<div className="hp-wrap">
				<ul className="hp-pcards__list" role="list">
					{slides.map((card) => {
						const cta = card.ctas?.[0]
						return (
							<li key={card._key} className="hp-pcard">
								<div className="hp-pcard__copy">
									<h2 className="hp-pcard__title">{card.heading}</h2>
									{card.text && <p className="hp-pcard__text">{card.text}</p>}
									{cta?.link && (
										<SanityLink link={cta.link as SanityLinkType} className="hp-btn hp-btn--sq hp-btn--blue" />
									)}
								</div>
								<div className="hp-pcard__media">
									<Img
										image={card.image}
										width={1200}
										sizes="(max-width: 767px) 100vw, (max-width: 1440px) 46vw, 660px"
										alt={stegaClean(card.image?.alt) ?? ''}
										loading="lazy"
									/>
								</div>
							</li>
						)
					})}
				</ul>
			</div>
		</Module>
	)
}
