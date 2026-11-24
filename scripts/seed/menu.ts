/**
 * Curated marketing menu. Size variants are folded into `options`; prices live in Paytronix.
 * Source: online ordering menus + 2026 menu boards (captured Nov 2026).
 * `featured` = position in the homepage best-seller row.
 */
export type SeedItem = {
	title: string
	description?: string
	options?: string[]
	badge?: 'new' | 'best-seller' | 'spicy' | 'limited'
	featured?: number
	image?: string
	alt?: string
}
export type SeedCategory = { title: string; blurb: string; image?: string; items: SeedItem[] }

const DING_SIZES = ['6 pc', '10 pc', '15 pc', '20 pc', '30 pc', '50 pc', '75 pc', '100 pc']
const CLASSIC_OR_BONELESS = ['Classic', 'Boneless']
const FILLET_NOTE = 'With or without our lemon pepper seasoning.'
const COMBO = 'Comes with fries, coleslaw, bread and a drink.'

const flavors: SeedItem[] = [
	{ title: 'Lemon Pepper Wing Dings', description: 'Our World Famous lemon pepper, bright and peppery.', options: CLASSIC_OR_BONELESS, badge: 'best-seller', featured: 1, image: 'wd-lemon-pepper' },
	{ title: 'Hot Honey Wing Dings', description: 'Sweet heat, glazed and sticky.', options: CLASSIC_OR_BONELESS, featured: 5, image: 'wd-hot-honey' },
	{ title: 'Garlic Parmesan Wing Dings', description: 'Buttery garlic and parmesan.', options: CLASSIC_OR_BONELESS, image: 'wd-garlic-parm' },
	{ title: 'Nashville Hot Wing Dings', description: 'Cayenne-forward and bold.', options: CLASSIC_OR_BONELESS, badge: 'spicy', image: 'wd-nashville' },
	{ title: 'Buffalo Wing Dings', description: 'Classic tangy buffalo sauce.', options: CLASSIC_OR_BONELESS, badge: 'spicy', image: 'wd-buffalo' },
	{ title: 'BBQ Wing Dings', description: 'Sweet and smoky barbecue.', options: CLASSIC_OR_BONELESS, image: 'wd-bbq' },
	{ title: 'Sweet Asian Wing Dings', description: 'Sticky, sweet and savory.', options: CLASSIC_OR_BONELESS, image: 'wd-sweet-asian' },
	{ title: 'Ghost Pepper Wing Dings', description: 'Our hottest. Proceed with courage.', options: CLASSIC_OR_BONELESS, badge: 'spicy', image: 'wd-ghost-pepper' },
]

const sides: SeedItem[] = [
	{ title: 'French Fries', options: ['Small', 'Medium', 'Large', 'Family'] },
	{ title: 'Fried Okra', options: ['Small', 'Large', 'Family'], image: 'okra' },
	{ title: 'Mac & Cheese', options: ['8 oz', '16 oz'], image: 'mac-cheese' },
	{ title: 'Hush Puppies', options: ['6 pc', '10 pc'], image: 'hush-puppies' },
	{ title: 'Coleslaw', options: ['8 oz', '16 oz'] },
	{ title: 'Potato Salad', options: ['8 oz', '16 oz'] },
	{ title: 'Cheese Sticks', options: ['5 pc', '8 pc'] },
	{ title: 'Jalapeño Poppers', options: ['4 pc', '8 pc'] },
	{
		title: 'Half Pans',
		description: 'Party-size sides for catering and family dinners.',
		options: ['Fries', 'Coleslaw', 'Okra', 'Mac & Cheese', 'Potato Salad', 'Hush Puppies'],
		image: 'mac-cheese',
	},
]

const desserts: SeedItem[] = [
	{ title: 'Banana Pudding', image: 'banana-pudding' },
	{ title: 'Peach Cobbler', image: 'peach-cobbler' },
	{ title: 'Strawberry Crunch Cake', description: 'Cake slice.', image: 'strawberry-cake' },
	{ title: 'Chocolate Crunch Cake', description: 'Cake slice.', image: 'chocolate-cake' },
	{ title: 'Superman Crunch Cake', description: 'Cake slice.', image: 'superman-cake' },
	{ title: 'Superman Cheesecake', description: 'Cheesecake slice.' },
]

