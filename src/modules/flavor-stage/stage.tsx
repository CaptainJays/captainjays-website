'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'
import { Cutout, type CutoutName } from '@/ui/motion/food-layers'

type Item = {
	name: CutoutName
	/** final offset from the stage centre, in % of the stage's short side */
	to: [x: number, y: number, rot: number]
	/** where it flies in from */
	from: [x: number, y: number, rot: number]
	/** width in % of the stage's short side */
	size: number
	z: number
	tilt?: number
	blur?: boolean
}

const ITEMS = (hero: CutoutName): Item[] => {
	const others = (['bottle-cajun', 'bottle-fish', 'bottle-shrimp', 'bottle-lemonpepper'] as CutoutName[]).filter((b) => b !== hero)
	return [
		{ name: others[0], to: [-27, 5, -7], from: [-70, 45, -40], size: 19, z: 1, tilt: 22 },
		{ name: others[1], to: [27, 5, 7], from: [70, 45, 40], size: 19, z: 1, tilt: -22 },
		{ name: hero, to: [0, 0, 0], from: [0, 38, -6], size: 27, z: 3, tilt: -28 },
		{ name: 'drumstick', to: [-34, -33, -18], from: [-95, -85, -140], size: 34, z: 4, tilt: 50 },
		{ name: 'wing', to: [35, -30, 16], from: [95, -80, 130], size: 30, z: 2, tilt: -50 },
		{ name: 'shrimp', to: [38, 34, 24], from: [100, 90, 160], size: 25, z: 4, tilt: -40 },
		{ name: 'fillet', to: [-36, 36, -12], from: [-100, 95, -110], size: 34, z: 4, tilt: 40 },
		{ name: 'wedge', to: [11, -43, 28], from: [30, -120, 200], size: 12, z: 2, tilt: 60 },
		{ name: 'fries', to: [-6, 46, -22], from: [-20, 120, -160], size: 15, z: 5, tilt: 40 },
		{ name: 'lemon', to: [47, -4, 0], from: [120, -10, 90], size: 15, z: 6, tilt: 70, blur: true },
	]
}

/**
 * Sticky, scroll-scrubbed stage: real product + food cut-outs fly in from
 * the edges with a 3D turn and settle around the seasoning bottle.
 * Progress lives in one CSS var (--e); all motion is transforms.
 */
export default function FlavorStage({ hero = 'bottle-lemonpepper', children }: { hero?: CutoutName; children: React.ReactNode }) {
	const ref = useRef<HTMLDivElement>(null)

	useEffect(() => {
		const el = ref.current
		if (!el) return
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

		let frame = 0
		const update = () => {
			frame = 0
			const r = el.getBoundingClientRect()
			const span = Math.max(1, r.height - window.innerHeight)
			const p = Math.max(0, Math.min(1, -r.top / span))
			// arrive during the first 65% of the scroll, then drift slightly
			const t = Math.min(1, p / 0.65)
			const e = 1 - Math.pow(1 - t, 3)
			el.style.setProperty('--e', e.toFixed(4))
			el.style.setProperty('--p', p.toFixed(4))
		}
		const onScroll = () => {
			if (!frame) frame = requestAnimationFrame(update)
		}
		el.dataset.live = ''
		update()
		window.addEventListener('scroll', onScroll, { passive: true })
		window.addEventListener('resize', onScroll)
		return () => {
			cancelAnimationFrame(frame)
			window.removeEventListener('scroll', onScroll)
			window.removeEventListener('resize', onScroll)
		}
	}, [])

	return (
		<div ref={ref} className="flavor-stage relative">
			<div className="flavor-stage-sticky">
				<div className="section grid h-full items-center gap-4 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-10">
					<div className="flavor-copy relative z-10">{children}</div>
					<div aria-hidden className="flavor-scene relative h-full min-h-0">
						<div className="flavor-glow" />
						<div className="flavor-ring" />
						{ITEMS(hero).map((it) => (
							<div
								key={it.name}
								className="flavor-item"
								style={
									{
										'--fx': it.from[0],
										'--fy': it.from[1],
										'--fr': `${it.from[2]}deg`,
										'--tx': it.to[0],
										'--ty': it.to[1],
										'--tr': `${it.to[2]}deg`,
										'--tilt': `${it.tilt ?? 0}deg`,
										'--size': it.size,
										zIndex: it.z,
									} as React.CSSProperties
								}
							>
								<Cutout name={it.name} sizes="(min-width: 1024px) 18vw, 30vw" className={cn(it.blur && 'blur-[4px]')} />
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	)
}
