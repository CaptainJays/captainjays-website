import { NextResponse } from 'next/server'
import { collectDailyReport, detroitHour, renderDailyReport, sendReport } from '@/lib/analytics-report'

/**
 * Daily analytics email, triggered by Vercel Cron (vercel.json).
 * Cron runs in UTC, so it fires at 12:00 and 13:00 UTC and only the run that lands
 * on 8am Detroit sends (12:00 in summer, 13:00 in winter).
 *
 * Manual: GET with `Authorization: Bearer $CRON_SECRET`
 *   ?preview=1  returns the email as HTML, sends nothing
 *   ?force=1    sends now, whatever the hour
 */
export async function GET(request: Request) {
	const secret = process.env.CRON_SECRET
	if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) {
		return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
	}

	const { searchParams } = new URL(request.url)
	const preview = searchParams.has('preview')
	const force = searchParams.has('force')

	if (!preview && !force && detroitHour() !== 8) {
		return NextResponse.json({ skipped: 'not 8am in Detroit' })
	}

	try {
		const email = renderDailyReport(await collectDailyReport())
		if (preview) {
			return new Response(email.html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })
		}
		const sent = await sendReport(email)
		return NextResponse.json({ sent, subject: email.subject })
	} catch (error) {
		console.error('[daily-report]', error)
		return NextResponse.json({ error: String(error) }, { status: 500 })
	}
}
