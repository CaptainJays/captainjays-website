'use client'

import { useState } from 'react'
import { PauseIcon, PlayIcon } from '@/ui/home/icons'

/** Pauses the hero's slow zoom (WCAG 2.2.2). */
export default function HeroPause() {
	const [paused, setPaused] = useState(false)

	return (
		<button
			className="hp-hero__pause hp-circle"
			type="button"
			aria-label={paused ? 'Play hero animation' : 'Pause hero animation'}
			onClick={(e) => {
				const media = e.currentTarget.parentElement?.querySelector('[data-hero-media]')
				media?.classList.toggle('is-paused', !paused)
				setPaused(!paused)
			}}
		>
			{paused ? <PlayIcon /> : <PauseIcon />}
		</button>
	)
}
