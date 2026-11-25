'use client'

import { useEffect } from 'react'

/**
 * Turns on motion for the Rewards page.
 * - [data-reveal]          fades/slides in when it enters the viewport
 * - [data-parallax=speed]  drifts with scroll (--py)
 * - [data-progress]        gets --p from 0 → 1 as it crosses the viewport
 * - [data-pointer]         gets --mx/--my (-1 → 1) from the mouse, for 3D depth
 * - [data-tilt]            tilts in 3D toward the mouse (--rx/--ry)
 * - [data-count]           counts up to its number when shown
 * Content is fully visible without JS; motion only starts once this runs.
 */
export default function RewardsMotion({ rootId }: { rootId: string }) {
	useEffect(() => {
		const root = document.getElementById(rootId)
		if (!root) return

		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
		root.dataset.motion = reduce ? 'reduced' : 'on'
		if (reduce) return

		const countUp = (el: HTMLElement) => {
			const to = Number(el.dataset.count)
			const start = performance.now()
			const step = (t: number) => {
				const k = Math.min(1, (t - start) / 1400)
				el.textContent = Math.round(to * (1 - Math.pow(1 - k, 4))).toLocaleString()
				if (k < 1) requestAnimationFrame(step)
			}
			requestAnimationFrame(step)
		}

		const io = new IntersectionObserver(
			(entries) => {
				for (const e of entries) {
					if (!e.isIntersecting) continue
					const el = e.target as HTMLElement
					el.dataset.shown = ''
					if (el.dataset.count) countUp(el)
					io.unobserve(el)
				}
			},
			{ rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
		)
		root.querySelectorAll('[data-reveal],[data-count]').forEach((el) => io.observe(el))

		const parallax = Array.from(root.querySelectorAll<HTMLElement>('[data-parallax]'))
		const progress = Array.from(root.querySelectorAll<HTMLElement>('[data-progress]'))

		let raf = 0
		const tick = () => {
			raf = 0
			const vh = window.innerHeight
			for (const el of parallax) {
				const r = el.getBoundingClientRect()
				if (r.bottom < -300 || r.top > vh + 300) continue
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

		// mouse-driven depth + tilt (fine pointers only)
		const fine = window.matchMedia('(pointer: fine)').matches
		const pointerZones = Array.from(root.querySelectorAll<HTMLElement>('[data-pointer]'))
		const tilts = Array.from(root.querySelectorAll<HTMLElement>('[data-tilt]'))
		const cleanups: (() => void)[] = []

		if (fine) {
			for (const zone of pointerZones) {
				const move = (e: PointerEvent) => {
					const r = zone.getBoundingClientRect()
					zone.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3))
					zone.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3))
				}
				const leave = () => {
					zone.style.setProperty('--mx', '0')
					zone.style.setProperty('--my', '0')
				}
				zone.addEventListener('pointermove', move)
				zone.addEventListener('pointerleave', leave)
				cleanups.push(() => {
					zone.removeEventListener('pointermove', move)
					zone.removeEventListener('pointerleave', leave)
				})
			}
			for (const card of tilts) {
				const move = (e: PointerEvent) => {
					const r = card.getBoundingClientRect()
					const x = (e.clientX - r.left) / r.width
					const y = (e.clientY - r.top) / r.height
					card.style.setProperty('--ry', `${((x - 0.5) * 16).toFixed(2)}deg`)
					card.style.setProperty('--rx', `${((0.5 - y) * 16).toFixed(2)}deg`)
					card.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`)
					card.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`)
				}
				const leave = () => {
					card.style.setProperty('--ry', '0deg')
					card.style.setProperty('--rx', '0deg')
				}
				card.addEventListener('pointermove', move)
				card.addEventListener('pointerleave', leave)
				cleanups.push(() => {
					card.removeEventListener('pointermove', move)
					card.removeEventListener('pointerleave', leave)
				})
			}
		}

		return () => {
			io.disconnect()
			cancelAnimationFrame(raf)
			window.removeEventListener('scroll', onScroll)
			window.removeEventListener('resize', onScroll)
			cleanups.forEach((c) => c())
		}
	}, [rootId])

	return null
}
