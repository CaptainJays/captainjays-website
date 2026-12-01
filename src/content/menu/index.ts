import { FRESH_CATEGORIES } from './fresh'
import { FRESH_IMAGES } from './fresh-images'
import { FRIED_CATEGORIES, MENU_IMAGES as FRIED_IMAGES } from './fried.generated'
import type { Menu, MenuCategory, MenuItem, MenuKey } from './types'

export type * from './types'
export const MENU_IMAGES = { ...FRIED_IMAGES, ...FRESH_IMAGES }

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

const FRIED_COVERS: Record<string, string> = {
	specials: 'surf-and-turf-feast',
	combos: 'wings-10-pcs-combo',
	sandwiches: 'chicken-sandwich',
	'family-orders': 'family-20-wings-and-20-shrimp',
	'wing-dings': '30-classic-wing-dings',
	'whole-wings': '20-wings',
	'legs-and-thighs': '10-legs-and-thighs',
	tenders: '10-jumbo-tenders',
	'fresh-fish': 'catfish-fillet',
	shrimp: 'shrimp-15-pc-large-shrimp',
	sides: 'french-fries',
	desserts: 'strawberry-crunch-cake',
	'meal-boxes': 'tenders-meal-box',
	'half-pans': 'half-pan-mac-and-cheese',
	condiments: '2oz-captain-jays-signature-sauce',
	drinks: '2-liter-bottle',
	'spices-and-breading': 'lemon-pepper-bottle-5-5oz',
}

/**
 * categories with a real lifestyle photo (scripts: public/images/menu/cover-<id>-{800,1400}.webp).
 * Combos, fish, shrimp and legs & thighs use their product shot instead of the red box photo (owner's call).
 */
const FRIED_PHOTOS = new Set(['specials', 'family-orders', 'whole-wings', 'tenders'])

/** Items from the 2026 menu boards that the online ordering menu doesn't list. */
const EXTRA_FRIED: Record<string, MenuItem[]> = {
	'meal-boxes': [
		{
			id: 'little-capns-meal',
			name: 'Little Cap’n’s Meal',
			description: 'Kid-size meal.',
			sizes: ['4 Boneless Wings', '2 Drumsticks', '4 Fish Sticks'],
			image: 'tenders-meal-box',
		},
	],
	sides: [{ id: 'biscuits', name: 'Biscuits', sizes: ['2 pc', '3 pc', '6 pc', '12 pc'] }],
	drinks: [{ id: 'lemonade-kool-aid', name: 'Lemonade & Kool-Aid' }],
}

/** Built-in menus: the source for the one-time Sanity sync, and the fallback before it has run. */
export const MENUS: Record<MenuKey, Menu> = {
	fried: {
		key: 'fried',
		title: 'Fried Menu',
		short: 'Fried',
		tagline: 'Hot, crispy and fried to order.',
		description:
			'Wing dings, whole wings, jumbo tenders, legs & thighs, catfish, perch, whiting and shrimp, fried fresh to order with sides and desserts.',
		categories: FRIED_CATEGORIES.map((c) => ({
			...c,
			blurb: c.blurb ?? FRIED_BLURBS[c.id],
			cover: FRIED_COVERS[c.id],
			photo: FRIED_PHOTOS.has(c.id) ? `/images/menu/cover-${c.id}` : undefined,
			items: [...c.items, ...(EXTRA_FRIED[c.id] ?? [])],
		})),
	},
	fresh: {
		key: 'fresh',
		title: 'Fresh Market Menu',
		short: 'Fresh',
		tagline: 'You buy, we fry.',
		description:
			'Fresh fish, shrimp and chicken by the piece at Captain Jay’s Fresh Market stores. Take it home raw or have it fried while you wait. EBT accepted on fresh items.',
		categories: FRESH_CATEGORIES,
	},
}

export const MENU_KEYS = Object.keys(MENUS) as MenuKey[]

export const isMenuKey = (value: string): value is MenuKey => value in MENUS

/** Where every "Order now" button goes: the store picker. */
export const ORDER_HREF = '/order'
