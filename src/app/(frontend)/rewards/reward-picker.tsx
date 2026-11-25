'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import type { RewardTier } from './data'
import css from './rewards.module.css'

/** "Rewards exchange": pick a points level, see what it buys. Auto-plays until touched. */
export default function RewardPicker({ tiers }: { tiers: RewardTier[] }) {
	const [active, setActive] = useState(0)
	const [auto, setAuto] = useState(true)
	const [shown, setShown] = useState(tiers[0].points)
	const shownRef = useRef(shown)
	const boxRef = useRef<HTMLDivElement>(null)
	const max = tiers[tiers.length - 1].points

	// auto-advance while on screen, until the visitor picks one
	useEffect(() => {
		if (!auto) return
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
		let visible = false
		const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
		if (boxRef.current) io.observe(boxRef.current)
		const id = window.setInterval(() => {
			if (visible && !document.hidden) setActive((i) => (i + 1) % tiers.length)
		}, 3800)
		return () => {
			window.clearInterval(id)
			io.disconnect()
		}
	}, [auto, tiers.length])

	// count the points number up/down to the new value
	useEffect(() => {
		const from = shownRef.current
		const to = tiers[active].points
		if (from === to) return
		const start = performance.now()
		const dur = 650
		let raf = 0
		const step = (t: number) => {
			const k = Math.min(1, (t - start) / dur)
			const eased = 1 - Math.pow(1 - k, 3)
			const v = Math.round(from + (to - from) * eased)
			shownRef.current = v
			setShown(v)
			if (k < 1) raf = requestAnimationFrame(step)
		}
		raf = requestAnimationFrame(step)
		return () => cancelAnimationFrame(raf)
	}, [active, tiers])

	const pick = (i: number) => {
		setAuto(false)
		setActive(i)
	}

	const tier = tiers[active]

	return (
		<div ref={boxRef} className={cn(css.picker, 'grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16')}>
			<div className="order-2 lg:order-1">
				<p className="technical text-[var(--lions-silver)]">Redeem for</p>
				<div className="mt-2 flex items-end gap-3" aria-live="polite">
					<span className={cn(css.points, 'font-display leading-[0.8] text-white tabular-nums')}>
						{shown.toLocaleString()}
					</span>
					<span className="font-display pb-2 text-3xl text-[var(--lions-blue)] md:text-4xl">PTS</span>
				</div>
				<h3 key={tier.title} className={cn(css.swapIn, 'h2 mt-5 text-white')}>
					{tier.title}
				</h3>
				<p key={tier.blurb} className={cn(css.swapIn, 'mt-3 max-w-md text-lg text-white/70')}>
					{tier.blurb}
				</p>

				{/* points track */}
				<div className="mt-10">
					<div className="relative h-1.5 rounded-full bg-white/12">
						<div
							className="absolute inset-y-0 left-0 rounded-full bg-[var(--lions-blue)] shadow-[0_0_24px_var(--lions-blue)] transition-[width] duration-700"
							style={{ width: `${(tier.points / max) * 100}%` }}
						/>
					</div>
					<div role="tablist" aria-label="Reward levels" className="mt-5 flex flex-wrap gap-2">
						{tiers.map((t, i) => (
							<button
								key={t.points}
								type="button"
								role="tab"
								aria-selected={i === active}
								aria-controls="reward-panel"
								onClick={() => pick(i)}
								className={cn(
									'min-h-11 rounded-full border px-4 text-sm font-extrabold tracking-[0.06em] tabular-nums transition-all',
									i === active
										? 'border-[var(--lions-blue)] bg-[var(--lions-blue)] text-white shadow-[0_8px_24px_-8px_var(--lions-blue)]'
										: 'border-white/20 text-white/70 hover:border-white/60 hover:text-white',
								)}
							>
								{t.points.toLocaleString()}
							</button>
						))}
					</div>
				</div>
			</div>

			<div id="reward-panel" role="tabpanel" className="order-1 lg:order-2">
				<div className={css.stage}>
					{tiers.map((t, i) => (
						<img
							key={t.image}
							src={t.image}
							alt={i === active ? t.title : ''}
							aria-hidden={i !== active}
							width={1400}
							height={1120}
							loading={i < 2 ? 'eager' : 'lazy'}
							decoding="async"
							data-active={i === active || undefined}
							className={css.stageImg}
						/>
					))}
					<span className={css.stageBadge}>
						<span className="font-display text-4xl leading-none">{tier.points.toLocaleString()}</span>
						<span className="technical">points</span>
					</span>
				</div>
			</div>
		</div>
	)
}
