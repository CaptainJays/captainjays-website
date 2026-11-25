'use client'

import { useEffect, useRef, useState } from 'react'
import { CloseIcon } from '@/ui/home/icons'

/** Sticky promo bar. Publishes its height as --announcement-height so the nav can stick below it. */
export default function BannerShell({ id, children }: { id: string; children: React.ReactNode }) {
	const ref = useRef<HTMLElement>(null)
	const [closed, setClosed] = useState(false)

	useEffect(() => {
		const root = document.documentElement
		const el = ref.current
		if (closed || !el) {
			root.style.setProperty('--announcement-height', '0px')
			return
		}
		const set = () => root.style.setProperty('--announcement-height', `${el.offsetHeight}px`)
		set()
		const ro = new ResizeObserver(set)
		ro.observe(el)
		return () => ro.disconnect()
	}, [closed])

	if (closed) return null

	return (
		<aside ref={ref} className="hp-banner" aria-label="Announcement" data-module="announcement" data-id={id}>
			{children}
			<button className="hp-banner__close" type="button" aria-label="Close announcement" onClick={() => setClosed(true)}>
				<CloseIcon />
			</button>
		</aside>
	)
}
