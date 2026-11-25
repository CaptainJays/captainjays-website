'use client'

import { useEffect, useRef, useState } from 'react'

/** ARIA tabs with arrow-key support and a dots pill for the phone carousel. */
export default function Tabs({
	id,
	labels,
	panels,
}: {
	id: string
	labels: string[]
	panels: React.ReactNode[]
}) {
	const [active, setActive] = useState(0)
	const [slide, setSlide] = useState(0)
	const [count, setCount] = useState(0)
	const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
	const panelRef = useRef<HTMLDivElement>(null)
	const entered = useRef(false)

	const select = (i: number, focus = false) => {
		const next = (i + labels.length) % labels.length
		setActive(next)
		if (focus) tabRefs.current[next]?.focus()
	}

	// phone carousel: dots follow the scroll position
	useEffect(() => {
		const track = panelRef.current?.querySelector<HTMLElement>('.hp-cards')
		if (!track) return
		setCount(track.children.length)
		track.scrollLeft = 0
		const onScroll = () => {
			const max = track.scrollWidth - track.clientWidth
			setSlide(max > 0 ? Math.round((track.scrollLeft / max) * (track.children.length - 1)) : 0)
		}
		onScroll()
		track.addEventListener('scroll', onScroll, { passive: true })
		return () => track.removeEventListener('scroll', onScroll)
	}, [active])

	useEffect(() => {
		if (!entered.current) {
			entered.current = true
			return
		}
		const el = panelRef.current
		el?.classList.remove('is-entering')
		void el?.offsetWidth
		el?.classList.add('is-entering')
	}, [active])

	return (
		<>
			<div className="hp-tabs__list" role="tablist" aria-label="Menu picks">
				{labels.map((label, i) => (
					<button
						key={i}
						ref={(el) => {
							tabRefs.current[i] = el
						}}
						className="hp-tab"
						role="tab"
						id={`${id}-tab-${i}`}
						aria-selected={i === active}
						aria-controls={`${id}-panel`}
						tabIndex={i === active ? 0 : -1}
						onClick={() => select(i)}
						onKeyDown={(e) => {
							const keys: Record<string, number> = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: labels.length - 1 }
							if (!(e.key in keys)) return
							e.preventDefault()
							select(keys[e.key], true)
						}}
					>
						{label}
					</button>
				))}
			</div>

			<div
				ref={panelRef}
				className="hp-tabs__panel"
				role="tabpanel"
				id={`${id}-panel`}
				aria-labelledby={`${id}-tab-${active}`}
			>
				{panels[active]}
			</div>

			{count > 1 && (
				<div className="hp-dots" aria-hidden="true">
					{Array.from({ length: count }, (_, i) => (
						<button key={i} type="button" tabIndex={-1} aria-current={i === slide} />
					))}
				</div>
			)}
		</>
	)
}
