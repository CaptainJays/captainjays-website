import { stegaClean } from 'next-sanity'
import Form from 'next/form'
import { PiMagnifyingGlassBold, PiMapPinFill } from 'react-icons/pi'
import { cn } from '@/lib/utils'
import { themeClass } from '@/lib/theme'
import { Module } from '@/modules'
import type { HeroBrand } from '@/sanity/types'
import FoodArt from '@/ui/brand/food-art'
import { Headline, Spark } from '@/ui/brand/headline'
import CTAList from '@/ui/cta-list'
import Img from '@/ui/img'
import Parallax from '@/ui/motion/parallax'
import Tilt from '@/ui/motion/tilt'

export default function ({
	eyebrow,
	title,
	subtitle,
	ctas,
	showStoreSearch,
	badges,
	sticker,
	image,
	floatingItems,
	background,
	theme,
	...props
}: HeroBrand) {
	const stickerText = stegaClean(sticker)

	return (
		<Module
			className={cn(themeClass(theme, 'blue'), 'wave-bottom relative isolate overflow-hidden pb-10')}
			{...props}
		>
			{/* background layers */}
			<div aria-hidden className="absolute inset-0 -z-10">
				{background?.asset ? (
					<>
						<Img image={background} width={1920} className="size-full object-cover" alt="" loading="eager" />
						<div className="absolute inset-0 bg-linear-to-r from-navy via-navy/85 to-brand/40" />
					</>
				) : (
					<>
						<div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_75%_45%,color-mix(in_oklab,var(--color-brand-400)_70%,transparent),transparent_70%)]" />
						<div className="texture-dots absolute inset-0 opacity-40" />
						<div className="absolute -right-40 -bottom-40 size-[36rem] rounded-full border-[3px] border-dashed border-white/10 animate-spin-slow" />
					</>
				)}
			</div>

			<div className="section grid items-center gap-12 pt-10 md:pt-16 lg:grid-cols-[1.1fr_1fr]">
				<div className="space-y-7">
					{eyebrow && (
						<p data-reveal className="technical inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm ring-1 ring-white/20 backdrop-blur">
							<Spark className="size-3.5 text-gold" />
							{stegaClean(eyebrow)}
						</p>
					)}

					<Headline as="h1" text={title} data-reveal="blur" className="h0 drop-shadow-[0_6px_0_rgb(0_0_0/0.15)]" style={{ '--i': 1 }} />

					{subtitle && (
						<p data-reveal className="max-w-xl text-lg text-balance opacity-90 md:text-xl" style={{ '--i': 2 }}>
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
							className="flex max-w-md items-center gap-2 rounded-full bg-white p-1.5 pl-5 text-ink shadow-pop focus-within:ring-4 focus-within:ring-gold/50"
						>
							<PiMapPinFill className="shrink-0 text-flame" aria-hidden />
							<label htmlFor="hero-store-search" className="sr-only">
								Find a Captain Jay&apos;s by city, ZIP or street
							</label>
							<input
								id="hero-store-search"
								name="q"
								type="search"
								placeholder="City, ZIP or street…"
								className="min-w-0 flex-1 bg-transparent py-2 outline-none placeholder:text-ink/45"
								autoComplete="postal-code"
							/>
							<button type="submit" className="action-navy px-4 py-2.5" aria-label="Search stores">
								<PiMagnifyingGlassBold />
								<span className="max-sm:sr-only">Find store</span>
							</button>
						</Form>
					)}

					{!!badges?.length && (
						<ul data-reveal style={{ '--i': 5 }} className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold">
							{badges.map((b, i) => (
								<li key={i} className="inline-flex items-center gap-2">
									<Spark className="size-3 text-gold" />
									{stegaClean(b)}
								</li>
							))}
						</ul>
					)}
				</div>

				{/* hero visual */}
				<div className="relative mx-auto aspect-square w-full max-w-[34rem]" data-reveal="zoom" style={{ '--i': 2 }}>
					<div aria-hidden className="absolute inset-[8%] rounded-full bg-gold shadow-[0_0_0_18px_rgb(255_199_44/0.18),0_0_0_40px_rgb(255_199_44/0.08)]" />
					<div aria-hidden className="absolute inset-[8%] rounded-full bg-[conic-gradient(from_0deg,transparent_0_10deg,rgb(255_255_255/0.35)_10deg_20deg,transparent_20deg_40deg)] animate-spin-slow" />

					<Tilt max={14} className="absolute inset-0 grid place-items-center">
						<Parallax speed={0.06} className="tilt-pop w-[78%]">
							{image?.asset ? (
								<Img
									image={image}
									width={720}
									alt={stegaClean(image.alt) ?? ''}
									loading="eager"
									className="h-auto w-full animate-float drop-shadow-[0_30px_30px_rgb(0_0_0/0.35)]"
								/>
							) : (
								<FoodArt kind="chicken" className="h-auto w-full animate-float" title="Golden fried chicken" />
							)}
						</Parallax>
					</Tilt>

					{/* floating extras */}
					{floatingItems?.length
						? floatingItems.slice(0, 4).map((item, i) => (
								<div
									key={item._key}
									className={cn('absolute w-[22%] animate-float', FLOAT_POS[i])}
									style={{ animationDelay: `${i * -1.3}s`, '--float-rotate': `${(i % 2 ? 1 : -1) * 12}deg` }}
								>
									<Img image={item} width={240} alt={stegaClean(item.alt) ?? ''} className="h-auto w-full" />
								</div>
							))
						: (['shrimp', 'lemon', 'fish'] as const).map((kind, i) => (
								<div
									key={kind}
									aria-hidden
									className={cn('absolute w-[24%] animate-float', FLOAT_POS[i])}
									style={{ animationDelay: `${i * -1.7}s`, '--float-rotate': `${(i % 2 ? 1 : -1) * 14}deg` }}
								>
									<FoodArt kind={kind} className="h-auto w-full" />
								</div>
							))}

					{stickerText && <Sticker text={stickerText} className="absolute -top-2 -left-2 w-[30%] md:-left-6" />}
				</div>
			</div>
		</Module>
	)
}

const FLOAT_POS = ['top-[6%] right-[2%]', 'bottom-[10%] -left-[2%]', 'right-[4%] bottom-[2%]', 'top-[40%] -left-[6%]']

export function Sticker({ text, className }: { text: string; className?: string }) {
	const id = `sticker-${text.replace(/[^a-z0-9]/gi, '').slice(0, 24)}`
	return (
		<div className={cn('aspect-square', className)} aria-hidden>
			<svg viewBox="0 0 200 200" className="size-full animate-spin-slow drop-shadow-xl">
				<defs>
					<path id={id} d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
				</defs>
				<circle cx="100" cy="100" r="98" fill="#e4252b" />
				<circle cx="100" cy="100" r="88" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="4 5" />
				<text fill="#fff" fontSize="21" fontWeight="800" letterSpacing="3" style={{ fontFamily: 'var(--font-body)' }}>
					<textPath href={`#${id}`} textLength={448} lengthAdjust="spacingAndGlyphs">
						{text.toUpperCase()}
					</textPath>
				</text>
				<g transform="translate(100 100) scale(1.1)" fill="none" stroke="#ffc72c" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
					<circle cx="0" cy="-17" r="5" />
					<path d="M0-12v32M-12-4h24M-19 6c2 9 9 14 19 14s17-5 19-14" />
				</g>
			</svg>
		</div>
	)
}
