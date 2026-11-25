/**
 * Rewards page content. Static on purpose: the page renders without Sanity.
 * Point values and perks are draft numbers until the owner confirms the program.
 */

export const IMG = '/images/rewards'

export type RewardTier = {
	points: number
	title: string
	blurb: string
	image: string
}

export const TIERS: RewardTier[] = [
	{
		points: 300,
		title: '4 Wings',
		blurb: 'Four of our famous wings, hand-breaded and fried to order.',
		image: `${IMG}/wings.webp`,
	},
	{
		points: 550,
		title: '4 Pc Tender Combo',
		blurb: 'Golden chicken tenders with fries, a roll and your sauce.',
		image: `${IMG}/tender-combo.webp`,
	},
	{
		points: 750,
		title: '2 Pc Catfish Combo',
		blurb: 'Cornmeal-crusted catfish, fries and coleslaw. A Detroit classic.',
		image: `${IMG}/catfish-combo.webp`,
	},
	{
		points: 1000,
		title: '3 Pc Chicken Combo',
		blurb: 'Three pieces of our World Famous Lemon Pepper chicken with all the sides.',
		image: `${IMG}/chicken-combo.webp`,
	},
	{
		points: 1300,
		title: '10 Pc Shrimp Dinner',
		blurb: 'Ten jumbo fried shrimp, fries, slaw and cocktail sauce.',
		image: `${IMG}/shrimp-dinner.webp`,
	},
	{
		points: 1800,
		title: 'Wing & Shrimp Combo',
		blurb: 'Four wings and eight large shrimp. The one you share (or don’t).',
		image: `${IMG}/wing-shrimp-combo.webp`,
	},
]

export const STEPS = [
	{
		n: '01',
		title: 'Join for free',
		body: 'Create your account in seconds when you order online. No card, no catch.',
	},
	{
		n: '02',
		title: 'Order & earn',
		body: 'Get 10 points for every $1 you spend on fish, chicken, shrimp and sides.',
	},
	{
		n: '03',
		title: 'Eat for free',
		body: 'Turn your points into wings, combos and dinners at any Captain Jay’s.',
	},
]

export const PERKS = [
	{
		title: 'Birthday treat',
		body: 'A free reward on us every birthday month. Celebrate with a fish fry.',
		image: `${IMG}/dark-chicken.webp`,
	},
	{
		title: 'Double points days',
		body: 'Members-only days where every dollar counts twice. Watch your inbox.',
		image: `${IMG}/catfish-dinner.webp`,
	},
	{
		title: 'First dibs',
		body: 'Be first to try new flavors, limited drops and seasonal specials.',
		image: `${IMG}/hero.webp`,
	},
]

export const FAQS = [
	{
		q: 'How do I join Captain Jay’s Rewards?',
		a: 'Tap Join now, pick your store and create an account when you check out. It’s free, and you start earning on your very first order.',
	},
	{
		q: 'How many points do I earn?',
		a: 'You earn 10 points for every $1 spent on eligible food purchases, before tax and tips. Points show up in your account after your order is picked up.',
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
		q: 'Which locations take part?',
		a: 'Every participating Captain Jay’s Fish & Chicken across Metro Detroit and Grand Rapids. Fresh Market grocery items may not earn points.',
	},
]
