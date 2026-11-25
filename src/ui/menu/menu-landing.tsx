import Link from 'next/link'
import { Fragment } from 'react'
import { MENUS, type MenuCategory, type MenuKey } from '@/content/menu'
import { cn } from '@/lib/utils'
import MenuImage from './menu-image'
import FreshPanel, { FreshPanelButton } from './fresh-panel'
import OrderButton from './order-button'
import Reveal from './reveal'
import './menu.css'

type Vars = React.CSSProperties & Record<`--${string}`, string | number>

/** Chick-fil-A style menu landing: centered title, menu switch, then category blocks. */
export default function MenuLanding({ menuKey }: { menuKey: MenuKey }) {
	const fresh = menuKey === 'fresh'
	// Fresh Market stores sell the fresh-by-the-piece counter plus the full hot menu
	// (store 101's online menu matches the fried menu category for category)
	const all = fresh ? [...MENUS.fresh.categories, ...MENUS.fried.categories] : MENUS.fried.categories
	const specials = all.find((c) => c.id === 'specials')
	const cats = all.filter((c) => c.id !== 'specials')

	// rhythm like chick-fil-a.com/menu: one wide feature, then pairs of cards, repeat
	const blocks: ({ type: 'feature'; cat: MenuCategory; flip: boolean } | { type: 'pair'; cats: MenuCategory[] })[] = []
	let i = 0
	let flip = false
	while (i < cats.length) {
		blocks.push({ type: 'feature', cat: cats[i], flip })
		flip = !flip
		i++
		// cards come in twos; an odd one out becomes the next feature
		const n = Math.min(4, cats.length - i) & ~1
		if (n) blocks.push({ type: 'pair', cats: cats.slice(i, i + n) })
		i += n
	}

	return (
		<div className="mn">
			<Reveal />
			<MenuTitle title={fresh ? 'Fresh Market Menu' : 'Fried Menu'} />
			<FreshPanel />

			<div className="mx-auto w-full max-w-7xl space-y-6 px-4 pb-24 md:space-y-8 md:px-8">
				{!fresh && specials && <SpecialsRow cat={specials} />}
				{!fresh && <FreshBlock />}
				{cats.length === 0 ? (
					<ComingSoon />
				) : (
					blocks.map((b, bi) =>
						b.type === 'feature' ? (
							<Fragment key={b.cat.id}>
								<FeatureBlock cat={b.cat} menuKey={keyFor(b.cat)} flip={b.flip} eager={fresh && bi === 0} />
								{/* on the Fresh page, the hot menu follows the fresh counter */}
								{fresh && bi === 0 && specials && <SpecialsRow cat={specials} />}
							</Fragment>
						) : (
							<div key={bi} className="grid gap-6 md:grid-cols-2 md:gap-8">
								{b.cats.map((c, ci) => (
									<CategoryCard key={c.id} cat={c} menuKey={keyFor(c)} index={ci} />
								))}
							</div>
						),
					)
				)}
			</div>
		</div>
	)
}

/** fresh-counter categories live under /menu/fresh, everything else under /menu/fried */
const FRESH_IDS = new Set(MENUS.fresh.categories.map((c) => c.id))
const keyFor = (cat: MenuCategory): MenuKey => (FRESH_IDS.has(cat.id) ? 'fresh' : 'fried')

