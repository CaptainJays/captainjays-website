'use client'

import { useEffect } from 'react'

/** Adds data-in to [data-reveal] elements as they scroll into view (CSS does the motion). */
export default function Reveal() {
	useEffect(() => {
		const els = [...document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-in])')]
		if (!('IntersectionObserver' in window)) {
			els.forEach((el) => el.setAttribute('data-in', ''))
			return
		}
		const io = new IntersectionObserver(
			(entries) =>
				entries.forEach((e) => {
					if (!e.isIntersecting) return
					e.target.setAttribute('data-in', '')
					io.unobserve(e.target)
				}),
			{ rootMargin: '0px 0px -6% 0px' },
		)
		els.forEach((el) => io.observe(el))
		return () => io.disconnect()
	}, [])
	return null
}
