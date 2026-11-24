'use client'

import { useEffect, useRef } from 'react'

/**
 * Moves its child vertically relative to scroll (speed 0.1 = subtle).
 * Uses a single rAF-throttled scroll listener and transforms only, so it
 * never triggers layout. Disabled for reduced motion.
 */
export default function Parallax({
	speed = 0.12,
	className,
	children,
	style,
}: {
	speed?: number
	className?: string
	children: React.ReactNode
	style?: React.CSSProperties
}) {
	const ref = useRef<HTMLDivElement>(null)

	useEffect(() => {
		const el = ref.current
		if (!el) return
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

		let frame = 0
		const update = () => {
			frame = 0
			const r = el.getBoundingClientRect()
			const center = r.top + r.height / 2 - window.innerHeight / 2
			el.style.translate = `0 ${(-center * speed).toFixed(1)}px`
		}
		const onScroll = () => {
			if (!frame) frame = requestAnimationFrame(update)
		}

		update()
		window.addEventListener('scroll', onScroll, { passive: true })
		window.addEventListener('resize', onScroll)
		return () => {
			cancelAnimationFrame(frame)
			window.removeEventListener('scroll', onScroll)
			window.removeEventListener('resize', onScroll)
		}
	}, [speed])

	return (
		<div ref={ref} className={className} style={style}>
			{children}
		</div>
	)
}
