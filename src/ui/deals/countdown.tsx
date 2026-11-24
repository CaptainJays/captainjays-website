'use client'

import { useEffect, useState } from 'react'

/**
 * Hides an expired / not-yet-started deal on the client (the page HTML may be cached),
 * and shows a live countdown in the final 7 days.
 */
export function DealWindow({
	start,
	end,
	children,
}: {
	start?: string | null
	end?: string | null
	children: React.ReactNode
}) {
	const [visible, setVisible] = useState(true)
	useEffect(() => {
		const now = Date.now()
		if ((start && new Date(start).getTime() > now) || (end && new Date(end).getTime() <= now)) setVisible(false)
	}, [start, end])
	return visible ? children : null
}

export function Countdown({ end }: { end?: string | null }) {
	const [left, setLeft] = useState<number | null>(null)

	useEffect(() => {
		if (!end) return
		const target = new Date(end).getTime()
		const tick = () => setLeft(target - Date.now())
		tick()
		const id = setInterval(tick, 1000)
		return () => clearInterval(id)
	}, [end])

	if (left === null || left <= 0 || left > 7 * 864e5) return null

	const d = Math.floor(left / 864e5)
	const h = Math.floor((left % 864e5) / 36e5)
	const m = Math.floor((left % 36e5) / 6e4)
	const s = Math.floor((left % 6e4) / 1e3)

	return (
		<p className="technical inline-flex items-center gap-2 rounded-full bg-black/20 px-3 py-1.5 text-xs" aria-live="off">
			<span className="size-2 animate-pulse rounded-full bg-gold" />
			Ends in {d > 0 && `${d}d `}
			{String(h).padStart(2, '0')}:{String(m).padStart(2, '0')}:{String(s).padStart(2, '0')}
		</p>
	)
}

export function CopyCode({ code }: { code: string }) {
	const [copied, setCopied] = useState(false)
	return (
		<button
			type="button"
			onClick={() => {
				navigator.clipboard?.writeText(code)
				setCopied(true)
				setTimeout(() => setCopied(false), 1500)
			}}
			className="group inline-flex items-center gap-2 rounded-full border-2 border-dashed border-current px-3 py-1.5 font-mono text-sm font-bold tracking-wider"
		>
			{code}
			<span className="technical text-[0.65rem] opacity-70 group-hover:opacity-100">{copied ? 'Copied!' : 'Copy'}</span>
		</button>
	)
}
