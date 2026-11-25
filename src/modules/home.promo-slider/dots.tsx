'use client'

import { useEffect, useState } from 'react'

/** Dots pill that tracks and drives a scroll-snap track. */
export default function Dots({ trackId, count, label = 'Go to slide' }: { trackId: string; count: number; label?: string }) {
	const [active, setActive] = useState(0)

	useEffect(() => {
		const track = document.getElementById(trackId)
		if (!track) return
		const onScroll = () => {
			const max = track.scrollWidth - track.clientWidth
			const i = max > 0 ? Math.round((track.scrollLeft / max) * (count - 1)) : 0
			setActive(i)
			;[...track.children].forEach((el, j) => el.classList.toggle('is-active', j === i))
		}
		onScroll()
		track.addEventListener('scroll', onScroll, { passive: true })
		return () => track.removeEventListener('scroll', onScroll)
	}, [trackId, count])

	const go = (i: number) => {
		const track = document.getElementById(trackId)
		const slide = track?.children[i] as HTMLElement | undefined
		if (!track || !slide) return
		const pad = parseFloat(getComputedStyle(track).scrollPaddingLeft) || 0
		track.scrollTo({ left: slide.offsetLeft - pad, behavior: 'smooth' })
	}

	return (
		<div className="hp-dots">
			{Array.from({ length: count }, (_, i) => (
				<button
					key={i}
					type="button"
					aria-label={`${label} ${i + 1}`}
					aria-current={i === active}
					onClick={() => go(i)}
				/>
			))}
		</div>
	)
}
