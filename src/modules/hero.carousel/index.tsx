import { stegaClean } from 'next-sanity'
import { cn } from '@/lib/utils'
import { Module } from '@/modules'
import type { Cta } from '@/sanity/types'
import CTAList from '@/ui/cta-list'
import Img, { Source } from '@/ui/img'
import OrderPills from '@/ui/order-pills'
import Carousel from './carousel'

type Slide = {
	_key: string
	heading?: string
	text?: string
	badge?: string
	ctas?: Cta[]
	image?: any
	mobileImage?: any
	videoUrl?: string | null
	tone?: 'light' | 'dark'
	layout?: 'photo' | 'studio'
}

export default function ({
	slides = [],
	showOrderPills = true,
	interval = 6,
	...props
}: {
	slides?: Slide[]
	showOrderPills?: boolean
	interval?: number
	_key?: string
	_type?: string
}) {
	if (!slides?.length) return null

	return (
		<Module className="relative" {...props}>
			<Carousel
				interval={Number(stegaClean(interval)) || 6}
				labels={slides.map((s) => stegaClean(s.heading) ?? '')}
				darkText={slides.map(
					(s) => stegaClean(s.layout) === 'studio' || stegaClean(s.tone) === 'dark',
				)}
			>
				{slides.map((slide, i) => {
					const studio = stegaClean(slide.layout) === 'studio'
					const dark = studio || stegaClean(slide.tone) === 'dark'
					const eager = i === 0

					if (studio)
						return (
							<div key={slide._key} className="relative grid h-full bg-white text-navy">
								<div className="section grid w-full items-center gap-6 pt-28 pb-28 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:pt-32 md:pb-24">
									<div className="relative aspect-[16/10] md:order-last md:aspect-auto md:h-full md:min-h-[28rem]">
										<Img
											image={slide.image}
											width={1600}
											sizes="(min-width: 768px) 55vw, 100vw"
											className="absolute inset-0 size-full object-contain"
											alt={stegaClean(slide.image?.alt) ?? ''}
											loading={eager ? 'eager' : 'lazy'}
										/>
									</div>
									<div className="max-w-xl space-y-5">
										{slide.badge && (
											<p className="bg-red inline-block rounded-full px-3 py-1 text-xs font-extrabold tracking-[0.12em] text-white uppercase">
												{slide.badge}
											</p>
										)}
										{eager ? <h1 className="h0">{slide.heading}</h1> : <h2 className="h0">{slide.heading}</h2>}
										{slide.text && <p className="lede">{slide.text}</p>}
										<CTAList ctas={slide.ctas} className="gap-3 pt-2 max-sm:*:flex-1" />
									</div>
								</div>
							</div>
						)

					return (
						<div
							key={slide._key}
							className={cn(
								'relative grid h-full items-end',
								dark ? 'text-navy' : 'on-dark text-white',
							)}
						>
							<picture className="absolute inset-0 -z-1">
								{slide.mobileImage && (
									<Source
										image={{
											...slide.mobileImage,
											loading: eager ? 'eager' : 'lazy',
										}}
										width={900}
										media="(width < 768px)"
									/>
								)}
								<Img
									image={slide.image}
									width={2400}
									sizes="100vw"
									className="size-full object-cover"
									alt={stegaClean(slide.image?.alt) ?? ''}
									loading={eager ? 'eager' : 'lazy'}
								/>
							</picture>

							{slide.videoUrl && (
								<video
									className="absolute inset-0 -z-1 size-full object-cover"
									src={slide.videoUrl}
									muted
									loop
									playsInline
									preload="none"
									aria-hidden
									data-hero-video
								/>
							)}

							<div
								className={cn(
									'pointer-events-none absolute inset-0 -z-1',
 									dark
										? 'bg-gradient-to-t from-white/55 to-transparent to-50% md:hidden'
										: 'bg-gradient-to-t from-navy-ink/85 via-navy-ink/25 to-transparent md:bg-gradient-to-r md:from-navy-ink/80 md:via-navy-ink/20',
								)}
							/>

							<div className="section w-full pt-40 pb-28 md:pt-48 md:pb-32">
								<div className="max-w-2xl space-y-5">
									{slide.badge && (
										<p className="bg-red inline-block rounded-full px-3 py-1 text-xs font-extrabold tracking-[0.12em] text-white uppercase">
											{slide.badge}
										</p>
									)}
									{eager ? (
										<h1 className="h0">{slide.heading}</h1>
									) : (
										<h2 className="h0">{slide.heading}</h2>
									)}
									{slide.text && <p className="lede">{slide.text}</p>}
									<CTAList
										ctas={slide.ctas}
										className="gap-3 pt-2 max-sm:*:flex-1"
									/>
								</div>
							</div>
						</div>
					)
				})}
			</Carousel>

			{showOrderPills && <OrderPills />}
		</Module>
	)
}
