'use client'

import { useEffect, useState } from 'react'
import { VscChevronLeft, VscChevronRight } from 'react-icons/vsc'
import { cn } from '@/lib/utils'

/** Prev/next buttons for a horizontally scrolling list (`#id`). Hidden when everything fits. */
export default function ScrollRowButtons({
	target,
	label,
	className,
}: {
	target: string
	label: string
	className?: string
}) {
	const [state, setState] = useState({ start: true, end: true })

	useEffect(() => {
		const el = document.getElementById(target)
		if (!el) return
		const update = () =>
			setState({
				start: el.scrollLeft <= 4,
				end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
			})
		update()
		el.addEventListener('scroll', update, { passive: true })
		window.addEventListener('resize', update)
		return () => {
			el.removeEventListener('scroll', update)
			window.removeEventListener('resize', update)
		}
	}, [target])

	if (state.start && state.end) return null

	const scroll = (dir: 1 | -1) => {
		const el = document.getElementById(target)
		el?.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: 'smooth' })
	}

	const button = 'grid size-11 place-items-center rounded-full border-2 border-current transition-opacity hover:bg-current/10 disabled:opacity-30'

	return (
		<div className={cn('flex gap-2', className)} role="group" aria-label={label}>
			<button type="button" className={button} onClick={() => scroll(-1)} disabled={state.start} aria-label="Scroll back">
				<VscChevronLeft aria-hidden />
			</button>
			<button type="button" className={button} onClick={() => scroll(1)} disabled={state.end} aria-label="Scroll forward">
				<VscChevronRight aria-hidden />
			</button>
		</div>
	)
}