/** This week's specials as a row of product cards (scrolls sideways on phones). */
function SpecialsRow({ cat }: { cat: MenuCategory }) {
	const href = `/menu/fried/${cat.id}`
	const items = cat.items.filter((x) => x.image).slice(0, 4)
	return (
		<section aria-labelledby="specials-title" className="mn-specials">
			<div className="mn-specials__head mn-in">
				<div>
					<p className="mn-eyebrow">This week</p>
					<h2 id="specials-title" className="mn-h2">
						Specials
					</h2>
				</div>
				<Link href={href} className="mn-btn mn-btn--outline mn-btn--md">
					All {cat.items.length} specials
				</Link>
			</div>
			<ul className="mn-specials__row">
				{items.map((item, n) => (
					<li key={item.id} className="mn-special mn-in" style={{ '--d': `${120 + n * 70}ms` } as Vars}>
						<Link href={href} className="mn-special__img" tabIndex={-1} aria-hidden>
							<MenuImage
								slug={item.image}
								alt=""
								priority={n < 2}
								sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 78vw"
								className="size-full object-contain"
							/>
							{item.badge === 'new' && <span className="mn-special__badge">New</span>}
						</Link>
						<div className="mn-special__body">
							<h3 className="mn-special__name">{item.name}</h3>
							{item.description && <p className="mn-special__desc">{item.description}</p>}
						</div>
						<OrderButton size="sm" className="mn-special__order" ariaLabel={`Order ${item.name}`} />
					</li>
				))}
			</ul>
		</section>
	)
}

export function MenuTitle({ title, sub }: { title: string; sub?: React.ReactNode }) {
	return (
		<header className="mx-auto max-w-7xl px-4 pt-10 pb-10 text-center md:px-8 md:pt-16 md:pb-14">
			<h1 className="mn-h1 mn-in">
				<span>{title}</span>
			</h1>
			<p className="mn-note mn-in" style={{ '--d': '80ms' } as Vars}>
				{sub ?? 'Prices and availability vary by location.'}
			</p>
		</header>
	)
}

function CoverPhoto({ cat, eager, sizes }: { cat: MenuCategory; eager?: boolean; sizes: string }) {
	if (cat.photo) {
		return (
			// eslint-disable-next-line @next/next/no-img-element
			<img
				src={`${cat.photo}-800.webp`}
				srcSet={`${cat.photo}-800.webp 800w, ${cat.photo}-1400.webp 1400w`}
				sizes={sizes}
				alt=""
				loading={eager ? 'eager' : 'lazy'}
				fetchPriority={eager ? 'high' : undefined}
				decoding="async"
				className="size-full object-cover"
			/>
		)
	}
	return (
		<MenuImage
			slug={cat.cover ?? cat.items.find((x) => x.image)?.image}
			alt=""
			priority={eager}
			sizes={sizes}
			className="size-full object-cover"
		/>
	)
}

function FeatureBlock({ cat, menuKey, flip, eager }: { cat: MenuCategory; menuKey: MenuKey; flip: boolean; eager?: boolean }) {
	const href = `/menu/${menuKey}/${cat.id}`
	const featured = cat.items.filter((x) => x.image).slice(0, 2)
	return (
		<section data-reveal aria-labelledby={`f-${cat.id}`} className={cn('mn-feature mn-rise', flip && 'is-flip')}>
			<Link href={href} className="mn-feature__photo mn-zoom" tabIndex={-1} aria-hidden>
				<CoverPhoto cat={cat} eager={eager} sizes="(min-width: 768px) 50vw, 100vw" />
			</Link>
			<div className="mn-feature__panel">
				<h2 id={`f-${cat.id}`} className="mn-h2">
					<Link href={href} className="mn-link">
						{cat.title}
					</Link>
				</h2>
				{cat.blurb && <p className="mn-body">{cat.blurb}</p>}
				<div>
					<Link href={href} className="mn-btn mn-btn--solid mn-btn--md">
						View all {cat.title.toLowerCase()}
					</Link>
				</div>
				{featured.length > 0 && (
					<ul className="mn-feature__items">
						{featured.map((item) => (
							<li key={item.id} className="mn-mini">
								<Link href={href} className="mn-mini__img mn-zoom" tabIndex={-1} aria-hidden>
									<MenuImage slug={item.image} alt="" sizes="160px" className="size-full object-cover" />
								</Link>
								<div className="space-y-2">
									<p className="mn-mini__name">{item.name}</p>
									<OrderButton variant="outline" size="sm" ariaLabel={`Order ${item.name}`} />
								</div>
							</li>
						))}
					</ul>
				)}
			</div>
		</section>
	)
}

