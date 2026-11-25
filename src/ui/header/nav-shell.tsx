'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { CloseIcon, MenuIcon } from '@/ui/home/icons'

/**
 * Floating glass pill. Once the page scrolls the pill loses its top gap and
 * its glass layer stretches to the viewport edges (cava.com behaviour).
 */
export default function NavShell({
	logo,
	trailing,
	children,
}: {
	logo: React.ReactNode
	trailing: React.ReactNode
	children: React.ReactNode
}) {
	const ref = useRef<HTMLElement>(null)
	const [scrolled, setScrolled] = useState(false)
	const [open, setOpen] = useState(false)
	const pathname = usePathname()

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 0)
		onScroll()
		window.addEventListener('scroll', onScroll, { passive: true })
		return () => window.removeEventListener('scroll', onScroll)
	}, [])

	// publish height for :target scroll offsets
	useEffect(() => {
		const el = ref.current
		if (!el) return
		const set = () =>
			document.documentElement.style.setProperty('--header-height', `${el.offsetHeight}px`)
		set()
		const ro = new ResizeObserver(set)
		ro.observe(el)
		return () => ro.disconnect()
	}, [])

	useEffect(() => setOpen(false), [pathname])

	// sliding hover pill: moved with transform/width straight on the DOM (no re-renders)
	const linksRef = useRef<HTMLUListElement>(null)
	const glideRef = useRef<HTMLLIElement>(null)
	// same gliding pill inside each dropdown (moves vertically between its links)
	const menuGlideTo = (target: EventTarget) => {
		const link = (target as HTMLElement).closest?.('.hp-nav__menu a') as HTMLElement | null
		const menu = link?.closest('.hp-nav__menu') as HTMLElement | null
		const pill = menu?.querySelector<HTMLElement>('.hp-nav__menu-glide')
		if (!link || !menu || !pill) return false
		const from = menu.getBoundingClientRect()
		const to = link.getBoundingClientRect()
		const shown = pill.dataset.on === 'true'
		if (!shown) pill.dataset.instant = 'true'
		pill.style.setProperty('--y', `${to.top - from.top}px`)
		pill.style.setProperty('--h', `${to.height}px`)
		pill.dataset.on = 'true'
		if (!shown) requestAnimationFrame(() => delete pill.dataset.instant)
		return true
	}
	const hideMenuGlides = () =>
		linksRef.current?.querySelectorAll<HTMLElement>('.hp-nav__menu-glide').forEach((p) => (p.dataset.on = 'false'))

	const glideTo = (target: EventTarget) => {
		if (menuGlideTo(target)) return
		if (!(target as HTMLElement).closest?.('.hp-nav__menu')) hideMenuGlides()
		const pill = glideRef.current
		const list = linksRef.current
		const link = (target as HTMLElement).closest?.('.hp-nav__link') as HTMLElement | null
		if (!pill || !list || !link || !list.contains(link)) return
		const from = list.getBoundingClientRect()
		const to = link.getBoundingClientRect()
		const shown = pill.dataset.on === 'true'
		// first hover appears in place; later hovers glide from the previous link
		if (!shown) pill.dataset.instant = 'true'
		pill.style.setProperty('--x', `${to.left - from.left}px`)
		pill.style.setProperty('--w', `${to.width}px`)
		pill.dataset.on = 'true'
		if (!shown) requestAnimationFrame(() => delete pill.dataset.instant)
	}
	const hideGlide = () => {
		if (glideRef.current) glideRef.current.dataset.on = 'false'
		hideMenuGlides()
	}

	useEffect(() => {
		if (!open) return
		const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
		window.addEventListener('keydown', onKey)
		return () => window.removeEventListener('keydown', onKey)
	}, [open])

	return (
		<header
			ref={ref}
			role="banner"
			className={cn('hp-nav', scrolled && 'is-scrolled', open && 'menu-open')}
		>
			<nav className="hp-nav__inner" aria-label="Main">
				<div className="hp-nav__leading">
					<button
						className="hp-nav__hamburger"
						type="button"
						aria-expanded={open}
						aria-controls="hp-nav-links"
						aria-label={open ? 'Close menu' : 'Open menu'}
						onClick={() => setOpen((o) => !o)}
					>
						{open ? <CloseIcon size={24} /> : <MenuIcon />}
					</button>
					{logo}
					<ul
						className="hp-nav__links"
						id="hp-nav-links"
						ref={linksRef}
						onPointerOver={(e) => glideTo(e.target)}
						onFocus={(e) => glideTo(e.target)}
						onPointerLeave={hideGlide}
						onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && hideGlide()}
					>
						{/* the gold pill that glides between links (cf. Aceternity's layoutId hover) */}
						<li className="hp-nav__glide" ref={glideRef} aria-hidden="true" role="presentation" />
						{children}
					</ul>
				</div>
				<div className="hp-nav__trailing">{trailing}</div>
			</nav>
		</header>
	)
}
