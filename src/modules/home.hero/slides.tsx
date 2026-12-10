'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Hero slide controller. CSS times each photo or graphic slide (the active segment's fill animation);
 * when it ends we move on. A film slide (data-film) plays its video from the start instead, the
 * segment fills with the video's progress, and the slide moves on at its Sanity "seconds" (data-seconds)
 * or, without one, when the video ends; if the
 * video cannot play (reduced motion, autoplay refused) it falls back to the CSS timer.
 * Hover, keyboard focus, the ticker's pause button (.is-paused on [data-hero-media]) and reduced
 * motion all hold the current slide.
 */
export default function HeroSlides({ count }: { count: number }) {
	const ref = useRef<HTMLDivElement>(null)
	const [active, setActive] = useState(0)
	const [films, setFilms] = useState<boolean[]>([])
	const [fallback, setFallback] = useState<Record<number, boolean>>({})

	const slidesOf = (hero: Element) => [...hero.querySelectorAll<HTMLElement>(':scope > .hp-hero__slide')]

	// which slides carry a film
	useEffect(() => {
		const hero = ref.current?.closest('.hp-hero')
		if (hero) setFilms(slidesOf(hero).map((s) => s.hasAttribute('data-film')))
	}, [])

	// show the active slide, hide the rest from assistive tech and the tab order
	useEffect(() => {
		const hero = ref.current?.closest('.hp-hero')
		if (!hero) return
		slidesOf(hero).forEach((slide, i) => {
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

	// film slides: play the active one from the start, pause the others, drive its segment, move on at the end
	useEffect(() => {
		const hero = ref.current?.closest('.hp-hero')
		if (!hero) return
		const slides = slidesOf(hero)
		const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
		slides.forEach((slide, i) => {
			const film = slide.querySelector<HTMLVideoElement>('.hp-hero__film')
			if (film && i !== active) film.pause()
		})
		// no preloading of the next film: video is the heaviest asset and counts against the media quota,
		// so a film only downloads once its slide is actually showing (its poster covers the start)
		const film = slides[active]?.querySelector<HTMLVideoElement>('.hp-hero__film')
		if (!film) return
		const bar = ref.current?.querySelectorAll<HTMLElement>('.hp-hero__seg i')[active]
		if (reduce) {
			setFallback((f) => ({ ...f, [active]: true }))
			return
		}

		let frame = 0
		let done = false
		const onEnded = () => {
			if (done) return
			done = true
			setActive((a) => (a + 1) % count)
		}
		// seconds on screen from Sanity; empty plays the whole video
		const cap = Number(slides[active]?.dataset.seconds) || Infinity
		const tick = () => {
			const len = Math.min(film.duration || cap, cap)
			if (bar) bar.style.transform = `scaleX(${Math.min(1, film.currentTime / len)})`
			if (film.currentTime >= len) return onEnded()
			frame = requestAnimationFrame(tick)
		}
		const onPlaying = () => film.classList.add('is-playing')
		film.addEventListener('playing', onPlaying)
		film.addEventListener('ended', onEnded)
		film.currentTime = 0
		if (!hero.classList.contains('is-paused'))
			film.play().catch(() => setFallback((f) => ({ ...f, [active]: true })))
		frame = requestAnimationFrame(tick)

		// the ticker's pause button holds the film too
		const observer = new MutationObserver(() => {
			if (hero.classList.contains('is-paused')) film.pause()
			else film.play().catch(() => {})
		})
		observer.observe(hero, { attributes: true, attributeFilter: ['class'] })

		return () => {
			cancelAnimationFrame(frame)
			film.removeEventListener('playing', onPlaying)
			film.removeEventListener('ended', onEnded)
			observer.disconnect()
			if (bar) bar.style.transform = ''
		}
	}, [active, count])

	// the main slide's looping video fades in over its poster once frames are actually playing;
	// it follows the global pause and never autoplays under reduced motion
	useEffect(() => {
		const hero = ref.current?.closest('.hp-hero')
		const video = hero?.querySelector<HTMLVideoElement>('.hp-hero__video')
		if (!hero || !video) return
		const reduce = matchMedia('(prefers-reduced-motion: reduce)')
		const onPlaying = () => video.classList.add('is-playing')
		// a streamed loop (Mux) autoplays on its own once loaded, after the checks below have run:
		// hold every start to the same rules (reduced motion, global pause, main slide showing)
		const onPlay = () => {
			if (reduce.matches || hero.classList.contains('is-paused') || !video.closest('.hp-hero__slide')?.classList.contains('is-active'))
				video.pause()
		}
		video.addEventListener('playing', onPlaying)
		video.addEventListener('play', onPlay)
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
			video.removeEventListener('play', onPlay)
			observer.disconnect()
		}
	}, [])

	return (
		<div className="hp-hero__segs" ref={ref} role="group" aria-label="Hero slides">
			{Array.from({ length: count }, (_, i) => {
				const film = films[i] && !fallback[i]
				return (
					<button
						key={i}
						type="button"
						className="hp-hero__seg"
						data-film={film ? '' : undefined}
						aria-label={`Show slide ${i + 1} of ${count}`}
						aria-current={i === active ? 'true' : undefined}
						onClick={() => setActive(i)}
					>
						<i
							key={i === active ? `on-${active}` : 'off'}
							onAnimationEnd={film ? undefined : () => setActive((active + 1) % count)}
						/>
					</button>
				)
			})}
		</div>
	)
}
