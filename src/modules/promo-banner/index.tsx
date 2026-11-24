import { stegaClean } from 'next-sanity'
import { cn } from '@/lib/utils'
import { themeClass } from '@/lib/theme'
import { Module } from '@/modules'
import { Sticker } from '@/modules/hero.brand'
import FoodArt from '@/ui/brand/food-art'
import { Headline, Spark } from '@/ui/brand/headline'
import CTAList from '@/ui/cta-list'
import Img from '@/ui/img'
import Parallax from '@/ui/motion/parallax'
import Tilt from '@/ui/motion/tilt'

export default function ({
	eyebrow,
	title,
	text,
	ctas,
	stats,
	image,
	illustration,
	layout: l,
	sticker,
	theme,
	...props
}: {
	eyebrow?: string | null
	title?: string | null
	text?: string | null
	ctas?: any[] | null
	stats?: { _key: string; value?: string | null; label?: string | null }[] | null
	image?: any
	illustration?: string | null
	layout?: string | null
	sticker?: string | null
	theme?: string | null
} & Record<string, any>) {
	const layout = stegaClean(l) ?? 'right'
	const full = layout === 'full' && image?.asset

	const copy = (
		<div className="relative space-y-6">
			{eyebrow && (
				<p data-reveal className="technical inline-flex items-center gap-2 text-sm text-(--accent)">
					<Spark className="size-4" />
					{stegaClean(eyebrow)}
				</p>
			)}
			<Headline as={props.isFirst ? 'h1' : 'h2'} text={title} data-reveal className="h1" style={{ '--i': 1 }} />
			{text && (
				<p data-reveal className="max-w-xl text-lg opacity-90" style={{ '--i': 2 }}>
					{stegaClean(text)}
				</p>
			)}
			{!!stats?.length && (
				<dl data-reveal style={{ '--i': 3 }} className="flex flex-wrap gap-x-10 gap-y-4">
					{stats.map((s) => (
						<div key={s._key}>
							<dt className="sr-only">{stegaClean(s.label)}</dt>
							<dd className="font-display text-5xl leading-none text-(--accent) md:text-6xl">{stegaClean(s.value)}</dd>
							<dd className="technical mt-1 text-xs opacity-80">{stegaClean(s.label)}</dd>
						</div>
					))}
				</dl>
			)}
			<div data-reveal style={{ '--i': 4 }}>
				<CTAList ctas={ctas} className="gap-3" />
			</div>
		</div>
	)

	if (full)
		return (
			<Module className="relative isolate overflow-hidden bg-navy text-white" {...props}>
				<Parallax speed={0.15} className="absolute -inset-y-24 inset-x-0 -z-10">
					<Img image={image} width={1920} alt={stegaClean(image.alt) ?? ''} className="size-full object-cover" sizes="100vw" />
				</Parallax>
				<div className="absolute inset-0 -z-10 bg-linear-to-r from-navy via-navy/80 to-transparent" />
				<div className="section [--accent:var(--color-gold)] md:py-36">{copy}</div>
			</Module>
		)

	return (
		<Module className={cn(themeClass(theme, 'gold'), 'relative overflow-hidden')} {...props}>
			<div aria-hidden className="texture-dots absolute inset-0 opacity-25" />
			<div className={cn('section relative grid items-center gap-12 md:grid-cols-2')}>
				<div className={cn(layout === 'left' && 'md:order-last')}>{copy}</div>
				<div data-reveal={layout === 'left' ? 'left' : 'right'} className="relative mx-auto w-full max-w-lg">
					<div aria-hidden className="absolute inset-[6%] rounded-full bg-white/30 blur-2xl" />
					<Tilt max={12} className="relative">
						{image?.asset ? (
							<Img
								image={image}
								width={800}
								alt={stegaClean(image.alt) ?? ''}
								className="tilt-pop h-auto w-full rounded-(--radius-card) object-cover shadow-2xl"
							/>
						) : (
							<FoodArt kind={illustration} className="tilt-pop mx-auto h-auto w-4/5 animate-float" />
						)}
					</Tilt>
					{sticker && <Sticker text={stegaClean(sticker)} className="absolute -right-2 -bottom-4 w-1/3" />}
				</div>
			</div>
		</Module>
	)
}
