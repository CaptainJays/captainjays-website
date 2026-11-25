'use client'

import { Children, useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

/**
 * Transform-driven slider (cava.com behaviour): no native scroll, so a trackpad or
 * touch swipe never rubber-bands. Drag, horizontal wheel, arrow keys and the dots
 * all step one card; the next card peeks in from the right.
 */
export default function Track({ children, label }: { children: React.ReactNode; label: string }) {
	const slides = Children.toArray(children)
	const count = slides.length
	const [index, setIndex] = useState(0)
	const [dx, setDx] = useState(0)
	const [dragging, setDragging] = useState(false)
	const ref = useRef<HTMLDivElement>(null)
	const drag = useRef<{ x: number; y: number; axis?: 'x' | 'y'; moved: boolean } | null>(null)
	const wheelLock = useRef(0)
	const wheelSum = useRef(0)

	const go = (i: number) => setIndex(Math.max(0, Math.min(count - 1, i)))

	// horizontal trackpad swipes step a card and never reach the page (no bounce / back-swipe)
	useEffect(() => {
		const el = ref.current
		if (!el) return
		const onWheel = (e: WheelEvent) => {
			if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
			e.preventDefault()
			if (Date.now() < wheelLock.current) return
			wheelSum.current += e.deltaX
			if (Math.abs(wheelSum.current) > 40) {
				setIndex((i) => Math.max(0, Math.min(count - 1, i + Math.sign(wheelSum.current))))
				wheelSum.current = 0
				wheelLock.current = Date.now() + 650
			}
		}
		el.addEventListener('wheel', onWheel, { passive: false })
		return () => el.removeEventListener('wheel', onWheel)
	}, [count])

	const onPointerDown = (e: React.PointerEvent) => {
		if (e.pointerType === 'mouse' && e.button !== 0) return
		drag.current = { x: e.clientX, y: e.clientY, moved: false }
	}
	const onPointerMove = (e: React.PointerEvent) => {
		const d = drag.current
		if (!d) return
		const mx = e.clientX - d.x
		const my = e.clientY - d.y
		if (!d.axis && Math.hypot(mx, my) > 6) {
			d.axis = Math.abs(mx) > Math.abs(my) ? 'x' : 'y'
			if (d.axis === 'x') {
				;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
				setDragging(true)
			}
		}
		if (d.axis !== 'x') return
		d.moved = true
		// resist past the ends instead of bouncing
		const atEdge = (index === 0 && mx > 0) || (index === count - 1 && mx < 0)
		setDx(atEdge ? mx / 4 : mx)
	}
	const onPointerUp = () => {
		const d = drag.current
		if (d?.axis === 'x' && Math.abs(dx) > 60) go(index + (dx < 0 ? 1 : -1))
		setDx(0)
		setDragging(false)
		// let the click guard see `moved`, then clear
		setTimeout(() => (drag.current = null), 0)
	}

	return (
		<div
			className="hp-promo__viewport"
			ref={ref}
			role="region"
			aria-roledescription="carousel"
			aria-label={label}
			onKeyDown={(e) => {
				if (e.key === 'ArrowRight') go(index + 1)
				if (e.key === 'ArrowLeft') go(index - 1)
			}}
		>
			<ul
				className={cn('hp-promo__track', dragging && 'is-dragging')}
				style={{ '--index': index, '--dx': `${dx}px` } as React.CSSProperties}
				onPointerDown={onPointerDown}
				onPointerMove={onPointerMove}
				onPointerUp={onPointerUp}
				onPointerCancel={onPointerUp}
				onClickCapture={(e) => {
					if (drag.current?.moved) {
						e.preventDefault()
						e.stopPropagation()
					}
				}}
			>
				{slides.map((slide, i) => (
					<li
						key={i}
						className="hp-promo__item"
						aria-roledescription="slide"
						aria-label={`${i + 1} of ${count}`}
						onFocusCapture={() => i !== index && go(i)}
						onClickCapture={(e) => {
							// a click on the peeking card brings it in instead of following its link
							if (i === index) return
							e.preventDefault()
							go(i)
						}}
					>
						{slide}
					</li>
				))}
			</ul>

			{count > 1 && (
				<div className="hp-dots">
					{slides.map((_, i) => (
						<button
							key={i}
							type="button"
							aria-label={`Show slide ${i + 1}`}
							aria-current={i === index}
							onClick={() => go(i)}
						/>
					))}
				</div>
			)}
		</div>
	)
}
