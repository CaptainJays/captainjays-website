// Pure helpers shared by server (JSON-LD, static hours) and client ("Open now").

export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const
export type Day = (typeof DAYS)[number]

export type HoursRow = {
	days?: string[] | null
	open?: string | null
	close?: string | null
	closed?: boolean | null
}

export const TIME_ZONE = 'America/Detroit'

const SCHEMA_DAY: Record<Day, string> = {
	Mon: 'Monday',
	Tue: 'Tuesday',
	Wed: 'Wednesday',
	Thu: 'Thursday',
	Fri: 'Friday',
	Sat: 'Saturday',
	Sun: 'Sunday',
}

/** "10:30" -> minutes after midnight */
function toMinutes(t?: string | null) {
	if (!t) return null
	const m = t.trim().match(/^(\d{1,2}):?(\d{2})?\s*(am|pm)?$/i)
	if (!m) return null
	let h = Number(m[1])
	const min = Number(m[2] ?? 0)
	const ap = m[3]?.toLowerCase()
	if (ap === 'pm' && h < 12) h += 12
	if (ap === 'am' && h === 12) h = 0
	return h * 60 + min
}

export function formatTime(t?: string | null) {
	const mins = toMinutes(t)
	if (mins === null) return t ?? ''
	const h = Math.floor(mins / 60) % 24
	const m = mins % 60
	const suffix = h >= 12 ? 'pm' : 'am'
	const h12 = h % 12 || 12
	return m ? `${h12}:${String(m).padStart(2, '0')}${suffix}` : `${h12}${suffix}`
}

/** One entry per day of the week, in Mon..Sun order. */
export function weekSchedule(hours?: HoursRow[] | null) {
	return DAYS.map((day) => {
		const row = hours?.find((r) => r.days?.includes(day))
		return {
			day,
			closed: !row || !!row.closed || !row.open || !row.close,
			open: row?.open ?? null,
			close: row?.close ?? null,
			known: !!row,
		}
	})
}

/** Collapse identical consecutive days: "Mon–Thu 10:30am–11pm" */
export function groupedHours(hours?: HoursRow[] | null) {
	const week = weekSchedule(hours)
	if (!week.some((d) => d.known)) return []
	const groups: { from: Day; to: Day; label: string }[] = []
	for (const d of week) {
		const label = d.closed ? 'Closed' : `${formatTime(d.open)} – ${formatTime(d.close)}`
		const last = groups.at(-1)
		if (last && last.label === label) last.to = d.day
		else groups.push({ from: d.day, to: d.day, label })
	}
	return groups.map((g) => ({
		days: g.from === g.to ? g.from : `${g.from} – ${g.to}`,
		label: g.label,
	}))
}

/** schema.org openingHoursSpecification */
export function openingHoursSpecification(hours?: HoursRow[] | null) {
	return weekSchedule(hours)
		.filter((d) => !d.closed)
		.map((d) => ({
			'@type': 'OpeningHoursSpecification',
			dayOfWeek: `https://schema.org/${SCHEMA_DAY[d.day]}`,
			opens: d.open,
			closes: d.close,
		}))
}

/** Current day + minutes in the store's time zone. */
function nowInStoreTz(date = new Date()) {
	const parts = new Intl.DateTimeFormat('en-US', {
		timeZone: TIME_ZONE,
		weekday: 'short',
		hour: '2-digit',
		minute: '2-digit',
		hourCycle: 'h23',
	}).formatToParts(date)
	const get = (type: string) => parts.find((p) => p.type === type)?.value ?? ''
	const day = get('weekday') as Day
	return { day, minutes: Number(get('hour')) * 60 + Number(get('minute')) }
}

export type OpenState =
	| { state: 'unknown' }
	| { state: 'open'; closesAt: string; closingSoon: boolean }
	| { state: 'closed'; opensAt?: string; opensDay?: Day }

export function openState(hours?: HoursRow[] | null, date = new Date()): OpenState {
	const week = weekSchedule(hours)
	if (!week.some((d) => d.known)) return { state: 'unknown' }

	const { day, minutes } = nowInStoreTz(date)
	const idx = DAYS.indexOf(day)

	// Yesterday's shift may run past midnight
	const yesterday = week[(idx + 6) % 7]
	if (!yesterday.closed) {
		const o = toMinutes(yesterday.open)!
		const c = toMinutes(yesterday.close)!
		if (c <= o && minutes < c)
			return { state: 'open', closesAt: formatTime(yesterday.close), closingSoon: c - minutes <= 60 }
	}

	const today = week[idx]
	if (!today.closed) {
		const o = toMinutes(today.open)!
		let c = toMinutes(today.close)!
		if (c <= o) c += 24 * 60
		if (minutes >= o && minutes < c)
			return { state: 'open', closesAt: formatTime(today.close), closingSoon: c - minutes <= 60 }
		if (minutes < o) return { state: 'closed', opensAt: formatTime(today.open) }
	}

	for (let i = 1; i <= 7; i++) {
		const d = week[(idx + i) % 7]
		if (!d.closed) return { state: 'closed', opensAt: formatTime(d.open), opensDay: d.day }
	}
	return { state: 'closed' }
}

/** Parse loose day strings from imported data: "Mon-Thu", "Daily", "Fri, Sat" */
export function parseDays(input: string | string[] | null | undefined): Day[] {
	if (!input) return []
	if (Array.isArray(input)) return input.flatMap((d) => parseDays(d))
	const s = input.trim().toLowerCase()
	if (/daily|every ?day|7 days|mon\s*[-–]\s*sun/.test(s)) return [...DAYS]
	const norm = (x: string) => DAYS.find((d) => x.trim().toLowerCase().startsWith(d.toLowerCase()))
	const out = new Set<Day>()
	for (const part of s.split(/[,&/]| and /)) {
		const range = part.split(/[-–]|\bto\b/)
		if (range.length === 2) {
			const a = norm(range[0])
			const b = norm(range[1])
			if (a && b) {
				let i = DAYS.indexOf(a)
				for (let n = 0; n < 7; n++) {
					out.add(DAYS[i])
					if (DAYS[i] === b) break
					i = (i + 1) % 7
				}
			}
		} else {
			const d = norm(part)
			if (d) out.add(d)
		}
	}
	return [...out]
}
