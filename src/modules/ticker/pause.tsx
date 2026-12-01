'use client'

import { useState } from 'react'
import { PauseIcon, PlayIcon } from '@/ui/home/icons'

/** One pause for all homepage motion: the ticker and the hero's slow zoom (WCAG 2.2.2). */
export default function TickerPause() {
	const [paused, setPaused] = useState(false)

	return (
		<button
			className="hp-ticker__pause hp-circle hp-circle--dark"
			type="button"
			aria-label={paused ? 'Play animations' : 'Pause animations'}
			onClick={(e) => {
				e.currentTarget.closest('.hp-ticker')?.classList.toggle('is-paused', !paused)
				document.querySelectorAll('[data-hero-media]').forEach((m) => m.classList.toggle('is-paused', !paused))
				setPaused(!paused)
			}}
		>
			{paused ? <PlayIcon size={24} /> : <PauseIcon size={24} />}
		</button>
	)
}
