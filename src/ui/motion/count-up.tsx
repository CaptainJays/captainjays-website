'use client'

import { useEffect, useRef, useState } from 'react'

/** Counts from 0 to `value` once visible. Renders the final value on the server for SEO. */
export default function CountUp({
	value,
	duration = 1400,
	decimals = 0,
}: {
	value: number
	duration?: number
	decimals?: number
}) {
	const ref = useRef<HTMLSpanElement>(null)
	const [display, setDisplay] = useState(value)

	useEffect(() => {
		const el = ref.current
		if (!el) return
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

		setDisplay(0)
		const io = new IntersectionObserver(([entry]) => {
			if (!entry.isIntersecting) return
			io.disconnect()
			const start = performance.now()
			const tick = (now: number) => {
				const t = Math.min(1, (now - start) / duration)
				const eased = 1 - Math.pow(1 - t, 3)
				setDisplay(value * eased)
				if (t < 1) requestAnimationFrame(tick)
			}
			requestAnimationFrame(tick)
		})
		io.observe(el)
		return () => io.disconnect()
	}, [value, duration])

	return <span ref={ref}>{display.toFixed(decimals)}</span>
}
