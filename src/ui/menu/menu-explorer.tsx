'use client'

import Link from 'next/link'
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { MENUS, ORDER_HREF, type MenuCategory, type MenuItem, type MenuKey } from '@/content/menu'
import { cn } from '@/lib/utils'
import MenuImage from './menu-image'

const BADGES = {
	new: { label: 'New', className: 'bg-red text-white' },
	'best-seller': { label: 'Best seller', className: 'bg-gold text-navy' },
	spicy: { label: 'Spicy', className: 'bg-red text-white' },
} as const

export default function MenuExplorer({
	initialMenu,
	initialCategory,
}: {
	initialMenu: MenuKey
	initialCategory?: string
}) {
	const [menuKey, setMenuKey] = useState<MenuKey>(initialMenu)
	const menu = MENUS[menuKey]
	const [active, setActive] = useState(initialCategory ?? menu.categories[0]?.id)
	const [open, setOpen] = useState<MenuItem | null>(null)
	const lockSpy = useRef(false)

	// deep link: /menu/fried/wing-dings scrolls to that section
	useEffect(() => {
		if (!initialCategory) return
		const el = document.getElementById(`cat-${initialCategory}`)
		if (el) requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }))
	}, [initialCategory])

	// scroll spy: highlight the category in view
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

	// reveal cards as they scroll in
	useEffect(() => {
		const els = [...document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-in])')]
		const io = new IntersectionObserver(
			(entries) =>
				entries.forEach((e) => {
					if (!e.isIntersecting) return
					e.target.setAttribute('data-in', '')
					io.unobserve(e.target)
				}),
			{ rootMargin: '0px 0px -8% 0px' },
		)
		els.forEach((el) => io.observe(el))
		return () => io.disconnect()
	}, [menuKey])

	const switchMenu = useCallback(
		(key: MenuKey) => {
			if (key === menuKey) return
			setMenuKey(key)
			setActive(MENUS[key].categories[0]?.id)
			window.history.pushState(null, '', `/menu/${key}`)
			const top = document.getElementById('menu-start')
			if (top && top.getBoundingClientRect().top < 0) top.scrollIntoView({ behavior: 'smooth' })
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

	const other = MENUS[menuKey === 'fried' ? 'fresh' : 'fried']
	const heroItems = menu.categories.flatMap((c) => c.items).filter((i) => i.image)
	const heroPicks = [heroItems[2], heroItems[0], heroItems[5]].filter(Boolean)

	return (
		<>
			{/* hero */}
			<header className="cj-menu-hero bg-blue on-dark relative overflow-hidden text-white">
				<div aria-hidden className="cj-menu-hero-glow" />
				<div className="section relative grid items-center gap-10 pt-12 pb-16 md:pt-16 md:pb-20 lg:grid-cols-[1.1fr_1fr]">
					<div className="space-y-6">
						<nav aria-label="Breadcrumb" className="text-sm font-semibold text-white/80">
							<Link href="/" className="hover:underline">
								Home
							</Link>{' '}
							/ <span aria-current="page">Menu</span>
						</nav>
						<h1 className="h0 cj-menu-title" aria-label="Our Menu">
							{['Our', 'Menu'].map((w, i) => (
								<span key={w} className="cj-word" style={{ '--i': i } as React.CSSProperties} aria-hidden>
									{w}
								</span>
							))}
						</h1>
						<MenuToggle value={menuKey} onChange={switchMenu} />
						<p key={menuKey} className="lede cj-fade-up text-white/90">
							<strong className="text-gold">{menu.tagline}</strong> {menu.description}
						</p>
						<div className="flex flex-wrap gap-3">
							<Link href={ORDER_HREF} className="action cj-magnet">
								Order now <span aria-hidden>→</span>
							</Link>
							<button type="button" onClick={() => switchMenu(other.key)} className="action-outline border-white/60">
								See the {other.title}
							</button>
						</div>
					</div>

					<div key={menuKey} className="cj-hero-stack relative mx-auto aspect-square w-full max-w-72 sm:max-w-sm lg:max-w-md" aria-hidden>
						{heroPicks.map((item, i) => (
							<div key={item.id} className="cj-hero-plate" style={{ '--i': i } as React.CSSProperties}>
								<MenuImage slug={item.image} alt="" priority sizes="320px" className="size-full object-cover" />
							</div>
						))}
						<span className="cj-hero-badge">
							<span className="font-display text-3xl leading-none">{countItems(menu.categories)}</span>
							<span className="text-[0.65rem] font-extrabold tracking-[0.12em] uppercase">items</span>
						</span>
					</div>
				</div>

				<Marquee words={menu.categories.map((c) => c.title)} />
			</header>

			{/* sticky category bar */}
			<div id="menu-start" className="scroll-mt-[var(--header-height)]" />
			<CategoryBar categories={menu.categories} active={active} onSelect={goTo} menuKey={menuKey} />

			{/* sections */}
			<div key={menuKey} className="bg-mist/60">
				<div className="mx-auto w-full max-w-7xl space-y-16 px-4 pt-10 pb-20 md:space-y-24 md:px-8 md:pt-14">
					{menu.categories.map((cat, ci) => (
						<section
							key={cat.id}
							id={`cat-${cat.id}`}
							data-menu-section={cat.id}
							aria-labelledby={`h-${cat.id}`}
							className="scroll-mt-[calc(var(--header-height)+5.5rem)] space-y-6"
						>
							<div data-reveal className="cj-reveal flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
								<div className="space-y-1">
									<h2 id={`h-${cat.id}`} className="h2 text-navy">
										{cat.title}
									</h2>
									{cat.blurb && <p className="text-navy/70 max-w-2xl">{cat.blurb}</p>}
								</div>
								<p className="technical text-blue-deep">
									{cat.items.length} {cat.items.length === 1 ? 'item' : 'items'}
								</p>
							</div>

							<ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
								{cat.items.map((item, i) => (
									<li key={item.id} data-reveal className="cj-reveal" style={{ '--i': i % 4 } as React.CSSProperties}>
										<ItemCard item={item} priority={ci === 0 && i < 4} onOpen={() => setOpen(item)} />
									</li>
								))}
							</ul>
						</section>
					))}

					<p className="text-navy/60 text-center text-sm">
						Prices and availability vary by location.
						{menuKey === 'fresh' && ' EBT accepted on eligible fresh (uncooked) items at participating Fresh Market stores.'}
					</p>
				</div>
			</div>

			{/* closing CTA */}
			<section className="bg-navy on-dark relative overflow-hidden text-white">
				<div aria-hidden className="cj-menu-hero-glow opacity-60" />
				<div className="section relative flex flex-col items-center gap-6 text-center">
					<p className="technical text-gold">Hungry yet?</p>
					<h2 className="h1 max-w-3xl">Find your Captain Jay’s and order ahead</h2>
					<Link href={ORDER_HREF} className="action cj-magnet">
						Order now <span aria-hidden>→</span>
					</Link>
				</div>
			</section>

			<ItemDialog item={open} onClose={() => setOpen(null)} menuTitle={menu.title} />
		</>
	)
}

function countItems(categories: MenuCategory[]) {
	return new Set(categories.flatMap((c) => c.items.map((i) => i.name))).size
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

function CategoryBar({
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
		const target = btn.offsetLeft - list.clientWidth / 2 + btn.offsetWidth / 2
		list.scrollTo({ left: target, behavior: 'smooth' })
	}, [active, menuKey])

	return (
		<nav
			aria-label="Menu categories"
			className="sticky-below-header border-navy/10 z-10 border-b bg-white/90 shadow-[0_10px_30px_-20px_rgb(11_37_69/0.35)] backdrop-blur-md"
		>
			<ul ref={scroller} className="cj-cat-list no-scrollbar relative mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 py-2.5 md:px-8">
				<span
					aria-hidden
					className="cj-cat-ink"
					style={{ transform: `translateX(${ink.x}px)`, width: ink.w }}
				/>
				{categories.map((c) => {
					const thumb = c.items.find((i) => i.image)?.image
					const on = c.id === active
					return (
						<li key={c.id} className="shrink-0">
							<a
								href={`/menu/${menuKey}/${c.id}`}
								data-cat={c.id}
								aria-current={on ? 'true' : undefined}
								onClick={(e) => {
									e.preventDefault()
									onSelect(c.id)
								}}
								className={cn('cj-cat', on && 'is-active')}
							>
								<span className="cj-cat-thumb">
									<MenuImage slug={thumb} alt="" sizes="40px" className="size-full object-cover" />
								</span>
								{c.title}
							</a>
						</li>
					)
				})}
			</ul>
		</nav>
	)
}

function ItemCard({ item, priority, onOpen }: { item: MenuItem; priority?: boolean; onOpen: () => void }) {
	const badge = item.badge && BADGES[item.badge]
	return (
		<button type="button" onClick={onOpen} className="cj-card group/card" aria-haspopup="dialog">
			<span className="cj-card-media">
				<MenuImage slug={item.image} alt={item.name} priority={priority} className="size-full object-cover" />
				{badge && (
					<span className={cn('cj-badge absolute top-3 left-3', badge.className)}>{badge.label}</span>
				)}
			</span>
			<span className="flex grow flex-col gap-1.5 p-4 text-left md:p-5">
				<span className="text-navy text-base leading-tight font-extrabold md:text-lg">{item.name}</span>
				{item.description && (
					<span className="text-navy/70 line-clamp-2 text-xs leading-relaxed md:text-sm">{item.description}</span>
				)}
				{!!item.sizes?.length && (
					<span className="text-blue-deep text-xs font-bold">
						{item.sizes.length} {item.sizes.length === 1 ? 'option' : 'options'}
					</span>
				)}
				<span className="cj-card-cta mt-auto pt-2">
					View item <span aria-hidden>→</span>
				</span>
			</span>
		</button>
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
					<div className="bg-mist relative aspect-[4/3] overflow-hidden md:aspect-auto">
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
											style={{ '--i': i } as React.CSSProperties}
										>
											{s}
										</li>
									))}
								</ul>
							</div>
						)}
						<p className="text-navy/60 text-xs">Prices and availability vary by location.</p>
						<div className="mt-auto flex flex-wrap gap-3 pt-2">
							<Link href={ORDER_HREF} className="action grow">
								Order now <span aria-hidden>→</span>
							</Link>
							<button type="button" onClick={onClose} className="action-outline text-navy">
								Close
							</button>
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

function Marquee({ words }: { words: string[] }) {
	const row = words.map((w) => (
		<span key={w} className="flex items-center gap-6">
			{w}
			<span aria-hidden className="text-gold">
				✦
			</span>
		</span>
	))
	return (
		<div aria-hidden className="cj-marquee border-y border-white/15 bg-blue-deep/60 py-3">
			<div className="cj-marquee-track font-display text-2xl tracking-wide uppercase md:text-3xl">
				<div className="flex shrink-0 gap-6 pr-6">{row}</div>
				<div className="flex shrink-0 gap-6 pr-6">{row}</div>
			</div>
		</div>
	)
}
