'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Hero slide controller. CSS times each slide (the active segment's fill animation);
 * when it ends we move on. Hover, keyboard focus, the ticker's pause button
 * (.is-paused on [data-hero-media]) and reduced motion all hold the current slide.
 */
export default function HeroSlides({ count }: { count: number }) {
	const ref = useRef<HTMLDivElement>(null)
	const [active, setActive] = useState(0)

	// show the active slide, hide the rest from assistive tech and the tab order
	useEffect(() => {
		const hero = ref.current?.closest('.hp-hero')
		if (!hero) return
		hero.querySelectorAll<HTMLElement>(':scope > .hp-hero__slide').forEach((slide, i) => {
			const on = i === active
			slide.classList.toggle('is-active', on)
			slide.toggleAttribute('inert', !on)
			if (on) slide.removeAttribute('aria-hidden')
			else slide.setAttribute('aria-hidden', 'true')
		})
		const video = hero.querySelector<HTMLVideoElement>('.hp-hero__video')
		if (video && active !== 0) video.pause()
		else if (video && !hero.classList.contains('is-paused') && !matchMedia('(prefers-reduced-motion: reduce)').matches)
			video.play().catch(() => {})
	}, [active])

	// the video fades in over its poster once frames are actually playing;
	// it follows the global pause and never autoplays under reduced motion
	useEffect(() => {
		const hero = ref.current?.closest('.hp-hero')
		const video = hero?.querySelector<HTMLVideoElement>('.hp-hero__video')
		if (!hero || !video) return
		const reduce = matchMedia('(prefers-reduced-motion: reduce)')
		const onPlaying = () => video.classList.add('is-playing')
		video.addEventListener('playing', onPlaying)
		if (!video.paused) onPlaying()
		if (reduce.matches) video.pause()
		const observer = new MutationObserver(() => {
			if (hero.classList.contains('is-paused')) video.pause()
			else if (!reduce.matches && hero.querySelector('.hp-hero__slide.is-active')?.hasAttribute('data-has-video'))
				video.play().catch(() => {})
		})
		observer.observe(hero, { attributes: true, attributeFilter: ['class'] })
		return () => {
			video.removeEventListener('playing', onPlaying)
			observer.disconnect()
		}
	}, [])

	return (
		<div className="hp-hero__segs" ref={ref} role="group" aria-label="Hero slides">
			{Array.from({ length: count }, (_, i) => (
				<button
					key={i}
					type="button"
					className="hp-hero__seg"
					aria-label={`Show slide ${i + 1} of ${count}`}
					aria-current={i === active ? 'true' : undefined}
					onClick={() => setActive(i)}
				>
					<i key={i === active ? `on-${active}` : 'off'} onAnimationEnd={() => setActive((active + 1) % count)} />
				</button>
			))}
		</div>
	)
}
