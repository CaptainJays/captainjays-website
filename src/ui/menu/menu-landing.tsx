import Link from 'next/link'
import { MENUS, type Menu, type MenuCategory, type MenuKey, type MenuPhoto } from '@/content/menu'
import { cn } from '@/lib/utils'
import FreshHashRedirect from './fresh-hash-redirect'
import MenuImage from './menu-image'
import Reveal from './reveal'
import './menu.css'

type Vars = React.CSSProperties & Record<`--${string}`, string | number>

/**
 * Menu landing, same layout for both menus: title, Fried / Fresh Market switch,
 * then a grid of category tiles (product photo + name) like chipotle.com/order.
 * Fried tiles open the category page with the items; Fresh Market tiles are a
 * look-only board (no item pages), with Fresh Fish split into one tile per fish.
 */
export default function MenuLanding({ menuKey, menus }: { menuKey: MenuKey; menus: Record<MenuKey, Menu> }) {
	const menu = menus[menuKey]
	const fresh = menuKey === 'fresh'

	return (
		<div className="mn">
			<Reveal />
			{!fresh && <FreshHashRedirect />}

			<header className="mn-head">
				<h1 className="mn-h1 mn-in">{menu.title}</h1>
				<MenuSwitch current={menuKey} menus={menus} />
				<p className="mn-note mn-in" style={{ '--d': '120ms' } as Vars}>
					{fresh ? 'Sold by the piece at Fresh Market stores. ' : ''}
					Prices and availability vary by location.
				</p>
			</header>

			<div className="mx-auto w-full max-w-6xl px-4 pb-20 md:px-8 md:pb-28">
				<ul className={cn('mn-grid', fresh && 'mn-grid--4')}>
					{(fresh ? freshTiles(menu.categories) : menu.categories).map((cat, i) => (
						<li
							key={cat.id}
							className="mn-in"
							style={{ '--d': `${Math.min(i, 8) * 45 + 160}ms` } as Vars}
						>
							<CategoryTile cat={cat} menuKey={menuKey} eager={i < 6} linked={!fresh} />
						</li>
					))}
				</ul>

				{fresh && (
					<p className="mn-footnote">
						Ask about items cooked to order or sold raw. Consuming raw or
						undercooked meats, poultry, seafood or shellfish may increase your
						risk of foodborne illness. † All catfish items are Catfish Swai.
					</p>
				)}

				{fresh ? <FriedBand /> : <FreshBand />}
			</div>
		</div>
	)
}

/** Two-way switch between the menus; it's a pair of links, so each menu keeps its own URL. */
export function MenuSwitch({
	current,
	category,
	menus = MENUS,
}: {
	current: MenuKey
	category?: string
	menus?: Record<MenuKey, Menu>
}) {
	return (
		<nav
			aria-label="Menus"
			className="mn-switch mn-in"
			style={{ '--d': '60ms' } as Vars}
		>
			{(['fried', 'fresh'] as const).map((key) => (
				<Link
					key={key}
					href={
						key !== 'fresh' && category && menus[key].categories.some((c) => c.id === category)
							? `/menu/${key}/${category}`
							: `/menu/${key}`
					}
					aria-current={key === current ? 'page' : undefined}
					className={cn('mn-switch__opt', key === current && 'is-on')}
				>
					{key === 'fried' ? 'Fried' : 'Fresh Market'}
				</Link>
			))}
		</nav>
	)
}

/**
 * Fresh Fish becomes one tile per fish photo, items sharing a photo sharing the tile
 * ("Tilapia & Whiting"). Without item photos (built-in menu) the category stays one tile.
 */
function freshTiles(categories: MenuCategory[]): MenuCategory[] {
	return categories.flatMap((cat) => {
		if (cat.id !== 'fresh-fish') return [cat]
		const groups = new Map<string, { names: string[]; photo: MenuPhoto }>()
		for (const item of cat.items) {
			if (!item.photo?.url) continue
			const group = groups.get(item.photo.url) ?? { names: [], photo: item.photo }
			group.names.push(item.name.replace(/\s*fillet$/i, ''))
			groups.set(item.photo.url, group)
		}
		if (!groups.size) return [cat]
		return [...groups.values()].map((g, n) => ({
			...cat,
			id: `${cat.id}-${n}`,
			title: g.names.join(' & '),
			cover: undefined,
			coverPhoto: g.photo,
		}))
	})
}

