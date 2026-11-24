import { NextResponse } from 'next/server'
import { getLocation, orderHref } from '@/lib/locations'

/**
 * Short order links for QR codes, Google Business Profiles, flyers and SMS:
 *   /order/106  or  /order/detroit-7-mile-van-dyke
 * Redirects straight to that store's ordering page (Paytronix or DoorDash).
 */
export async function GET(request: Request, { params }: { params: Promise<{ store: string }> }) {
	const { store } = await params
	const location = await getLocation(store)
	const target = location ? orderHref(location) : new URL('/order', request.url).toString()
	return NextResponse.redirect(target, 307)
}
