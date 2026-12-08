'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useSeen } from './use-seen'

/**
 * A gold paint-brush stroke behind a few words, swept on left to right once it scrolls into view.
 * The stroke is a CSS mask (see .hp-brush in home.css), so the words stay plain text. With
 * scripting off the stroke is simply there; under reduced motion it appears without the sweep.
 */
export default function Brush({ children }: { children: ReactNode }) {
	const ref = useRef<HTMLSpanElement>(null)
	const inView = useSeen(ref)
	const [armed, setArmed] = useState(false)
	useEffect(() => setArmed(true), [])
	return (
		<span ref={ref} className="hp-brush" data-armed={armed ? '' : undefined} data-in={inView ? '' : undefined}>
			{children}
		</span>
	)
}
