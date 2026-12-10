/**
 * Daily website report: yesterday's Vercel Web Analytics numbers for captainjays.net,
 * built as an email (HTML + plain text). Days are Detroit calendar days, not UTC days,
 * so evening traffic lands on the right date.
 *
 * API: https://vercel.com/docs/analytics/web-analytics-api (production data only by default).
 */

const API = 'https://api.vercel.com/v1/query/web-analytics/visits'
export const TZ = 'America/Detroit'

type Totals = { pageviews: number; visitors: number }
type Row = Totals & Record<string, unknown>

function env() {
	const token = process.env.VERCEL_ANALYTICS_TOKEN
	if (!token) throw new Error('VERCEL_ANALYTICS_TOKEN is not set')
	return {
		token,
		projectId: process.env.ANALYTICS_PROJECT ?? 'captainjayswebsite',
		team: process.env.ANALYTICS_TEAM ?? 'captain-jays',
	}
}

async function query<T>(path: 'count' | 'aggregate', params: Record<string, string>): Promise<T> {
	const { token, projectId, team } = env()
	const qs = new URLSearchParams({ projectId, ...params })
	qs.set(team.startsWith('team_') ? 'teamId' : 'slug', team)
	const res = await fetch(`${API}/${path}?${qs}`, {
		headers: { Authorization: `Bearer ${token}` },
		cache: 'no-store',
	})
	if (!res.ok) throw new Error(`Vercel analytics ${path} ${res.status}: ${await res.text()}`)
	return (await res.json()).data as T
}

/** UTC ms of midnight in Detroit on the given Detroit calendar date. */
function detroitMidnight(y: number, m: number, d: number) {
	const guess = Date.UTC(y, m - 1, d)
	const offset = new Intl.DateTimeFormat('en-US', { timeZone: TZ, timeZoneName: 'longOffset' })
		.formatToParts(guess)
		.find((p) => p.type === 'timeZoneName')!.value // "GMT-05:00"
	const [, sign, hh, mm] = offset.match(/GMT([+-])(\d\d):(\d\d)/) ?? [, '+', '00', '00']
	const ms = (Number(hh) * 60 + Number(mm)) * 60_000
	return guess + (sign === '-' ? ms : -ms)
}

/** Detroit calendar date `daysAgo` days before today, as [start, end] UTC ms and a label. */
function detroitDay(daysAgo: number, now = new Date()) {
	const [y, m, d] = new Intl.DateTimeFormat('en-CA', { timeZone: TZ })
		.format(now)
		.split('-')
		.map(Number)
	const base = new Date(Date.UTC(y, m - 1, d - daysAgo))
	const [Y, M, D] = [base.getUTCFullYear(), base.getUTCMonth() + 1, base.getUTCDate()]
	const start = detroitMidnight(Y, M, D)
	const next = new Date(Date.UTC(Y, M - 1, D + 1))
	const end = detroitMidnight(next.getUTCFullYear(), next.getUTCMonth() + 1, next.getUTCDate()) - 1
	const label = new Intl.DateTimeFormat('en-US', {
		timeZone: 'UTC',
		weekday: 'long',
		month: 'long',
		day: 'numeric',
	}).format(base)
	return { start, end, label }
}

/** Current hour (0-23) in Detroit. */
export function detroitHour(now = new Date()) {
	return Number(
		new Intl.DateTimeFormat('en-US', { timeZone: TZ, hour: 'numeric', hourCycle: 'h23' }).format(now),
	)
}

const range = (start: number, end: number) => ({ since: String(start), until: String(end) })

const count = (start: number, end: number) => query<Totals>('count', range(start, end))

const top = (by: string, start: number, end: number, limit = 10) =>
	query<Row[]>('aggregate', { ...range(start, end), by, limit: String(limit) })

export async function collectDailyReport(now = new Date()) {
	const y = detroitDay(1, now)
	const prev = detroitDay(2, now)
	const lastWeek = detroitDay(8, now)
	const week = { start: detroitDay(7, now).start, end: y.end }

	const [yesterday, dayBefore, sameDayLastWeek, last7, pages, referrers, devices] = await Promise.all([
		count(y.start, y.end),
		count(prev.start, prev.end),
		count(lastWeek.start, lastWeek.end),
		count(week.start, week.end),
		top('requestPath', y.start, y.end, 10),
		top('referrerHostname', y.start, y.end, 8),
		top('deviceType', y.start, y.end, 5),
	])

	return { label: y.label, lastWeekLabel: lastWeek.label, yesterday, dayBefore, sameDayLastWeek, last7, pages, referrers, devices }
}

export type DailyReport = Awaited<ReturnType<typeof collectDailyReport>>

/* ---------- email ---------- */

const fmt = (n: number) => n.toLocaleString('en-US')

function change(now: number, before: number) {
	if (!before) return now ? 'new' : 'no change'
	const pct = Math.round(((now - before) / before) * 100)
	return pct === 0 ? 'no change' : `${pct > 0 ? '▲' : '▼'} ${Math.abs(pct)}%`
}

const PAGE_NAMES: Record<string, string> = {
	'/': 'Homepage',
	'/menu/fried': 'Menu: Fried',
	'/menu/fresh': 'Menu: Fresh Market',
	'/locations': 'Store locator',
	'/order': 'Order online',
	'/rewards': 'Rewards',
	'/catering': 'Catering',
	'/about': 'Our story',
	'/contact': 'Contact',
	'/blog': 'News',
	'/app': 'App (QR code)',
}

function pageName(path: string) {
	if (PAGE_NAMES[path]) return `${PAGE_NAMES[path]} <span style="color:#8a8fa3">${path}</span>`
	return path
}

