'use client'

import { useRef } from 'react'
import { cn } from '@/lib/utils'

/**
 * Pointer-driven 3D tilt. Fine pointers only, and no motion when the
 * visitor prefers reduced motion. Children with `.tilt-pop` float above.
 */
export default function Tilt({
	max = 10,
	className,
	children,
	as: As = 'div',
	...props
}: {
	max?: number
	as?: React.ElementType
} & React.HTMLAttributes<HTMLElement>) {
	const ref = useRef<HTMLElement>(null)

	const allowed = () =>
		typeof window !== 'undefined' &&
		window.matchMedia('(pointer: fine)').matches &&
		!window.matchMedia('(prefers-reduced-motion: reduce)').matches

	function onPointerMove(e: React.PointerEvent<HTMLElement>) {
		const el = ref.current
		if (!el || !allowed()) return
		const r = el.getBoundingClientRect()
		const x = (e.clientX - r.left) / r.width - 0.5
		const y = (e.clientY - r.top) / r.height - 0.5
		el.style.setProperty('--ry', `${x * max}deg`)
		el.style.setProperty('--rx', `${-y * max}deg`)
	}

	function onPointerLeave() {
		const el = ref.current
		if (!el) return
		el.style.setProperty('--ry', '0deg')
		el.style.setProperty('--rx', '0deg')
	}

	return (
		<As
			ref={ref}
			className={cn('tilt', className)}
			onPointerMove={onPointerMove}
			onPointerLeave={onPointerLeave}
			{...props}
		>
			{children}
		</As>
	)
}
