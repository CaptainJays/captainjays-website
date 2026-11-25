'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { MENUS, ORDER_HREF } from '@/content/menu'
import { CloseIcon } from '@/ui/home/icons'
import Glide from '@/ui/glide'
import MenuImage from './menu-image'

/** Hash that opens the panel from anywhere (the nav's "Fresh Market" link uses it). */
export const FRESH_HASH = '#fresh-market'

/**
 * Fresh Market menu as a right-hand side panel (native <dialog>: focus trap,
 * Esc to close, backdrop). Opens from a FreshPanelButton or the #fresh-market hash.
 */
export default function FreshPanel() {
	const ref = useRef<HTMLDialogElement>(null)
	const bodyRef = useRef<HTMLDivElement>(null)
	// items render on first open only: no extra DOM, images or duplicate text on page load
	const [ready, setReady] = useState(false)

	const open = useCallback(() => {
		setReady(true)
		const d = ref.current
		if (d && !d.open) d.showModal()
	}, [])

	const jump = (id: string) =>
		ref.current?.querySelector(`#fp-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

	useEffect(() => {
		const sync = () => window.location.hash === FRESH_HASH && open()
		const onOpen = () => open()
		// Next.js same-page links use pushState (no hashchange), so catch clicks on
		// any "...#fresh-market" link that points at this page and open in place
		const onClick = (e: MouseEvent) => {
			if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return
			const a = (e.target as HTMLElement).closest?.('a[href*="#fresh-market"]') as HTMLAnchorElement | null
			if (!a) return
			const url = new URL(a.href, window.location.href)
			if (url.pathname !== window.location.pathname) return
			e.preventDefault()
			open()
		}
		sync()
		window.addEventListener('hashchange', sync)
		window.addEventListener('cj:fresh-panel', onOpen)
		document.addEventListener('click', onClick, true)
		return () => {
			window.removeEventListener('hashchange', sync)
			window.removeEventListener('cj:fresh-panel', onOpen)
			document.removeEventListener('click', onClick, true)
		}
	}, [open])

	const close = () => {
		ref.current?.close()
		if (window.location.hash === FRESH_HASH) history.replaceState(null, '', window.location.pathname + window.location.search)
	}

	return (
		<dialog
			ref={ref}
			className="mn-panel"
			aria-labelledby="fresh-panel-title"
			onClose={close}
			onClick={(e) => e.target === e.currentTarget && close()}
		>
			<div className="mn-panel__inner">
				<header className="mn-panel__head">
					<div>
						<p className="mn-panel__eyebrow">You buy, we fry</p>
						<h2 id="fresh-panel-title" className="mn-panel__title">
							Fresh Market
						</h2>
					</div>
					<button type="button" className="mn-panel__x" onClick={close} aria-label="Close Fresh Market menu">
						<CloseIcon size={20} />
					</button>
				</header>

				<div className="mn-panel__intro">
					<p>
						Pick fresh fish, shrimp or chicken by the piece. Take it home raw, or hand it back and we’ll season
						and fry it while you wait.
					</p>
					<p className="mn-panel__ebt">
						<span className="mn-ebt">EBT</span>
						Pay for raw fish, shrimp and chicken with EBT. Hot, fried food can’t be paid with EBT.
					</p>
				</div>

				{ready && (
					<nav className="mn-panel__jump" aria-label="Fresh Market sections">
						<Glide item="button" />
						{SECTIONS.map((g) => (
							<button key={g.id} type="button" onClick={() => jump(g.id)}>
								{g.title}
							</button>
						))}
					</nav>
				)}

				<div className="mn-panel__body" ref={bodyRef}>
					{ready &&
						SECTIONS.map((cat) => (
							<section key={cat.id} className="mn-panel__cat" aria-labelledby={`fp-${cat.id}`}>
								<h3 id={`fp-${cat.id}`} className="mn-panel__cat-title">
									{cat.title}
									{cat.ebt && <span className="mn-ebt">EBT</span>}
								</h3>
								{cat.blurb && <p className="mn-panel__cat-blurb">{cat.blurb}</p>}
								<ul className="mn-panel__items">
									{cat.items.map((item, n) => (
										<li key={item.id} className="mn-panel__item" style={{ '--i': Math.min(n, 8) } as React.CSSProperties}>
											<span className="mn-panel__thumb">
												<MenuImage slug={item.image} alt="" sizes="88px" className="size-full object-contain" />
											</span>
											<span className="mn-panel__info">
												<span className="mn-panel__name">{item.name}</span>
												{item.description && <span className="mn-panel__desc">{item.description}</span>}
												{!!item.sizes?.length && (
													<span className="mn-panel__sizes">
														{item.sizes.map((sz) => (
															<span key={sz}>{/^\d+$/.test(sz) ? `${sz} pc` : sz}</span>
														))}
													</span>
												)}
											</span>
										</li>
									))}
								</ul>
							</section>
						))}
				</div>

				<footer className="mn-panel__foot">
					<Link href="/locations?fresh=1" className="mn-btn mn-btn--solid mn-btn--lg" onClick={close}>
						Find a Fresh Market
					</Link>
					<Link href={ORDER_HREF} className="mn-btn mn-btn--outline mn-btn--lg" onClick={close}>
						Order now
					</Link>
				</footer>
			</div>
		</dialog>
	)
}

/** Fresh counter (EBT) first, then the full hot menu sold at Fresh Market stores. */
const SECTIONS = [
	...MENUS.fresh.categories,
	...MENUS.fried.categories.filter((c) => !['condiments', 'spices-and-breading'].includes(c.id)),
]

/** Opens the Fresh Market panel; falls back to the full /menu/fresh page without JS. */
export function FreshPanelButton({ className, children }: { className?: string; children: React.ReactNode }) {
	return (
		<a
			href="/menu/fresh"
			className={className}
			onClick={(e) => {
				if (e.metaKey || e.ctrlKey || e.shiftKey) return
				e.preventDefault()
				window.dispatchEvent(new Event('cj:fresh-panel'))
			}}
		>
			{children}
		</a>
	)
}
