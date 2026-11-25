'use client'

import { useEffect } from 'react'

/**
 * Turns on scroll motion for the Rewards page.
 * - [data-reveal] elements fade/slide in when they enter the viewport
 * - [data-parallax="<speed>"] elements drift with scroll via --py
 * - [data-progress] elements get --p (0 → 1) as they cross the viewport
 * Content is fully visible without JS; motion only starts once this runs.
 */
export default function RewardsMotion({ rootId }: { rootId: string }) {
	useEffect(() => {
		const root = document.getElementById(rootId)
		if (!root) return

		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
		root.dataset.motion = reduce ? 'reduced' : 'on'
		if (reduce) return

		const io = new IntersectionObserver(
			(entries) => {
				for (const e of entries) {
					if (e.isIntersecting) {
						;(e.target as HTMLElement).dataset.shown = ''
						io.unobserve(e.target)
					}
				}
			},
			{ rootMargin: '0px 0px -12% 0px', threshold: 0.12 },
		)
		root.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))

		const parallax = Array.from(root.querySelectorAll<HTMLElement>('[data-parallax]'))
		const progress = Array.from(root.querySelectorAll<HTMLElement>('[data-progress]'))

		let raf = 0
		const tick = () => {
			raf = 0
			const vh = window.innerHeight
			for (const el of parallax) {
				const r = el.getBoundingClientRect()
				if (r.bottom < -200 || r.top > vh + 200) continue
				const speed = Number(el.dataset.parallax) || 0.15
				const center = r.top + r.height / 2 - vh / 2
				el.style.setProperty('--py', `${(-center * speed).toFixed(1)}px`)
			}
			for (const el of progress) {
				const r = el.getBoundingClientRect()
				const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)))
				el.style.setProperty('--p', p.toFixed(3))
			}
		}
		const onScroll = () => {
			if (!raf) raf = requestAnimationFrame(tick)
		}
		tick()
		window.addEventListener('scroll', onScroll, { passive: true })
		window.addEventListener('resize', onScroll)

		return () => {
			io.disconnect()
			cancelAnimationFrame(raf)
			window.removeEventListener('scroll', onScroll)
			window.removeEventListener('resize', onScroll)
		}
	}, [rootId])

	return null
}
