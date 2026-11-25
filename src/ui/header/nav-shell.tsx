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
					<ul className="hp-nav__links" id="hp-nav-links">
						{children}
					</ul>
				</div>
				<div className="hp-nav__trailing">{trailing}</div>
			</nav>
		</header>
	)
}
