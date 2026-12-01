export const DAYS = [
	'Monday',
	'Tuesday',
	'Wednesday',
	'Thursday',
	'Friday',
	'Saturday',
	'Sunday',
] as const

export type HoursRow = {
	days?: string[] | null
	opens?: string | null
	closes?: string | null
	closed?: boolean | null
}

export type LocationSummary = {
	_id: string
	title: string
	slug: string
	address?: string | null
	city?: string | null
	state?: string | null
	zip?: string | null
	phone?: string | null
	geo?: { lat?: number | null; lng?: number | null } | null
	formats?: string[] | null
	ebt?: boolean | null
	orderUrl?: string | null
	/** 'paytronix' (default) | 'doordash' | 'other' */
	orderProvider?: string | null
	acceptingOnlineOrders?: boolean | null
	hours?: HoursRow[] | null
	storeNumber?: string | null
	/** e.g. "Greenfield & Joy Rd", used when no street address is known yet */
	crossStreets?: string | null
	region?: string | null
}

const toMinutes = (t?: string | null) => {
	if (!t) return null
	const [h, m] = t.split(':').map(Number)
	return h * 60 + (m || 0)
}

/** "13:30" → "1:30 pm" */
export function formatTime(t?: string | null) {
	const mins = toMinutes(t)
	if (mins === null) return ''
	const h = Math.floor(mins / 60) % 24
	const m = mins % 60
	const suffix = h >= 12 ? 'pm' : 'am'
	const h12 = h % 12 || 12
	if (h === 0 && m === 0) return 'Midnight'
	return `${h12}${m ? `:${String(m).padStart(2, '0')}` : ''} ${suffix}`
}

export function hoursFor(hours: HoursRow[] | null | undefined, day: string) {
	return hours?.find((row) => row.days?.includes(day))
}

/** Current day name + minutes in Detroit time */
export function detroitNow(date = new Date()) {
	const parts = new Intl.DateTimeFormat('en-US', {
		timeZone: 'America/Detroit',
		weekday: 'long',
		hour: '2-digit',
		minute: '2-digit',
		hourCycle: 'h23',
	}).formatToParts(date)
	const get = (type: string) => parts.find((p) => p.type === type)?.value ?? ''
	return {
		day: get('weekday'),
		minutes: Number(get('hour')) * 60 + Number(get('minute')),
	}
}

export function openStatus(hours: HoursRow[] | null | undefined, date = new Date()) {
	if (!hours?.length) return null
	const { day, minutes } = detroitNow(date)
	const i = DAYS.indexOf(day as (typeof DAYS)[number])
	const yesterday = DAYS[(i + 6) % 7]

	const today = hoursFor(hours, day)
	const prev = hoursFor(hours, yesterday)

	// still open from yesterday's late-night window
	const pOpen = toMinutes(prev?.opens)
	const pClose = toMinutes(prev?.closes)
	if (prev && !prev.closed && pOpen !== null && pClose !== null && pClose < pOpen && minutes < pClose) {
		return { open: true, label: `Open until ${formatTime(prev.closes)}` }
	}

	const open = toMinutes(today?.opens)
	const close = toMinutes(today?.closes)
	if (!today || today.closed || open === null || close === null)
		return { open: false, label: 'Closed today' }

	const overnight = close < open
	if (minutes >= open && (overnight || minutes < close))
		return { open: true, label: `Open until ${formatTime(today.closes)}` }
	if (minutes < open) return { open: false, label: `Opens ${formatTime(today.opens)}` }
	return { open: false, label: 'Closed now' }
}

export function distanceMiles(
	a: { lat: number; lng: number },
	b: { lat: number; lng: number },
) {
	const R = 3958.8
	const rad = (d: number) => (d * Math.PI) / 180
	const dLat = rad(b.lat - a.lat)
	const dLng = rad(b.lng - a.lng)
	const h =
		Math.sin(dLat / 2) ** 2 +
		Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2
	return 2 * R * Math.asin(Math.sqrt(h))
}

export const directionsUrl = (l: LocationSummary) =>
	`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
		l.address
			? [l.address, l.city, l.state, l.zip].filter(Boolean).join(', ')
			: [`Captain Jay's Fish & Chicken ${l.crossStreets ?? l.title}`, l.city, l.state]
					.filter(Boolean)
					.join(', '),
	)}`

/** "1234 Main St, Detroit, MI 48221", or "Near Greenfield & Joy Rd, Detroit, MI" */
export const addressLine = (l: LocationSummary) =>
	l.address
		? `${l.address}, ${[l.city, [l.state, l.zip].filter(Boolean).join(' ')].filter(Boolean).join(', ')}`
		: `Near ${l.crossStreets ?? l.title}, ${[l.city, l.state].filter(Boolean).join(', ')}`

export const isFreshMarket = (l: Pick<LocationSummary, 'formats'>) =>
	!!l.formats?.includes('fresh-market')
