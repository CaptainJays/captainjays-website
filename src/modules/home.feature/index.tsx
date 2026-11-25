import { stegaClean } from 'next-sanity'
import { Module } from '@/modules'
import type { Cta } from '@/sanity/types'
import Img from '@/ui/img'
import SanityLink, { type SanityLinkType } from '@/ui/sanity-link'

export default function ({
	image,
	eyebrow,
	heading,
	text,
	ctas,
	...props
}: {
	image?: any
	eyebrow?: string
	heading?: string
	text?: string
	ctas?: Cta[]
	_key?: string
	_type?: string
}) {
	const cta = ctas?.[0]

	return (
		<Module className="hp-feature" {...props}>
			<div className="hp-wrap">
				<div className="hp-feature__media">
					<Img image={image} width={1400} sizes="(max-width: 1440px) 100vw, 1312px" alt={stegaClean(image?.alt) ?? ''} />
				</div>
				<div className="hp-feature__row">
					<div className="hp-feature__text">
						{eyebrow && <p className="hp-eyebrow">{eyebrow}</p>}
						<h2 className="hp-serif">{heading}</h2>
						{text && <p className="hp-body">{text}</p>}
					</div>
					{cta?.link && <SanityLink link={cta.link as SanityLinkType} className="hp-btn hp-btn--secondary hp-btn--lg" />}
				</div>
			</div>
		</Module>
	)
}