function CategoryTile({
	cat,
	menuKey,
	eager,
	linked = true,
}: {
	cat: MenuCategory
	menuKey: MenuKey
	eager?: boolean
	linked?: boolean
}) {
	const tag =
		cat.id === 'specials' ? 'This week' : cat.ebt ? 'EBT eligible' : null
	const body = (
		<>
			<span className="mn-tile__img">
				<MenuImage
					slug={cat.cover ?? cat.items.find((x) => x.image)?.image}
					photo={cat.coverPhoto ?? (cat.cover ? undefined : cat.items.find((x) => x.photo)?.photo)}
					alt=""
					priority={eager}
					sizes="(min-width: 1024px) 340px, (min-width: 768px) 30vw, 46vw"
					className="size-full object-cover"
				/>
			</span>
			{tag && <span className="mn-tile__tag">{tag}</span>}
			<span className="mn-tile__name">{cat.title}</span>
			{cat.fryFee && <span className="mn-tile__note">{cat.fryFee}</span>}
		</>
	)
	return linked ? (
		<Link href={`/menu/${menuKey}/${cat.id}`} className="mn-tile">
			{body}
		</Link>
	) : (
		<div className="mn-tile mn-tile--static">{body}</div>
	)
}

/** Fresh Market band at the foot of the fried menu. */
function FreshBand() {
	return (
		<section aria-labelledby="band-fresh" className="mn-band">
			<div className="mn-band__img">
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img
					src="/images/menu/cover-fresh-800.webp"
					srcSet="/images/menu/cover-fresh-800.webp 800w, /images/menu/cover-fresh-1400.webp 1400w"
					sizes="(min-width: 768px) 45vw, 100vw"
					alt="Fresh chicken wings, legs, breast and thigh on wooden boards"
					loading="lazy"
					decoding="async"
				/>
			</div>
			<div className="mn-band__text">
				<h2 id="band-fresh" className="mn-h2">
					You buy. We fry.
				</h2>
				<p className="mn-body">
					Fresh fish, shrimp and chicken by the piece at our Fresh Market
					stores. Take it home raw or have it fried while you wait. EBT covers
					the raw items.
				</p>
				<div className="flex flex-wrap gap-3">
					<Link href="/menu/fresh" className="mn-btn mn-btn--solid mn-btn--md">
						Fresh Market menu
					</Link>
					<Link
						href="/locations?fresh=1"
						className="mn-btn mn-btn--outline mn-btn--md"
					>
						Find a Fresh Market
					</Link>
				</div>
			</div>
		</section>
	)
}

/** Store finder band at the foot of the Fresh Market menu. */
function FriedBand() {
	return (
		<section aria-labelledby="band-fried" className="mn-band">
			<div className="mn-band__img">
				<MenuImage
					slug="fresh-raw-wings"
					alt="Seasoned fresh chicken wings on a cutting board"
					sizes="(min-width: 768px) 45vw, 100vw"
					className="size-full object-cover"
				/>
			</div>
			<div className="mn-band__text">
				<h2 id="band-fried" className="mn-h2">
					You buy. We fry.
				</h2>
				<p className="mn-body">
					Pick your fish, shrimp or chicken at the counter. Take it home raw, or
					we’ll fry it while you wait. Menus can vary by Fresh Market, so check
					the store near you.
				</p>
				<div className="flex flex-wrap gap-3">
					<Link
						href="/locations?fresh=1"
						className="mn-btn mn-btn--solid mn-btn--md"
					>
						Find a Fresh Market
					</Link>
					<Link
						href="/menu/fried"
						className="mn-btn mn-btn--outline mn-btn--md"
					>
						See the fried menu
					</Link>
				</div>
			</div>
		</section>
	)
}
