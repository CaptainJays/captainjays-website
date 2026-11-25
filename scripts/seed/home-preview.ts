/**
 * Seeds the CAVA-layout homepage as a separate, noindex preview page
 * (/home-preview) so the live homepage is untouched until it's approved.
 *
 *   bunx sanity exec scripts/seed/home-preview.ts --with-user-token
 *
 * Reuses images already uploaded by seed.ts (matched by original filename).
 * To promote: copy this page's modules onto the Home page in Studio
 * (or run with PROMOTE=1 to write them onto the Home page directly).
 */
import { getCliClient } from 'sanity/cli'

const client = getCliClient({ apiVersion: '2025-01-01' })

const ORDER = 'https://captainjays.orderexperience.net/locations'
const HOME_ID = '8f858023-1727-4cbd-857e-53b149a02d40'
const PREVIEW_ID = 'page-home-preview'
const PROMOTE = process.env.PROMOTE === '1'

let n = 0
const key = () => `hp${(++n).toString(36)}`

async function img(name: string, alt = '') {
	const filename = `cj-${name}.${name === 'logo' ? 'png' : 'jpg'}`
	const id = await client.fetch<string | null>(
		`*[_type == 'sanity.imageAsset' && originalFilename == $filename][0]._id`,
		{ filename },
	)
	if (!id) throw new Error(`Missing image asset ${filename} (run seed.ts first)`)
	return { _type: 'image', asset: { _type: 'reference', _ref: id }, alt }
}

async function item(title: string, menu = 'fried') {
	const id = await client.fetch<string | null>(
		`*[_type == 'menu.item' && title == $title && category->menu == $menu][0]._id`,
		{ title, menu },
	)
	if (!id) throw new Error(`Missing menu item "${title}" (${menu})`)
	return { _key: key(), _type: 'reference', _ref: id }
}

const ext = (label: string, url: string) => ({ _type: 'link', label, type: 'external', external: url })
const int = (label: string, ref: string, params?: string) => ({
	_type: 'link',
	label,
	type: 'internal',
	internal: { _type: 'reference', _ref: ref },
	...(params && { params }),
})
const cta = (link: object) => [{ _key: key(), _type: 'cta', link }]

