import { stegaClean } from 'next-sanity'
import Link from 'next/link'
import { PiArrowUpRightBold } from 'react-icons/pi'
import { DEFAULT_MENU_CATEGORIES } from '@/content/menu'
import { cn } from '@/lib/utils'
import { themeClass } from '@/lib/theme'
import { Module } from '@/modules'
import FoodArt, { guessFoodKind } from '@/ui/brand/food-art'
import { SectionHeader } from '@/ui/brand/headline'
import CTAList from '@/ui/cta-list'
import Img from '@/ui/img'
import Tilt from '@/ui/motion/tilt'

export type MenuItemCard = {
	_id: string
	name?: string | null
	description?: string | null
	price?: string | null
	badges?: string[] | null
	calories?: string | null
	image?: any
	category?: { title?: string | null; slug?: string | null; icon?: string | null } | null
}

export type MenuCategoryCard = {
	_id?: string
	title?: string | null
	slug?: string | null
	menu?: string | null
	description?: string | null
	icon?: string | null
	image?: any
	items?: MenuItemCard[] | null
	tone?: string
}

const TONES = ['gold', 'blue', 'red', 'navy', 'white'] as const
const TONE_CLASS: Record<(typeof TONES)[number], string> = {
	gold: 'bg-gold text-navy',
	blue: 'bg-brand text-white',
	red: 'bg-flame text-white',
	navy: 'bg-navy text-white',
	white: 'bg-white text-ink',
}

export default function ({
	eyebrow,
	title,
	intro,
	source,
	ctas,
	theme,
	resolvedItems,
	resolvedCategories,
	...props
}: {
	eyebrow?: string | null
	title?: string | null
	intro?: string | null
	source?: string | null
	ctas?: any[] | null
	theme?: string | null
	resolvedItems?: MenuItemCard[] | null
	resolvedCategories?: MenuCategoryCard[] | null
} & Record<string, any>) {
	const mode = stegaClean(source) ?? 'categories'
	const items = (resolvedItems ?? []).filter(Boolean)
	const showItems = mode !== 'categories' && items.length > 0

	return (
		<Module className={cn(themeClass(theme), 'overflow-hidden')} {...props}>
			<div className="section space-y-12">
				<SectionHeader as={props.isFirst ? 'h1' : 'h2'} eyebrow={eyebrow} title={title} intro={intro} />
				{mode === 'full' ? (
					<FullMenu categories={resolvedCategories} />
				) : showItems ? (
					<ItemGrid items={items} />
				) : (
					<CategoryTiles categories={resolvedCategories} />
				)}
				{!!ctas?.length && (
					<div data-reveal>
						<CTAList ctas={ctas} className="justify-center gap-3" />
					</div>
				)}
			</div>
		</Module>
	)
}

export function CategoryTiles({ categories }: { categories?: MenuCategoryCard[] | null }) {
	const list: (MenuCategoryCard & { tone?: string })[] = categories?.length ? categories : DEFAULT_MENU_CATEGORIES
	// first tile is 2x2 on desktop; stretch the last tile so the 4-column grid has no holes
	const missing = (4 - ((list.length + 3) % 4)) % 4

	return (
		<ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
			{list.map((cat, i) => {
				const tone = (cat.tone as (typeof TONES)[number]) ?? TONES[i % TONES.length]
				const slug = stegaClean(cat.slug)
				return (
					<li
						key={cat._id ?? slug}
						data-reveal="zoom"
						style={{ '--i': i % 4 }}
						className={cn(
							i === 0 && 'sm:col-span-2 sm:row-span-2',
							i === list.length - 1 && i > 0 && missing === 1 && 'lg:col-span-2',
							i === list.length - 1 && i > 0 && missing === 2 && 'lg:col-span-3',
							i === list.length - 1 && i > 0 && missing === 3 && 'lg:col-span-4',
						)}
					>
						<Tilt max={8} className="group h-full">
							<Link
								href={`/menu#${slug}`}
								className={cn(
									TONE_CLASS[tone],
									'relative flex h-full min-h-72 flex-col justify-end overflow-hidden rounded-(--radius-card) p-6 no-underline shadow-pop transition-shadow hover:shadow-2xl',
									i === 0 && 'sm:min-h-[34rem]',
								)}
							>
								<div aria-hidden className="texture-dots absolute inset-0 opacity-30" />
								<div
									className={cn(
										'tilt-pop absolute transition-transform duration-700 ease-(--ease-spring) group-hover:scale-110 group-hover:-rotate-6',
										i === 0 ? 'top-4 right-4 w-2/5 sm:top-6 sm:right-6 sm:w-3/5' : '-top-2 -right-4 w-2/5 sm:w-1/2',
									)}
								>
									{cat.image?.asset ? (
										<Img image={cat.image} width={480} alt={stegaClean(cat.image.alt) || stegaClean(cat.title) || ''} className="h-auto w-full drop-shadow-2xl" />
									) : (
										<FoodArt kind={cat.icon || guessFoodKind(cat.title)} className="h-auto w-full" />
									)}
								</div>
								<div className="relative z-1 space-y-2">
									<h3 className={cn(i === 0 ? 'h2' : 'h4')}>{stegaClean(cat.title)}</h3>
									{cat.description && <p className={cn('max-w-sm opacity-85', i !== 0 && 'text-sm')}>{stegaClean(cat.description)}</p>}
									<span className="inline-flex items-center gap-1 pt-1 text-sm font-extrabold uppercase">
										See the menu
										<PiArrowUpRightBold className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
									</span>
								</div>
							</Link>
						</Tilt>
					</li>
				)
			})}
		</ul>
	)
}

