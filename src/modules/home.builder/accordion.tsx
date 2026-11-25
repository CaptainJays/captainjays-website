'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { ChevronIcon } from '@/ui/home/icons'

/** Accordion with a photo column. Clicking an open item closes it; the photo stays put. */
export default function Accordion({
	id,
	titles,
	bodies,
	images,
}: {
	id: string
	titles: string[]
	bodies: React.ReactNode[]
	images: React.ReactNode[]
}) {
	const [open, setOpen] = useState(0)
	const [shown, setShown] = useState(0) // photo stays on the last item opened

	return (
		<div className="hp-build__body">
			<div className="hp-acc">
				{titles.map((title, i) => (
					<div key={i} className={cn('hp-acc__item', i === open && 'is-open')}>
						<h3 className="hp-acc__heading">
							<button
								type="button"
								className="hp-acc__row"
								id={`${id}-h-${i}`}
								aria-expanded={i === open}
								aria-controls={`${id}-p-${i}`}
								onClick={() => {
									setOpen(i === open ? -1 : i)
									setShown(i)
								}}
							>
								<span>{title}</span>
								<ChevronIcon />
							</button>
						</h3>
						<div className="hp-acc__panel" id={`${id}-p-${i}`} role="region" aria-labelledby={`${id}-h-${i}`}>
							<div className="hp-acc__inner">{bodies[i]}</div>
						</div>
					</div>
				))}
			</div>
			<div className="hp-build__image" aria-hidden="true">
				{images.map((img, i) => (
					<div key={i} data-active={i === shown}>
						{img}
					</div>
				))}
			</div>
		</div>
	)
}
