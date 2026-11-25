'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

/**
 * The site's gliding highlight pill (same feel as the nav). Drop it inside a
 * positioned container: it slides behind whichever `item` is hovered or focused,
 * and rests on the `active` one (or fades out if there is none).
 * Moves with translate/width only, straight on the DOM (no re-renders).
 */
export default function Glide({
	item,
	active,
	className,
	as: Tag = 'span',
}: {
	/** 'li' when the pill sits directly inside a <ul> */
	as?: 'span' | 'li'
	/** selector for the highlightable children, e.g. ".mn-chip" */
	item: string
	/** selector for the current item the pill rests on, e.g. ".is-on" */
	active?: string
	className?: string
}) {
	const ref = useRef<HTMLElement>(null)

	useEffect(() => {
		const pill = ref.current
		const box = pill?.parentElement
		if (!pill || !box) return

		const place = (el: Element | null, instant = false) => {
			if (!el) {
				pill.dataset.on = 'false'
				return
			}
			const b = box.getBoundingClientRect()
			const r = el.getBoundingClientRect()
			const first = pill.dataset.on !== 'true'
			if (instant || first) pill.dataset.instant = 'true'
			pill.style.setProperty('--x', `${r.left - b.left + box.scrollLeft}px`)
			pill.style.setProperty('--y', `${r.top - b.top + box.scrollTop}px`)
			pill.style.setProperty('--w', `${r.width}px`)
			pill.style.setProperty('--h', `${r.height}px`)
			pill.dataset.on = 'true'
			if (instant || first) requestAnimationFrame(() => requestAnimationFrame(() => delete pill.dataset.instant))
		}
		const rest = () => place(active ? box.querySelector(`${item}${active}`) : null)
		const over = (e: Event) => {
			const el = (e.target as Element).closest?.(item)
			if (el && box.contains(el)) place(el)
		}

		const out = (e: FocusEvent) => !box.contains(e.relatedTarget as Node) && rest()

		rest()
		const ro = new ResizeObserver(() => {
			const current = active ? box.querySelector(`${item}${active}`) : null
			if (current) place(current, true)
		})
		ro.observe(box)
		box.addEventListener('pointerover', over)
		box.addEventListener('focusin', over)
		box.addEventListener('pointerleave', rest)
		box.addEventListener('focusout', out)
		return () => {
			ro.disconnect()
			box.removeEventListener('pointerover', over)
			box.removeEventListener('focusin', over)
			box.removeEventListener('pointerleave', rest)
			box.removeEventListener('focusout', out)
		}
	}, [item, active])

	return <Tag ref={ref as any} className={cn('glide', className)} aria-hidden="true" role={Tag === 'li' ? 'presentation' : undefined} />
}
