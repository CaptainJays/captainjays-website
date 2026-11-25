import { BRAND } from './site'
import { block, cta, mod, pt } from './builders'

/**
 * Built-in pages. Each one renders until a Sanity page with the same slug is
 * published, then Sanity wins. Copy is based on the public captainjays.net.
 */
export type DefaultPage = {
	title: string
	metadata: { title: string; description: string }
	modules: any[]
}

const STORE_COUNT = '30+'

const orderFinder = (limit?: number) =>
	mod('location-finder', {
		eyebrow: 'Order online',
		title: 'Find your *Captain Jay’s*',
		intro: 'Pick your store and jump straight into its online menu. Hot, fresh and ready when you are.',
		mode: 'order',
		limit,
		theme: 'cream',
	})

const youBuyWeFry = mod('feature-grid', {
	eyebrow: 'The Captain Jay’s difference',
	title: 'You buy. *We fry.*',
	intro: 'We’re a real fish & chicken market. Shop it fresh and cook it your way, or let us fry it for you on the spot for a small fee.',
	layout: 'steps',
	theme: 'white',
	items: [
		{ _key: 's1', icon: 'fish', title: 'Pick it fresh', text: 'Choose from fresh fish, seafood and chicken in our market case.' },
		{ _key: 's2', icon: 'seasoning', title: 'Season it', text: 'Lemon pepper, Cajun or classic. Our signature blends, your call.' },
		{ _key: 's3', icon: 'chicken', title: 'We fry it', text: 'Golden, crispy and made to order while you wait.' },
		{ _key: 's4', icon: 'combo', title: 'Take it home', text: 'Dinner sorted, plus grab milk, eggs and essentials on the way out.' },
	],
	ctas: [cta('See how it works in store', '/locations', 'action-outline')],
})

const faq = mod('accordion-list', {
	eyebrow: 'Good to know',
	intro: [block('Questions, answered', 'h2'), block('Can’t find what you need? Call us at (313) 281-4006 or send us a message.')],
	layout: 'horizontal',
	exclusive: true,
	enableSchema: true,
	accordions: [
		{
			_key: 'f1',
			summary: 'What does “You Buy, We Fry” mean?',
			content: pt(
				'Captain Jay’s is a fish & chicken market. You can buy fresh fish, seafood and chicken raw to cook at home, or pick what you like and we’ll season and fry it for you on the spot for a small fee.',
			),
		},
		{
			_key: 'f2',
			summary: 'Can I order online?',
			content: pt(
				'Yes. Choose your store on our Order page and you’ll go straight to that store’s online menu for pickup. Some stores also deliver through DoorDash.',
			),
		},
		{
			_key: 'f3',
			summary: 'What is Captain Jay’s known for?',
			content: pt(
				'Our World’s Famous Lemon Pepper Chicken, plus fried whiting, perch and catfish, wings, jumbo shrimp, zesty fries, mac & cheese and okra.',
			),
		},
		{
			_key: 'f4',
			summary: 'Where are your stores?',
			content: pt(
				`We have ${STORE_COUNT} locations across Metro Detroit and Grand Rapids, including Detroit, Southfield, Warren, Oak Park, Taylor, Westland, Roseville, Pontiac and more. Use the store finder to see the closest one.`,
			),
		},
		{
			_key: 'f5',
			summary: 'Are you hiring?',
			content: pt('Yes, at every store. Cashiers, cooks, shift leads and managers. Apply in a few minutes on our Careers page.'),
		},
	],
})