function CategoryCard({ cat, menuKey, index }: { cat: MenuCategory; menuKey: MenuKey; index: number }) {
	const href = `/menu/${menuKey}/${cat.id}`
	return (
		<section data-reveal aria-labelledby={`c-${cat.id}`} className="mn-card mn-rise" style={{ '--d': `${(index % 2) * 90}ms` } as Vars}>
			<Link href={href} className="mn-card__photo mn-zoom" tabIndex={-1} aria-hidden>
				<CoverPhoto cat={cat} sizes="(min-width: 768px) 46vw, 100vw" />
			</Link>
			<div className="mn-card__panel">
				<h2 id={`c-${cat.id}`} className="mn-h2">
					<Link href={href} className="mn-link">
						{cat.title}
					</Link>
				</h2>
				{cat.blurb && <p className="mn-body">{cat.blurb}</p>}
				<div className="mt-auto pt-2">
					<Link href={href} className="mn-btn mn-btn--solid mn-btn--md">
						View all {cat.title.toLowerCase()}
					</Link>
				</div>
			</div>
		</section>
	)
}

/** Fresh Market + EBT block on the fried menu; opens the side panel. */
function FreshBlock() {
	const fresh = MENUS.fresh.categories.filter((c) => c.ebt)
	return (
		<section data-reveal aria-labelledby="f-fresh-market" className="mn-feature mn-feature--fresh mn-rise is-flip">
			<FreshPanelButton className="mn-feature__photo mn-zoom">
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img
					src="/images/menu/cover-fresh-800.webp"
					srcSet="/images/menu/cover-fresh-800.webp 800w, /images/menu/cover-fresh-1400.webp 1400w"
					sizes="(min-width: 768px) 50vw, 100vw"
					alt="Fresh chicken wings, legs, breast and thigh on wooden boards"
					loading="lazy"
					decoding="async"
					className="size-full object-cover"
				/>
			</FreshPanelButton>
			<div className="mn-feature__panel">
				<p className="mn-eyebrow">
					Fresh Market <span className="mn-ebt">EBT</span>
				</p>
				<h2 id="f-fresh-market" className="mn-h2">
					You buy. We fry.
				</h2>
				<p className="mn-body">
					Fresh fish, shrimp and chicken by the piece at our Fresh Market stores. Take it home raw or have it
					fried while you wait. EBT covers the raw items.
				</p>
				<ul className="mn-fresh-list">
					{fresh.map((c) => (
						<li key={c.id}>{c.title}</li>
					))}
				</ul>
				<div className="flex flex-wrap gap-3">
					<FreshPanelButton className="mn-btn mn-btn--solid mn-btn--md">See the Fresh Market menu</FreshPanelButton>
					<Link href="/locations?fresh=1" className="mn-btn mn-btn--outline mn-btn--md">
						Find a Fresh Market
					</Link>
				</div>
			</div>
		</section>
	)
}

function ComingSoon() {
	return (
		<section data-reveal aria-labelledby="soon" className="mn-feature mn-rise">
			<div className="mn-feature__photo mn-zoom">
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img
					src="/images/menu/cover-fresh-800.webp"
					srcSet="/images/menu/cover-fresh-800.webp 800w, /images/menu/cover-fresh-1400.webp 1400w"
					sizes="(min-width: 768px) 50vw, 100vw"
					alt="Fresh chicken wings, legs, breast and thigh on wooden boards"
					fetchPriority="high"
					className="size-full object-cover"
				/>
			</div>
			<div className="mn-feature__panel">
				<span className="mn-tag">Coming soon</span>
				<h2 id="soon" className="mn-h2">
					Fresh Market Menu
				</h2>
				<p className="mn-body">
					Fresh fish, shrimp and chicken by the piece, to cook at home or have us fry for you. We’re putting the full
					Fresh Market menu together now.
				</p>
				<div className="flex flex-wrap gap-3">
					<Link href="/menu/fried" className="mn-btn mn-btn--solid mn-btn--md">
						See the Fried Menu
					</Link>
					<OrderButton label="Find a store" variant="outline" />
				</div>
			</div>
		</section>
	)
}
