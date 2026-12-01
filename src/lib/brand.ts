/** Facts that rarely change. Editable values live on the Sanity `site` document; these are fallbacks. */
export const BRAND = {
	name: "Captain Jay's Fish & Chicken",
	shortName: "Captain Jay's",
	slogan: 'Home of You Buy, We Fry®',
	founded: '2003',
	orderUrl: 'https://captainjays.orderexperience.net/locations',
	phone: '(313) 281-4006',
	email: 'support@captainjays.net',
	areaServed: ['Metro Detroit', 'Grand Rapids'],
	baseUrl: process.env.NEXT_PUBLIC_BASE_URL || 'https://captainjays.net',
} as const

/** Our own "Order online" store picker (each store → its Paytronix menu or DoorDash page). */
export const ORDER_PAGE = '/order'

/**
 * Paytronix's generic store picker only lists the corporate stores, so every link to it
 * (header button, hero, banner, cards; set in Sanity) opens /order instead, which also covers
 * the franchise stores. Store-specific menu links pass through untouched.
 */
export function orderHref(url?: string | null) {
	if (!url) return url ?? undefined
	return /^https?:\/\/captainjays\.orderexperience\.net\/locations\/?$/i.test(url.trim()) ? ORDER_PAGE : url
}

export function orderUrl(site?: { orderUrl?: string | null } | null) {
	return orderHref(site?.orderUrl || BRAND.orderUrl)!
}

export const MENU_LABELS = {
	fried: 'Fried Menu',
	fresh: 'Fresh Market Menu',
} as const

export type MenuKey = keyof typeof MENU_LABELS
