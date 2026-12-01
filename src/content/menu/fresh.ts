import { FRIED_CATEGORIES } from './fried.generated'
import type { MenuCategory, MenuItem } from './types'

/**
 * Fresh Market menu, from the 2026 Fresh Market TV menu boards
 * (Captain Jays Work/FINAL TV MENU VERSION USE THIS 2026/Fresh Menu).
 *
 * It mirrors the fried menu on purpose: same category names, order, URLs and the same
 * item cards and photos wherever the board sells the same thing in the same sizes.
 * What's Fresh Market-only rides on top: EBT on raw items, the frying fee on the
 * categories the board marks with *, the raw product photo on the category tile,
 * the board's combo / feast numbering, and the signature flavors.
 * Prices are on the boards but not here: they follow market prices and vary by store.
 */

const FRY_FEE = '$1.00 frying fee per item, by request'
const CATFISH = '† All catfish items are Catfish Swai.'

const fried = (id: string) => FRIED_CATEGORIES.find((c) => c.id === id)?.items ?? []
const only = (id: string, keep: (item: MenuItem) => boolean) => fried(id).filter(keep)

const RAW = { ebt: true, fryFee: FRY_FEE }

export const FRESH_CATEGORIES: MenuCategory[] = [
	{
		id: 'combos',
		title: 'Combos',
		blurb: 'Every combo comes with fries, coleslaw, bread and a drink.',
		cover: 'wings-10-pcs-combo',
		footnote: CATFISH,
		items: [
			{ id: 'combo-1', name: '#1 3 Pc Whiting or Perch', image: 'whiting-3-pcs-combo' },
			{ id: 'combo-2', name: '#2 2 Pc Catfish† or Tilapia', image: 'catfish-2-pcs-combo' },
			{ id: 'combo-3', name: '#3 5 Wings or Leg & Thigh', image: 'wings-5-pcs-combo' },
			{ id: 'combo-4', name: '#4 10 Lg Shrimp', image: 'large-shrimp-10-pcs-combo' },
			{ id: 'combo-5', name: '#5 3 Tenders', image: '3-jumbo-tenders-combo' },
			{ id: 'combo-6', name: '#6 2 Wings & Breast', image: '2-wings-and-breast-1-pc-combo' },
			{ id: 'combo-7', name: '#7 2 Breasts', image: 'breasts-2-pcs-combo' },
			{ id: 'combo-8', name: '#8 4 Wings, 3 Perch', image: 'wings-4-pcs-and-perch-3-pcs-combo' },
			{ id: 'combo-9', name: '#9 4 Wings, 2 Tilapia or Catfish†', image: 'wings-4-pcs-and-catfish-2-pcs-combo' },
			{ id: 'combo-10', name: '#10 4 Wings, 8 Lg Shrimp', image: 'wings-4-pcs-and-large-shrimp-8-pcs-combo' },
			{
				id: 'combo-11',
				name: '#11 6 Lg Shrimp, 2 Tilapia or Catfish†',
				image: 'large-shrimp-6-pcs-and-catfish-2-pcs-combo',
			},
			{ id: 'combo-12', name: '#12 8 Lg Shrimp, 3 Perch' },
			{ id: 'combo-13', name: '#13 10 Wings', image: 'wings-10-pcs-combo' },
		],
	},
	{
		id: 'sandwiches',
		title: 'Sandwiches',
		blurb: 'Crispy chicken or Atlantic cod, on its own or as a combo.',
		cover: 'chicken-sandwich',
		items: fried('sandwiches'),
	},
	{
		id: 'family-orders',
		title: 'Family Orders',
		blurb: 'Captain’s Feasts, with family fries and a large coleslaw.',
		cover: 'family-20-wings-and-20-shrimp',
		fryFee: FRY_FEE,
		footnote: CATFISH,
		items: [
			{ id: 'f1', name: 'F1 20 Wings, 20 Lg Shrimp', image: 'family-20-wings-and-20-shrimp' },
			{ id: 'f2', name: 'F2 20 Wings, 6 Perch or Whiting', image: 'family-20-wings-6-perch' },
			{ id: 'f3', name: 'F3 20 Wings, 5 Tilapia or Catfish†', image: 'family-20-wings-5-catfish' },
			{ id: 'f4', name: 'F4 20 Whole Wings', image: 'family-20-whole-wings' },
			{ id: 'f5', name: 'F5 20 Legs & Thighs', image: 'family-20-legs-and-thighs' },
			{ id: 'f6', name: 'F6 7 Catfish† or Tilapia', image: 'family-7-catfish' },
			{ id: 'f7', name: 'F7 10 Whiting', image: 'family-10-whiting' },
			{ id: 'f8', name: 'F8 10 Perch', image: 'family-10-perch' },
		],
	},
	{
		id: 'wing-dings',
		title: 'Wing Dings',
		blurb: 'Classic or boneless, in one of our signature flavors.',
		cover: 'fresh-raw-flavor-wings',
		// the board sells 10 to 100 pieces (no 6 pc)
		items: only('wing-dings', (i) => !i.id.startsWith('6-')),
		flavors: [
			{ group: 'Most popular', names: ['CJ’s Hot Honey', 'Honey BBQ', 'Garlic Parmesan'] },
			{ group: 'Bold n’ Spicy', names: ['Ghost Pepper', 'Smoky Nashville Hot', 'Hot Buffalo'] },
			{ group: 'Sweet & Savory', names: ['CJ’s Lemon Pepper', 'Sweet Asian', 'Korean Barbecue'] },
		],
	},
	{
		id: 'whole-wings',
		title: 'Whole Wings',
		blurb: 'Seasoned fresh wings by the piece. Take them home raw or we’ll fry them.',
		cover: 'fresh-raw-wings',
		...RAW,
		items: fried('whole-wings'),
	},
	{
		id: 'legs-and-thighs',
		title: 'Legs & Thighs',
		blurb: 'Seasoned fresh dark meat by the piece. Take it home raw or we’ll fry it.',
		cover: 'fresh-raw-legs-thighs',
		...RAW,
		items: fried('legs-and-thighs'),
	},
	{
		id: 'tenders',
		title: 'Tenders',
		blurb: 'Seasoned fresh jumbo tenders by the piece. Take them home raw or we’ll fry them.',
		cover: 'fresh-raw-tenders',
		...RAW,
		items: fried('tenders'),
	},
	{
		id: 'fresh-fish',
		title: 'Fresh Fish',
		blurb: 'Fillets by the piece. Take them home raw or we’ll fry them while you wait.',
		cover: 'fresh-raw-fish',
		...RAW,
		footnote: CATFISH,
		items: fried('fresh-fish').map((i) => ({
			...i,
			name: i.id === 'catfish-fillet' ? 'Catfish† Fillet' : i.name,
			description: undefined,
			sizes: ['2 pc', '4 pc', '10 pc'],
		})),
	},
	{
		id: 'shrimp',
		title: 'Shrimp',
		blurb: 'Large or jumbo, sold raw or fried to order.',
		cover: 'fresh-raw-shrimp',
		...RAW,
		items: fried('shrimp'),
	},
	{
		id: 'sides',
		title: 'Sides',
		blurb: 'Home-style sides, made to share.',
		cover: 'french-fries',
		items: [
			{ id: 'coleslaw', name: 'Coleslaw', sizes: ['8 oz', '16 oz'], image: 'coleslaw' },
			{ id: 'potato-salad', name: 'Potato Salad', sizes: ['8 oz', '16 oz'], image: 'potato-salad' },
			{ id: 'mac-and-cheese', name: 'Mac & Cheese', sizes: ['8 oz', '16 oz'], image: 'mac-and-cheese' },
			{ id: 'cheese-sticks', name: 'Cheese Sticks', sizes: ['4 pc', '8 pc'], image: 'cheese-sticks' },
			{ id: 'jalapeno-poppers', name: 'Jalapeño Poppers', sizes: ['4 pc', '8 pc'], image: 'jalapeno-poppers' },
			{ id: 'hush-puppies', name: 'Hush Puppies', sizes: ['6 pc', '10 pc'], image: 'hush-puppies' },
			{ id: 'french-fries', name: 'French Fries', sizes: ['Small', 'Medium', 'Large', 'Family'], image: 'french-fries' },
			{ id: 'biscuits', name: 'Biscuits', sizes: ['2 pc', '3 pc', '6 pc', '12 pc'] },
			{ id: 'okra', name: 'Okra', sizes: ['Small', 'Large', 'Family'], image: 'okra' },
			{ id: 'jalapeno', name: 'Jalapeño', sizes: ['1 pc', '5 pc', '10 pc'], image: 'jalapeno' },
		],
	},
	{
		id: 'desserts',
		title: 'Desserts',
		blurb: 'Save room.',
		cover: 'strawberry-crunch-cake',
		items: [
			{ id: 'cake-slice', name: 'Premium Cake Slice', image: 'strawberry-crunch-cake' },
			{ id: 'cheesecake', name: 'Premium Cheesecake' },
			{ id: 'banana-pudding', name: 'Banana Pudding', image: 'banana-pudding' },
			{ id: 'peach-cobbler', name: 'Peach Cobbler', image: 'peach-cobbler' },
		],
	},
	{
		id: 'meal-boxes',
		title: 'Meal Boxes',
		blurb: 'Little Cap’n’s kid-size meals.',
		cover: 'tenders-meal-box',
		items: [
			{
				id: 'little-capns-meal',
				name: 'Little Cap’n’s Meal',
				description: 'Choose one.',
				sizes: ['4 Boneless Wings', '2 Chicken Drumsticks', '4 Fish Sticks'],
				image: 'tenders-meal-box',
			},
		],
	},
	{
		id: 'half-pans',
		title: 'Half Pans',
		blurb: 'Party-size sides for catering and family dinners.',
		cover: 'half-pan-mac-and-cheese',
		fryFee: FRY_FEE,
		items: fried('half-pans'),
	},
	{
		id: 'drinks',
		title: 'Drinks',
		blurb: 'Something cold to wash it down.',
		cover: '2-liter-bottle',
		items: [
			{ id: 'fountain-drink', name: 'Fountain Drink', sizes: ['21 oz'], image: '20oz-fountain-drinks' },
			{ id: 'lemonade-kool-aid', name: 'Lemonade & Kool-Aid' },
			{ id: '2-liter', name: '2 Liter Bottle', image: '2-liter-bottle' },
			{ id: '20oz-bottle', name: '20 oz Bottle Soft Drink' },
			{ id: 'water', name: 'Water', image: 'water' },
		],
	},
	{
		id: 'spices-and-breading',
		title: 'Spices & Breading',
		blurb: 'Cooking at home? Use the same seasoning and breading we fry with.',
		cover: 'lemon-pepper-bottle-5-5oz',
		items: fried('spices-and-breading'),
	},
]
