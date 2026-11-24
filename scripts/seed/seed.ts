/**
 * Seeds Captain Jay's content into Sanity.
 *
 *   SEED_IMAGES=<dir with manifest.json> SEED_CONTENT=<content.json> \
 *     bunx sanity exec scripts/seed/seed.ts --with-user-token
 *
 * Idempotent: every document uses a fixed _id (createOrReplace) and images are
 * reused by original filename. Re-running overwrites seeded docs, so make Studio
 * edits after seeding, not before re-seeding.
 */
import { createReadStream, readFileSync } from 'node:fs'
import { basename, join } from 'node:path'
import { getCliClient } from 'sanity/cli'
import { MENU } from './menu'

const client = getCliClient({ apiVersion: '2025-01-01' })

const IMAGES = process.env.SEED_IMAGES!
const CONTENT = process.env.SEED_CONTENT!
const manifest: Record<string, string> = JSON.parse(readFileSync(join(IMAGES, 'manifest.json'), 'utf8'))
const content = JSON.parse(readFileSync(CONTENT, 'utf8'))

const ORDER = 'https://captainjays.orderexperience.net/locations'
const SHOP = content.brand.shopifyStore as string
const APP_STORE = content.brand.appStore as string
const GOOGLE_PLAY = content.brand.googlePlay as string
const CAREERS = content.brand.careersUrl as string
const FEEDBACK = content.brand.feedbackUrl as string
const PHONE = '(313) 281-4006'
const TEL = 'tel:+13132814006'

/* ---------- helpers ---------- */

let n = 0
const key = () => `k${(++n).toString(36)}`

