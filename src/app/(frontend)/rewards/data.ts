/**
 * Rewards page content. Static on purpose: the page renders without Sanity.
 * Point values and perks are draft numbers until the owner confirms the program.
 */

export const IMG = '/images/rewards'

export type Obj = 'coin' | 'double' | 'drumstick' | 'fillet' | 'fries' | 'gift' | 'lemon' | 'shrimp' | 'ticket' | 'wing'

export const src = (o: Obj) => `${IMG}/${o}.webp`

/** A 3D object placed in a tier card: x/y in %, size in % of card width, rotation in deg. */
export type Placed = { o: Obj; x: number; y: number; s: number; r: number }

export type RewardTier = {
	points: number
	title: string
	items: Placed[]
}

export const TIERS: RewardTier[] = [
	{
		points: 300,
		title: 'Side of Fries',
		items: [
			{ o: 'fries', x: 50, y: 50, s: 52, r: -8 },
			{ o: 'lemon', x: 76, y: 70, s: 26, r: 18 },
		],
	},
	{
		points: 450,
		title: '4 Wings',
		items: [
			{ o: 'wing', x: 36, y: 40, s: 46, r: -16 },
			{ o: 'wing', x: 64, y: 62, s: 48, r: 12 },
		],
	},
	{
		points: 650,
		title: '6 Pc Shrimp',
		items: [
			{ o: 'shrimp', x: 32, y: 52, s: 36, r: -22 },
			{ o: 'shrimp', x: 54, y: 42, s: 40, r: 6 },
			{ o: 'shrimp', x: 74, y: 60, s: 34, r: 28 },
		],
	},
	{
		points: 900,
		title: 'Catfish Dinner',
		items: [
			{ o: 'fillet', x: 46, y: 40, s: 58, r: -14 },
			{ o: 'fillet', x: 54, y: 64, s: 54, r: 10 },
			{ o: 'lemon', x: 80, y: 30, s: 22, r: -10 },
		],
	},
	{
		points: 1100,
		title: '3 Pc Chicken',
		items: [
			{ o: 'drumstick', x: 34, y: 48, s: 40, r: -18 },
			{ o: 'drumstick', x: 62, y: 42, s: 40, r: 16 },
			{ o: 'wing', x: 52, y: 70, s: 40, r: -4 },
		],
	},
	{
		points: 1600,
		title: 'Fish & Chicken Feast',
		items: [
			{ o: 'fillet', x: 40, y: 34, s: 46, r: -18 },
			{ o: 'drumstick', x: 72, y: 40, s: 32, r: 18 },
			{ o: 'shrimp', x: 28, y: 66, s: 28, r: -26 },
			{ o: 'wing', x: 58, y: 70, s: 36, r: 6 },
			{ o: 'fries', x: 84, y: 70, s: 22, r: 14 },
		],
	},
]

export const BENEFITS: { o: Obj; title: string; body: string }[] = [
	{ o: 'fries', title: 'Free fries at sign up', body: 'Join and your first side of fries is on us.' },
	{ o: 'drumstick', title: 'Monthly free food drops', body: 'Surprise rewards land in your account every month.' },
	{ o: 'coin', title: 'Points that add up', body: '10 points for every $1 on fish, chicken, shrimp and sides.' },
	{ o: 'double', title: 'Double points days', body: 'Members-only days where every dollar counts twice.' },
	{ o: 'ticket', title: 'Early access', body: 'First dibs on new flavors, seasonings and limited drops.' },
	{ o: 'gift', title: 'Birthday reward', body: 'A free treat in your birthday month. Celebrate with a fish fry.' },
]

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
