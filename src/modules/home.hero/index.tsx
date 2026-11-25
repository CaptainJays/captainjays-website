import { stegaClean } from 'next-sanity'
import { Module } from '@/modules'
import { urlFor } from '@/sanity/lib/image'
import type { Cta } from '@/sanity/types'
import SanityLink, { type SanityLinkType } from '@/ui/sanity-link'
import HeroPause from './pause'

export default function ({
	heading,
	text,
	ctas,
	image,
	mobileImage,
	sticker,
	...props
}: {
	heading?: string
	text?: string
	ctas?: Cta[]
	image?: any
	mobileImage?: any
	sticker?: string
	_key?: string
	_type?: string
}) {
	const cta = ctas?.[0]
	const alt = stegaClean(image?.alt) ?? ''

	const src = (img: any, w: number) =>
		urlFor(img).width(w).auto('format').quality(75).url()
	const srcSet = (img: any, widths: number[]) => widths.map((w) => `${src(img, w)} ${w}w`).join(', ')

	// art-directed <picture>: portrait crop on phones when one is set
	const desktop = image?.asset
		? { src: src(image, 1920), srcSet: srcSet(image, [828, 1200, 1600, 1920, 2400]), sizes: '100vw' }
		: null

	return (
		<Module className="hp-hero" {...props}>
			<div className="hp-hero__media" data-hero-media>
				{desktop && (
					<picture>
						{mobileImage?.asset && (
							<source media="(max-width: 767px)" srcSet={srcSet(mobileImage, [600, 900, 1200])} sizes="100vw" />
						)}
						<img {...desktop} alt={alt} width={2400} height={1260} fetchPriority="high" />
					</picture>
				)}
			</div>

			{sticker && (
				<p className="hp-hero__sticker" aria-hidden="true">
					{sticker}
				</p>
			)}

			<div className="hp-hero__content">
				<div className="hp-wrap">
					<h1 className="hp-hero__heading">
						<span>{heading}</span>
					</h1>
					{text && (
						<p className="hp-hero__sub">
							<span>{text}</span>
						</p>
					)}
					{cta?.link && (
						<SanityLink link={cta.link as SanityLinkType} className="hp-btn hp-btn--primary hp-btn--lg" />
					)}
				</div>
			</div>

			<HeroPause />
		</Module>
	)
}
