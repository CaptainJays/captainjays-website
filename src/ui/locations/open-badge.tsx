'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { openState, type HoursRow, type OpenState } from '@/lib/store-hours'

export function useOpenState(hours?: HoursRow[] | null) {
	const [state, setState] = useState<OpenState>({ state: 'unknown' })
	useEffect(() => {
		const update = () => setState(openState(hours))
		update()
		const id = setInterval(update, 60_000)
		return () => clearInterval(id)
	}, [hours])
	return state
}

export default function OpenBadge({ hours, className }: { hours?: HoursRow[] | null; className?: string }) {
	const s = useOpenState(hours)
	if (s.state === 'unknown') return null
	const open = s.state === 'open'
	return (
		<span
			className={cn(
				'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold',
				open ? (s.closingSoon ? 'bg-gold/25 text-amber-800' : 'bg-emerald-100 text-emerald-800') : 'bg-ink/8 text-ink/70',
				className,
			)}
		>
			<span className={cn('size-2 rounded-full', open ? (s.closingSoon ? 'bg-amber-500' : 'animate-pulse bg-emerald-500') : 'bg-ink/40')} />
			{open
				? s.closingSoon
					? `Closing soon · ${s.closesAt}`
					: `Open now · until ${s.closesAt}`
				: s.opensAt
					? `Closed · opens ${s.opensDay ? s.opensDay + ' ' : ''}${s.opensAt}`
					: 'Closed'}
		</span>
	)
}