async function run() {
	const site = await client.fetch<{ shopUrl?: string; appStoreUrl?: string }>(
		`*[_type == 'site'][0]{ shopUrl, appStoreUrl }`,
	)

	const modules = [
		{
			_key: key(),
			_type: 'home.hero',
			heading: 'Boneless just got bolder',
			text: 'Boneless wing dings, sauced in your favorite flavor.',
			sticker: 'Fried to order!',
			image: await img('hero-boneless', 'Stack of sauced boneless wing dings'),
			ctas: cta(ext('Order now', ORDER)),
		},
		{
			_key: key(),
			_type: 'ticker',
			tone: 'gold',
			items: [
				{ _key: key(), _type: 'tickerItem', text: 'New! The Surf & Turf Feast is here. Order now', link: ext('Order now', ORDER) },
				{ _key: key(), _type: 'tickerItem', text: 'EBT accepted at Fresh Market stores', link: ext('Find a Fresh Market', '/locations?fresh=1') },
			],
		},
		{
			_key: key(),
			_type: 'home.menu-tabs',
			tabs: [
				{
					_key: key(),
					_type: 'menuTab',
					title: 'Best sellers',
					items: [await item('Lemon Pepper Wing Dings'), await item('Surf & Turf Feast'), await item('Jumbo Tenders')],
				},
				{
					_key: key(),
					_type: 'menuTab',
					title: 'Fish & seafood',
					items: [await item('Catfish Fillet'), await item('Large Shrimp'), await item('Whiting Fillet')],
				},
				{
					_key: key(),
					_type: 'menuTab',
					title: 'Bring the heat',
					items: [await item('Nashville Hot Wing Dings'), await item('Hot Honey Wing Dings'), await item('Ghost Pepper Wing Dings')],
				},
			],
		},
		{
			_key: key(),
			_type: 'home.feature',
			image: await img('hero-spread', 'Wings, fried fish, shrimp, tenders and sides from Captain Jay’s'),
			eyebrow: 'The whole spread',
			heading: 'Wings, fish, shrimp & sides',
			text: 'Fried fresh to order at 32 stores across Metro Detroit and Grand Rapids.',
			ctas: cta(ext('See the menu', '/menu/fried')),
		},
		{
			_key: key(),
			_type: 'home.promo-slider',
			slides: [
				{
					_key: key(),
					_type: 'promoSlide',
					image: await img('catering-50wings', 'Tray of 50 wings with fries and a 2-liter'),
					studio: true,
					eyebrow: 'Catering',
					heading: 'Feeding a crowd?',
					text: 'Wings by the 50, family fish dinners and half pans of sides.',
					ctas: cta(int('Plan catering', 'page-catering')),
					tone: 'gold',
				},
				{
					_key: key(),
					_type: 'promoSlide',
					image: await img('shop-banner', 'Captain Jay’s lemon pepper seasoning with fried chicken'),
					eyebrow: 'Shop',
					heading: 'Take the flavor home',
					text: 'World famous lemon pepper, seasonings and breading mixes, shipped to your door.',
					ctas: cta(ext('Shop seasonings', site?.shopUrl || 'https://captainjays.net')),
					tone: 'sky',
				},
				{
					_key: key(),
					_type: 'promoSlide',
					image: await img('special-50-wings', '50 wings with family fries and a 2-liter'),
					studio: true,
					eyebrow: 'Game day',
					heading: '20 or 50 wings',
					text: 'With family fries and a 2-liter. Game day, handled.',
					ctas: cta(ext('Order now', ORDER)),
					tone: 'red',
				},
			],
		},
		{
			_key: key(),
			_type: 'home.builder',
			heading: 'You buy. We fry.',
			items: [
				{
					_key: key(),
					_type: 'builderItem',
					title: 'Pick it fresh',
					text: 'Fresh fish, shrimp and chicken by the piece at our Fresh Market stores. EBT accepted on eligible items.',
					ctas: cta(ext('Fresh Market menu', '/menu/fresh')),
					image: await img('market-raw-chicken', 'Fresh raw chicken wings, legs and breasts'),
				},
				{
					_key: key(),
					_type: 'builderItem',
					title: 'We season it',
					text: 'Our house seasoning, lemon pepper or Blazin’ Cajun. Or keep it plain.',
					ctas: cta(ext('Find a Fresh Market', '/locations?fresh=1')),
					image: await img('retail-lemon-pepper', 'Captain Jay’s lemon pepper seasoning'),
				},
				{
					_key: key(),
					_type: 'builderItem',
					title: 'We fry it',
					text: 'Hot, crispy and ready while you wait.',
					ctas: cta(ext('Find a Fresh Market', '/locations?fresh=1')),
					image: await img('whiting', 'Fried whiting fillets with fries'),
				},
				{
					_key: key(),
					_type: 'builderItem',
					title: 'Or take it home',
					text: 'Cook it your way with our breading mixes and seasonings.',
					ctas: cta(ext('Shop breading mixes', site?.shopUrl || 'https://captainjays.net')),
					image: await img('retail-fish-breading', 'Captain Jay’s fish fry breading mix'),
				},
			],
		},
		{
			_key: key(),
			_type: 'home.rewards',
			bigImage: await img('rewards-app', 'Captain Jay’s app: Eat. Earn. Repeat.'),
			smallImage: await img('store-dining', 'Captain Jay’s dining room'),
			eyebrow: 'Order ahead',
			heading: 'Eat. Earn. Repeat.',
			text: 'Order pickup in the Captain Jay’s app, reorder your favorites in a tap, and turn your orders into free favorites.',
			ctas: [
				...cta(int('How rewards work', 'page-rewards')),
				...cta(ext('Download app', site?.appStoreUrl || ORDER)),
			],
		},
		{
			_key: key(),
			_type: 'home.feature',
			image: await img('store-counter', 'Captain Jay’s counter and menu boards'),
			eyebrow: 'Our story',
			heading: 'Detroit-born fish & chicken',
			text: 'Home of You Buy, We Fry®. Fish, chicken and shrimp, fried to order since 2003.',
			ctas: cta(int('Our story', 'page-about')),
		},
		{
			_key: key(),
			_type: 'home.bento',
			heading: 'More Captain Jay’s',
			cards: [
				{
					_key: key(),
					_type: 'bentoCard',
					label: 'Fresh Market',
					text: 'Fresh seafood and poultry by the piece, plus grocery essentials. EBT accepted at participating markets.',
					image: await img('market-aisle', 'Fresh Market aisle and coolers'),
					link: ext('Fresh Market', '/locations?fresh=1'),
				},
				{
					_key: key(),
					_type: 'bentoCard',
					label: 'Catering',
					text: 'Parties, offices, church events and game day. Call your store or send us the details.',
					image: await img('family-wings-fish', 'Family tray of wings, fish and fries'),
					link: int('Catering', 'page-catering'),
				},
				{
					_key: key(),
					_type: 'bentoCard',
					label: 'Shop',
					text: 'Seasonings, breading mixes and merch, shipped to your door.',
					image: await img('retail-chicken-seasoning', 'Captain Jay’s chicken seasoning'),
					link: ext('Shop', site?.shopUrl || 'https://captainjays.net'),
				},
			],
		},
	]

	const siteId = await client.fetch<string>(`*[_type == 'site'][0]._id`)

	await client
		.transaction()
		.createOrReplace({
			_id: PREVIEW_ID,
			_type: 'page',
			title: 'Home (new design preview)',
			metadata: {
				_type: 'metadata',
				slug: { _type: 'slug', current: 'home-preview' },
				title: 'Captain Jay’s Fish & Chicken | Wings, Fish & Shrimp in Detroit & Grand Rapids',
				description: 'Preview of the new homepage design.',
				noIndex: true,
			},
			modules,
		})
		.patch(siteId, (p) => p.unset(['footerImage']))
		.commit()

	if (PROMOTE) await client.patch(HOME_ID).set({ modules }).commit()

	console.log(`Seeded /home-preview (${modules.length} sections)${PROMOTE ? ' and promoted to Home' : ''}`)
}

run().catch((e) => {
	console.error(e)
	process.exit(1)
})
