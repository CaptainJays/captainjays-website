import { Module } from '@/modules'
import type { Cta } from '@/sanity/types'
import SanityLink, { type SanityLinkType } from '@/ui/sanity-link'

export default function ({
	heading,
	text,
	ctas,
	...props
}: {
	heading?: string
	text?: string
	ctas?: Cta[]
	_key?: string
	_type?: string
}) {
	return (
		<Module className="hp-band" {...props}>
			<div className="hp-wrap hp-band__inner">
				<h2 className="hp-band__title">{heading}</h2>
				{text && <p className="hp-band__text">{text}</p>}
				{!!ctas?.length && (
					<div className="hp-band__ctas">
						{ctas.map((cta, i) => (
							<SanityLink
								key={i}
								link={cta.link as SanityLinkType}
								className={`hp-btn hp-btn--caps ${i === 0 ? 'hp-btn--primary' : 'hp-btn--secondary'}`}
							/>
						))}
					</div>
				)}
			</div>
		</Module>
	)
}
