/**
 * Rewards page content. Static on purpose: the page renders without Sanity.
 * Point values and perks are draft numbers until the owner confirms the program.
 */

export const IMG = '/images/rewards'

export type Obj = 'bag-fishfry' | 'bottle-cajun' | 'bottle-fish' | 'bottle-lemonpepper'

export const src = (o: Obj) => `${IMG}/${o}.webp`

const MENU = (slug: string) => `/images/menu/${slug}-960.webp`

export type RewardTier = {
	points: number
	/** featured card: shows this word instead of a points number */
	featured?: string
	title: string
	image: string
}

export const TIERS: RewardTier[] = [
	{ points: 150, title: 'Hush Puppies', image: MENU('hush-puppies') },
	{ points: 250, title: 'French Fries', image: MENU('french-fries') },
	{ points: 450, title: '5 Wings', image: MENU('5-wings') },
	{ points: 550, title: '3 Jumbo Tenders', image: MENU('3-jumbo-tenders') },
	{ points: 700, title: '3 Legs & Thighs', image: MENU('3-legs-and-thighs') },
	{ points: 850, title: 'Catfish Fillet', image: MENU('catfish-fillet') },
	{ points: 1200, title: 'Chicken Sandwich', image: MENU('chicken-sandwich') },
	{ points: 1600, title: 'Surf & Turf Feast', image: MENU('surf-and-turf-feast') },
]

export const BENEFITS = [
	{
		icon: 'fries',
		title: 'Free fries at sign up',
		body: 'Get in on Captain Jay’s Rewards and enjoy a free side of fries (purchase required).',
	},
	{
		icon: 'calendar',
		title: 'Monthly free bonus reward drops',
		body: 'Like clockwork. Free fish & chicken lands in your account month after month. We’ll remind you.',
	},
	{
		icon: 'phone',
		title: 'Points don’t expire',
		body: 'One qualifying order a year keeps your points on deck for more free food.',
	},
	{
		icon: 'coins',
		title: 'Bonuses and extras',
		body: 'Surprise challenges and offers. If there’s a way to earn more points, you’ll see it.',
	},
	{
		icon: 'vip',
		title: 'Exclusive early access',
		body: 'New flavors, limited-time drops and seasoning releases. If it’s special, you’re first to know.',
	},
	{
		icon: 'hat',
		title: 'Choose your birthday reward',
		body: 'When your birthday rolls around, pick the free reward that fits your mood.',
	},
] as const

export const EXTRAS = [
	{ shape: 'shield', from: '#7cc4ec', to: '#00507d', glyph: 'fries', pts: 50 },
	{ shape: 'hex', from: '#e9eef1', to: '#7d868c', glyph: 'trophy' },
	{ shape: 'round', from: '#2aa7ec', to: '#0b2f4a', glyph: 'fish', pts: 25 },
	{ shape: 'shield', from: '#c9d1d6', to: '#3d474e', glyph: 'drumstick', pts: 125 },
	{ shape: 'round', from: '#0076b6', to: '#050608', glyph: 'utensils', pts: 100 },
	{ shape: 'fish', from: '#9fd8f7', to: '#0076b6', glyph: 'fivefive' },
	{ shape: 'hex', from: '#3a3f44', to: '#050608', glyph: 'shrimp', pts: 75 },
] as const

export const FAQS = [
	{
		q: 'How do I join Captain Jay’s Rewards?',
		a: 'Tap Join now, pick your store and create an account when you check out. It’s free, and you start earning on your very first order.',
	},
	{
		q: 'How many points do I earn?',
		a: 'You earn 10 points for every $1 spent on eligible food, before tax and tips. Points show up after your order is picked up.',
	},
	{
		q: 'Can I earn points in the store?',
		a: 'Yes. Give the cashier the phone number on your account when you pay and the points land on your account.',
	},
	{
		q: 'Do my points expire?',
		a: 'Points stay active as long as you place at least one order every 6 months.',
	},
	{
		q: 'Can I use more than one reward per order?',
		a: 'One reward per order, so you can save up for the bigger stuff or cash in often. Your call.',
	},
	{
		q: 'Which locations take part?',
		a: 'Every participating Captain Jay’s across Metro Detroit and Grand Rapids. Fresh Market grocery items may not earn points.',
	},
]

/**
 * App store links. The real App Store and Google Play URLs are not in the repo yet,
 * so both point at online ordering until the owner sends them.
 */
export const APP_LINKS = {
	appStore: 'https://captainjays.orderexperience.net/locations',
	googlePlay: 'https://captainjays.orderexperience.net/locations',
} as const
