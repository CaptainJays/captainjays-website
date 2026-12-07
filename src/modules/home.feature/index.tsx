import { stegaClean } from 'next-sanity'
import { cn } from '@/lib/utils'
import { Module } from '@/modules'
import type { Cta } from '@/sanity/types'
import Img from '@/ui/img'
import SanityLink, { type SanityLinkType } from '@/ui/sanity-link'

export default function ({
	image,
	secondImage,
	eyebrow,
	heading,
	text,
	ctas,
	...props
}: {
	image?: any
	secondImage?: any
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
				{secondImage?.asset ? (
					<div
						// a portrait first photo keeps its own shape; two landscape photos split the row evenly
						className={cn(
							'hp-feature__media hp-feature__media--pair',
							(image?.asset?.metadata?.dimensions?.aspectRatio ?? 0.75) >= 1 && 'hp-feature__media--even',
						)}
						style={{ '--ar': `${image?.asset?.metadata?.dimensions?.aspectRatio ?? 0.75}` } as React.CSSProperties}
					>
						<div>
							<Img image={image} width={1000} sizes="(max-width: 767px) 100vw, 650px" alt={stegaClean(image?.alt) ?? ''} />
						</div>
						<div>
							<Img image={secondImage} width={1200} sizes="(max-width: 767px) 100vw, 900px" alt={stegaClean(secondImage?.alt) ?? ''} />
						</div>
					</div>
				) : (
					<div className="hp-feature__media">
						<Img image={image} width={1400} sizes="(max-width: 1440px) 100vw, 1312px" alt={stegaClean(image?.alt) ?? ''} />
					</div>
				)}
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