export const MENU: Record<'fried' | 'fresh', SeedCategory[]> = {
	fried: [
		{
			title: 'Wing Dings',
			blurb: 'Our signature bite-size wings. Classic (bone-in) or boneless, tossed in your pick of flavors.',
			image: 'wing-trio',
			items: [
				{ title: 'Classic Wing Dings', description: 'Bone-in wing dings, crispy outside and juicy inside. Pick your flavor.', options: DING_SIZES, image: 'wingding-classic' },
				{ title: 'Boneless Wing Dings', description: 'All the crunch, none of the bones. Pick your flavor.', options: DING_SIZES, image: 'wingding-boneless' },
				...flavors,
			],
		},
		{
			title: 'Whole Wings',
			blurb: 'Full wings, fried golden, with your choice of sauce.',
			items: [{ title: 'Whole Wings', description: 'Fried golden with your choice of sauce.', options: ['3 pc', '5 pc', '10 pc', '20 pc', '30 pc', '50 pc'], image: 'whole-wings' }],
		},
		{
			title: 'Jumbo Tenders',
			blurb: 'Hand-breaded jumbo chicken tenders.',
			items: [
				{ title: 'Jumbo Tenders', description: 'Hand-breaded, fried golden, made for dipping.', options: ['3 pc', '5 pc', '10 pc', '20 pc', '30 pc'], featured: 3, image: 'tenders' },
			],
		},
		{
			title: 'Legs & Thighs',
			blurb: 'Dark meat, Cajun-seasoned and fried crisp.',
			items: [{ title: 'Legs & Thighs', description: 'Juicy dark meat with our Cajun seasoning.', options: ['3 pc', '5 pc', '10 pc', '20 pc', '30 pc', '50 pc'], image: 'legs-thighs' }],
		},
		{
			title: 'Fish',
			blurb: 'Fillets fried to order. All catfish is catfish swai.',
			items: [
				{ title: 'Catfish Fillet', description: `Catfish swai. ${FILLET_NOTE}`, featured: 8, image: 'catfish' },
				{ title: 'Perch Fillet', description: FILLET_NOTE, image: 'perch' },
				{ title: 'Whiting Fillet', description: FILLET_NOTE, image: 'whiting' },
				{ title: 'Tilapia Fillet', description: FILLET_NOTE, image: 'tilapia' },
				{ title: 'Cod Fillet', description: 'Atlantic cod, fried golden.', image: 'cod' },
			],
		},
		{
			title: 'Shrimp',
			blurb: 'Large and jumbo shrimp, breaded and fried.',
			items: [
				{ title: 'Large Shrimp', options: ['10 pc', '15 pc', '30 pc'], featured: 4, image: 'large-shrimp' },
				{ title: 'Jumbo Shrimp', options: ['7 pc', '15 pc'], image: 'jumbo-shrimp' },
			],
		},
		{
			title: 'Combos',
			blurb: COMBO,
			items: [
				{
					title: 'Surf & Turf Feast',
					description: '2 pieces of fish, 4 wings or 2 tenders, 5 large shrimp and large fries.',
					badge: 'new',
					featured: 2,
					image: 'surf-turf',
				},
				{ title: 'Wings Combo', description: COMBO, options: ['5 pc', '10 pc'], image: 'combo-wings' },
				{ title: 'Leg & Thigh Combo', description: `5 pieces. ${COMBO}`, image: 'combo-leg-thigh' },
				{ title: 'Jumbo Tenders Combo', description: `3 tenders. ${COMBO}`, image: 'combo-tenders' },
				{ title: '2 Wings & Breast Combo', description: COMBO, image: 'combo-wing-breast' },
				{ title: '2 Breasts Combo', description: COMBO, image: 'combo-2-breast' },
				{ title: 'Catfish Combo', description: `2 pieces catfish swai. ${COMBO}`, image: 'combo-catfish' },
				{ title: 'Perch Combo', description: `3 pieces. ${COMBO}`, image: 'perch' },
				{ title: 'Whiting Combo', description: `3 pieces. ${COMBO}`, image: 'combo-whiting' },
				{ title: 'Tilapia Combo', description: `2 pieces. ${COMBO}`, image: 'tilapia' },
				{ title: 'Cod Combo', description: `2 pieces. ${COMBO}`, image: 'cod' },
				{ title: 'Large Shrimp Combo', description: `10 pieces. ${COMBO}`, image: 'combo-large-shrimp' },
				{ title: '4 Wings & 8 Large Shrimp', description: COMBO, image: 'combo-wing-shrimp' },
				{ title: '4 Wings & 3 Perch', description: COMBO, image: 'combo-wing-perch' },
				{ title: '4 Wings & 2 Catfish', description: COMBO, image: 'combo-wing-catfish' },
				{ title: '4 Wings & 2 Tilapia', description: COMBO, image: 'combo-wing-tilapia' },
				{ title: '6 Large Shrimp & 2 Catfish', description: COMBO, image: 'combo-shrimp-catfish' },
			],
		},
		{
			title: 'Sandwiches & Meal Boxes',
			blurb: 'Make any sandwich a combo with fries, coleslaw, bread and a drink.',
			items: [
				{ title: 'Chicken Sandwich', description: 'Original or spicy, with your choice of seasoning and sauce.', options: ['Original', 'Spicy'], featured: 7, image: 'chicken-sandwich' },
				{ title: 'Fish Sandwich', description: 'Atlantic cod, fried golden.', image: 'fish-sandwich' },
				{ title: 'Tenders Meal Box', description: '2 tenders, CJ Signature Sauce, fries, coleslaw and 6 hush puppies.', image: 'tenders-box' },
				{ title: '10 Boneless Meal Box', description: '10 boneless wings and fries with your choice of sauce.', image: 'boneless-box' },
				{ title: '4 Pc Whiting Meal Box', description: '4 pieces of whiting and fries, with your choice of seasoning and sauce.', image: 'whiting' },
			],
		},
		{
			title: 'Family Orders',
			blurb: 'Feeds the crew. Specials come with family fries or okra and a 2-liter; family meals come with two sides.',
			items: [
				{ title: '20 Wings, Family Fries & 2-Liter', description: 'Choose family fries or family okra.', featured: 6, badge: 'best-seller', image: 'special-20-wings' },
				{ title: '50 Wings, Family Fries & 2-Liter', description: 'Choose family fries or family okra.', image: 'special-50-wings' },
				{ title: '20 Legs & Thighs, Family Fries & 2-Liter', description: 'Choose family fries or family okra.', image: 'special-20-dark' },
				{ title: '50 Legs & Thighs, Family Fries & 2-Liter', description: 'Choose family fries or family okra.', image: 'special-50-dark' },
				{ title: 'Family 20 Wings & 20 Shrimp', description: 'With two sides.', image: 'combo-wing-shrimp' },
				{ title: 'Family 20 Wings & Fish', description: 'With two sides.', options: ['5 Tilapia', '5 Catfish', '6 Perch', '6 Whiting'], image: 'family-wings-fish' },
				{ title: 'Family Fish Dinner', description: 'With two sides.', options: ['7 Tilapia', '7 Catfish', '10 Perch', '10 Whiting'], image: 'the-plate' },
				{ title: 'Family 20 Legs & Thighs', description: 'With two sides.', image: 'legs-thighs' },
			],
		},
		{ title: 'Sides', blurb: 'Home-style sides, made to share.', items: sides },
		{ title: 'Desserts', blurb: 'Save room.', items: desserts },
		{
			title: 'Drinks',
			blurb: 'Fountain drinks, bottles and 2-liters.',
			items: [
				{ title: 'Fountain Drink', options: ['20 oz'] },
				{ title: '20 oz Bottles', image: 'bottles-20oz' },
				{ title: '2-Liter', description: 'Choice of flavor.', image: 'two-liter' },
				{ title: 'Water' },
			],
		},
		{
			title: 'Seasonings & Breading',
			blurb: 'Take Captain Jay’s flavor home. Also sold on our online shop.',
			items: [
				{ title: 'Lemon Pepper Seasoning', description: 'World Famous. 5.5 oz bottle.', image: 'retail-lemon-pepper' },
				{ title: 'Chicken Seasoning', image: 'retail-chicken-seasoning' },
				{ title: 'Fish Seasoning', image: 'retail-fish-seasoning' },
				{ title: 'Shrimp Seasoning', image: 'retail-shrimp-seasoning' },
				{ title: 'Blazin’ Cajun Seasoning', image: 'retail-blazin-cajun-blend' },
				{ title: 'Chicken Breading Mix', image: 'retail-chicken-breading' },
				{ title: 'Fish Fry Mix', image: 'retail-fish-breading' },
			],
		},
	],

	fresh: [
		{
			title: 'Fresh Fish',
			blurb: 'Fresh fillets by the piece. Take them home raw, or we’ll fry them for a small fee per item.',
			items: [
				{ title: 'Catfish Fillet', description: 'Catfish swai. Buy it fresh or have it fried.', image: 'catfish' },
				{ title: 'Perch Fillet', description: 'Buy it fresh or have it fried.', image: 'perch' },
				{ title: 'Tilapia Fillet', description: 'Buy it fresh or have it fried.', image: 'tilapia' },
				{ title: 'Whiting Fillet', description: 'Buy it fresh or have it fried.', image: 'whiting' },
			],
		},
		{
			title: 'Fresh Shrimp',
			blurb: 'Large and jumbo shrimp. Buy fresh or have us fry them.',
			items: [
				{ title: 'Large Shrimp', options: ['10 pc', '15 pc', '30 pc'], image: 'large-shrimp' },
				{ title: 'Jumbo Shrimp', options: ['7 pc', '15 pc'], image: 'jumbo-shrimp' },
			],
		},
		{
			title: 'Fresh Chicken',
			blurb: 'Fresh chicken by the piece. Frying is available for a small fee per item.',
			image: 'market-raw-chicken',
			items: [
				{ title: 'Whole Wings', options: ['3 pc', '5 pc', '10 pc', '20 pc', '30 pc', '50 pc'], image: 'whole-wings' },
				{ title: 'Jumbo Tenders', options: ['3 pc', '5 pc', '10 pc', '20 pc', '30 pc'], image: 'tenders' },
				{ title: 'Legs & Thighs', options: ['3 pc', '5 pc', '10 pc', '20 pc', '30 pc', '50 pc'], image: 'legs-thighs' },
			],
		},
		{
			title: 'Signature Flavor Wings',
			blurb: 'Classic or boneless wings in any of our signature flavors.',
			image: 'boneless-trio',
			items: [
				{ title: 'Classic or Boneless Wings', description: 'Lemon pepper, hot honey, garlic parmesan, Nashville hot, buffalo, BBQ, sweet Asian or ghost pepper.', options: ['10 pc', '15 pc', '20 pc', '30 pc', '50 pc', '75 pc', '100 pc'], image: 'wing-trio' },
			],
		},
		{
			title: 'Combos',
			blurb: 'Hot combos with fries, coleslaw, bread and a drink. Combos can’t be bought with EBT.',
			items: [
				{ title: '#1 3 Pc Whiting or Perch', image: 'combo-whiting' },
				{ title: '#2 2 Pc Catfish or Tilapia', image: 'combo-catfish' },
				{ title: '#3 5 Wings or Leg & Thigh', image: 'combo-leg-thigh' },
				{ title: '#4 10 Large Shrimp', image: 'combo-large-shrimp' },
				{ title: '#5 3 Tenders', image: 'combo-tenders' },
				{ title: '#6 2 Wings & Breast', image: 'combo-wing-breast' },
				{ title: '#7 2 Breasts', image: 'combo-2-breast' },
				{ title: '#8 4 Wings & 3 Perch', image: 'combo-wing-perch' },
				{ title: '#9 4 Wings & 2 Tilapia or Catfish', image: 'combo-wing-tilapia' },
				{ title: '#10 4 Wings & 8 Large Shrimp', image: 'combo-wing-shrimp' },
				{ title: '#11 6 Large Shrimp & 2 Tilapia or Catfish', image: 'combo-shrimp-catfish' },
				{ title: '#12 8 Large Shrimp & 3 Perch', image: 'large-shrimp' },
				{ title: '#13 10 Wings', image: 'combo-wings' },
			],
		},
		{
			title: 'Captain’s Feasts',
			blurb: 'Family-size feasts for the whole table.',
			items: [
				{ title: '20 Wings & 20 Large Shrimp', image: 'combo-wing-shrimp' },
				{ title: '20 Wings & 6 Perch or Whiting', image: 'family-wings-fish' },
				{ title: '20 Wings & 5 Tilapia or Catfish', image: 'family-wings-fish' },
				{ title: '20 Whole Wings', image: 'special-20-wings' },
				{ title: '20 Legs & Thighs', image: 'special-20-dark' },
				{ title: '7 Catfish or Tilapia', image: 'the-plate' },
				{ title: '10 Whiting', image: 'whiting' },
				{ title: '10 Perch', image: 'perch' },
			],
		},
		{
			title: 'Sandwiches',
			blurb: 'Make it a combo with fries, coleslaw, bread and a drink.',
			items: [
				{ title: 'Chicken Sandwich', options: ['Original', 'Spicy'], image: 'chicken-sandwich' },
				{ title: 'Fish Sandwich', description: 'Always fresh Atlantic cod.', image: 'fish-sandwich' },
			],
		},
		{
			title: 'Little Cap’n’s Meals',
			blurb: 'Kid-size meals.',
			items: [{ title: 'Little Cap’n’s Meal', options: ['4 Boneless Wings', '2 Drumsticks', '4 Fish Sticks'], image: 'boneless-box' }],
		},
		{ title: 'Sides', blurb: 'Home-style sides, made to share.', items: [...sides, { title: 'Biscuits', options: ['2 pc', '3 pc', '6 pc', '12 pc'] }] },
		{ title: 'Desserts', blurb: 'Save room.', items: desserts },
		{
			title: 'Drinks',
			blurb: 'Fountain drinks, lemonade, Kool-Aid and bottles.',
			items: [
				{ title: 'Fountain Drink', options: ['21 oz'] },
				{ title: 'Lemonade & Kool-Aid' },
				{ title: '20 oz Bottles', image: 'bottles-20oz' },
				{ title: '2-Liter', image: 'two-liter' },
				{ title: 'Water' },
			],
		},
	],
}
