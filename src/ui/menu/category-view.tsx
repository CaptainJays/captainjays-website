import Link from 'next/link'
import { MENUS, type MenuCategory, type MenuKey } from '@/content/menu'
import ItemGrid from './item-grid'
import { OpenMenuButton } from './menu-drawer'
import MenuImage from './menu-image'
import OrderButton from './order-button'
import Reveal from './reveal'
import './menu.css'

type Vars = React.CSSProperties & Record<`--${string}`, string | number>

/** Chick-fil-A style category page: title, category nav, featured item, item grid. */
export default function CategoryView({ menuKey, cat }: { menuKey: MenuKey; cat: MenuCategory }) {
	const menu = MENUS[menuKey]
	const idx = menu.categories.findIndex((c) => c.id === cat.id)
	const hero = cat.items.find((x) => x.image) ?? cat.items[0]
	const more = [1, 2, 3].map((n) => menu.categories[(idx + n) % menu.categories.length]).filter((c) => c.id !== cat.id)

	return (
		<div className="mn">
			<Reveal />
			<header className="mx-auto max-w-7xl px-4 pt-8 pb-4 text-center md:px-8 md:pt-12 md:pb-10">
				<nav aria-label="Breadcrumb" className="mn-crumbs mn-in">
					<Link href="/menu">Menu</Link>
					<span aria-hidden>/</span>
					<Link href={`/menu/${menuKey}`}>{menu.title}</Link>
					<span aria-hidden>/</span>
					<span aria-current="page">{cat.title}</span>
				</nav>
				<h1 className="mn-h1 mn-in" style={{ '--d': '60ms' } as Vars}>
					{cat.title}
				</h1>
				<p className="mn-note mn-in" style={{ '--d': '120ms' } as Vars}>
					Price and availability may vary by location.
				</p>
				<div className="mn-in mt-6 flex flex-wrap justify-center gap-3" style={{ '--d': '180ms' } as Vars}>
					<OpenMenuButton className="mn-btn mn-btn--outline mn-btn--md">
						<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden className="mr-2">
							<path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
						</svg>
						All {menu.short.toLowerCase()} categories
					</OpenMenuButton>
				</div>
			</header>

			<div className="mx-auto w-full max-w-7xl px-4 pt-8 pb-24 md:px-8 md:pt-10">
				{/* featured item */}
				{hero && (
					<section data-reveal aria-labelledby="feat" className="mn-promo mn-rise">
						<div className="mn-promo__text">
							<span className="mn-tag">{cat.title}</span>
							<h2 id="feat" className="mn-h2">
								{hero.name}
							</h2>
							<p className="mn-body">{hero.description || cat.blurb}</p>
							<div>
								<OrderButton ariaLabel={`Order ${hero.name}`} />
							</div>
						</div>
						<div className="mn-promo__img mn-zoom">
							<MenuImage slug={hero.image} alt={hero.name} priority sizes="(min-width: 768px) 50vw, 100vw" className="size-full object-cover" />
						</div>
					</section>
				)}

				<ItemGrid items={cat.items} menuTitle={menu.title} />

				{/* more categories */}
				{more.length > 0 && (
					<section aria-labelledby="more" className="mt-20 md:mt-28">
						<h2 id="more" data-reveal className="mn-h2 mn-rise mb-6 text-center md:mb-8">
							Explore more of the menu
						</h2>
						<ul className="grid gap-6 md:grid-cols-3">
							{more.map((c, i) => (
								<li key={c.id} data-reveal className="mn-rise" style={{ '--d': `${i * 90}ms` } as Vars}>
									<Link href={`/menu/${menuKey}/${c.id}`} className="mn-more group">
										<span className="mn-more__img mn-zoom">
											{c.photo ? (
												// eslint-disable-next-line @next/next/no-img-element
												<img src={`${c.photo}-800.webp`} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
											) : (
												<MenuImage slug={c.cover ?? c.items.find((x) => x.image)?.image} alt="" sizes="(min-width: 768px) 30vw, 100vw" className="size-full object-cover" />
											)}
										</span>
										<span className="mn-more__name">
											{c.title} <span aria-hidden>→</span>
										</span>
									</Link>
								</li>
							))}
						</ul>
					</section>
				)}
			</div>
		</div>
	)
}
