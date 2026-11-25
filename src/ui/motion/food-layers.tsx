'use client'

import NextImage from 'next/image'
import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

/** Real cut-out food photos in /public/images/cutouts/<name>.webp */
export const CUTOUTS = {
	drumstick: { w: 640, h: 377, alt: 'Lemon pepper fried drumstick' },
	wing: { w: 640, h: 403, alt: 'Lemon pepper fried wing' },
	fillet: { w: 640, h: 310, alt: 'Fried whiting fillet' },
	shrimp: { w: 640, h: 574, alt: 'Jumbo fried shrimp' },
	wedge: { w: 640, h: 439, alt: 'Lemon wedge' },
	lemon: { w: 640, h: 638, alt: 'Lemon slice' },
	fries: { w: 526, h: 640, alt: 'Crinkle fries' },
	'bottle-lemonpepper': { w: 364, h: 720, alt: 'Captain Jay’s Lemon Pepper Famous Seasoning' },
	'bottle-cajun': { w: 355, h: 720, alt: 'Captain Jay’s Blazin’ Cajun Blend' },
	'bottle-shrimp': { w: 344, h: 720, alt: 'Captain Jay’s Shrimp Seasoning' },
	'bottle-fish': { w: 352, h: 720, alt: 'Captain Jay’s Fish Seasoning' },
	'bag-fishfry': { w: 720, h: 693, alt: 'Captain Jay’s Fish Fry breading mix' },
} as const

export type CutoutName = keyof typeof CUTOUTS

export function Cutout({
	name,
	className,
	sizes = '320px',
	eager,
}: {
	name: CutoutName
	className?: string
	sizes?: string
	eager?: boolean
}) {
	const c = CUTOUTS[name]
	return (
		<NextImage
			src={`/images/cutouts/${name}.webp`}
			alt=""
			width={c.w}
			height={c.h}
			sizes={sizes}
			draggable={false}
			loading={eager ? 'eager' : 'lazy'}
			className={cn('cutout pointer-events-none h-auto w-full select-none', className)}
		/>
	)
}

export type FloatingItem = {
	name: CutoutName
	/** position + size classes, e.g. "top-[12%] right-[8%] w-40" */
	className: string
	/** 0.2 (far) … 1.6 (near): scales pointer + scroll travel */
	depth: number
	rotate?: number
	/** soft focus for far/near layers */
	blur?: boolean
	/** animation delay so items don't bob in sync */
	delay?: number
}

/**
 * Floating, real cut-out food layers. Each layer moves with the pointer and
 * with scroll in proportion to its depth, which reads as 3D. Idle drift is
 * slow and small. Everything is decorative (aria-hidden) and stays still
 * for prefers-reduced-motion.
 */
export default function FoodLayers({ items, className }: { items: FloatingItem[]; className?: string }) {
	const ref = useRef<HTMLDivElement>(null)

	useEffect(() => {
		const el = ref.current
		if (!el) return
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

		let frame = 0
		let tx = 0,
			ty = 0,
			x = 0,
			y = 0,
			sy = 0
		const fine = window.matchMedia('(pointer: fine)').matches

		const tick = () => {
			frame = 0
			x += (tx - x) * 0.08
			y += (ty - y) * 0.08
			const r = el.getBoundingClientRect()
			sy = Math.max(-1, Math.min(1, -r.top / Math.max(1, r.height)))
			el.style.setProperty('--px', x.toFixed(4))
			el.style.setProperty('--py', y.toFixed(4))
			el.style.setProperty('--sy', sy.toFixed(4))
			if (Math.abs(tx - x) > 0.001 || Math.abs(ty - y) > 0.001) frame = requestAnimationFrame(tick)
		}
		const kick = () => {
			if (!frame) frame = requestAnimationFrame(tick)
		}
		const onMove = (e: PointerEvent) => {
			tx = e.clientX / window.innerWidth - 0.5
			ty = e.clientY / window.innerHeight - 0.5
			kick()
		}

		el.dataset.live = ''
		tick()
		if (fine) window.addEventListener('pointermove', onMove, { passive: true })
		window.addEventListener('scroll', kick, { passive: true })
		return () => {
			cancelAnimationFrame(frame)
			window.removeEventListener('pointermove', onMove)
			window.removeEventListener('scroll', kick)
		}
	}, [])

	return (
		<div ref={ref} aria-hidden className={cn('food-layers pointer-events-none absolute inset-0', className)}>
			{items.map((it, i) => (
				<div
					key={i}
					className={cn('food-layer absolute', it.className)}
					style={
						{
							'--d': it.depth,
							'--r': `${it.rotate ?? 0}deg`,
							'--delay': `${it.delay ?? -i * 1.7}s`,
						} as React.CSSProperties
					}
				>
					<div className="food-layer-drift">
						<Cutout name={it.name} eager sizes="(min-width: 1024px) 22vw, 40vw" className={cn(it.blur && 'blur-[3px]')} />
					</div>
				</div>
			))}
		</div>
	)
}
