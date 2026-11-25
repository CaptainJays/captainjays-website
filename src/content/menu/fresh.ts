import type { MenuCategory } from './types'

/**
 * Fresh Market menu, from the Fresh Market board on the current captainjays.net.
 * Raw fish, shrimp and chicken are sold by the piece and can be paid with EBT;
 * the same pieces can be seasoned and fried while you wait (frying is not EBT).
 * Photos reuse the fried shots of the same product.
 */
export const FRESH_CATEGORIES: MenuCategory[] = [
	{
		id: 'fresh-fish',
		title: 'Fresh Fish',
		blurb: 'Fillets by the piece. Take them home raw or have them fried while you wait.',
		cover: 'catfish-fillet',
		ebt: true,
		items: [
			{ id: 'catfish-fillet', name: 'Catfish Fillet', description: 'Catfish swai.', image: 'catfish-fillet' },
			{ id: 'perch-fillet', name: 'Perch Fillet', image: 'perch-fillet' },
			{ id: 'tilapia-fillet', name: 'Tilapia Fillet', image: 'tilapia-fillet' },
			{ id: 'whiting-fillet', name: 'Whiting Fillet', image: 'whiting-fillet' },
		],
	},
	{
		id: 'fresh-shrimp',
		title: 'Fresh Shrimp',
		blurb: 'Large or jumbo, sold raw or fried to order.',
		cover: 'shrimp-15-pc-large-shrimp',
		ebt: true,
		items: [
			{ id: 'large-shrimp', name: 'Large Shrimp', sizes: ['10 pc', '15 pc', '30 pc'], image: 'shrimp-15-pc-large-shrimp' },
			{ id: 'jumbo-shrimp', name: 'Jumbo Shrimp', sizes: ['7 pc', '15 pc'], image: 'shrimp-7-pc-jumbo-shrimp' },
		],
	},
	{
		id: 'fresh-chicken',
		title: 'Fresh Chicken',
		blurb: 'Wings, tenders and legs & thighs by the piece. Frying is a small extra charge per piece.',
		cover: '10-wings',
		photo: '/images/menu/cover-fresh',
		ebt: true,
		items: [
			{ id: 'whole-wings', name: 'Whole Wings', sizes: ['3', '5', '10', '20', '30', '50'], image: '10-wings' },
			{ id: 'jumbo-tenders', name: 'Jumbo Tenders', sizes: ['3', '5', '10', '20', '30'], image: '10-jumbo-tenders' },
			{ id: 'legs-and-thighs', name: 'Legs & Thighs', sizes: ['3', '5', '10', '20', '30', '50'], image: '10-legs-and-thighs' },
		],
	},
	{
		id: 'seasonings-and-breading',
		title: 'Seasonings & Breading',
		blurb: 'Cooking at home? Use the same seasoning and breading we fry with.',
		cover: 'lemon-pepper-bottle-5-5oz',
		items: [
			{ id: 'lemon-pepper', name: 'Lemon Pepper Seasoning', image: 'lemon-pepper-bottle-5-5oz' },
			{ id: 'fish-seasoning', name: 'Fish Seasoning', image: 'fish-seasoning-bottle' },
			{ id: 'chicken-seasoning', name: 'Chicken Seasoning', image: 'chicken-seasoning-bottle' },
			{ id: 'shrimp-seasoning', name: 'Shrimp Seasoning', image: 'shrimp-seasoning-bottle' },
			{ id: 'blazin-cajun', name: 'Blazin’ Cajun Seasoning', image: 'blazin-cajun-seasoning' },
			{ id: 'fish-breading', name: 'Fish Fry Breading', image: 'fish-breading' },
			{ id: 'chicken-breading', name: 'Chicken Breading', image: 'chicken-breading' },
		],
	},
]
