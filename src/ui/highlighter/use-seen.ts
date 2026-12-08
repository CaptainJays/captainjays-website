'use client'

import { useEffect, useState, type RefObject } from 'react'

/**
 * True once the element has scrolled into view, and also when the page opens already scrolled
 * past it (a reload half way down, a back button, a #link), so a reveal can never stay hidden.
 */
export function useSeen(ref: RefObject<Element | null>, rootMargin = '0px 0px -15% 0px') {
	const [seen, setSeen] = useState(false)
	useEffect(() => {
		const el = ref.current
		if (!el || seen) return
		const io = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
					setSeen(true)
					io.disconnect()
				}
			},
			{ rootMargin },
		)
		io.observe(el)
		return () => io.disconnect()
	}, [ref, rootMargin, seen])
	return seen
}
