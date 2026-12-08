import { stegaClean } from 'next-sanity'
import type { NextRequest } from 'next/server'
import { getSite } from '@/sanity/lib/queries'

/**
 * /app, the address in the app QR code (homepage, bags, in store): iPhone to the App Store,
 * Android to Google Play, anything else to the rewards page with both buttons.
 * Store links come from Site settings. Relative Location so it works behind the proxy.
 */
export async function GET(request: NextRequest) {
	const ua = request.headers.get('user-agent') ?? ''
	const site = await getSite({ perspective: 'published', stega: false }).catch(() => null)
	const appStore = stegaClean(site?.appStoreUrl)
	const googlePlay = stegaClean(site?.googlePlayUrl)

	const to =
		(/iPhone|iPad|iPod/i.test(ua) && appStore) || (/Android/i.test(ua) && googlePlay) || '/rewards'

	return new Response(null, {
		status: 307,
		headers: { Location: to, 'Cache-Control': 'private, no-store', Vary: 'User-Agent' },
	})
}
