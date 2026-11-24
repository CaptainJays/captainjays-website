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

export function orderUrl(site?: { orderUrl?: string | null } | null) {
	return site?.orderUrl || BRAND.orderUrl
}

export const MENU_LABELS = {
	fried: 'Fried Menu',
	fresh: 'Fresh Market Menu',
} as const

export type MenuKey = keyof typeof MENU_LABELS
