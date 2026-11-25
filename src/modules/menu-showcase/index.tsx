import { stegaClean } from 'next-sanity'
import Link from 'next/link'
import { PiArrowUpRightBold } from 'react-icons/pi'
import { DEFAULT_MENU_CATEGORIES } from '@/content/menu'
import { cn } from '@/lib/utils'
import { themeClass } from '@/lib/theme'
import { Module } from '@/modules'
import { guessPhoto } from '@/content/photos'
import Photo from '@/ui/brand/photo'
import Tilt from '@/ui/motion/tilt'
import { SectionHeader } from '@/ui/brand/headline'
import CTAList from '@/ui/cta-list'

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
		<Module className={cn(themeClass(theme), 'relative isolate overflow-hidden')} {...props}>
			<p aria-hidden className="ghost-word top-24 text-brand">Fried fresh · Fried fresh ·</p>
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
		<ul className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
			{list.map((cat, i) => {
				const slug = stegaClean(cat.slug)
				return (
					<li
						key={cat._id ?? slug}
						data-reveal="mask"
						style={{ '--i': i % 4 }}
						className={cn(
							i === 0 && 'col-span-2 lg:row-span-2',
							i === list.length - 1 && i > 0 && missing === 1 && 'lg:col-span-2',
							i === list.length - 1 && i > 0 && missing === 2 && 'lg:col-span-3',
							i === list.length - 1 && i > 0 && missing === 3 && 'lg:col-span-4',
							i === list.length - 1 && (list.length - 1) % 2 === 1 && 'max-lg:col-span-2',
						)}
					>
						<Tilt max={6} className="h-full">
						<Link
							href={`/menu#${slug}`}
							className={cn(
								'group photo-hover photo-drift shine relative isolate flex h-full min-h-56 flex-col justify-end overflow-hidden rounded-(--radius-card) bg-navy p-4 text-white no-underline sm:min-h-72 md:p-8',
								i === 0 && 'min-h-80 sm:min-h-[36rem]',
							)}
						>
							<Photo
								name={guessPhoto(cat.icon, slug, cat.title)}
								image={cat.image}
								alt={stegaClean(cat.title)}
								sizes={i === 0 ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw'}
								className="-z-10"
							/>
							<div aria-hidden className="photo-shade absolute inset-0 -z-10" />
							<div className="space-y-2">
								<h3 className={cn(i === 0 ? 'h2' : 'h4 max-sm:text-lg')}>{stegaClean(cat.title)}</h3>
								{cat.description && (
									<p className={cn('max-w-sm text-white/75', i !== 0 && 'text-sm max-sm:hidden')}>{stegaClean(cat.description)}</p>
								)}
								<span className="inline-flex items-center gap-1.5 pt-2 text-xs font-bold tracking-[0.2em] text-gold uppercase">
									Explore
									<PiArrowUpRightBold className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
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

export function MenuItemTile({ item }: { item: MenuItemCard; index?: number }) {
	return (
		<article className="group photo-hover shine card h-full overflow-hidden transition-[translate,box-shadow] duration-500 ease-(--ease-out-expo) hover:-translate-y-1.5 hover:shadow-2xl">
			<div className="relative aspect-[4/3] overflow-hidden bg-navy">
				<Photo
					name={guessPhoto(item.category?.icon, item.category?.slug, item.name)}
					image={item.image}
					alt={stegaClean(item.name)}
					sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
				/>
				{!!item.badges?.length && (
					<ul className="absolute top-4 left-4 flex flex-wrap gap-1.5">
						{item.badges.map((b) => (
							<li key={b} className="rounded-full bg-white/95 px-3 py-1 text-[0.7rem] font-bold tracking-wider text-navy uppercase shadow">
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
		</article>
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

			<nav aria-label="Menu categories" data-scrollspy className="sticky-below-header z-2 -mx-4 flex gap-2 overflow-x-auto px-4 py-2 no-scrollbar [--offset:0.5rem] md:justify-center">
				{list.map((c) => (
					<a
						key={stegaClean(c.slug)}
						href={`#${stegaClean(c.slug)}`}
						className="shrink-0 rounded-full bg-white px-4 py-2 text-sm font-bold whitespace-nowrap text-ink no-underline shadow-pop hover:bg-navy hover:text-white transition-colors"
					>
						{stegaClean(c.title)}
					</a>
				))}
			</nav>

			<div className="space-y-20">
				{list.map((c, ci) => {
					return (
						<section key={stegaClean(c.slug)} id={stegaClean(c.slug) ?? undefined} className="scroll-mt-36 space-y-8">
							<header
								data-reveal="mask"
								className="photo-drift relative isolate flex min-h-64 items-end overflow-hidden rounded-(--radius-card) bg-navy p-8 text-white md:min-h-80 md:p-12"
							>
								<Photo name={guessPhoto(c.icon, c.slug, c.title)} image={c.image} alt={stegaClean(c.title)} sizes="100vw" className="-z-10" />
								<div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-navy/95 via-navy/60 to-transparent" />
								<div className="max-w-xl space-y-3">
									<p className="eyebrow text-gold">{ci + 1 < 10 ? `0${ci + 1}` : ci + 1}</p>
									<h2 className="h1">{stegaClean(c.title)}</h2>
									{c.description && <p className="text-lg text-white/80">{stegaClean(c.description)}</p>}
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
