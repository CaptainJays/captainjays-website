import Link from 'next/link'
import { MENUS, type MenuCategory, type MenuKey } from '@/content/menu'
import { cn } from '@/lib/utils'
import MenuImage from './menu-image'
import OrderButton from './order-button'
import Reveal from './reveal'
import './menu.css'

type Vars = React.CSSProperties & Record<`--${string}`, string | number>

/** Chick-fil-A style menu landing: centered title, menu switch, then category blocks. */
export default function MenuLanding({ menuKey }: { menuKey: MenuKey }) {
	const menu = MENUS[menuKey]
	const cats = menu.categories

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
			<MenuTitle title="Captain Jay’s Menu" menuKey={menuKey} />

			<div className="mx-auto w-full max-w-7xl space-y-6 px-4 pb-24 md:space-y-8 md:px-8">
				{cats.length === 0 ? (
					<ComingSoon />
				) : (
					blocks.map((b, bi) =>
						b.type === 'feature' ? (
							<FeatureBlock key={b.cat.id} cat={b.cat} menuKey={menuKey} flip={b.flip} eager={bi === 0} />
						) : (
							<div key={bi} className="grid gap-6 md:grid-cols-2 md:gap-8">
								{b.cats.map((c, ci) => (
									<CategoryCard key={c.id} cat={c} menuKey={menuKey} index={ci} />
								))}
							</div>
						),
					)
				)}
			</div>
		</div>
	)
}

/** /menu: we have two menus, so guests pick one first (Fried or Fresh Market). */
export function MenuPicker() {
	const picks = [
		{
			key: 'fried' as const,
			photo: '/images/menu/cover-specials',
			alt: 'Fried fish, shrimp and wings from Captain Jay’s',
			sub: `${MENUS.fried.categories.length} categories · wings, tenders, fish, shrimp and more`,
			cta: 'See the Fried Menu',
		},
		{
			key: 'fresh' as const,
			photo: '/images/menu/cover-fresh',
			alt: 'Fresh chicken wings, legs, breast and thigh on wooden boards',
			sub: 'Fresh fish, shrimp and chicken by the piece',
			cta: 'Coming soon',
		},
	]
	return (
		<div className="mn">
			<Reveal />
			<header className="mx-auto max-w-7xl px-4 pt-10 pb-10 text-center md:px-8 md:pt-16 md:pb-14">
				<h1 className="mn-h1 mn-in">Captain Jay’s Menu</h1>
				<p className="mn-note mn-in" style={{ '--d': '80ms' } as Vars}>
					We have two menus. Pick one to get started.
				</p>
			</header>
			<ul className="mx-auto grid w-full max-w-7xl gap-6 px-4 pb-24 md:grid-cols-2 md:gap-8 md:px-8">
				{picks.map((p, i) => (
					<li key={p.key} data-reveal className="mn-rise" style={{ '--d': `${i * 110}ms` } as Vars}>
						<Link href={`/menu/${p.key}`} className="mn-pick mn-zoom group">
							{/* eslint-disable-next-line @next/next/no-img-element */}
							<img
								src={`${p.photo}-800.webp`}
								srcSet={`${p.photo}-800.webp 800w, ${p.photo}-1400.webp 1400w`}
								sizes="(min-width: 768px) 46vw, 100vw"
								alt={p.alt}
								fetchPriority="high"
								decoding="async"
								className="mn-pick__img"
							/>
							<span className="mn-pick__text">
								<span className="mn-pick__name">{MENUS[p.key].title}</span>
								<span className="mn-pick__sub">{p.sub}</span>
								<span className={cn('mn-btn mn-btn--md mt-3 self-start', p.key === 'fried' ? 'mn-btn--solid' : 'mn-pick__soon')}>
									{p.cta}
								</span>
							</span>
						</Link>
					</li>
				))}
			</ul>
		</div>
	)
}

export function MenuTitle({ title, menuKey, sub }: { title: string; menuKey: MenuKey; sub?: React.ReactNode }) {
	return (
		<header className="mx-auto max-w-7xl px-4 pt-10 pb-10 text-center md:px-8 md:pt-16 md:pb-14">
			<h1 className="mn-h1 mn-in">{title}</h1>
			<p className="mn-note mn-in" style={{ '--d': '80ms' } as Vars}>
				{sub ?? 'Price and availability may vary by location.'}
			</p>
			<nav aria-label="Choose a menu" className="mn-switch mn-in" style={{ '--d': '160ms' } as Vars}>
				{(['fried', 'fresh'] as const).map((k) => (
					<Link
						key={k}
						href={`/menu/${k}`}
						aria-current={k === menuKey ? 'page' : undefined}
						className={cn('mn-switch__opt', k === menuKey && 'is-on')}
						scroll={false}
					>
						{MENUS[k].title}
					</Link>
				))}
			</nav>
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
