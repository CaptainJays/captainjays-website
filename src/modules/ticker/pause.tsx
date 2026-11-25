'use client'

import { useState } from 'react'
import { PauseIcon, PlayIcon } from '@/ui/home/icons'

export default function TickerPause() {
	const [paused, setPaused] = useState(false)

	return (
		<button
			className="hp-ticker__pause hp-circle hp-circle--dark"
			type="button"
			aria-label={paused ? 'Play ticker' : 'Pause ticker'}
			onClick={(e) => {
				e.currentTarget.closest('.hp-ticker')?.classList.toggle('is-paused', !paused)
				setPaused(!paused)
			}}
		>
			{paused ? <PlayIcon size={24} /> : <PauseIcon size={24} />}
		</button>
	)
}