export const DEFAULT_PAGES: Record<string, DefaultPage> = {
	index: {
		title: 'Home',
		metadata: {
			title: `${BRAND.name} | Lemon Pepper Chicken & Fried Fish in Detroit`,
			description: BRAND.description,
		},
		modules: [
			mod('hero.brand', {
				eyebrow: 'Home of You Buy, We Fry® · Detroit since 2003',
				title: 'Crispy. Fresh.\n*Legendary.*',
				subtitle:
					'World-famous lemon pepper chicken, golden fried fish and jumbo shrimp, fried fresh to order at 30+ stores across Metro Detroit and Grand Rapids.',
				ctas: [cta('Order now', '/order', 'action-gold'), cta('View the menu', '/menu', 'action-outline')],
				showStoreSearch: true,
				badges: ['Fried fresh to order', `${STORE_COUNT} neighborhood stores`, 'Family owned since 2003'],
				theme: 'navy',
			}),
			mod('marquee', {
				items: ['World’s famous lemon pepper', 'Fried fresh to order', 'Fish', 'Chicken', 'Wings', 'Shrimp', 'You buy, we fry'],
				separator: 'spark',
				speed: 50,
				tilted: false,
				theme: 'navy',
			}),
			mod('menu-showcase', {
				eyebrow: 'What’s cooking',
				title: 'Made fresh. *Served right.*',
				intro: 'From our world-famous lemon pepper chicken to whiting, perch and jumbo shrimp, everything is fried fresh when you order.',
				source: 'categories',
				theme: 'cream',
				ctas: [cta('Fried menu', '/menu', 'action'), cta('Fresh market menu', '/menu#fresh-market', 'action-outline')],
			}),
			mod('deals-grid', {
				eyebrow: 'Deals & rewards',
				title: 'Hot deals, *fresh* every week',
				intro: 'Members-only offers, weekly specials and app exclusives.',
				source: 'featured',
				layout: 'carousel',
				theme: 'navy',
				ctas: [cta('See all deals', '/deals', 'action-gold')],
			}),
			mod('promo-banner', {
				eyebrow: 'Signature',
				title: 'World’s Famous\n*Lemon Pepper* Chicken',
				text: 'Crispy, juicy and dusted in our signature lemon pepper. It’s the one Detroit keeps coming back for.',
				photo: 'chicken',
				layout: 'right',
				sticker: 'World’s famous',
				theme: 'white',
				ctas: [cta('Order lemon pepper', '/order', 'action'), cta('See the menu', '/menu#chicken', 'action-outline')],
			}),
			youBuyWeFry,
			mod('flavor-stage', {
				eyebrow: 'Retail store',
				title: 'Take the *flavor* home',
				text: 'The same Lemon Pepper Famous Seasoning we shake on every order, plus Blazin’ Cajun, Shrimply Irresistible and Fin-Tastic blends. In stores and shipped to your door.',
				hero: 'bottle-lemonpepper',
				ctas: [cta('Shop seasonings', BRAND.shopUrl, 'action-gold'), cta('Learn more', '/retail', 'action-outline')],
			}),
			orderFinder(3),
			mod('promo-banner', {
				eyebrow: 'Our story',
				title: 'From our family\n*to yours*',
				text: 'Captain Jay’s opened in Detroit in 2003 with a simple idea: fresh fish and chicken for the neighborhood, fried the way you like it, plus the everyday essentials you need on the way home.',
				stats: [
					{ _key: 'st1', value: '2003', label: 'Serving Detroit since' },
					{ _key: 'st2', value: STORE_COUNT, label: 'Neighborhood stores' },
				],
				photo: 'family',
				layout: 'full',
				theme: 'navy',
				ctas: [cta('Read our story', '/about', 'action-gold')],
			}),
			mod('reviews-wall', {
				eyebrow: 'Fan mail',
				title: 'Detroit *loves* Captain Jay’s',
				source: 'featured',
				layout: 'marquee',
				theme: 'cream',
			}),
			mod('promo-banner', {
				eyebrow: 'Now hiring',
				title: 'Join our *team*',
				text: 'Hiring cashiers, cooks, shift leads and managers at every store. Paid training, employee meals, health benefits for full-time crew and room to grow.',
				photo: 'crew',
				layout: 'right',
				theme: 'navy',
				ctas: [cta('Apply now', '/careers', 'action-gold')],
			}),
			faq,
		],
	},

	retail: {
		title: 'Retail Store',
		metadata: {
			title: `Retail Store | Lemon Pepper Seasoning & Fry Mixes | ${BRAND.shortName}`,
			description:
				"Shop Captain Jay's Lemon Pepper Famous Seasoning, Cajun and seafood seasonings, chicken breading and fish fry mixes. In stores and online at the Captain Jay's Retail Store.",
		},
		modules: [
			mod('promo-banner', {
				eyebrow: 'Captain Jay’s Retail Store',
				title: 'Lemon Pepper\n*Famous Seasoning*',
				text: 'The same signature blend we use on our world-famous chicken, bottled for your kitchen. Shake it on wings, fish, fries and anything else that needs a little Captain Jay’s.',
				photo: 'seasoning',
				layout: 'right',
				sticker: 'Net wt 5.5 oz',
				theme: 'navy',
				ctas: [cta('Shop online', BRAND.shopUrl, 'action-gold'), cta('Find a store', '/locations', 'action-outline')],
			}),
			mod('feature-grid', {
				eyebrow: 'The lineup',
				title: 'Season it like *the Captain*',
				intro: 'Single bottles, multi-packs, gift sets and Subscribe & Save, available on the Captain Jay’s Retail Store.',
				layout: 'cards',
				theme: 'cream',
				items: [
					{ _key: 'r1', photo: 'product-lemon-pepper', title: 'Lemon Pepper', text: 'Our World’s Famous blend, in 5.5 oz and 11 oz bottles.' },
					{ _key: 'r2', photo: 'product-cajun', title: 'Blazin’ Cajun', text: 'Bold Cajun heat for wings, chicken and seafood.' },
					{ _key: 'r3', photo: 'product-seafood', title: 'Seafood seasonings', text: 'Shrimply Irresistible and Fin-Tastic for shrimp and fish.' },
					{ _key: 'r4', photo: 'product-fry-mix', title: 'Breading & fish fry', text: 'Chicken breading mix and fish fry mix, 24 oz bags.' },
				],
				ctas: [cta('Shop the retail store', BRAND.shopUrl, 'action')],
			}),
			mod('flavor-stage', {
				eyebrow: 'Shake it on everything',
				title: 'Five blends.\n*One captain.*',
				text: 'Lemon Pepper, Blazin’ Cajun, Shrimply Irresistible, Fin-Tastic and Original Chicken. The same seasonings on every Captain Jay’s order, bottled for your kitchen.',
				hero: 'bottle-lemonpepper',
				ctas: [cta('Shop the retail store', BRAND.shopUrl, 'action-gold')],
			}),
		],
	},

	order: {
		title: 'Order online',
		metadata: {
			title: `Order Online | ${BRAND.shortName} Fish & Chicken`,
			description:
				"Order Captain Jay's online for pickup. Choose your nearest Metro Detroit or Grand Rapids store and go straight to its menu.",
		},
		modules: [
			{ ...orderFinder(), eyebrow: 'Order online', title: 'Where are we *frying* for you today?' },
			mod('marquee', {
				items: ['Hot & fresh', 'Fried to order', 'Lemon pepper everything'],
				separator: 'spark',
				tilted: false,
				theme: 'navy',
			}),
		],
	},

	locations: {
		title: 'Locations',
		metadata: {
			title: `Locations near you | ${BRAND.shortName} Fish & Chicken`,
			description:
				"Find a Captain Jay's Fish & Chicken near you. 30+ stores in Detroit, Southfield, Warren, Oak Park, Taylor, Westland, Grand Rapids and more, with hours, directions and online ordering.",
		},
		modules: [
			mod('location-finder', {
				eyebrow: `${STORE_COUNT} neighborhood stores`,
				title: 'Find a *Captain Jay’s* near you',
				intro: 'Hours, directions and online ordering for every store across Metro Detroit and Grand Rapids.',
				mode: 'browse',
				theme: 'cream',
			}),
			youBuyWeFry,
		],
	},

	menu: {
		title: 'Menu',
		metadata: {
			title: `Menu | Lemon Pepper Chicken, Fried Fish & Shrimp | ${BRAND.shortName}`,
			description:
				"Explore the Captain Jay's menu: world-famous lemon pepper chicken, fried whiting, perch and catfish, wings, jumbo shrimp, sides, plus our fresh fish & chicken market.",
		},
		modules: [
			mod('menu-showcase', {
				eyebrow: 'Fried fresh to order',
				title: 'The *menu*',
				intro: 'Prices and items vary by store. Pick your store to see its full menu and order online.',
				source: 'full',
				theme: 'cream',
				ctas: [cta('Order now', '/order', 'action-red')],
			}),
			youBuyWeFry,
			orderFinder(3),
		],
	},

	deals: {
		title: 'Deals',
		metadata: {
			title: `Deals & Rewards | ${BRAND.shortName} Fish & Chicken`,
			description: "Current Captain Jay's deals, weekly specials and members-only rewards. Order online and save.",
		},
		modules: [
			mod('deals-grid', {
				eyebrow: 'Deals & rewards',
				title: 'Today’s *hot* deals',
				intro: 'Specials change often, so check back. Rewards members get first dibs.',
				source: 'all',
				layout: 'grid',
				theme: 'navy',
			}),
			orderFinder(3),
		],
	},

	about: {
		title: 'Our Story',
		metadata: {
			title: `Our Story | ${BRAND.shortName} Fish & Chicken, Detroit since 2003`,
			description:
				"Captain Jay's started in Detroit in 2003 as a neighborhood fish & chicken market. Fresh seafood, poultry and essentials, fried the way you like it.",
		},
		modules: [
			mod('promo-banner', {
				eyebrow: 'Our story',
				title: 'Detroit’s fish & chicken market *since 2003*',
				text: 'Captain Jay’s started with a man with a vision: a neighborhood spot where families could get fresh fish and chicken for dinner and grab staples like milk and eggs in the same stop. Today our recipes bring together Cajun, East Coast, West Coast and Midwest flavor across 30+ stores in Metro Detroit and Grand Rapids.',
				stats: [
					{ _key: 'a1', value: '2003', label: 'Founded in Detroit' },
					{ _key: 'a2', value: STORE_COUNT, label: 'Stores' },
				],
				photo: 'store',
				layout: 'right',
				theme: 'navy',
				ctas: [cta('Find a store', '/locations', 'action-gold')],
			}),
			mod('feature-grid', {
				eyebrow: 'Our mission',
				title: 'Fresh for the *neighborhood*',
				layout: 'cards',
				theme: 'cream',
				items: [
					{ _key: 'm1', icon: 'fish', photo: 'fresh-market', title: 'Fresh fish & seafood', text: 'Whiting, perch, catfish, shrimp and more, ready to cook or fry.' },
					{ _key: 'm2', icon: 'chicken', photo: 'fresh-chicken', title: 'Quality chicken', text: 'Fresh poultry and our world-famous lemon pepper chicken.' },
					{ _key: 'm3', icon: 'seasoning', title: 'Signature flavor', text: 'House seasonings and breading you can take home.' },
					{ _key: 'm4', icon: 'combo', photo: 'minimart', title: 'One-stop shop', text: 'Grains, dairy, produce and daily essentials under one roof.' },
				],
			}),
			youBuyWeFry,
		],
	},

	careers: {
		title: 'Careers',
		metadata: {
			title: `Careers | Now Hiring at ${BRAND.shortName} Fish & Chicken`,
			description:
				"Join the Captain Jay's crew. Now hiring cashiers, line cooks, shift managers and managers at 30+ Metro Detroit stores. Paid training, benefits and employee meals.",
		},
		modules: [
			mod('embed-section', {
				eyebrow: `Now hiring · ${STORE_COUNT} locations`,
				title: 'Grow with the *crew*',
				intro: 'Fast-paced, friendly and family-run. Apply in a few minutes and we’ll get back to you within 2 business days.',
				url: BRAND.careersUrl,
				frameTitle: 'Captain Jay’s job application',
				buttonLabel: 'Open the application in a new tab',
				height: 1100,
				theme: 'cream',
				perks: [
					{ _key: 'p1', title: 'Health, dental & vision', text: 'BCBS coverage for full-time crew after 90 days' },
					{ _key: 'p2', title: 'Paid training', text: 'ServSafe and food-handler certification on us' },
					{ _key: 'p3', title: 'Meals & discounts', text: 'Employee meals and discounts at every store' },
					{ _key: 'p4', title: 'Bonuses & direct deposit', text: 'Monthly manager bonuses, bi-weekly direct deposit' },
				],
				postedDate: '2026-11-24',
				jobs: [
					{ _key: 'j1', title: 'Front Counter / Cashier', pay: 'Competitive hourly', employmentType: 'PART_TIME' },
					{ _key: 'j2', title: 'Line Cook (BOH)', pay: '$13.73–$15.00/hr', payMin: 13.73, payMax: 15, payUnit: 'HOUR', employmentType: 'FULL_TIME' },
					{ _key: 'j3', title: 'Shift Manager', pay: '$15.00–$16.50/hr', payMin: 15, payMax: 16.5, payUnit: 'HOUR', employmentType: 'FULL_TIME' },
					{ _key: 'j4', title: 'Assistant Manager', pay: '$16.50–$18.00/hr', payMin: 16.5, payMax: 18, payUnit: 'HOUR', employmentType: 'FULL_TIME' },
					{ _key: 'j5', title: 'General Manager', pay: '$50k–$60k/yr', payMin: 50000, payMax: 60000, payUnit: 'YEAR', employmentType: 'FULL_TIME' },
					{ _key: 'j6', title: 'District Manager', pay: 'Salary + bonus', employmentType: 'FULL_TIME' },
				],
			}),
		],
	},

	feedback: {
		title: 'Feedback',
		metadata: {
			title: `Talk to Us | ${BRAND.shortName} Fish & Chicken`,
			description:
				"Questions, compliments or something we can do better? Send Captain Jay's your feedback, or get help with the Captain Jay's app.",
		},
		modules: [
			mod('embed-section', {
				eyebrow: 'Talk to us',
				title: 'We’re *all ears*',
				intro: 'Tell us about your visit, ask a question or get help with the Captain Jay’s app. Every message is read by our team.',
				url: BRAND.feedbackUrl,
				frameTitle: 'Captain Jay’s feedback form',
				buttonLabel: 'Open the feedback form in a new tab',
				height: 1000,
				theme: 'navy',
				perks: [
					{ _key: 'c1', title: 'Call us', text: BRAND.phone },
					{ _key: 'c2', title: 'Email', text: BRAND.email },
					{ _key: 'c3', title: 'Mail', text: BRAND.address },
				],
			}),
		],
	},
}

export function getDefaultPage(slug: string) {
	return DEFAULT_PAGES[slug] ?? null
}

export const NOT_FOUND_PAGE = {
	_id: 'default-404',
	_type: 'page',
	metadata: { title: 'Page not found', noIndex: true, slug: { current: '404' } },
	modules: [
		mod('hero.brand', {
			eyebrow: 'Error 404',
			title: 'This one got\n*off the hook*',
			subtitle: 'We couldn’t find that page. It may have moved when we refreshed the site. Let’s get you back to the good stuff.',
			ctas: [cta('Order now', '/order', 'action-red'), cta('Back home', '/', 'action-outline')],
			showStoreSearch: true,
			theme: 'navy',
		}),
	],
}
