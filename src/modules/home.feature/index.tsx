import { stegaClean } from 'next-sanity'
import { Module } from '@/modules'
import type { Cta } from '@/sanity/types'
import Img from '@/ui/img'
import SanityLink, { type SanityLinkType } from '@/ui/sanity-link'

/**
 * Come see us: a store photo, one store search (a plain GET to /locations?q=,
 * which the locator already reads) and one link to order online.
 */
export default function ({
	image,
	heading,
	text,
	ctas,
	...props
}: {
	image?: any
	heading?: string
	text?: string
	ctas?: Cta[]
	_key?: string
	_type?: string
}) {
	const id = `visit-${props._key}`
	const cta = ctas?.[0]

	return (
		<Module className="hp-visit" aria-labelledby={`${id}-title`} {...props}>
			<div className="hp-wrap hp-visit__grid">
				<div className="hp-visit__media">
					<Img image={image} width={1000} sizes="(max-width: 767px) 100vw, 640px" alt={stegaClean(image?.alt) ?? ''} loading="lazy" />
				</div>
				<div className="hp-visit__copy">
					<h2 className="hp-h2" id={`${id}-title`}>
						{heading}
					</h2>
					{text && <p className="hp-lead">{text}</p>}
					<form className="hp-visit__form" action="/locations" method="get" role="search">
						<label className="hp-visit__label" htmlFor={`${id}-q`}>
							ZIP code, city or street
						</label>
						<div className="hp-visit__row">
							<input
								id={`${id}-q`}
								className="hp-visit__input"
								type="search"
								name="q"
								enterKeyHint="search"
								autoComplete="off"
							/>
							<button className="hp-btn hp-btn--primary hp-btn--lg" type="submit">
								Find a store
							</button>
						</div>
					</form>
					{cta?.link && <SanityLink link={cta.link as SanityLinkType} className="hp-visit__link" />}
				</div>
			</div>
		</Module>
	)
}
