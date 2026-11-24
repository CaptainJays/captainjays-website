'use client'

import { Children, useEffect, useRef, useState } from 'react'
import { VscChevronLeft, VscChevronRight } from 'react-icons/vsc'
import { cn } from '@/lib/utils'
import css from './carousel.module.css'

export default function Carousel({
	interval,
	labels,
	darkText,
	children,
}: {
	interval: number
	labels: string[]
	darkText: boolean[]
	children: React.ReactNode
}) {
	const slides = Children.toArray(children)
	const count = slides.length
	const [index, setIndex] = useState(0)
	const [paused, setPaused] = useState(false) // user pressed pause
	const [held, setHeld] = useState(false) // hover / focus inside
	const [reduced, setReduced] = useState(false)
	const root = useRef<HTMLDivElement>(null)
	const touchX = useRef<number | null>(null)

	useEffect(() => {
		const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
		const update = () => setReduced(mq.matches)
		update()
		mq.addEventListener('change', update)
		return () => mq.removeEventListener('change', update)
	}, [])

	// play the active slide's video (if any), pause the rest
	useEffect(() => {
		root.current
			?.querySelectorAll<HTMLVideoElement>('video[data-hero-video]')
			.forEach((video) => {
				const active = video.closest('[data-active="true"]')
				if (active && !reduced) {
					video.preload = 'auto'
					video.play().catch(() => {})
				} else video.pause()
			})
	}, [index, reduced])

	const go = (i: number) => setIndex((i + count) % count)
	const running = count > 1 && !paused && !held && !reduced

	return (
		<div
			ref={root}
			role="region"
			aria-roledescription="carousel"
			aria-label="Featured at Captain Jay's"
			className={cn(css.root, 'relative -mt-(--header-height)')}
			onMouseEnter={() => setHeld(true)}
			onMouseLeave={() => setHeld(false)}
			onFocusCapture={() => setHeld(true)}
			onBlurCapture={(e) => {
				if (!e.currentTarget.contains(e.relatedTarget as Node)) setHeld(false)
			}}
			onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
			onTouchEnd={(e) => {
				if (touchX.current === null) return
				const dx = e.changedTouches[0].clientX - touchX.current
				if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1))
				touchX.current = null
			}}
		>
			<div className={css.stage} aria-live={running ? 'off' : 'polite'}>
				{slides.map((slide, i) => (
					<div
						key={i}
						role="group"
						aria-roledescription="slide"
						aria-label={`${i + 1} of ${count}: ${labels[i]}`}
						data-active={i === index}
						inert={i !== index}
						className={css.slide}
					>
						{slide}
					</div>
				))}
			</div>

			{count > 1 && (
				<div
					className={cn(
						'pointer-events-none absolute inset-x-0 bottom-0 z-2 transition-colors duration-500',
						darkText[index] ? css.darkControls : 'on-dark text-white',
					)}
				>
					<div className="section flex items-center gap-3 py-6 md:py-8">
						<div className="pointer-events-auto flex grow gap-2 md:max-w-sm">
							{slides.map((_, i) => (
								<button
									key={i}
									type="button"
									onClick={() => go(i)}
									aria-label={`Show slide ${i + 1}: ${labels[i]}`}
									aria-current={i === index}
									className="group/seg grow cursor-pointer py-3"
								>
									<span className="relative block h-1 overflow-hidden rounded-full bg-current/30">
										<span
											key={`${index}-${i}`}
											className={cn(
												css.fill,
												'absolute inset-0 origin-left rounded-full bg-current',
												(i < index || (i === index && reduced)) && css.done,
												i === index && !reduced && css.active,
											)}
											style={
												{
													'--duration': `${interval}s`,
													animationPlayState: running ? 'running' : 'paused',
												} as React.CSSProperties
											}
											onAnimationEnd={() => i === index && go(index + 1)}
										/>
									</span>
								</button>
							))}
						</div>

						<div className="pointer-events-auto flex items-center gap-1">
							<button
								type="button"
								className={css.control}
								onClick={() => go(index - 1)}
								aria-label="Previous slide"
							>
								<VscChevronLeft aria-hidden />
							</button>
							<button
								type="button"
								className={css.control}
								onClick={() => setPaused((p) => !p)}
								aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
								aria-pressed={paused}
							>
								{paused || reduced ? (
									<svg viewBox="0 0 16 16" aria-hidden>
										<path d="M5 3.5v9l7-4.5z" fill="currentColor" />
									</svg>
								) : (
									<svg viewBox="0 0 16 16" aria-hidden>
										<path d="M5 3.5h2v9H5zM9 3.5h2v9H9z" fill="currentColor" />
									</svg>
								)}
							</button>
							<button
								type="button"
								className={css.control}
								onClick={() => go(index + 1)}
								aria-label="Next slide"
							>
								<VscChevronRight aria-hidden />
							</button>
						</div>
					</div>
				</div>
			)}
		</div>
	)
}
