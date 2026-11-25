import { stegaClean } from 'next-sanity'
import { Module } from '@/modules'
import type { Cta } from '@/sanity/types'
import Img from '@/ui/img'
import SanityLink, { type SanityLinkType } from '@/ui/sanity-link'

export default function ({
	heading,
	text,
	ctas,
	image,
	...props
}: {
	heading?: string
	text?: string
	ctas?: Cta[]
	image?: any
	_key?: string
	_type?: string
}) {
	return (
		<Module className="hp-chero" {...props}>
			<div className="hp-chero__media">
				<Img image={image} width={2400} sizes="100vw" alt={stegaClean(image?.alt) ?? ''} loading="eager" />
			</div>
			<div className="hp-chero__content">
				<h1 className="hp-chero__title">{heading}</h1>
				{text && <p className="hp-chero__text">{text}</p>}
				{!!ctas?.length && (
					<div className="hp-chero__ctas">
						{ctas.map((cta, i) => (
							<SanityLink
								key={i}
								link={cta.link as SanityLinkType}
								className={`hp-btn hp-btn--caps ${i === 0 ? 'hp-btn--primary' : 'hp-btn--ghost'}`}
							/>
						))}
					</div>
				)}
			</div>
		</Module>
	)
}
