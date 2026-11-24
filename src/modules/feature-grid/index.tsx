import { stegaClean } from 'next-sanity'
import { cn } from '@/lib/utils'
import { isDark, themeClass } from '@/lib/theme'
import { Module } from '@/modules'
import FoodArt from '@/ui/brand/food-art'
import { SectionHeader } from '@/ui/brand/headline'
import CTAList from '@/ui/cta-list'
import Img from '@/ui/img'
import Tilt from '@/ui/motion/tilt'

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
	items?: { _key: string; title?: string | null; text?: string | null; icon?: string | null; image?: any }[] | null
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
						'relative grid gap-6',
						(items?.length ?? 0) >= 4 ? (steps ? 'grid-cols-2 gap-x-3 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-4') : 'md:grid-cols-3',
					)}
				>
					{steps && (
						<li
							aria-hidden
							className="pointer-events-none absolute top-16 right-[16%] left-[16%] hidden border-t-4 border-dashed border-current/20 md:block"
						/>
					)}
					{items?.map((item, i) => (
						<li key={item._key} data-reveal style={{ '--i': i }} className="relative">
							<Tilt
								max={6}
								className={cn(
									'group h-full rounded-(--radius-card) p-7 text-center', steps && 'max-md:px-1 max-md:py-4',
									steps ? 'bg-transparent' : dark ? 'bg-white/8 ring-1 ring-white/15' : 'card',
								)}
							>
								<div className={cn('tilt-pop relative mx-auto mb-5 grid size-32 place-items-center', steps && 'max-md:size-24')}>
									<div
										aria-hidden
										className={cn(
											'absolute inset-0 rounded-full transition-transform duration-700 ease-(--ease-spring) group-hover:scale-110',
											i % 3 === 0 ? 'bg-gold' : i % 3 === 1 ? 'bg-brand' : 'bg-flame',
										)}
									/>
									{item.image?.asset ? (
										<Img image={item.image} width={200} alt={stegaClean(item.image.alt) ?? ''} className="relative size-[72%] object-contain" />
									) : (
										<FoodArt kind={item.icon} className="relative size-[72%] transition-transform duration-700 group-hover:-rotate-12" />
									)}
									{steps && (
										<span className="absolute -top-1 -right-1 grid size-11 place-items-center rounded-full bg-navy font-display text-xl text-white ring-4 ring-(--color-background)">
											{i + 1}
										</span>
									)}
								</div>
								<h3 className="h4">{stegaClean(item.title)}</h3>
								{item.text && <p className={cn('mt-2 opacity-80', steps && 'max-md:text-sm')}>{stegaClean(item.text)}</p>}
							</Tilt>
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
