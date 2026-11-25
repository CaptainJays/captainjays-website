import { stegaClean } from 'next-sanity'
import { cn } from '@/lib/utils'
import { isDark, themeClass } from '@/lib/theme'
import { Module } from '@/modules'
import { guessPhoto } from '@/content/photos'
import Photo from '@/ui/brand/photo'
import { SectionHeader } from '@/ui/brand/headline'
import CTAList from '@/ui/cta-list'

export default function ({
	eyebrow,
	title,
	intro,
	items,
	ctas,
	layout,
	theme,
	...props
}: {
	eyebrow?: string | null
	title?: string | null
	intro?: string | null
	items?: { _key: string; title?: string | null; text?: string | null; icon?: string | null; photo?: string | null; image?: any }[] | null
	ctas?: any[] | null
	layout?: string | null
	theme?: string | null
} & Record<string, any>) {
	const steps = stegaClean(layout) === 'steps'
	const dark = isDark(theme)

	return (
		<Module className={cn(themeClass(theme, 'white'), 'relative overflow-hidden')} {...props}>
			<div className="section space-y-14">
				<SectionHeader as={props.isFirst ? 'h1' : 'h2'} eyebrow={eyebrow} title={title} intro={intro} />

				<ol
					className={cn(
						'grid gap-5',
						(items?.length ?? 0) >= 4 ? 'grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3',
					)}
				>
					{items?.map((item, i) => (
						<li key={item._key} data-reveal style={{ '--i': i }} className="group photo-hover">
							<div className="photo-drift shine relative aspect-[4/5] overflow-hidden rounded-(--radius-card) bg-navy transition-[translate,box-shadow] duration-700 ease-(--ease-out-expo) group-hover:-translate-y-2 group-hover:shadow-2xl">
								<Photo
									name={guessPhoto(stegaClean(item.photo), PHOTO_FOR[stegaClean(item.icon) ?? ''] ?? stegaClean(item.icon), stegaClean(item.title))}
									image={item.image}
									alt={stegaClean(item.title)}
									sizes="(min-width: 1024px) 25vw, 50vw"
								/>
								<div aria-hidden className="absolute inset-0 bg-linear-to-t from-navy/70 via-transparent to-transparent" />
								{steps && (
									<span className="absolute top-4 left-4 font-display text-5xl leading-none text-white/90 md:text-6xl">
										{String(i + 1).padStart(2, '0')}
									</span>
								)}
							</div>
							<div className="mt-5 space-y-2 pr-2">
								<h3 className="h4 flex items-center gap-3">
									<span aria-hidden className={cn('h-0.5 w-6 shrink-0 bg-gold transition-all duration-500 group-hover:w-10')} />
									{stegaClean(item.title)}
								</h3>
								{item.text && <p className={cn('text-pretty', dark ? 'text-white/70' : 'text-ink/70', 'max-md:text-sm')}>{stegaClean(item.text)}</p>}
							</div>
						</li>
					))}
				</ol>

				{!!ctas?.length && (
					<div data-reveal>
						<CTAList ctas={ctas} className="justify-center gap-3" />
					</div>
				)}
			</div>
		</Module>
	)
}

/** Step icons that read better as a specific photo. */
const PHOTO_FOR: Record<string, string> = {
	fish: 'fresh-market',
	chicken: 'fryer',
	combo: 'spread',
}
