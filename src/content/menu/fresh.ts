import { FRIED_CATEGORIES } from './fried.generated'
import type { MenuCategory, MenuItem } from './types'

/**
 * Fresh Market menu: raw fish, shrimp and chicken by the piece (You Buy, We Fry®),
 * plus the hot menu served at Fresh Market stores (2026 menu boards).
 * Photos reuse the ordering-site photography in /images/menu.
 */
const fried = (id: string) => FRIED_CATEGORIES.find((c) => c.id === id)?.items ?? []

const FRY = 'Take it home fresh, or we’ll fry it for you for a small fee.'

const combo = (id: string, name: string, image: string): MenuItem => ({
	id,
	name,
	description: 'Comes with fries, coleslaw, bread and a drink.',
	image,
})

export const FRESH_CATEGORIES: MenuCategory[] = [
	{
		id: 'fresh-fish',
		title: 'Fresh Fish',
		blurb: 'Fresh fillets by the piece. EBT accepted on fresh (uncooked) items at participating stores.',
		items: [
			{ id: 'catfish', name: 'Catfish Fillet', description: `Catfish swai. ${FRY}`, image: 'catfish-fillet' },
			{ id: 'perch', name: 'Perch Fillet', description: FRY, image: 'perch-fillet' },
			{ id: 'tilapia', name: 'Tilapia Fillet', description: FRY, image: 'tilapia-fillet' },
			{ id: 'whiting', name: 'Whiting Fillet', description: FRY, image: 'whiting-fillet' },
		],
	},
	{
		id: 'fresh-shrimp',
		title: 'Fresh Shrimp',
		blurb: 'Large and jumbo shrimp. Buy them fresh or have us fry them.',
		items: [
			{ id: 'large-shrimp', name: 'Large Shrimp', description: FRY, sizes: ['10 pc', '15 pc', '30 pc'], image: 'shrimp-15-pc-large-shrimp' },
			{ id: 'jumbo-shrimp', name: 'Jumbo Shrimp', description: FRY, sizes: ['7 pc', '15 pc'], image: 'shrimp-7-pc-jumbo-shrimp' },
		],
	},
	{
		id: 'fresh-chicken',
		title: 'Fresh Chicken',
		blurb: 'Fresh chicken by the piece. Frying is available for a small fee per item.',
		items: [
			{ id: 'whole-wings', name: 'Whole Wings', description: FRY, sizes: ['3 pc', '5 pc', '10 pc', '20 pc', '30 pc', '50 pc'], image: '10-wings' },
			{ id: 'jumbo-tenders', name: 'Jumbo Tenders', description: FRY, sizes: ['3 pc', '5 pc', '10 pc', '20 pc', '30 pc'], image: '5-jumbo-tenders' },
			{ id: 'legs-thighs', name: 'Legs & Thighs', description: FRY, sizes: ['3 pc', '5 pc', '10 pc', '20 pc', '30 pc', '50 pc'], image: '5-legs-and-thighs' },
		],
	},
	{
		id: 'flavor-wings',
		title: 'Signature Flavor Wings',
		blurb: 'Classic or boneless wings in any of our signature flavors.',
		items: [
			{
				id: 'classic-or-boneless',
				name: 'Classic or Boneless Wings',
				description: 'Lemon pepper, hot honey, garlic parmesan, Nashville hot, buffalo, BBQ, sweet Asian or ghost pepper.',
				sizes: ['10 pc', '15 pc', '20 pc', '30 pc', '50 pc', '75 pc', '100 pc'],
				image: '30-classic-wing-dings',
			},
		],
	},
	{
		id: 'combos',
		title: 'Combos',
		blurb: 'Hot combos with fries, coleslaw, bread and a drink. Combos can’t be bought with EBT.',
		items: [
			combo('c1', '#1 3 Pc Whiting or Perch', 'whiting-3-pcs-combo'),
			combo('c2', '#2 2 Pc Catfish or Tilapia', 'catfish-2-pcs-combo'),
			combo('c3', '#3 5 Wings or Leg & Thigh', '5-pc-leg-and-thigh-combo'),
			combo('c4', '#4 10 Large Shrimp', 'large-shrimp-10-pcs-combo'),
			combo('c5', '#5 3 Tenders', '3-jumbo-tenders-combo'),
			combo('c6', '#6 2 Wings & Breast', '2-wings-and-breast-1-pc-combo'),
			combo('c7', '#7 2 Breasts', 'breasts-2-pcs-combo'),
			combo('c8', '#8 4 Wings & 3 Perch', 'wings-4-pcs-and-perch-3-pcs-combo'),
			combo('c9', '#9 4 Wings & 2 Tilapia or Catfish', 'wings-4-pcs-and-tilapia-2-pcs-combo'),
			combo('c10', '#10 4 Wings & 8 Large Shrimp', 'wings-4-pcs-and-large-shrimp-8-pcs-combo'),
			combo('c11', '#11 6 Large Shrimp & 2 Tilapia or Catfish', 'large-shrimp-6-pcs-and-catfish-2-pcs-combo'),
			combo('c12', '#12 8 Large Shrimp & 3 Perch', 'perch-3-pcs-combo'),
			combo('c13', '#13 10 Wings', 'wings-10-pcs-combo'),
		],
	},
	{
		id: 'captains-feasts',
		title: 'Captain’s Feasts',
		blurb: 'Family-size feasts for the whole table, with two sides.',
		items: [
			{ id: 'f-20w-20s', name: '20 Wings & 20 Large Shrimp', image: 'family-20-wings-and-20-shrimp' },
			{ id: 'f-20w-6p', name: '20 Wings & 6 Perch or Whiting', image: 'family-20-wings-6-perch' },
			{ id: 'f-20w-5t', name: '20 Wings & 5 Tilapia or Catfish', image: 'family-20-wings-5-tilapia' },
			{ id: 'f-20w', name: '20 Whole Wings', image: 'family-20-whole-wings' },
			{ id: 'f-20lt', name: '20 Legs & Thighs', image: 'family-20-legs-and-thighs' },
			{ id: 'f-7c', name: '7 Catfish or Tilapia', image: 'family-7-catfish' },
			{ id: 'f-10w', name: '10 Whiting', image: 'family-10-whiting' },
			{ id: 'f-10p', name: '10 Perch', image: 'family-10-perch' },
		],
	},
	{
		id: 'sandwiches',
		title: 'Sandwiches',
		blurb: 'Make it a combo with fries, coleslaw, bread and a drink.',
		items: [
			{ id: 'chicken-sandwich', name: 'Chicken Sandwich', sizes: ['Original', 'Spicy'], image: 'chicken-sandwich' },
			{ id: 'fish-sandwich', name: 'Fish Sandwich', description: 'Always fresh Atlantic cod.', image: 'fish-sandwich' },
		],
	},
	{
		id: 'little-capns',
		title: 'Little Cap’n’s Meals',
		blurb: 'Kid-size meals.',
		items: [
			{ id: 'little-capns-meal', name: 'Little Cap’n’s Meal', sizes: ['4 Boneless Wings', '2 Drumsticks', '4 Fish Sticks'], image: 'tenders-meal-box' },
		],
	},
	{
		id: 'sides',
		title: 'Sides',
		blurb: 'Home-style sides, made to share.',
		items: [...fried('sides'), { id: 'biscuits', name: 'Biscuits', sizes: ['2 pc', '3 pc', '6 pc', '12 pc'] }],
	},
	{ id: 'desserts', title: 'Desserts', blurb: 'Save room.', items: fried('desserts') },
	{
		id: 'drinks',
		title: 'Drinks',
		blurb: 'Fountain drinks, lemonade, Kool-Aid and bottles.',
		items: [
			{ id: 'fountain', name: 'Fountain Drink', sizes: ['21 oz'], image: '20oz-fountain-drinks' },
			{ id: 'lemonade', name: 'Lemonade & Kool-Aid' },
			{ id: '2-liter', name: '2 Liter Bottle', description: 'Choice of flavor.', image: '2-liter-bottle' },
			{ id: 'water', name: 'Water', image: 'water' },
		],
	},
	{
		id: 'spices-and-breading',
		title: 'Spices & Breading',
		blurb: 'Cooking at home? Take the Captain Jay’s flavor with you.',
		items: fried('spices-and-breading'),
	},
]
