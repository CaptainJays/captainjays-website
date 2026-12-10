'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { preload } from 'react-dom'
import { useSeen } from './use-seen'

/**
 * A gold paint-brush stroke behind a few words, swept on left to right once it scrolls into view.
 * The stroke is a CSS mask (see .hp-brush in home.css), so the words stay plain text. With
 * scripting off the stroke is simply there; under reduced motion it appears without the sweep.
 */
const STROKE = '/brush/ybwf-stroke.webp'

export default function Brush({ children }: { children: ReactNode }) {
	// CSS masks fetch in CORS mode, so the preload and the decode check must too (one request)
	preload(STROKE, { as: 'image', fetchPriority: 'high', crossOrigin: 'anonymous' })
	// watch the heading around the stroke, not the stroke itself: until it reveals, the stroke is
	// clipped to nothing, and Chromium counts that clip, so it would never report it in view
	const watch = useRef<Element | null>(null)
	const inView = useSeen(watch)
	const [armed, setArmed] = useState(false)
	// the words are white, so they only sweep in once the navy stroke behind them is decoded
	const [ready, setReady] = useState(false)
	useEffect(() => {
		setArmed(true)
		const img = new Image()
		img.crossOrigin = 'anonymous'
		img.src = STROKE
		img.decode().then(
			() => setReady(true),
			() => setReady(true),
		)
	}, [])
	return (
		<span
			ref={(el) => {
				watch.current = el?.parentElement ?? null
			}}
			className="hp-brush"
			data-armed={armed ? '' : undefined}
			data-in={inView && ready ? '' : undefined}
		>
			{children}
		</span>
	)
}
