import { stegaClean } from 'next-sanity'
import { Module } from '@/modules'
import type { Cta } from '@/sanity/types'
import Img from '@/ui/img'
import SanityLink, { type SanityLinkType } from '@/ui/sanity-link'

export default function ({
	bigImage,
	smallImage,
	eyebrow,
	heading,
	text,
	ctas,
	...props
}: {
	bigImage?: any
	smallImage?: any
	eyebrow?: string
	heading?: string
	text?: string
	ctas?: Cta[]
	_key?: string
	_type?: string
}) {
	return (
		<Module className="hp-rewards" {...props}>
			<div className="hp-wrap hp-rewards__grid">
				<div className="hp-rewards__big">
					<Img image={bigImage} width={900} sizes="(max-width: 767px) 100vw, 50vw" alt={stegaClean(bigImage?.alt) ?? ''} loading="lazy" />
				</div>
				<div className="hp-rewards__small">
					<Img image={smallImage} width={900} sizes="(max-width: 767px) 100vw, 50vw" alt={stegaClean(smallImage?.alt) ?? ''} loading="lazy" />
				</div>
				<div className="hp-rewards__text">
					<div>
						{eyebrow && <p className="hp-eyebrow">{eyebrow}</p>}
						<h2 className="hp-serif">{heading}</h2>
					</div>
					{text && <p className="hp-body">{text}</p>}
					{!!ctas?.length && (
						<div className="hp-btn-row">
							{ctas.map((cta, i) => (
								<SanityLink
									key={i}
									link={cta.link as SanityLinkType}
									className={`hp-btn hp-btn--lg ${i === 0 ? 'hp-btn--primary' : 'hp-btn--secondary'}`}
									{...(stegaClean(cta.link?.type) === 'external' && { target: '_blank', rel: 'noopener' })}
								/>
							))}
						</div>
					)}
				</div>
			</div>
		</Module>
	)
}
