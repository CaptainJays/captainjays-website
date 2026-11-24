import type { FoodKind } from '@/ui/brand/food-art'

/**
 * Placeholder menu categories (from the public captainjays.net menus).
 * Shown only until menu categories exist in Sanity.
 */
export const DEFAULT_MENU_CATEGORIES: {
	title: string
	slug: string
	description: string
	icon: FoodKind
	menu: 'fried' | 'fresh'
	tone: 'blue' | 'gold' | 'navy' | 'red' | 'white'
}[] = [
	{
		title: 'Lemon Pepper Chicken',
		slug: 'chicken',
		description: 'Our world-famous lemon pepper, plus Cajun and classic fried chicken.',
		icon: 'chicken',
		menu: 'fried',
		tone: 'gold',
	},
	{
		title: 'Fried Fish',
		slug: 'fish',
		description: 'Whiting, perch, catfish and more, fried golden to order.',
		icon: 'fish',
		menu: 'fried',
		tone: 'blue',
	},
	{
		title: 'Wings',
		slug: 'wings',
		description: 'Crispy wings tossed in lemon pepper, Cajun or your favorite sauce.',
		icon: 'wings',
		menu: 'fried',
		tone: 'red',
	},
	{
		title: 'Shrimp & Seafood',
		slug: 'shrimp',
		description: 'Jumbo shrimp, scallops and seafood baskets.',
		icon: 'shrimp',
		menu: 'fried',
		tone: 'navy',
	},
	{
		title: 'Sides',
		slug: 'sides',
		description: 'Zesty fries, mac & cheese, okra, coleslaw and more.',
		icon: 'sides',
		menu: 'fried',
		tone: 'white',
	},
	{
		title: 'Fresh Market',
		slug: 'fresh-market',
		description: 'Buy fresh fish, seafood and chicken raw. Take it home or we fry it for you.',
		icon: 'combo',
		menu: 'fresh',
		tone: 'blue',
	},
	{
		title: 'Seasonings',
		slug: 'seasonings',
		description: 'Bring the flavor home: lemon pepper, Cajun and fish fry mixes.',
		icon: 'seasoning',
		menu: 'fresh',
		tone: 'gold',
	},
]
