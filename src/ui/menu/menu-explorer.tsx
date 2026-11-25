'use client'

import Link from 'next/link'
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { MENUS, ORDER_HREF, type MenuCategory, type MenuItem, type MenuKey } from '@/content/menu'
import { cn } from '@/lib/utils'
import MenuImage from './menu-image'
import './menu.css'

type CSSVars = React.CSSProperties & Record<`--${string}`, string | number>

const BADGES = {
	new: { label: 'New', className: 'bg-red text-white' },
	'best-seller': { label: 'Best seller', className: 'bg-gold text-navy' },
	spicy: { label: 'Spicy', className: 'bg-red text-white' },
} as const

const HERO: Record<MenuKey, { src: string; alt: string; position: string }> = {
	fried: {
		src: '/images/menu/hero-fried',
		alt: 'Fried catfish, shrimp, chicken and fries on a dark wood table',
		position: '70% 50%',
	},
	fresh: {
		src: '/images/menu/hero-fresh',
		alt: 'Fresh raw chicken wings, legs, breast and thigh on wooden boards',
		position: '60% 50%',
	},
}

export default function MenuExplorer({
	initialMenu,
	initialCategory,
}: {
	initialMenu: MenuKey
	initialCategory?: string
}) {
	const [menuKey, setMenuKey] = useState<MenuKey>(initialMenu)
	const menu = MENUS[menuKey]
	const empty = menu.categories.length === 0
	const [active, setActive] = useState(initialCategory ?? menu.categories[0]?.id)
	const [open, setOpen] = useState<MenuItem | null>(null)
	const lockSpy = useRef(false)

	// deep link: /menu/fried/wing-dings scrolls to that section
	useEffect(() => {
		if (!initialCategory) return
		const el = document.getElementById(`cat-${initialCategory}`)
		if (el) requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }))
	}, [initialCategory])

	// scroll spy
	useEffect(() => {
		const sections = [...document.querySelectorAll<HTMLElement>('[data-menu-section]')]
		const io = new IntersectionObserver(
			(entries) => {
				if (lockSpy.current) return
				const hit = entries
					.filter((e) => e.isIntersecting)
					.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
				if (hit) setActive(hit.target.getAttribute('data-menu-section')!)
			},
			{ rootMargin: '-30% 0px -60% 0px' },
		)
		sections.forEach((s) => io.observe(s))
		return () => io.disconnect()
	}, [menuKey])

	// reveal on scroll
	useEffect(() => {
		const els = [...document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-in])')]
		const io = new IntersectionObserver(
			(entries) =>
				entries.forEach((e) => {
					if (!e.isIntersecting) return
					e.target.setAttribute('data-in', '')
					io.unobserve(e.target)
				}),
			{ rootMargin: '0px 0px -6% 0px' },
		)
		els.forEach((el) => io.observe(el))
		return () => io.disconnect()
	}, [menuKey])

	// hero parallax
	const heroImg = useRef<HTMLDivElement>(null)
	useEffect(() => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
		let raf = 0
		const onScroll = () => {
			cancelAnimationFrame(raf)
			raf = requestAnimationFrame(() => {
				const y = Math.min(window.scrollY, 900)
				heroImg.current?.style.setProperty('--py', `${y * 0.35}px`)
			})
		}
		window.addEventListener('scroll', onScroll, { passive: true })
		return () => {
			window.removeEventListener('scroll', onScroll)
			cancelAnimationFrame(raf)
		}
	}, [])

	const switchMenu = useCallback(
		(key: MenuKey) => {
			if (key === menuKey) return
			setMenuKey(key)
			setActive(MENUS[key].categories[0]?.id)
			window.history.pushState(null, '', `/menu/${key}`)
		},
		[menuKey],
	)

	const goTo = useCallback(
		(id: string) => {
			setActive(id)
			lockSpy.current = true
			window.history.replaceState(null, '', `/menu/${menuKey}/${id}`)
			document.getElementById(`cat-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
			window.setTimeout(() => (lockSpy.current = false), 900)
		},
		[menuKey],
	)

	const hero = HERO[menuKey]

	return (
		<>
			{/* hero: full-bleed food photo */}
			<header className="cj-mhero on-dark relative isolate overflow-hidden bg-[#06101c] text-white">
				<div ref={heroImg} key={menuKey} className="cj-mhero-photo absolute inset-0 -z-10" aria-hidden>
					{/* eslint-disable-next-line @next/next/no-img-element */}
					<img
						src={`${hero.src}-1280.webp`}
						srcSet={`${hero.src}-1280.webp 1280w, ${hero.src}-2400.webp 2400w`}
						sizes="100vw"
						alt=""
						fetchPriority="high"
						className="size-full object-cover"
						style={{ objectPosition: hero.position }}
					/>
				</div>
				<div aria-hidden className="cj-mhero-shade absolute inset-0 -z-10" />
				{menuKey === 'fried' && (
					<div aria-hidden className="cj-steam">
						<span />
						<span />
						<span />
					</div>
				)}

				<div className="relative mx-auto flex min-h-[min(88svh,46rem)] w-full max-w-7xl flex-col justify-end gap-6 px-4 pt-24 pb-14 md:px-8 md:pb-20">
					<nav aria-label="Breadcrumb" className="cj-in text-sm font-semibold text-white/80" style={{ '--i': 0 } as CSSVars}>
						<Link href="/" className="hover:underline">
							Home
						</Link>{' '}
						/ <span aria-current="page">Menu</span>
					</nav>
					<h1 className="cj-mtitle" aria-label={`Our Menu: ${menu.title}`}>
						<span className="cj-line" aria-hidden>
							<span style={{ '--i': 1 } as CSSVars}>Our</span>
						</span>
						<span className="cj-line text-gold" aria-hidden>
							<span style={{ '--i': 2 } as CSSVars}>Menu</span>
						</span>
					</h1>
					<div className="cj-in" style={{ '--i': 3 } as CSSVars}>
						<MenuToggle value={menuKey} onChange={switchMenu} />
					</div>
					<p key={menuKey} className="lede cj-in max-w-xl text-white/90" style={{ '--i': 4 } as CSSVars}>
						<strong className="text-gold">{menu.tagline}</strong> {menu.description}
					</p>
					<div className="cj-in flex flex-wrap gap-3" style={{ '--i': 5 } as CSSVars}>
						<OrderButton size="lg" />
						{!empty && (
							<a
								href="#explore"
								onClick={(e) => {
									e.preventDefault()
									document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth' })
								}}
								className="action-outline border-white/70 backdrop-blur-sm"
							>
								Explore the menu <span aria-hidden>↓</span>
							</a>
						)}
					</div>
				</div>
			</header>

			{empty ? (
				<ComingSoon onSeeFried={() => switchMenu('fried')} />
			) : (
				<div key={menuKey} className="cj-mbody">
					<CategoryTabs categories={menu.categories} active={active} onSelect={goTo} menuKey={menuKey} />

					{/* category tiles (Chick-fil-A style landing) */}
					<section id="explore" aria-labelledby="explore-h" className="scroll-mt-[var(--header-height)]">
						<div className="mx-auto max-w-7xl px-4 pt-14 pb-6 md:px-8 md:pt-20">
							<div data-reveal className="cj-rise mb-8 text-center md:mb-12">
								<p className="technical text-blue">{menu.title}</p>
								<h2 id="explore-h" className="h1 text-navy cj-underline">
									Explore the menu
								</h2>
							</div>
							<ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
								{menu.categories.map((c, i) => (
									<li key={c.id} data-reveal className="cj-tile-wrap" style={{ '--i': i % 4 } as CSSVars}>
										<a
											href={`/menu/${menuKey}/${c.id}`}
											onClick={(e) => {
												e.preventDefault()
												goTo(c.id)
											}}
											className="cj-tile group/tile"
										>
											<span className="cj-tile-photo">
												<MenuImage
													slug={c.cover ?? c.items.find((x) => x.image)?.image}
													alt=""
													priority={i < 4}
													sizes="(min-width: 1024px) 24vw, (min-width: 768px) 32vw, 48vw"
													className="size-full object-cover"
												/>
											</span>
											<span className="cj-tile-label">
												<span className="font-display text-2xl leading-none uppercase md:text-3xl">{c.title}</span>
												<span className="text-xs font-bold tracking-[0.1em] text-white/80 uppercase">
													{c.items.length} items <span aria-hidden className="cj-tile-arrow">→</span>
												</span>
											</span>
										</a>
									</li>
								))}
							</ul>
						</div>
					</section>

					{/* sections */}
					<div className="mx-auto w-full max-w-7xl space-y-20 px-4 pt-14 pb-24 md:space-y-28 md:px-8">
						{menu.categories.map((cat) => (
							<section
								key={cat.id}
								id={`cat-${cat.id}`}
								data-menu-section={cat.id}
								aria-labelledby={`h-${cat.id}`}
								className="scroll-mt-[calc(var(--header-height)+4.5rem)]"
							>
								<div data-reveal className="cj-rise mb-8 text-center md:mb-12">
									<h2 id={`h-${cat.id}`} className="h1 text-navy cj-underline">
										{cat.title}
									</h2>
									{cat.blurb && <p className="text-navy/70 mx-auto mt-4 max-w-xl text-lg">{cat.blurb}</p>}
								</div>

								<ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 md:gap-y-14 xl:grid-cols-4">
									{cat.items.map((item, i) => (
										<li key={item.id} data-reveal className="cj-item-wrap" style={{ '--i': i % 4 } as CSSVars}>
											<ItemTile item={item} onOpen={() => setOpen(item)} />
										</li>
									))}
								</ul>
							</section>
						))}

						<p className="text-navy/60 text-center text-sm">Prices and availability vary by location.</p>
					</div>
				</div>
			)}

			{/* closing CTA */}
			<section className="on-dark relative isolate overflow-hidden bg-[#06101c] text-white">
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img
					src="/images/menu/hero-fried-1280.webp"
					alt=""
					loading="lazy"
					className="absolute inset-0 -z-10 size-full object-cover opacity-45"
				/>
				<div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#06101c] via-[#06101c]/70 to-[#0076b6]/40" />
				<div data-reveal className="cj-rise section relative flex flex-col items-center gap-6 text-center">
					<p className="technical text-gold">Hungry yet?</p>
					<h2 className="h0 max-w-4xl">Find your Captain Jay’s</h2>
					<p className="lede text-white/85">Pick your store and order ahead for pickup.</p>
					<OrderButton size="lg" label="Find a store & order" />
				</div>
			</section>

			<ItemDialog item={open} onClose={() => setOpen(null)} menuTitle={menu.title} />
		</>
	)
}

function OrderButton({ size = 'md', label = 'Order now', className }: { size?: 'sm' | 'md' | 'lg'; label?: string; className?: string }) {
	return (
		<Link href={ORDER_HREF} className={cn('cj-order', `cj-order-${size}`, className)}>
			<span>{label}</span>
			<span aria-hidden className="cj-order-arrow">
				→
			</span>
		</Link>
	)
}

function MenuToggle({ value, onChange }: { value: MenuKey; onChange: (key: MenuKey) => void }) {
	return (
		<div role="tablist" aria-label="Choose a menu" className="cj-toggle" data-value={value}>
			<span aria-hidden className="cj-toggle-thumb" />
			{(['fried', 'fresh'] as const).map((key) => (
				<button
					key={key}
					type="button"
					role="tab"
					aria-selected={value === key}
					onClick={() => onChange(key)}
					className="cj-toggle-btn"
				>
					{MENUS[key].short}
					<span className="sr-only"> menu</span>
				</button>
			))}
		</div>
	)
}

function CategoryTabs({
	categories,
	active,
	onSelect,
	menuKey,
}: {
	categories: MenuCategory[]
	active?: string
	onSelect: (id: string) => void
	menuKey: MenuKey
}) {
	const scroller = useRef<HTMLUListElement>(null)
	const [ink, setInk] = useState({ x: 0, w: 0 })

	useLayoutEffect(() => {
		const list = scroller.current
		const btn = list?.querySelector<HTMLElement>(`[data-cat="${active}"]`)
		if (!list || !btn) return
		setInk({ x: btn.offsetLeft, w: btn.offsetWidth })
		list.scrollTo({ left: btn.offsetLeft - list.clientWidth / 2 + btn.offsetWidth / 2, behavior: 'smooth' })
	}, [active, menuKey])

	return (
		<nav aria-label="Menu categories" className="sticky-below-header z-10 border-b border-navy/10 bg-white/95 backdrop-blur-md">
			<ul ref={scroller} className="cj-cat-list no-scrollbar relative mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 md:px-8">
				<span aria-hidden className="cj-cat-ink" style={{ transform: `translateX(${ink.x}px)`, width: ink.w }} />
				{categories.map((c) => (
					<li key={c.id} className="shrink-0">
						<a
							href={`/menu/${menuKey}/${c.id}`}
							data-cat={c.id}
							aria-current={c.id === active ? 'true' : undefined}
							onClick={(e) => {
								e.preventDefault()
								onSelect(c.id)
							}}
							className={cn('cj-cat', c.id === active && 'is-active')}
						>
							{c.title}
						</a>
					</li>
				))}
			</ul>
		</nav>
	)
}

function ItemTile({ item, onOpen }: { item: MenuItem; onOpen: () => void }) {
	const badge = item.badge && BADGES[item.badge]
	return (
		<article className="cj-item group/item">
			<button type="button" onClick={onOpen} className="cj-item-hit" aria-haspopup="dialog" aria-label={`${item.name} details`}>
				<span className="cj-item-photo">
					<MenuImage slug={item.image} alt={item.name} className="size-full object-cover" />
				</span>
				{badge && <span className={cn('cj-badge absolute top-3 left-3 z-1', badge.className)}>{badge.label}</span>}
			</button>
			<div className="flex grow flex-col items-center gap-2 px-1 pt-4 text-center">
				<h3 className="text-navy text-base leading-tight font-extrabold md:text-lg">{item.name}</h3>
				{!!item.sizes?.length && (
					<p className="text-navy/60 text-xs font-semibold">
						{item.sizes.length} {item.sizes.length === 1 ? 'option' : 'options'}
					</p>
				)}
				<div className="mt-auto flex flex-wrap items-center justify-center gap-x-3 gap-y-2 pt-2">
					<OrderButton size="sm" label="Order" />
					<button type="button" onClick={onOpen} className="text-blue-deep text-xs font-extrabold tracking-[0.08em] uppercase hover:underline">
						Details
					</button>
				</div>
			</div>
		</article>
	)
}

function ComingSoon({ onSeeFried }: { onSeeFried: () => void }) {
	return (
		<section className="cj-soon relative overflow-hidden" aria-labelledby="soon-h">
			<div aria-hidden className="cj-soon-orbs">
				<span />
				<span />
				<span />
			</div>
			<div data-reveal className="cj-rise section relative flex flex-col items-center gap-6 text-center">
				<span className="cj-soon-pill">
					<span className="cj-soon-dot" aria-hidden /> Coming soon
				</span>
				<h2 id="soon-h" className="h0 text-navy max-w-4xl">
					The Fresh Market menu is on its way
				</h2>
				<p className="lede text-navy/75 mx-auto">
					Fresh fish, shrimp and chicken by the piece, ready to cook at home or fried for you. We’re putting the
					full list together now.
				</p>
				<div className="flex flex-wrap justify-center gap-3">
					<button type="button" onClick={onSeeFried} className="action-navy">
						See the Fried Menu
					</button>
					<OrderButton size="md" label="Find a Fresh Market store" />
				</div>
			</div>
		</section>
	)
}

function ItemDialog({ item, onClose, menuTitle }: { item: MenuItem | null; onClose: () => void; menuTitle: string }) {
	const ref = useRef<HTMLDialogElement>(null)

	useEffect(() => {
		const d = ref.current
		if (!d) return
		if (item && !d.open) d.showModal()
		if (!item && d.open) d.close()
	}, [item])

	return (
		<dialog
			ref={ref}
			onClose={onClose}
			onClick={(e) => e.target === e.currentTarget && onClose()}
			className="cj-dialog"
			aria-labelledby="cj-dialog-title"
		>
			{item && (
				<div className="grid md:grid-cols-[1.1fr_1fr]">
					<div className="relative aspect-[4/3] overflow-hidden bg-white md:aspect-auto">
						<MenuImage
							slug={item.image}
							alt={item.name}
							priority
							sizes="(min-width: 768px) 480px, 100vw"
							className="cj-dialog-img size-full object-cover"
						/>
					</div>
					<div className="flex flex-col gap-4 p-6 md:p-8">
						<p className="technical text-blue-deep">{menuTitle}</p>
						<h2 id="cj-dialog-title" className="h2 text-navy">
							{item.name}
						</h2>
						{item.description && <p className="text-navy/80 leading-relaxed">{item.description}</p>}
						{!!item.sizes?.length && (
							<div className="space-y-2">
								<p className="text-navy text-sm font-extrabold">Choose from</p>
								<ul className="flex flex-wrap gap-2">
									{item.sizes.map((s, i) => (
										<li
											key={s}
											className="cj-chip border-navy/15 text-navy rounded-full border px-3 py-1 text-sm font-semibold"
											style={{ '--i': i } as CSSVars}
										>
											{s}
										</li>
									))}
								</ul>
							</div>
						)}
						<p className="text-navy/60 text-xs">Prices and availability vary by location.</p>
						<div className="mt-auto flex flex-wrap gap-3 pt-2">
							<OrderButton size="lg" className="grow" />
						</div>
					</div>
					<button type="button" onClick={onClose} className="cj-dialog-x" aria-label="Close">
						<span aria-hidden>×</span>
					</button>
				</div>
			)}
		</dialog>
	)
}