export function ItemGrid({ items }: { items: MenuItemCard[] }) {
	return (
		<ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{items.map((item, i) => (
				<li key={item._id} data-reveal style={{ '--i': i % 3 }}>
					<MenuItemTile item={item} index={i} />
				</li>
			))}
		</ul>
	)
}

export function MenuItemTile({ item, index = 0 }: { item: MenuItemCard; index?: number }) {
	const tone = TONES[index % 4]
	return (
		<Tilt max={8} as="article" className="group card h-full overflow-hidden">
			<div className={cn(TONE_CLASS[tone], 'relative grid aspect-[4/3] place-items-center overflow-hidden')}>
				<div aria-hidden className="texture-dots absolute inset-0 opacity-30" />
				<div className="tilt-pop w-3/4 transition-transform duration-700 ease-(--ease-spring) group-hover:scale-110 group-hover:rotate-3">
					{item.image?.asset ? (
						<Img image={item.image} width={520} alt={stegaClean(item.image.alt) || stegaClean(item.name) || ''} className="h-auto max-h-56 w-full object-contain drop-shadow-2xl" />
					) : (
						<FoodArt kind={item.category?.icon || guessFoodKind(item.name)} className="mx-auto h-auto w-2/3" />
					)}
				</div>
				{!!item.badges?.length && (
					<ul className="absolute top-4 left-4 flex flex-wrap gap-1.5">
						{item.badges.map((b) => (
							<li key={b} className="technical rounded-full bg-white px-3 py-1 text-[0.7rem] text-navy shadow">
								{stegaClean(b)}
							</li>
						))}
					</ul>
				)}
			</div>
			<div className="space-y-2 p-6">
				<div className="flex items-start justify-between gap-4">
					<h3 className="h5">{stegaClean(item.name)}</h3>
					{item.price && <p className="font-display text-xl whitespace-nowrap text-brand">{stegaClean(item.price)}</p>}
				</div>
				{item.description && <p className="text-sm text-ink/70">{stegaClean(item.description)}</p>}
				{item.calories && <p className="text-xs text-ink/50">{stegaClean(item.calories)} cal</p>}
			</div>
		</Tilt>
	)
}

/** Every category as its own anchored section, with its items (or an order prompt). */
export function FullMenu({ categories }: { categories?: MenuCategoryCard[] | null }) {
	const list: MenuCategoryCard[] = categories?.length ? categories : DEFAULT_MENU_CATEGORIES
	const base = (process.env.NEXT_PUBLIC_BASE_URL ?? '').replace(/\/$/, '')
	const withItems = list.filter((c) => c.items?.length)

	return (
		<>
			{!!withItems.length && (
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify({
							'@context': 'https://schema.org',
							'@type': 'Menu',
							name: "Captain Jay's Menu",
							url: `${base}/menu`,
							hasMenuSection: withItems.map((c) => ({
								'@type': 'MenuSection',
								name: stegaClean(c.title),
								description: stegaClean(c.description) || undefined,
								hasMenuItem: c.items!.map((i) => ({
									'@type': 'MenuItem',
									name: stegaClean(i.name),
									description: stegaClean(i.description) || undefined,
									image: i.image?.asset?.url || undefined,
									...(i.price && /\d/.test(i.price)
										? {
												offers: {
													'@type': 'Offer',
													price: stegaClean(i.price).replace(/[^\d.]/g, ''),
													priceCurrency: 'USD',
												},
											}
										: {}),
								})),
							})),
						}),
					}}
				/>
			)}

			<nav aria-label="Menu categories" className="sticky-below-header z-2 -mx-4 flex gap-2 overflow-x-auto px-4 py-2 no-scrollbar [--offset:0.5rem] md:justify-center">
				{list.map((c) => (
					<a
						key={stegaClean(c.slug)}
						href={`#${stegaClean(c.slug)}`}
						className="shrink-0 rounded-full bg-white px-4 py-2 text-sm font-bold whitespace-nowrap text-ink no-underline shadow-pop hover:bg-gold"
					>
						{stegaClean(c.title)}
					</a>
				))}
			</nav>

			<div className="space-y-20">
				{list.map((c, ci) => {
					const tone = (c.tone as (typeof TONES)[number]) ?? TONES[ci % TONES.length]
					return (
						<section key={stegaClean(c.slug)} id={stegaClean(c.slug) ?? undefined} className="scroll-mt-36 space-y-8">
							<header data-reveal className={cn(TONE_CLASS[tone], 'relative grid items-center gap-6 overflow-hidden rounded-(--radius-card) p-8 shadow-pop md:grid-cols-[1fr_14rem] md:p-10')}>
								<div aria-hidden className="texture-dots absolute inset-0 opacity-25" />
								<div className="relative space-y-3">
									<h2 className="h2">{stegaClean(c.title)}</h2>
									{c.description && <p className="max-w-xl text-lg opacity-90">{stegaClean(c.description)}</p>}
								</div>
								<div className="relative mx-auto w-40 md:w-full">
									{c.image?.asset ? (
										<Img image={c.image} width={420} alt={stegaClean(c.image.alt) || stegaClean(c.title) || ''} className="h-auto w-full drop-shadow-2xl" />
									) : (
										<FoodArt kind={c.icon || guessFoodKind(c.title)} className="h-auto w-full animate-float" />
									)}
								</div>
							</header>
							{c.items?.length ? (
								<ItemGrid items={c.items} />
							) : (
								<p data-reveal className="text-center">
									<Link href="/order" className="link">
										Pick your store to see {stegaClean(c.title)?.toLowerCase()} and prices
									</Link>
								</p>
							)}
						</section>
					)
				})}
			</div>
		</>
	)
}
