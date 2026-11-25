'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/lib/utils'
import './menu-drawer.css'

export type DrawerCategory = { id: string; title: string; thumb?: string }

/** Opens the drawer from anywhere on the page (e.g. "All categories" on a category page). */
export const OPEN_MENU_EVENT = 'cj:open-menu'

type Step = 'pick' | 'fried' | 'fresh'
const PICKS = [
	{ key: 'fried', title: 'Fried Menu', photo: '/images/menu/cover-specials-800.webp' },
	{ key: 'fresh', title: 'Fresh Market Menu', photo: '/images/menu/cover-fresh-800.webp' },
] as const

/**
 * Chick-fil-A style "Menu" nav item: a left slide-out panel under the header that lists
 * every category with a thumbnail. We have two menus, so it first asks which one (Fried or Fresh Market).
 */
export default function MenuDrawer({ fried, label = 'Menu' }: { fried: DrawerCategory[]; label?: string }) {
	const [open, setOpen] = useState(false)
	const [step, setStep] = useState<Step>('pick')
	const [mounted, setMounted] = useState(false)
	const pathname = usePathname()
	const btn = useRef<HTMLButtonElement>(null)
	const panel = useRef<HTMLDivElement>(null)

	useEffect(() => setMounted(true), [])
	useEffect(() => setOpen(false), [pathname])

	useEffect(() => {
		const onOpen = () => {
			// "All categories" on a category page jumps straight to that menu's list
			setStep(pathname.startsWith('/menu/fresh') ? 'fresh' : 'fried')
			setOpen(true)
		}
		window.addEventListener(OPEN_MENU_EVENT, onOpen)
		return () => window.removeEventListener(OPEN_MENU_EVENT, onOpen)
	}, [pathname])

	useEffect(() => {
		if (!open) return
		// the mobile nav list sits above the panel, so fold it away first
		window.dispatchEvent(new Event('cj:close-nav'))
		const root = document.documentElement
		root.classList.add('mnd-lock')
		const onKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape') {
				setOpen(false)
				btn.current?.focus()
			}
		}
		window.addEventListener('keydown', onKey)
		requestAnimationFrame(() => panel.current?.querySelector<HTMLElement>('button, a')?.focus())
		return () => {
			root.classList.remove('mnd-lock')
			window.removeEventListener('keydown', onKey)
		}
	}, [open])

	// keep keyboard focus inside the step that just appeared
	useEffect(() => {
		if (open) panel.current?.querySelector<HTMLElement>('.mnd-step button, .mnd-step a')?.focus({ preventScroll: true })
	}, [step, open])

	const current = pathname.match(/^\/menu\/(fried|fresh)\/([^/]+)/)?.[2]

	return (
		<>
			<button
				ref={btn}
				type="button"
				className={cn('hp-nav__link', open && 'is-open')}
				aria-expanded={open}
				aria-controls="mnd-panel"
				onClick={() => {
					// two menus, so the header always asks which one first
					if (!open) setStep('pick')
					setOpen((o) => !o)
				}}
			>
				{label}
			</button>
			{mounted &&
				createPortal(
					<div className="mnd" data-open={open || undefined}>
						<div className="mnd-scrim" onClick={() => setOpen(false)} aria-hidden />
						<div
							ref={panel}
							id="mnd-panel"
							className="mnd-panel"
							role="dialog"
							aria-modal="true"
							aria-label="Menu"
							inert={!open}
						>
							<div className="mnd-scroll" key={step}>
								{step === 'pick' ? (
									<div className="mnd-step">
										<p className="mnd-kicker">Our menus</p>
										<p className="mnd-title">Which menu would you like?</p>
										<ul className="mnd-pick">
											{PICKS.map((p, i) => (
												<li key={p.key} style={{ '--i': i } as React.CSSProperties}>
													<button type="button" className="mnd-card" onClick={() => setStep(p.key)}>
														<span className="mnd-card__img">
															{/* eslint-disable-next-line @next/next/no-img-element */}
															<img src={p.photo} alt="" loading="lazy" decoding="async" />
														</span>
														<span className="mnd-card__text">
															<span className="mnd-card__name">{p.title}</span>
															<span className="mnd-card__sub">
																{p.key === 'fried' ? `${fried.length} categories` : 'Coming soon'}
															</span>
														</span>
														<span className="mnd-card__go" aria-hidden>
															→
														</span>
													</button>
												</li>
											))}
										</ul>
									</div>
								) : (
									<div className="mnd-step">
										<button type="button" className="mnd-back" onClick={() => setStep('pick')}>
											<span aria-hidden>←</span> All menus
										</button>
										<p className="mnd-title">{step === 'fried' ? 'Fried Menu' : 'Fresh Market Menu'}</p>
										{step === 'fried' ? (
											<>
												<ul className="mnd-list">
													{fried.map((c, i) => (
														<li key={c.id} style={{ '--i': i } as React.CSSProperties}>
															<Link
																href={`/menu/fried/${c.id}`}
																className="mnd-row"
																aria-current={current === c.id ? 'page' : undefined}
															>
																<span className="mnd-thumb">
																	{c.thumb && (
																		// eslint-disable-next-line @next/next/no-img-element
																		<img src={c.thumb} alt="" width={56} height={56} loading="lazy" decoding="async" />
																	)}
																</span>
																<span className="mnd-name">{c.title}</span>
															</Link>
														</li>
													))}
												</ul>
												<Link href="/menu/fried" className="mnd-all">
													Explore all
												</Link>
											</>
										) : (
											<div className="mnd-soon">
												<span className="mnd-soon__tag">Coming soon</span>
												<p className="mnd-soon__body">
													Fresh fish, shrimp and chicken by the piece, to cook at home or have us fry for you.
												</p>
												<Link href="/menu/fresh" className="mnd-all">
													Learn more
												</Link>
											</div>
										)}
									</div>
								)}
								<hr className="mnd-rule" />
								<Link href="/locations" className="mnd-foot">
									Find a store to order
								</Link>
							</div>
						</div>
					</div>,
					document.body,
				)}
		</>
	)
}

/** Opens the header Menu drawer on this menu's category list (replaces the old chip bar). */
export function OpenMenuButton({ className, children }: { className?: string; children: React.ReactNode }) {
	return (
		<button
			type="button"
			className={className}
			aria-haspopup="dialog"
			onClick={() => window.dispatchEvent(new Event(OPEN_MENU_EVENT))}
		>
			{children}
		</button>
	)
}
