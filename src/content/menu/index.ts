import { FRESH_CATEGORIES } from './fresh'
import { FRIED_CATEGORIES, MENU_IMAGES } from './fried.generated'
import type { MenuCategory, MenuKey } from './types'

export type * from './types'
export { MENU_IMAGES }

const FRIED_BLURBS: Record<string, string> = {
	specials: 'This week’s best deals, from wing dings to feasts for the whole crew.',
	combos: 'Every combo comes with fries, coleslaw, bread and a drink.',
	sandwiches: 'Crispy chicken or golden fish, on its own or as a combo.',
	'family-orders': 'Feeds the crew. Every family order comes with two sides.',
	'wing-dings': 'Our signature bite-size wings, classic (bone-in) or boneless.',
	'whole-wings': 'Full wings, fried golden, with your choice of sauce.',
	'legs-and-thighs': 'Juicy dark meat, seasoned and fried crisp.',
	tenders: 'Hand-breaded jumbo tenders, made for dipping.',
	'fresh-fish': 'Fillets fried to order, with or without our lemon pepper.',
	shrimp: 'Large and jumbo shrimp, breaded and fried.',
	sides: 'Home-style sides, made to share.',
	desserts: 'Save room.',
	'meal-boxes': 'A full meal in one box.',
	'half-pans': 'Party-size sides for catering and family dinners.',
	condiments: 'Extra sauce, because one cup is never enough.',
	drinks: 'Something cold to wash it down.',
	'spices-and-breading': 'Take the Captain Jay’s flavor home.',
}

export const MENUS: Record<
	MenuKey,
	{ key: MenuKey; title: string; short: string; tagline: string; description: string; categories: MenuCategory[] }
> = {
	fried: {
		key: 'fried',
		title: 'Fried Menu',
		short: 'Fried',
		tagline: 'Hot, crispy and fried to order.',
		description:
			'Wing dings, whole wings, jumbo tenders, legs & thighs, catfish, perch, whiting and shrimp, fried fresh to order with sides and desserts.',
		categories: FRIED_CATEGORIES.map((c) => ({ ...c, blurb: c.blurb ?? FRIED_BLURBS[c.id] })),
	},
	fresh: {
		key: 'fresh',
		title: 'Fresh Market Menu',
		short: 'Fresh',
		tagline: 'You Buy, We Fry®.',
		description:
			'Fresh fish, shrimp and chicken by the piece. Buy it raw to cook at home, or let us fry it for you. EBT accepted on eligible fresh items at participating Fresh Market stores.',
		categories: FRESH_CATEGORIES,
	},
}

export const MENU_KEYS = Object.keys(MENUS) as MenuKey[]

export const isMenuKey = (value: string): value is MenuKey => value in MENUS

/** Where every "Order now" button goes. */
export const ORDER_HREF = '/locations'
