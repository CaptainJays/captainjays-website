import { stegaClean } from 'next-sanity'
import { cn } from '@/lib/utils'
import { isDark, themeClass } from '@/lib/theme'
import { Module } from '@/modules'
import { guessPhoto } from '@/content/photos'
import { Headline } from '@/ui/brand/headline'
import Photo from '@/ui/brand/photo'
import CTAList from '@/ui/cta-list'
import Parallax from '@/ui/motion/parallax'

export default function ({
	eyebrow,
	title,
	text,
	ctas,
	stats,
	image,
	illustration,
	photo: photoKey,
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
	photo?: string | null
	layout?: string | null
	sticker?: string | null
	theme?: string | null
} & Record<string, any>) {
	const layout = stegaClean(l) ?? 'right'
	const full = layout === 'full'

	const copy = (
		<div className="relative space-y-6">
			{eyebrow && (
				<p data-reveal className="eyebrow text-(--accent)">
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
							<dd data-count className="font-display text-5xl leading-none text-(--accent) tabular-nums md:text-6xl">{stegaClean(s.value)}</dd>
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
			<Module className="section-rise relative isolate overflow-hidden bg-navy text-white" {...props}>
				<Parallax speed={0.15} max={90} className="absolute -inset-y-24 inset-x-0 -z-10">
					<Photo name={guessPhoto(stegaClean(photoKey), stegaClean(illustration))} image={image} sizes="100vw" />
				</Parallax>
				<div className="absolute inset-0 -z-10 bg-linear-to-r from-navy from-30% via-navy/85 to-navy/10" />
				<div className="section [--accent:var(--color-gold)] md:py-36">{copy}</div>
			</Module>
		)

	const photo = guessPhoto(stegaClean(photoKey), stegaClean(illustration))

	return (
		<Module className={cn(themeClass(theme, 'gold'), 'relative isolate overflow-hidden', isDark(theme) && 'section-rise')} {...props}>
			{isDark(theme) && <div aria-hidden className="glow-orb top-0 -right-40" />}
			<div className="section relative grid items-center gap-10 md:grid-cols-2 md:gap-16">
				<div className={cn(layout === 'left' && 'md:order-last')}>{copy}</div>
				<div data-reveal="mask" className="photo-drift photo-hover shine relative aspect-[4/5] w-full overflow-hidden rounded-(--radius-card) bg-navy shadow-2xl md:aspect-[5/6]">
					<Photo name={photo} image={image} sizes="(min-width: 768px) 50vw, 100vw" />
					{sticker && (
						<p className="absolute bottom-5 left-5 rounded-full bg-white/90 px-4 py-2 text-[0.7rem] font-bold tracking-[0.2em] text-navy uppercase backdrop-blur">
							{stegaClean(sticker).replace(/[•\s]+$/, '').split('•')[0].trim()}
						</p>
					)}
				</div>
			</div>
		</Module>
	)
}
