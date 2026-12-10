import { stegaClean } from 'next-sanity'
import { Module } from '@/modules'
import { urlFor } from '@/sanity/lib/image'
import type { Cta } from '@/sanity/types'
import SanityLink, { type SanityLinkType } from '@/ui/sanity-link'
import FilmMux from './film-mux'
import LoopMux from './loop-mux'
import HeroSlides from './slides'

type Graphic = { _key: string; image?: any; background?: string; heading?: string; seconds?: number; mux?: { playbackId?: string } | null; ctas?: Cta[]; video?: { url?: string; mimeType?: string } | null }

export default function ({
	heading,
	text,
	ctas,
	image,
	mobileImage,
	video,
	mux,
	graphics,
	sticker,
	...props
}: {
	heading?: string
	text?: string
	ctas?: Cta[]
	image?: any
	mobileImage?: any
	video?: { url?: string; mimeType?: string } | null
	mux?: { playbackId?: string } | null
	graphics?: Graphic[]
	sticker?: string
	_key?: string
	_type?: string
}) {
	const cta = ctas?.[0]
	const alt = stegaClean(image?.alt) ?? ''

	const src = (img: any, w: number) => urlFor(img).width(w).auto('format').quality(75).url()
	const srcSet = (img: any, widths: number[]) => widths.map((w) => `${src(img, w)} ${w}w`).join(', ')

	// art-directed <picture>: portrait crop on phones when one is set
	const desktop = image?.asset
		? { src: src(image, 1920), srcSet: srcSet(image, [828, 1200, 1600, 1920, 2400]), sizes: '100vw' }
		: null

	// the main slide's loop: Mux when set (off the Sanity bandwidth quota), else the Sanity file
	const loopMux = stegaClean(mux?.playbackId)

	const slides = (graphics ?? []).filter((g) => g.image?.asset)
	const count = 1 + slides.length

	return (
		<Module className="hp-hero" data-hero-media {...props}>
			<div className="hp-hero__slide is-active" data-has-video={loopMux || video?.url ? '' : undefined}>
				<div className="hp-hero__media">
					{desktop && (
						<picture>
							{mobileImage?.asset && (
								<source media="(max-width: 767px)" srcSet={srcSet(mobileImage, [600, 900, 1200])} sizes="100vw" />
							)}
							<img {...desktop} alt={alt} width={2400} height={1260} fetchPriority="high" />
						</picture>
					)}
					{loopMux ? (
						<LoopMux playbackId={loopMux} poster={desktop?.src} />
					) : video?.url && (
						<video
							className="hp-hero__video"
							autoPlay
							muted
							loop
							playsInline
							preload="auto"
							poster={desktop?.src}
							aria-hidden="true"
							tabIndex={-1}
						>
							<source src={video.url} type={stegaClean(video.mimeType) || 'video/mp4'} />
						</video>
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
			</div>

			{slides.map((g) => {
				const gCta = g.ctas?.[0] ?? cta
				// video slide: the film fills the slide like the main photo, plays from the start each time, then the slide moves on
				const muxId = stegaClean(g.mux?.playbackId)
				if (muxId || g.video?.url)
					return (
						<div key={g._key} className="hp-hero__slide hp-hero__slide--film" data-film="" data-seconds={g.seconds || undefined} aria-hidden="true" inert>
							<div className="hp-hero__media">
								<img
									src={src(g.image, 1920)}
									srcSet={srcSet(g.image, [828, 1200, 1600, 1920])}
									sizes="100vw"
									alt=""
									width={1920}
									height={1080}
									loading="lazy"
									decoding="async"
								/>
								{muxId ? (
									<FilmMux playbackId={muxId} />
								) : (
									<video className="hp-hero__film" muted playsInline preload="none" aria-hidden="true" tabIndex={-1}>
										<source src={g.video!.url} type={stegaClean(g.video!.mimeType) || 'video/mp4'} />
									</video>
								)}
							</div>
							{(g.heading || gCta?.link) && (
								<div className="hp-hero__content">
									<div className="hp-wrap">
										{g.heading && (
											<p className="hp-hero__heading">
												<span>{g.heading}</span>
											</p>
										)}
										{gCta?.link && (
											<SanityLink link={gCta.link as SanityLinkType} className="hp-btn hp-btn--primary hp-btn--lg" />
										)}
									</div>
								</div>
							)}
						</div>
					)
				const bg = stegaClean(g.background)
				const dims = g.image.asset?.metadata?.dimensions
				// wide banners (e.g. 2400x1260) show about 1100px across on desktop, square art about 600px
				const wide = (dims?.width ?? 1) / (dims?.height ?? 1) > 1.3
				return (
					<div
						key={g._key}
						className="hp-hero__slide hp-hero__slide--graphic"
						style={{ '--slide-bg': /^#[0-9a-f]{6}$/i.test(bg ?? '') ? bg : '#ffffff' } as React.CSSProperties}
						aria-hidden="true"
						inert
					>
						<img
							className="hp-hero__graphic"
							src={src(g.image, 1200)}
							srcSet={srcSet(g.image, [600, 900, 1200, 1600, 2400])}
							sizes={wide ? '(max-width: 767px) 92vw, 1200px' : '(max-width: 767px) 92vw, 760px'}
							alt={stegaClean(g.image?.alt) ?? ''}
							width={dims?.width ?? 1000}
							height={dims?.height ?? 1000}
							loading="lazy"
							decoding="async"
						/>
						{gCta?.link && (
							<div className="hp-hero__content">
								<div className="hp-wrap">
									<SanityLink link={gCta.link as SanityLinkType} className="hp-btn hp-btn--primary hp-btn--lg" />
								</div>
							</div>
						)}
					</div>
				)
			})}

			{count > 1 && <HeroSlides count={count} />}
		</Module>
	)
}
