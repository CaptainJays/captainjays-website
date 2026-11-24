import Link from 'next/link'
import { stegaClean } from 'next-sanity'
import { orderUrl, type MenuKey } from '@/lib/brand'
import { cn } from '@/lib/utils'
import { getSite } from '@/sanity/lib/queries'
import MenuCard from '@/ui/menu-card'
import { absoluteUrl, BreadcrumbSchema, JsonLd } from '@/ui/schema'
import { MENU_COPY, type MenuCategory } from './data'

export default async function MenuView({
	menu,
	categories,
	current,
}: {
	menu: MenuKey
	categories: MenuCategory[]
	current?: MenuCategory
}) {
	const site = await getSite({ perspective: 'published', stega: false })
	const copy = MENU_COPY[menu]
	const other = MENU_COPY[copy.other]
	const shown = current ? [current] : categories
	const fresh = menu === 'fresh'
	const href = orderUrl(site)
	const base = `/menu/${menu}`

	return (
		<>
			<header className={cn(fresh ? 'bg-cream text-navy' : 'bg-blue on-dark text-white')}>
				<div className="section space-y-5 pt-10 pb-12 md:pt-14 md:pb-16">
					<nav aria-label="Breadcrumb" className="text-sm font-semibold opacity-80">
						<ol className="flex flex-wrap gap-2">
							<li>
								<Link href="/" className="hover:underline">Home</Link> /
							</li>
							<li>
								{current ? (
									<>
										<Link href={base} className="hover:underline">{copy.title}</Link> /
									</>
								) : (
									<span aria-current="page">{copy.title}</span>
								)}
							</li>
							{current && <li aria-current="page">{current.title}</li>}
						</ol>
					</nav>
					<h1 className="h0">{current ? current.title : copy.title}</h1>
					<p className="lede opacity-90">
						{current?.blurb || copy.description}
					</p>
					<div className="flex flex-wrap items-center gap-3 pt-1">
						<a href={href} className="action">Order online</a>
						<Link
							href={`/menu/${copy.other}`}
							className={cn('action-outline', !fresh && 'border-white/60')}
						>
							See the {other.title}
						</Link>
					</div>
					<p className="text-sm opacity-80">
						Prices and availability vary by location.
						{fresh && ' EBT accepted on eligible fresh (uncooked) items at participating Fresh Market stores.'}
					</p>
				</div>
			</header>

			{/* category bar */}
			<nav
				aria-label={`${copy.title} categories`}
				className="sticky-below-header z-10 border-b border-navy/10 bg-white/95 backdrop-blur-md [--offset:0px]"
			>
				<ul className="no-scrollbar section flex gap-2 overflow-x-auto py-3 md:py-3">
					<li>
						<Link
							href={base}
							aria-current={!current ? 'page' : undefined}
							className={chip(!current)}
						>
							All
						</Link>
					</li>
					{categories.map((c) => (
						<li key={c._id}>
							<Link
								href={`${base}/${c.slug}`}
								aria-current={current?._id === c._id ? 'page' : undefined}
								className={chip(current?._id === c._id)}
							>
								{c.title}
							</Link>
						</li>
					))}
				</ul>
			</nav>

			<div className="section space-y-16 md:space-y-20">
				{shown.map((category, ci) => (
					<section key={category._id} id={category.slug} aria-labelledby={`h-${category.slug}`} className="scroll-mt-40 space-y-6">
						{!current && (
							<header className="flex flex-wrap items-end justify-between gap-3">
								<div className="space-y-1">
									<h2 id={`h-${category.slug}`} className="h1">
										<Link href={`${base}/${category.slug}`} className="hover:text-blue">
											{category.title}
										</Link>
									</h2>
									{category.blurb && <p className="text-navy/75 max-w-[60ch]">{category.blurb}</p>}
								</div>
							</header>
						)}
						{current && <h2 id={`h-${category.slug}`} className="sr-only">{category.title}</h2>}
						{category.items?.length ? (
							<ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
								{category.items.map((item, i) => (
									<li key={item._id}>
										<MenuCard
											item={item}
											orderHref={href}
											priority={ci === 0 && i < 2}
											className="ring-1 ring-navy/10"
										/>
									</li>
								))}
							</ul>
						) : (
							<p className="text-navy/70">Items for this category are coming soon. Ask at your store.</p>
						)}
					</section>
				))}

				{current && (
					<div className="flex flex-wrap gap-3 border-t border-navy/10 pt-10">
						<Link href={base} className="action-navy">Full {copy.title.toLowerCase()}</Link>
						<a href={href} className="action">Order online</a>
					</div>
				)}
			</div>

			<BreadcrumbSchema
				items={[
					{ name: 'Home', path: '/' },
					{ name: copy.title, path: base },
					...(current ? [{ name: current.title, path: `${base}/${current.slug}` }] : []),
				]}
			/>
			<JsonLd
				data={{
					'@context': 'https://schema.org',
					'@type': 'Menu',
					name: `Captain Jay’s ${copy.title}`,
					url: absoluteUrl(current ? `${base}/${current.slug}` : base),
					inLanguage: 'en-US',
					hasMenuSection: shown.map((c) => ({
						'@type': 'MenuSection',
						name: stegaClean(c.title),
						url: absoluteUrl(`${base}/${c.slug}`),
						...(c.blurb && { description: stegaClean(c.blurb) }),
						hasMenuItem: (c.items ?? []).map((item) => ({
							'@type': 'MenuItem',
							name: stegaClean(item.title),
							...(item.description && { description: stegaClean(item.description) }),
						})),
					})),
				}}
			/>
		</>
	)
}

const chip = (active: boolean) =>
	cn(
		'block rounded-full border-2 px-4 py-2 text-sm font-bold whitespace-nowrap transition-colors',
		active
			? 'border-navy bg-navy text-white'
			: 'border-navy/12 text-navy hover:border-navy/35',
	)
