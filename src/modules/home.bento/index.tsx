import { stegaClean } from 'next-sanity'
import { Module } from '@/modules'
import Dots from '@/modules/home.promo-slider/dots'
import { ArrowIcon } from '@/ui/home/icons'
import Img from '@/ui/img'
import SanityLink, { type SanityLinkType } from '@/ui/sanity-link'

type Card = { _key: string; label?: string; text?: string; image?: any; showWhole?: boolean; link?: SanityLinkType }

export default function ({
	heading,
	cards,
	...props
}: {
	heading?: string
	cards?: Card[]
	_key?: string
	_type?: string
}) {
	if (!cards?.length) return null
	const trackId = `bento-${props._key}`

	return (
		<Module className="hp-bento" {...props}>
			<div className="hp-wrap hp-bento__inner">
				{heading && <h2 className="hp-serif hp-bento__title">{heading}</h2>}
				<ul className="hp-bento__track" id={trackId}>
					{cards.map((card) => {
						const external = stegaClean(card.link?.type) === 'external' && /^https?:/.test(stegaClean(card.link?.external) ?? '')
						return (
							<li key={card._key} className="hp-bento-card">
								<SanityLink
									link={card.link}
									className="hp-bento-card__link"
									aria-label={stegaClean(card.label)}
									{...(external && { target: '_blank', rel: 'noopener' })}
								>
									<span className="sr-only">{stegaClean(card.label)}</span>
								</SanityLink>
								<div className={card.showWhole ? 'hp-bento-card__image hp-bento-card__image--whole' : 'hp-bento-card__image'}>
									<Img image={card.image} width={800} sizes="(max-width: 767px) 85vw, 33vw" alt={stegaClean(card.image?.alt) ?? ''} loading="lazy" />
								</div>
								<div className="hp-bento-card__panel">
									<div className="hp-bento-card__caption-wrap">
										<div className="hp-bento-card__caption">
											<span>{card.label}</span>
											<ArrowIcon size={24} />
										</div>
									</div>
									{card.text && (
										<div className="hp-bento-card__body">
											<p>{card.text}</p>
										</div>
									)}
								</div>
							</li>
						)
					})}
				</ul>
				<div className="hp-bento__dots">
					<Dots trackId={trackId} count={cards.length} label="Go to card" />
				</div>
			</div>
		</Module>
	)
}
