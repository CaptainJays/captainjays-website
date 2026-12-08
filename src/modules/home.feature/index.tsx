import { stegaClean } from 'next-sanity'
import { Module } from '@/modules'
import type { Cta } from '@/sanity/types'
import Img from '@/ui/img'
import SanityLink, { type SanityLinkType } from '@/ui/sanity-link'
import Stack from '@/ui/stack'

/**
 * Come see us: a stack of store photos (drag, tap or let it cycle), one store search
 * (a plain GET to /locations?q=, which the locator already reads) joined to its button,
 * and one link to order online.
 */
export default function ({
	photos,
	image,
	heading,
	text,
	ctas,
	...props
}: {
	photos?: any[]
	image?: any
	heading?: string
	text?: string
	ctas?: Cta[]
	_key?: string
	_type?: string
}) {
	const id = `visit-${props._key}`
	const cta = ctas?.[0]
	const shots = (photos ?? []).filter((p) => p?.asset)

	return (
		<Module className="hp-visit" aria-labelledby={`${id}-title`} {...props}>
			<div className="hp-wrap hp-visit__grid">
				{shots.length > 1 ? (
					<div className="hp-visit__stack">
						<Stack
							label="Photos from our stores"
							layout="pile"
							spread={0.7}
							depth={0.4}
							visible={4}
							radius={14}
							frame={10}
							frameColor="var(--hp-white)"
							sendToBackOnClick
							autoplay
							autoplayDelay={4500}
							pauseOnHover
							cards={shots.map((photo, i) => (
								<Img
									key={photo._key ?? i}
									image={photo}
									width={1200}
									sizes="(max-width: 767px) 90vw, 620px"
									alt={stegaClean(photo.alt) ?? ''}
									loading="lazy"
								/>
							))}
						/>
					</div>
				) : (
					image?.asset && (
						<div className="hp-visit__media">
							<Img image={image} width={1024} sizes="(max-width: 767px) 100vw, 55vw" alt={stegaClean(image?.alt) ?? ''} loading="lazy" />
						</div>
					)
				)}
				<div className="hp-visit__copy">
					<h2 className="hp-h2" id={`${id}-title`}>
						{heading}
					</h2>
					{text && <p className="hp-lead">{text}</p>}
					<form className="hp-visit__form" action="/locations" method="get" role="search">
						<label className="sr-only" htmlFor={`${id}-q`}>
							ZIP code or city
						</label>
						<div className="hp-visit__bar">
							<input
								id={`${id}-q`}
								className="hp-visit__input"
								type="search"
								name="q"
								placeholder="ZIP code or city"
								enterKeyHint="search"
								autoComplete="off"
							/>
							<button className="hp-btn hp-btn--sq" type="submit">
								Find a store
							</button>
						</div>
						{cta?.link && <SanityLink link={cta.link as SanityLinkType} className="hp-visit__link" />}
					</form>
				</div>
			</div>
		</Module>
	)
}
