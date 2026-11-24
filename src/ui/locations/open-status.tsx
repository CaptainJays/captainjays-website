'use client'

import { useEffect, useState } from 'react'
import { detroitNow, openStatus, type HoursRow } from '@/lib/locations'
import { cn } from '@/lib/utils'

/** Live "Open until 1 am" pill. Renders nothing on the server to avoid stale cached status. */
export function OpenStatus({ hours, className }: { hours?: HoursRow[] | null; className?: string }) {
	const [status, setStatus] = useState<ReturnType<typeof openStatus>>(null)

	useEffect(() => {
		const tick = () => setStatus(openStatus(hours))
		tick()
		const id = setInterval(tick, 60_000)
		return () => clearInterval(id)
	}, [hours])

	if (!status) return <span className={cn('inline-block h-7', className)} aria-hidden />

	return (
		<span
			className={cn(
				'inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-bold',
				status.open ? 'bg-[#e3f4ea] text-[#145c33]' : 'bg-white/90 text-navy',
				className,
			)}
		>
			<span
				className={cn('size-2 rounded-full', status.open ? 'bg-[#1f8a4c]' : 'bg-navy/40')}
				aria-hidden
			/>
			{status.label}
		</span>
	)
}

/** Marks today's row in an hours table after mount. */
export function TodayMarker({ day, children }: { day: string; children: React.ReactNode }) {
	const [today, setToday] = useState<string | null>(null)
	useEffect(() => setToday(detroitNow().day), [])
	const isToday = today === day

	return (
		<tr className={cn('border-b border-navy/10', isToday && 'bg-gold/25 font-bold')}>
			{children}
			<td className="py-2.5 pr-3 text-right text-xs font-extrabold tracking-[0.08em] text-navy/70 uppercase">
				{isToday ? 'Today' : ''}
			</td>
		</tr>
	)
}
