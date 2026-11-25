/**
 * Business facts used as placeholders until they're filled in Sanity (Site → Business & SEO).
 * Source: public captainjays.net + ops app, Nov 2026.
 */
export const BRAND = {
	name: "Captain Jay's Fish & Chicken",
	shortName: "Captain Jay's",
	tagline: 'YOU BUY, WE FRY®',
	description:
		"Captain Jay's Fish & Chicken: Detroit's fish & chicken market since 2003. World-famous lemon pepper chicken, fried fish, wings and shrimp, fresh seafood to take home, and online ordering at 30+ Metro Detroit and Grand Rapids stores.",
	foundingYear: '2003',
	phone: '(313) 281-4006',
	email: 'support@captainjays.net',
	address: 'PO Box 7157, Dearborn, MI 48121',
	priceRange: '$',
	cuisine: ['Seafood', 'Fried chicken', 'Cajun', 'American'],
	sameAs: [
		'https://www.facebook.com/captainjays/',
		'https://www.instagram.com/captainjays/',
		'https://www.tiktok.com/@captain.jays',
		'https://www.youtube.com/@CaptainJaysChicken',
		'https://www.linkedin.com/company/captain-jay-s',
	],
	shopUrl: 'https://captainjaysretail.net',
	careersUrl: 'https://captainjaysops.prime-techai.com/careers',
	feedbackUrl: 'https://captainjaysops.prime-techai.com/feedback',
}

export const NAV = [
	{ label: 'Menu', href: '/menu' },
	{ label: 'Deals', href: '/deals' },
	{ label: 'Locations', href: '/locations' },
	{ label: 'Retail Store', href: '/retail' },
	{ label: 'Our Story', href: '/about' },
	{ label: 'Careers', href: '/careers' },
	{ label: 'Talk to Us', href: '/feedback' },
]

export const FOOTER_NAV = [
	{
		title: 'Eat',
		links: [
			{ label: 'Order online', href: '/order' },
			{ label: 'Menu', href: '/menu' },
			{ label: 'Fresh market', href: '/menu#fresh-market' },
			{ label: 'Deals & rewards', href: '/deals' },
			{ label: 'Retail store', href: '/retail' },
			{ label: 'Shop seasonings online', href: 'https://captainjaysretail.net' },
		],
	},
	{
		title: 'Visit',
		links: [
			{ label: 'Find a store', href: '/locations' },
			{ label: 'Our story', href: '/about' },
			{ label: 'Blog', href: '/blog' },
		],
	},
	{
		title: 'Company',
		links: [
			{ label: 'Careers', href: '/careers' },
			{ label: 'Feedback', href: '/feedback' },
			{ label: 'Privacy policy', href: '/privacy-policy' },
		],
	},
]