const slugify = (s: string) =>
	s
		.toLowerCase()
		.replace(/&/g, ' and ')
		.replace(/['’]/g, '')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '')

const assetIds: Record<string, string> = {}
async function upload(k: string) {
	if (assetIds[k]) return assetIds[k]
	const path = manifest[k]
	if (!path) throw new Error(`No image for ${k}`)
	const filename = `cj-${basename(path)}`
	const existing = await client.fetch<string | null>(
		`*[_type == 'sanity.imageAsset' && originalFilename == $filename][0]._id`,
		{ filename },
	)
	assetIds[k] =
		existing ?? (await client.assets.upload('image', createReadStream(path), { filename }))._id
	return assetIds[k]
}

async function img(k: string | undefined, alt?: string) {
	if (!k) return undefined
	return { _type: 'image', asset: { _type: 'reference', _ref: await upload(k) }, ...(alt && { alt }) }
}

const ext = (label: string, url: string) => ({ _key: key(), _type: 'link', label, type: 'external', external: url })
const int = (label: string, ref: string) => ({
	_key: key(),
	_type: 'link',
	label,
	type: 'internal',
	internal: { _type: 'reference', _ref: ref },
})
type Link = ReturnType<typeof ext> | ReturnType<typeof int>
const cta = (link: Link, theme = 'action') => ({ _key: key(), _type: 'cta', link, theme })

const block = (text: string, style = 'normal') => ({
	_key: key(),
	_type: 'block',
	style,
	markDefs: [],
	children: [{ _key: key(), _type: 'span', text, marks: [] }],
})
const bullets = (items: string[]) =>
	items.map((text) => ({ ...block(text), listItem: 'bullet', level: 1 }))

const meta = (slug: string, title: string, description: string) => ({
	_type: 'metadata',
	slug: { _type: 'slug', current: slug },
	title,
	description,
})

const ID = {
	home: '8f858023-1727-4cbd-857e-53b149a02d40',
	blog: '72bff68c-a66b-4697-b3a9-e7bc0e1a0eff',
	header: '706e9b5c-1384-424c-bc55-fab7b04d7981',
	footer: 'f69ff1ca-6a5e-4ab6-9399-a10db80a933a',
	bottom: 'navigation-bottom',
	social: 'navigation-social',
	announcement: 'announcement-main',
	rewards: 'page-rewards',
	catering: 'page-catering',
	about: 'page-about',
	contact: 'page-contact',
	a11y: 'page-accessibility-statement',
}

/* ---------- locations ---------- */

const DAY_ORDER = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
const cap = (s: string) => s[0].toUpperCase() + s.slice(1)

function hoursRows(hours?: Record<string, { open?: string; close?: string }>) {
	if (!hours) return []
	const rows: { days: string[]; opens: string; closes: string }[] = []
	for (const day of DAY_ORDER) {
		const h = hours[day]
		if (!h?.open || !h?.close) continue
		const opens = h.open.slice(0, 5)
		const closes = h.close.slice(0, 5)
		const prev = rows.at(-1)
		if (prev && prev.opens === opens && prev.closes === closes) prev.days.push(cap(day))
		else rows.push({ days: [cap(day)], opens, closes })
	}
	return rows.map((r) => ({ _key: key(), _type: 'hoursRow', ...r, closed: false }))
}

const tidyName = (s: string) =>
	s
		.replace(/\s*\/\s*/g, ' & ')
		.replace(/\bRd\.?$/i, 'Rd')
		.replace(/\s+/g, ' ')
		.trim()

function locationDoc(l: any) {
	const fresh = l.concepts?.includes('fresh-market')
	const title = tidyName(l.careersSiteName || l.name)
	const services = [
		'pickup',
		...(l.services?.includes('delivery') ? ['delivery'] : []),
		...(l.services?.includes('loyalty-rewards') ? ['rewards'] : []),
		...(fresh ? ['mini-mart'] : []),
	]
	const about = fresh
		? `Captain Jay’s ${title} in ${l.city} is a Fresh Market store. Pick fresh fish, shrimp and chicken by the piece to cook at home, or let our kitchen fry it for you (You Buy, We Fry®). The store also carries everyday groceries, and EBT is accepted on eligible fresh items. Hot food from the kitchen — wings, tenders, fish and shrimp — is fried to order every day.`
		: `Captain Jay’s ${title} serves ${l.city} hot fish and chicken fried to order: wing dings in signature flavors, whole wings, jumbo tenders, catfish, perch, whiting and shrimp, with sides like okra, mac & cheese and hush puppies. Order ahead for pickup${services.includes('delivery') ? ' or delivery' : ''}, or stop by ${l.address}.`

	return {
		_id: `location-${l.storeNumber}`,
		_type: 'location',
		title,
		slug: { _type: 'slug', current: l.slugSuggestion || slugify(`${l.city} ${title}`) },
		storeNumber: l.storeNumber,
		address: l.address,
		city: l.city,
		state: l.state || 'MI',
		zip: l.zip,
		phone: l.phone,
		geo: l.lat ? { lat: l.lat, lng: l.lng } : undefined,
		formats: fresh ? ['fresh-market', 'fried'] : ['fried'],
		ebt: !!l.ebt,
		orderUrl: l.orderUrl,
		acceptingOnlineOrders: l.acceptingOnlineOrders !== false,
		services,
		hours: hoursRows(l.hours),
		hoursNote: 'Holiday hours may vary. Call ahead to confirm.',
		about,
	}
}

/* ---------- run ---------- */

async function run() {
	const tx = client.transaction()
	const docs: any[] = []

	// locations (only stores on the ordering site = currently open)
	const stores = content.locations.filter((l: any) => l.onOrderingSite && l.storeNumber)
	docs.push(...stores.map(locationDoc))

	// menus
	const featuredIds: string[] = []
	for (const [menu, categories] of Object.entries(MENU)) {
		for (const [ci, c] of categories.entries()) {
			const catId = `menu-category-${menu}-${slugify(c.title)}`
			docs.push({
				_id: catId,
				_type: 'menu.category',
				title: c.title,
				slug: { _type: 'slug', current: slugify(c.title) },
				menu,
				blurb: c.blurb,
				image: await img(c.image ?? c.items.find((i) => i.image)?.image, c.title),
				sortOrder: (ci + 1) * 10,
			})
			for (const [ii, item] of c.items.entries()) {
				const id = `menu-item-${menu}-${slugify(c.title)}-${slugify(item.title)}`
				if (item.featured) featuredIds.push(id)
				docs.push({
					_id: id,
					_type: 'menu.item',
					title: item.title,
					category: { _type: 'reference', _ref: catId },
					description: item.description,
					options: item.options,
					badge: item.badge,
					featured: !!item.featured,
					image: await img(item.image, item.alt ?? item.title),
					sortOrder: item.featured ? item.featured : (ii + 1) * 10 + 100,
				})
			}
		}
	}

	// navigation
	docs.push(
		{
			_id: ID.header,
			_type: 'navigation',
			title: 'Header',
			items: [
				{
					_key: key(),
					_type: 'link.list',
					link: { _type: 'link', label: 'Menu', type: 'external', external: '/menu/fried' },
					links: [ext('Fried Menu', '/menu/fried'), ext('Fresh Market Menu', '/menu/fresh')],
				},
				ext('Locations', '/locations'),
				ext('Shop', SHOP),
				int('Rewards', ID.rewards),
				int('Catering', ID.catering),
				int('Blog', ID.blog),
			],
		},
		{
			_id: ID.footer,
			_type: 'navigation',
			title: 'Footer',
			items: [
				{
					_key: key(),
					_type: 'link.list',
					link: { _type: 'link', label: 'Menus' },
					links: [ext('Fried Menu', '/menu/fried'), ext('Fresh Market Menu', '/menu/fresh'), int('Catering', ID.catering)],
				},
				{
					_key: key(),
					_type: 'link.list',
					link: { _type: 'link', label: 'Visit' },
					links: [ext('All locations', '/locations'), ext('Fresh Markets & EBT', '/locations?ebt=1'), ext('Order online', ORDER)],
				},
				{
					_key: key(),
					_type: 'link.list',
					link: { _type: 'link', label: 'Company' },
					links: [int('Our story', ID.about), int('News & blog', ID.blog), ext('Careers', CAREERS), ext('Shop seasonings', SHOP)],
				},
				{
					_key: key(),
					_type: 'link.list',
					link: { _type: 'link', label: 'Help' },
					links: [int('Contact us', ID.contact), ext('Share feedback', FEEDBACK), int('Rewards & app', ID.rewards)],
				},
			],
		},
		{
			_id: ID.bottom,
			_type: 'navigation',
			title: 'Bottom',
			items: [int('Accessibility', ID.a11y), ext('Call (313) 281-4006', TEL)],
		},
		{
			_id: ID.social,
			_type: 'navigation',
			title: 'Social',
			items: [
				ext('Facebook', content.brand.social.facebook),
				ext('Instagram', content.brand.social.instagram),
				ext('TikTok', content.brand.social.tiktok),
				ext('YouTube', content.brand.social.youtube),
				ext('LinkedIn', content.brand.social.linkedin),
			],
		},
		{
			_id: ID.announcement,
			_type: 'announcement',
			content: [block('New: the Surf & Turf Feast — fish, wings or tenders, large shrimp and fries in one box.')],
			ctas: [cta(ext('Order now', ORDER), 'link')],
		},
	)

	// site
	const logo = await img('logo', "Captain Jay's Fish & Chicken")
	docs.push({
		_id: 'site',
		_type: 'site',
		title: "Captain Jay's Fish & Chicken",
		logo: { title: "Captain Jay's", image: { default: logo, light: logo, dark: logo } },
		ogimage: await img('hero-spread', 'Captain Jay’s fish, chicken, shrimp and sides'),
		announcement: { _type: 'reference', _ref: ID.announcement },
		header: { _type: 'reference', _ref: ID.header },
		footer: { _type: 'reference', _ref: ID.footer },
		bottom: { _type: 'reference', _ref: ID.bottom },
		social: { _type: 'reference', _ref: ID.social },
		ctas: [cta(ext('Order now', ORDER))],
		orderUrl: ORDER,
		phone: PHONE,
		email: 'support@captainjays.net',
		shopUrl: SHOP,
		appStoreUrl: APP_STORE,
		googlePlayUrl: GOOGLE_PLAY,
		newsletter: {
			heading: 'Get the Captain Jay’s app',
			text: 'Order ahead, reorder your favorites in a tap, and catch app-only deals.',
		},
		copyright: [block(`© ${new Date().getFullYear()} Captain Jay’s Fish & Chicken. Home of You Buy, We Fry®.`)],
	})

	// homepage
	const appCtas = [cta(ext('App Store', APP_STORE)), cta(ext('Google Play', GOOGLE_PLAY), 'action-outline')]
	docs.push({
		_id: ID.home,
		_type: 'page',
		title: 'Home',
		metadata: meta(
			'index',
			'Captain Jay’s Fish & Chicken | Wings, Fish & Shrimp in Detroit & Grand Rapids',
			'Wing dings, jumbo tenders, catfish, perch, whiting and shrimp fried to order at 32 Captain Jay’s stores across Metro Detroit and Grand Rapids. Fresh Markets with You Buy, We Fry® and EBT. Order pickup or delivery.',
		),
		modules: [
			{
				_key: key(),
				_type: 'hero.carousel',
				interval: 6,
				showOrderPills: true,
				slides: [
					{
						_key: key(),
						_type: 'slide',
						heading: 'Boneless just got bolder',
						text: 'Boneless wing dings, sauced and stacked in your favorite flavor.',
						image: await img('hero-boneless', 'Stack of sauced boneless wing dings'),
						layout: 'photo',
						tone: 'light',
						ctas: [cta(ext('Order now', ORDER)), cta(ext('See wing dings', '/menu/fried/wing-dings'), 'action-outline')],
					},
					{
						_key: key(),
						_type: 'slide',
						heading: 'Feed the whole crew',
						text: '20 or 50 wings with family fries and a 2-liter. Game day, handled.',
						image: await img('special-50-wings', '50 wings with family fries and a 2-liter'),
						layout: 'studio',
						tone: 'dark',
						ctas: [cta(ext('Order now', ORDER)), cta(ext('Family orders', '/menu/fried/family-orders'), 'action-outline')],
					},
					{
						_key: key(),
						_type: 'slide',
						heading: 'Jumbo tenders. Hand-breaded.',
						text: 'Crispy outside, juicy inside, made for dipping.',
						image: await img('hero-tenders', 'Jumbo chicken tenders on a gold background'),
						layout: 'photo',
						tone: 'dark',
						ctas: [cta(ext('Order now', ORDER), 'action-navy'), cta(ext('See tenders', '/menu/fried/jumbo-tenders'), 'action-outline')],
					},
				],
			},
			{
				_key: key(),
				_type: 'ticker',
				tone: 'gold',
				items: [
					'Home of You Buy, We Fry®',
					'World famous lemon pepper',
					'32 stores across Metro Detroit & Grand Rapids',
					'EBT accepted at Fresh Market stores',
					'Order ahead in the Captain Jay’s app',
					'Seasonings now shipping from our shop',
				].map((text) => ({ _key: key(), _type: 'tickerItem', text })),
			},
			{
				_key: key(),
				_type: 'menu-showcase',
				heading: 'Try our best sellers',
				text: 'Fried fresh to order, every time.',
				limit: 8,
				tone: 'blue',
				ctas: [cta(ext('See the full menu', '/menu/fried'))],
			},
			{
				_key: key(),
				_type: 'feature-split',
				tone: 'cream',
				heading: 'You buy. We fry.',
				badges: ['Fresh Market', 'EBT accepted'],
				content: [
					block(
						'At our Fresh Market stores you pick fresh fish, shrimp and chicken by the piece. Take it home to cook, or hand it back and we’ll season and fry it while you wait. EBT is accepted on eligible fresh items.',
					),
				],
				steps: [
					{ _key: key(), _type: 'step', title: 'Pick it', text: 'Fresh fish, shrimp and chicken by the piece.' },
					{ _key: key(), _type: 'step', title: 'We season it', text: 'Our house seasoning, or keep it plain.' },
					{ _key: key(), _type: 'step', title: 'We fry it', text: 'Hot and ready while you wait.' },
				],
				ctas: [cta(ext('Fresh Market menu', '/menu/fresh'), 'action-navy'), cta(ext('Find a Fresh Market', '/locations?fresh=1'), 'action-outline')],
				image: await img('market-raw-chicken', 'Fresh raw chicken wings, legs and breasts on a cutting board'),
				imageFit: 'cover',
				imageOnLeft: true,
			},
			{
				_key: key(),
				_type: 'store-finder',
				heading: 'Find your Captain Jay’s',
				text: 'Search by city or ZIP, or let us find the closest store.',
			},
			{
				_key: key(),
				_type: 'feature-split',
				tone: 'navy',
				heading: 'Order ahead. Earn rewards.',
				content: [
					block('Get the Captain Jay’s app to order pickup from your store, reorder favorites in a tap, and turn your orders into free favorites.'),
				],
				ctas: appCtas,
				image: await img('rewards-app', 'Captain Jay’s app rewards screen'),
				imageFit: 'contain',
			},
			{
				_key: key(),
				_type: 'promo-cards',
				cards: [
					{
						_key: key(),
						_type: 'promoCard',
						heading: 'Feeding a crowd?',
						text: 'Wings by the 50, family fish dinners and half pans of sides for parties, offices and game day.',
						image: await img('catering-50wings', 'Tray of 50 wings with fries and drinks'),
						cta: { _type: 'cta', link: int('Plan catering', ID.catering), theme: 'action' },
						tone: 'navy',
					},
					{
						_key: key(),
						_type: 'promoCard',
						heading: 'Take the flavor home',
						text: 'World famous lemon pepper, seasonings and breading mixes, shipped to your door.',
						image: await img('shop-banner', 'Captain Jay’s lemon pepper seasoning with fried chicken'),
						cta: { _type: 'cta', link: ext('Shop seasonings', SHOP), theme: 'action-navy' },
						tone: 'gold',
					},
				],
			},
			{
				_key: key(),
				_type: 'blog-post-list',
				intro: [block('News & stories', 'h2')],
				limit: 3,
				ctas: [cta(int('All posts', ID.blog), 'action-outline')],
			},
		],
	})

	// pages
	docs.push(
		{
			_id: ID.rewards,
			_type: 'page',
			title: 'Rewards',
			metadata: meta(
				'rewards',
				'Rewards & the Captain Jay’s App',
				'Order ahead, reorder favorites and earn rewards with the Captain Jay’s Fish & Chicken app for iPhone and Android.',
			),
			modules: [
				{
					_key: key(),
					_type: 'feature-split',
					tone: 'blue',
					heading: 'Captain Jay’s Rewards',
					content: [block('Rewards live in the Captain Jay’s app. Sign up, order the way you already do, and turn your orders into free favorites.')],
					steps: [
						{ _key: key(), _type: 'step', title: 'Get the app', text: 'Free on the App Store and Google Play.' },
						{ _key: key(), _type: 'step', title: 'Order ahead', text: 'Pick your store and skip the wait.' },
						{ _key: key(), _type: 'step', title: 'Get rewarded', text: 'Watch for member deals and rewards.' },
					],
					ctas: appCtas,
					image: await img('rewards-app', 'Captain Jay’s app rewards screen'),
					imageFit: 'contain',
				},
				{ _key: key(), _type: 'store-finder', heading: 'Order from your store', text: 'Pick a store to order online or in the app.' },
			],
		},
		{
			_id: ID.catering,
			_type: 'page',
			title: 'Catering',
			metadata: meta(
				'catering',
				'Catering — Wings, Fish & Family Trays',
				'Catering from Captain Jay’s Fish & Chicken: wings by the 50, family fish dinners, jumbo tenders and half pans of sides for parties, offices, churches and game day in Metro Detroit and Grand Rapids.',
			),
			modules: [
				{
					_key: key(),
					_type: 'feature-split',
					tone: 'navy',
					heading: 'Catering for any crowd',
					content: [
						block('Office lunch, family reunion, church event or game day — we’ll feed everyone. Wings and wing dings by the 50, family fish dinners, jumbo tenders and half pans of sides.'),
						block('Call your nearest store or our main line to place a catering order. Give us a day’s notice for big orders.'),
					],
					ctas: [cta(ext(`Call ${PHONE}`, TEL)), cta(ext('Find your store', '/locations'), 'action-outline')],
					image: await img('catering-50wings', 'Tray of 50 wings with fries and drinks'),
					imageFit: 'cover',
				},
				{
					_key: key(),
					_type: 'menu-showcase',
					heading: 'Crowd-size favorites',
					text: 'Prices vary by location. Ask your store about larger quantities.',
					tone: 'white',
					items: [
						'menu-item-fried-family-orders-20-wings-family-fries-and-2-liter',
						'menu-item-fried-family-orders-50-wings-family-fries-and-2-liter',
						'menu-item-fried-family-orders-20-legs-and-thighs-family-fries-and-2-liter',
						'menu-item-fried-family-orders-family-20-wings-and-fish',
						'menu-item-fried-wing-dings-classic-wing-dings',
						'menu-item-fried-sides-half-pans',
					].map((_ref) => ({ _key: key(), _type: 'reference', _ref })),
					ctas: [cta(ext('Family orders menu', '/menu/fried/family-orders'))],
				},
			],
		},
		{
			_id: ID.about,
			_type: 'page',
			title: 'Our Story',
			metadata: meta(
				'about',
				'Our Story — Detroit’s Fish & Chicken Market Since 2003',
				'Captain Jay’s Fish & Chicken started in Detroit in 2003 and grew to 32 stores across Metro Detroit and Grand Rapids. Home of You Buy, We Fry®.',
			),
			modules: [
				{
					_key: key(),
					_type: 'feature-split',
					tone: 'white',
					heading: 'Born in Detroit in 2003',
					content: [
						block('Captain Jay’s was founded in Detroit in 2003 on a simple idea: a neighborhood spot where you can grab dinner for the family and pick up a gallon of milk or a carton of eggs on the same trip.'),
						block('Our Cajun-seasoned chicken, zesty fries, fresh seafood and home-style sides like mac & cheese and okra caught on fast. Today there are 32 Captain Jay’s stores across Metro Detroit and Grand Rapids.'),
					],
					image: await img('store-dining', 'Inside a Captain Jay’s dining room'),
					imageFit: 'cover',
				},
				{
					_key: key(),
					_type: 'feature-split',
					tone: 'cream',
					heading: 'Home of You Buy, We Fry®',
					badges: ['Fresh Market'],
					content: [
						block('Our Fresh Market stores carry fresh fish, shellfish and poultry, plus produce, dairy and grocery essentials. Buy it fresh and cook it at home, or have us fry it for you for a small extra charge.'),
						block('Our goal: the freshest fish and chicken in the neighborhood, and a store that makes dinner easier.'),
					],
					image: await img('market-aisle', 'Grocery aisle inside a Captain Jay’s Fresh Market'),
					imageFit: 'cover',
					imageOnLeft: true,
					ctas: [cta(ext('Find a store', '/locations'), 'action-navy')],
				},
			],
		},
		{
			_id: ID.contact,
			_type: 'page',
			title: 'Contact',
			metadata: meta('contact', 'Contact Us', 'Call, email or send feedback to Captain Jay’s Fish & Chicken customer relations.'),
			modules: [
				{
					_key: key(),
					_type: 'feature-split',
					tone: 'blue',
					heading: 'Talk to us',
					content: [
						block('Questions about an order, a store or the app? We want to hear from you.'),
						...bullets([`Phone: ${PHONE}`, 'Email: support@captainjays.net', 'Mail: Captain Jay’s Fish & Chicken, PO Box 7157, Dearborn, MI 48121']),
						block('For a question about a specific store, call that store directly — every store’s number is on the locations page.'),
					],
					ctas: [cta(ext('Share feedback', FEEDBACK)), cta(ext(`Call ${PHONE}`, TEL), 'action-outline')],
					image: await img('store-counter', 'Order counter with menu screens at Captain Jay’s'),
					imageFit: 'cover',
				},
			],
		},
		{
			_id: ID.a11y,
			_type: 'page',
			title: 'Accessibility statement',
			metadata: meta('accessibility-statement', 'Accessibility Statement', 'Captain Jay’s Fish & Chicken is working to make captainjays.net usable for everyone.'),
			modules: [
				{
					_key: key(),
					_type: 'prose',
					content: [
						block('Accessibility statement', 'h1'),
						block('We want everyone to be able to find a store, read our menus and order from Captain Jay’s. This site is built to follow the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA, and we test it with keyboards and screen readers.'),
						block('If something on this site doesn’t work for you, tell us and we’ll help you place your order another way.'),
						...bullets([`Call ${PHONE}`, 'Email support@captainjays.net']),
					],
				},
			],
		},
	)

	// blog posts
	const today = new Date().toISOString().slice(0, 10)
	const posts = [
		{
			slug: 'what-can-you-buy-with-ebt-at-captain-jays',
			title: 'What can you buy with EBT at Captain Jay’s?',
			image: 'market-raw-chicken',
			description: 'EBT works on eligible fresh, uncooked fish, shrimp and chicken at Captain Jay’s Fresh Market stores. Here is what qualifies and what doesn’t.',
			body: [
				block('At Captain Jay’s Fresh Market stores, you can use EBT on eligible fresh, uncooked food: raw fish fillets, shrimp and chicken sold by the piece, plus eligible grocery items. Hot prepared food, combos and anything already fried can’t be bought with EBT.'),
				block('Which stores accept EBT?', 'h2'),
				block('EBT is accepted at participating Captain Jay’s Fresh Market stores. On our locations page, look for the “EBT accepted” tag or use the EBT filter.'),
				block('Can I still have my fish or chicken fried?', 'h2'),
				block('Yes. That’s You Buy, We Fry®: buy the fresh item, then ask the counter to fry it. Frying is a separate small fee per item, paid apart from your EBT purchase.'),
				block('What can’t I buy with EBT?', 'h2'),
				...bullets(['Combos and family meals', 'Anything already cooked or fried', 'Hot sides like fries, okra and mac & cheese']),
			],
		},
		{
			slug: 'what-does-you-buy-we-fry-mean',
			title: 'What does “You Buy, We Fry®” mean?',
			image: 'the-plate',
			description: 'You Buy, We Fry® is how Captain Jay’s Fresh Market works: pick fresh fish, shrimp or chicken, then take it home raw or have us fry it.',
			body: [
				block('You Buy, We Fry® means you pick out fresh fish, shrimp or chicken at a Captain Jay’s Fresh Market counter, and then decide: take it home raw to cook yourself, or hand it back and our kitchen seasons and fries it for you while you wait.'),
				block('How does it work?', 'h2'),
				...bullets(['Choose your fish, shrimp or chicken by the piece', 'Tell us if you want it seasoned (or plain)', 'We fry it fresh; you pay a small frying fee per item']),
				block('What can I get fried?', 'h2'),
				block('Whole wings, jumbo tenders, legs & thighs, catfish, perch, tilapia, whiting and large or jumbo shrimp. See the Fresh Market menu for everything we carry.'),
			],
		},
		{
			slug: 'captain-jays-wing-ding-flavors',
			title: 'Captain Jay’s wing ding flavors, explained',
			image: 'wing-trio',
			description: 'From World Famous Lemon Pepper to Ghost Pepper: every Captain Jay’s wing ding flavor, classic or boneless.',
			body: [
				block('Every Captain Jay’s wing ding comes classic (bone-in) or boneless, in your choice of flavor. Here’s the lineup, from mild to hot.'),
				block('The flavors', 'h2'),
				...bullets([
					'Lemon Pepper — our World Famous dry rub, bright and peppery',
					'Garlic Parmesan — buttery garlic with parmesan',
					'BBQ — sweet and smoky',
					'Sweet Asian — sticky, sweet and savory',
					'Hot Honey — sweet heat',
					'Buffalo — classic tangy hot sauce',
					'Nashville Hot — cayenne-forward and bold',
					'Ghost Pepper — our hottest, for the brave',
				]),
				block('How many should I get?', 'h2'),
				block('Wing dings come in 6, 10, 15, 20, 30, 50, 75 and 100 pieces, so the same order works for one person or the whole party.'),
			],
		},
	]
	for (const p of posts)
		docs.push({
			_id: `blog-post-${p.slug}`,
			_type: 'blog.post',
			title: p.title,
			publishDate: today,
			content: p.body,
			metadata: { ...meta(p.slug, p.title, p.description), image: await img(p.image, p.title) },
		})

	for (const doc of docs) tx.createOrReplace(JSON.parse(JSON.stringify(doc)))
	tx.delete('ae3cf24f-5fe7-4416-baa7-427a4f652655') // template "My First Post"
	await tx.commit({ visibility: 'async' })

	console.log(
		`Seeded ${docs.length} docs: ${stores.length} locations, ${docs.filter((d) => d._type === 'menu.item').length} menu items, ${Object.keys(assetIds).length} images. Featured: ${featuredIds.length}`,
	)
}

run().catch((err) => {
	console.error(err)
	process.exit(1)
})
