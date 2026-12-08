'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import Highlighter from '@/ui/highlighter'

export type PickerChoice = {
	key: string
	label: string
	detail?: string
	selected: boolean
	image: React.ReactNode
	fried: React.ReactNode
}
export type PickerStep = {
	key: string
	title: string
	joiner: 'or' | 'and'
	text?: string
	choices: PickerChoice[]
	images: React.ReactNode[]
}

// lower-case a plain label mid-sentence ("Lemon pepper"), keep a name ("Blazin’ Cajun")
const lower = (s: string) => (/[A-Z]/.test(s.slice(1)) ? s : s.charAt(0).toLowerCase() + s.slice(1))

/** "Your pick: fish with lemon pepper, fried while you wait." from the first two steps' choices. */
function summarize([what, how]: (PickerChoice | undefined)[]) {
	if (!what) return null
	const item = lower(what.label)
	if (!how) return `Your pick: ${item}, fried while you wait.`
	if (/^plain$/i.test(how.label)) return `Your pick: plain ${item}, fried while you wait.`
	return `Your pick: ${item} with ${lower(how.label)}, fried while you wait.`
}

const Check = () => (
	<svg className="hp-ybwf__check" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
		<circle cx="12" cy="12" r="12" />
		<path d="M6.5 12.5l3.5 3.5 7.5-8" fill="none" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
)

/**
 * The You Buy, We Fry steps with "or" / "and" between them. Tapping a tile or a seasoning only
 * updates the example line and the last step's photo; nothing is ordered here.
 * The steps paint in once when they scroll into view; with scripting off or reduced motion
 * they are simply there.
 */
export default function Picker({ steps, action, note }: { steps: PickerStep[]; action?: React.ReactNode; note?: string }) {
	const [picked, setPicked] = useState<Record<string, string>>(() =>
		Object.fromEntries(
			steps.filter((s) => s.choices.length).map((s) => [s.key, (s.choices.find((c) => c.selected) ?? s.choices[0]).key]),
		),
	)
	const chosen = steps.filter((s) => s.choices.length).map((s) => s.choices.find((c) => c.key === picked[s.key]))
	const first = chosen[0]
	const line = summarize(chosen)

	const ref = useRef<HTMLDivElement>(null)
	const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' })
	const [armed, setArmed] = useState(false)
	useEffect(() => setArmed(true), [])

	return (
		<div ref={ref} className="hp-ybwf__body" data-armed={armed ? '' : undefined} data-in={inView ? '' : undefined}>
			<ol className="hp-ybwf__steps" role="list">
				{steps.map((step, i) => {
					const last = i === steps.length - 1 && !step.choices.length
					const tiles = step.choices.some((c) => c.image)
					const frieds = last ? steps.flatMap((s) => s.choices).filter((c) => c.fried) : []
					const showFried = last && !!first?.fried
					return (
						<li key={step.key} className="hp-ybwf__step" style={{ '--i': i } as React.CSSProperties}>
							{i > 0 && <span className="hp-ybwf__join">{step.joiner}</span>}
							<h3 className="hp-ybwf__title">
								<span className="hp-ybwf__num" aria-hidden="true">
									{i + 1}
								</span>
								{/* a plain wrapper, so the underline stays inline and draws one stroke per line if the title wraps */}
								<span className="hp-ybwf__name">
									<Highlighter action="underline" strokeWidth={3} iterations={2} padding={[0, 2, 2, 2]} delay={350 + i * 260}>
										{step.title}
									</Highlighter>
								</span>
							</h3>

							{step.choices.length > 0 && (
								<div className={tiles ? 'hp-ybwf__tiles' : 'hp-ybwf__list'} role="group" aria-label={step.title}>
									{step.choices.map((c, j) => (
										<button
											key={c.key}
											type="button"
											className={tiles ? 'hp-ybwf__tile' : 'hp-ybwf__opt'}
											style={{ '--j': j } as React.CSSProperties}
											aria-pressed={picked[step.key] === c.key}
											onClick={() => setPicked((p) => ({ ...p, [step.key]: c.key }))}
										>
											{tiles && <span className="hp-ybwf__tile-img">{c.image}</span>}
											<span className="hp-ybwf__cap">
												<span className="hp-ybwf__label">{c.label}</span>
												{tiles && c.detail && <span className="hp-ybwf__detail">{c.detail}</span>}
											</span>
											<Check />
										</button>
									))}
								</div>
							)}

							{last ? (
								<div className="hp-ybwf__plate">
									{showFried
										? frieds.map((c) => (
												<div key={c.key} className="hp-ybwf__plate-shot" data-on={c.key === first?.key ? '' : undefined}>
													{c.fried}
												</div>
											))
										: step.images[0] && <div className="hp-ybwf__plate-shot" data-on="">{step.images[0]}</div>}
								</div>
							) : (
								step.images.length > 0 && (
									<div className="hp-ybwf__shop">
										<div className="hp-ybwf__bottles">{step.images}</div>
										{step.text && <p className="hp-ybwf__aside">{step.text}</p>}
									</div>
								)
							)}
							{step.text && (last || !step.images.length) && <p className="hp-ybwf__text">{step.text}</p>}
						</li>
					)
				})}
			</ol>

			<div className="hp-ybwf__bar">
				<p className="hp-ybwf__pick" aria-live="polite">
					<span key={line}>{line}</span>
				</p>
				{note && <p className="hp-ybwf__note">{note}</p>}
				{action}
			</div>
		</div>
	)
}
