import { stegaClean } from 'next-sanity'
import Form from 'next/form'
import { PiMagnifyingGlassBold, PiMapPinFill } from 'react-icons/pi'
import { cn } from '@/lib/utils'
import { Module } from '@/modules'
import type { HeroBrand } from '@/sanity/types'
import { Headline } from '@/ui/brand/headline'
import Photo from '@/ui/brand/photo'
import CTAList from '@/ui/cta-list'
import FoodLayers, { type FloatingItem } from '@/ui/motion/food-layers'
import Parallax from '@/ui/motion/parallax'

export default function ({
	eyebrow,
	title,
	subtitle,
	ctas,
	showStoreSearch,
	badges,
	sticker: _sticker,
	image,
	floatingItems: _floating,
	background,
	theme: _theme,
	...props
}: HeroBrand) {
	return (
		<Module
			className={cn('relative isolate flex min-h-[min(92svh,60rem)] items-end overflow-hidden bg-navy text-white')}
			{...props}
		>
			{/* full-bleed photography */}
			<div aria-hidden={!image?.asset && !background?.asset} className="absolute inset-0 -z-10">
				<Parallax speed={-0.12} max={70} className="absolute -inset-y-20 inset-x-0">
					<Photo
						name="hero"
						image={background?.asset ? background : image}
						eager
						sizes="100vw"
						imgClassName="hero-kenburns object-[72%_60%]"
					/>
				</Parallax>
				<div className="absolute inset-0 bg-linear-to-r from-navy from-10% via-navy/70 via-45% to-transparent max-md:bg-navy/55" />
				<div className="absolute inset-0 bg-linear-to-t from-navy via-transparent to-navy/40" />
				<div className="texture-dots absolute inset-0" />
			</div>

			{/* real cut-out food floating in depth over the spread */}
			{!image?.asset && !background?.asset && <FoodLayers items={FLOATING} className="-z-[5]" />}

			<div className="section w-full pt-28 pb-14 md:pt-40 md:pb-20">
				<div className="max-w-3xl space-y-7">
					{eyebrow && (
						<p data-reveal className="eyebrow text-gold">
							{stegaClean(eyebrow)}
						</p>
					)}

					<Headline as="h1" text={title} data-reveal="blur" className="h0 [--accent:var(--color-gold)]" style={{ '--i': 1 }} />

					{subtitle && (
						<p data-reveal className="max-w-xl text-lg text-balance text-white/80 md:text-xl" style={{ '--i': 2 }}>
							{stegaClean(subtitle)}
						</p>
					)}

					<div data-reveal style={{ '--i': 3 }}>
						<CTAList ctas={ctas} className="gap-3 max-sm:*:flex-1" />
					</div>

					{showStoreSearch && (
						<Form
							action="/locations"
							data-reveal
							style={{ '--i': 4 }}
							className="flex max-w-md items-center gap-2 rounded-full bg-white/10 p-1.5 pl-5 ring-1 ring-white/25 backdrop-blur-md transition focus-within:bg-white/15 focus-within:ring-gold/70"
						>
							<PiMapPinFill className="shrink-0 text-gold" aria-hidden />
							<label htmlFor="hero-store-search" className="sr-only">
								Find a Captain Jay&apos;s by city, ZIP or street
							</label>
							<input
								id="hero-store-search"
								name="q"
								type="search"
								placeholder="Find a store: city, ZIP or street"
								className="min-w-0 flex-1 bg-transparent py-2 text-white outline-none placeholder:text-white/55"
								autoComplete="postal-code"
							/>
							<button type="submit" className="action-gold px-4 py-2.5" aria-label="Search stores">
								<PiMagnifyingGlassBold />
								<span className="max-sm:sr-only">Search</span>
							</button>
						</Form>
					)}
				</div>

				{!!badges?.length && (
					<ul
						data-reveal
						style={{ '--i': 5 }}
						className="mt-14 flex flex-wrap gap-x-10 gap-y-3 border-t border-white/15 pt-6 text-sm font-semibold tracking-wide text-white/75 uppercase"
					>
						{badges.map((b, i) => (
							<li key={i} className="inline-flex items-center gap-3">
								<span aria-hidden className="size-1.5 rounded-full bg-gold" />
								{stegaClean(b)}
							</li>
						))}
					</ul>
				)}
			</div>
		</Module>
	)
}

/** Positions are tuned to the built-in hero photo (food on the right). */
const FLOATING: FloatingItem[] = [
	{ name: 'drumstick', className: 'top-[13%] right-[6%] w-[clamp(7rem,17vw,17rem)] max-md:top-[9%] max-md:right-[-4%]', depth: 1.3, rotate: -24 },
	{ name: 'shrimp', className: 'top-[44%] left-[50%] w-[clamp(5rem,10vw,10rem)] max-md:hidden', depth: 0.8, rotate: 18 },
	{ name: 'wedge', className: 'top-[18%] left-[52%] w-[clamp(3rem,5vw,5.5rem)] max-md:hidden', depth: 0.45, rotate: 28, blur: true },
	{ name: 'wing', className: 'top-[30%] right-[30%] w-[clamp(5rem,9vw,9rem)] max-lg:hidden', depth: 0.6, rotate: 12 },
	{ name: 'lemon', className: 'right-[-3%] bottom-[-5%] w-[clamp(8rem,16vw,16rem)] max-md:hidden', depth: 1.7, rotate: -10, blur: true },
]