function referrerName(host: string) {
	if (!host) return 'Direct (typed or bookmark)'
	if (/google\./.test(host)) return 'Google'
	if (/facebook|fb\.|instagram|t\.co|twitter|x\.com|tiktok|youtube/.test(host))
		return host.replace(/^(l|lm|m|www)\./, '')
	return host.replace(/^www\./, '')
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)

function table(title: string, rows: { name: string; views: number; visitors: number }[]) {
	if (!rows.length) return ''
	const tr = rows
		.map(
			(r) => `<tr>
	<td style="padding:8px 0;border-top:1px solid #e6e8ef;font-size:14px">${r.name}</td>
	<td style="padding:8px 0;border-top:1px solid #e6e8ef;font-size:14px;text-align:right;white-space:nowrap">${fmt(r.visitors)}</td>
	<td style="padding:8px 0 8px 16px;border-top:1px solid #e6e8ef;font-size:14px;text-align:right;white-space:nowrap">${fmt(r.views)}</td>
</tr>`,
		)
		.join('')
	return `<h2 style="margin:32px 0 8px;font-size:16px;color:#1E22AA">${title}</h2>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">
<tr><td style="font-size:12px;color:#8a8fa3;padding-bottom:4px"></td><td style="font-size:12px;color:#8a8fa3;text-align:right;padding-bottom:4px">Visitors</td><td style="font-size:12px;color:#8a8fa3;text-align:right;padding-bottom:4px">Views</td></tr>
${tr}</table>`
}

const rowsOf = (data: Row[], key: string, name: (v: string) => string) =>
	data.map((r) => ({ name: name(String(r[key] ?? '')), views: r.pageviews, visitors: r.visitors }))

export function renderDailyReport(r: DailyReport) {
	const subject = `Captain Jay's website: ${fmt(r.yesterday.visitors)} visitors on ${r.label}`

	const stat = (label: string, value: number, before: number, lastWeek: number) => `
<td style="padding:16px;background:#f6f7f9;border-radius:12px;width:50%">
	<div style="font-size:12px;color:#5b6075;text-transform:uppercase;letter-spacing:.05em">${label}</div>
	<div style="font-size:32px;font-weight:800;color:#1E22AA;margin:4px 0">${fmt(value)}</div>
	<div style="font-size:12px;color:#5b6075">${change(value, before)} vs day before<br>${change(value, lastWeek)} vs last ${r.lastWeekLabel.split(',')[0]}</div>
</td>`

	const html = `<!doctype html><html><body style="margin:0;background:#ffffff;font-family:Arial,Helvetica,sans-serif;color:#1b1b1b">
<div style="max-width:600px;margin:0 auto;padding:24px">
	<div style="font-size:13px;color:#5b6075">captainjays.net · daily report</div>
	<h1 style="margin:4px 0 20px;font-size:22px">${esc(r.label)}</h1>
	<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
		${stat('Visitors', r.yesterday.visitors, r.dayBefore.visitors, r.sameDayLastWeek.visitors)}
		<td style="width:12px"></td>
		${stat('Page views', r.yesterday.pageviews, r.dayBefore.pageviews, r.sameDayLastWeek.pageviews)}
	</tr></table>
	<p style="font-size:14px;color:#5b6075;margin:16px 0 0">Last 7 days: <b>${fmt(r.last7.visitors)}</b> visitors, <b>${fmt(r.last7.pageviews)}</b> page views.</p>
	${table('Top pages', rowsOf(r.pages, 'requestPath', (p) => pageName(esc(p))))}
	${table('Where visitors came from', rowsOf(r.referrers, 'referrerHostname', (h) => esc(referrerName(h))))}
	${table('Devices', rowsOf(r.devices, 'deviceType', (d) => esc(d ? d[0].toUpperCase() + d.slice(1) : 'Unknown')))}
	<p style="font-size:12px;color:#8a8fa3;margin-top:32px">Visitors = different people. Views = pages opened. Days run midnight to midnight, Detroit time. Source: Vercel Web Analytics.</p>
</div></body></html>`

	const list = (rows: Row[], key: string, name: (v: string) => string) =>
		rows.map((x) => `  ${name(String(x[key] ?? ''))}: ${fmt(x.visitors)} visitors, ${fmt(x.pageviews)} views`).join('\n')

	const text = `captainjays.net daily report: ${r.label}

Visitors: ${fmt(r.yesterday.visitors)} (${change(r.yesterday.visitors, r.dayBefore.visitors)} vs day before)
Page views: ${fmt(r.yesterday.pageviews)} (${change(r.yesterday.pageviews, r.dayBefore.pageviews)} vs day before)
Last 7 days: ${fmt(r.last7.visitors)} visitors, ${fmt(r.last7.pageviews)} views

Top pages:
${list(r.pages, 'requestPath', (p) => PAGE_NAMES[p] ? `${PAGE_NAMES[p]} (${p})` : p)}

Where visitors came from:
${list(r.referrers, 'referrerHostname', referrerName)}

Devices:
${list(r.devices, 'deviceType', (d) => d || 'Unknown')}
`

	return { subject, html, text }
}

/** Sends through Resend's REST API (no SDK). */
export async function sendReport(email: { subject: string; html: string; text: string }) {
	const key = process.env.RESEND_API_KEY
	const to = process.env.REPORT_TO
	if (!key || !to) throw new Error('RESEND_API_KEY or REPORT_TO is not set')
	const res = await fetch('https://api.resend.com/emails', {
		method: 'POST',
		headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
		body: JSON.stringify({
			from: process.env.REPORT_FROM ?? "Captain Jay's Website <reports@captainjays.net>",
			to: to.split(',').map((s) => s.trim()),
			subject: email.subject,
			html: email.html,
			text: email.text,
		}),
	})
	if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`)
	return res.json()
}
