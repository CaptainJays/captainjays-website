'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { DAYS, TIME_ZONE, formatTime, weekSchedule, type HoursRow } from '@/lib/store-hours'

const FULL: Record<string, string> = {
	Mon: 'Monday',
	Tue: 'Tuesday',
	Wed: 'Wednesday',
	Thu: 'Thursday',
	Fri: 'Friday',
	Sat: 'Saturday',
	Sun: 'Sunday',
}

/** Weekly hours with today highlighted (computed in the store's time zone, after hydration). */
export default function HoursTable({ hours }: { hours?: HoursRow[] | null }) {
	const [today, setToday] = useState<string | null>(null)
	useEffect(() => {
		setToday(new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, weekday: 'short' }).format(new Date()))
	}, [])

	const week = weekSchedule(hours)
	return (
		<table className="w-full text-left">
			<tbody>
				{week.map((d) => (
					<tr key={d.day} className={cn('border-b border-stroke last:border-0', today === d.day && 'font-extrabold text-brand')}>
						<th scope="row" className="py-2.5 pr-4 font-semibold">
							{FULL[d.day]}
							{today === d.day && <span className="technical ml-2 rounded-full bg-gold px-2 py-0.5 text-[0.6rem] text-navy">Today</span>}
						</th>
						<td className="py-2.5 text-right tabular-nums">
							{d.closed ? 'Closed' : `${formatTime(d.open)} – ${formatTime(d.close)}`}
						</td>
					</tr>
				))}
			</tbody>
		</table>
	)
}

export { DAYS }
