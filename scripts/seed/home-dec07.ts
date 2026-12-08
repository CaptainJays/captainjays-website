/**
 * 2026-12-07: the new lower half of the homepage (director review).
 * Order below the best sellers: You Buy We Fry, rewards band, Catering + Shop cards, Come see us.
 * The promo slider and "More Captain Jay's" bento leave the page; Our story moves to the footer.
 *
 *   MEDIA_DIR=<uploads> bunx sanity exec scripts/seed/home-dec07.ts --with-user-token                  # dry run
 *   MEDIA_DIR=<uploads> APPLY=1 bunx sanity exec scripts/seed/home-dec07.ts --with-user-token          # writes the preview page (/home-preview)
 *   MEDIA_DIR=<uploads> APPLY=1 TARGET=home bunx sanity exec scripts/seed/home-dec07.ts --with-user-token  # writes the live Home page + footer link
 *
 * Only run TARGET=home after the matching code is deployed: the old components render the new data badly.
 * MEDIA_DIR holds the raw tiles (raw-fish/shrimp/wings/legs/tenders.jpg), cajun.jpg, chicken-seasoning.jpg,
 * fried-whiting.jpg, app-phone.png (cut-out phone), blazin-cajun-jars.jpg (Shop card) and boneless-bolder.jpg (hero slide 2).
 * Asset uploads are content-addressed, so re-running reuses the same assets.
 */
import { createReadStream } from 'node:fs'
import { join } from 'node:path'
import { randomUUID } from 'node:crypto'
import type { SanityClient } from '@sanity/client'

const APPLY = process.env.APPLY === '1'
const TARGET = process.env.TARGET === 'home' ? 'home' : 'preview'
const MEDIA = process.env.MEDIA_DIR
if (!MEDIA) throw new Error('Set MEDIA_DIR to the folder with the prepared uploads')

const { getCliClient } = await import('sanity/cli')
const client = getCliClient({ apiVersion: '2025-01-01' }) as unknown as SanityClient

const HOME = '8f858023-1727-4cbd-857e-53b149a02d40'
const PREVIEW = 'page-home-preview'
const FOOTER_NAV = 'f69ff1ca-6a5e-4ab6-9399-a10db80a933a'
const ABOUT = 'page-about'
const CATERING_PHOTO = 'image-23cd73a5e011b8463e3f32221e3b50021651523f-1231x1070-jpg'
const STOREFRONT_PHOTO = 'image-5706fa9924243216287b65786e315fb35ceb42da-1024x768-jpg'
const ORDER_URL = 'https://captainjays.orderexperience.net/locations'
const key = () => randomUUID().replace(/-/g, '').slice(0, 12)

const uploaded: Record<string, string> = {}
async function asset(file: string) {
	if (!APPLY) return `dry-${file}`
	uploaded[file] ??= (await client.assets.upload('image', createReadStream(join(MEDIA!, file)), { filename: file }))._id
	return uploaded[file]
}
const ref = (_ref: string) => ({ _type: 'reference', _ref })
const img = (assetId: string, alt: string, hotspot?: { x: number; y: number }) => ({
	_type: 'image',
	alt,
	asset: ref(assetId),
	...(hotspot && {
		hotspot: { _type: 'sanity.imageHotspot', ...hotspot, width: 0.6, height: 0.6 },
		crop: { _type: 'sanity.imageCrop', top: 0, bottom: 0, left: 0, right: 0 },
	}),
})
const cta = (label: string, link: Record<string, unknown>) => ({ _type: 'cta', _key: key(), link: { _type: 'link', label, ...link } })
const internal = (id: string) => ({ type: 'internal', internal: ref(id) })
const external = (url: string) => ({ type: 'external', external: url })

/* ---------- the top half comes from the live Home page, unchanged ---------- */
const home = await client.getDocument(HOME)
if (!home) throw new Error('Home page not found')
const pick = (k: string) => {
	const m = (home.modules as any[]).find((m) => m._key === k)
	if (!m) throw new Error(`module ${k} missing on Home`)
	return structuredClone(m)
}
const top = [pick('hp1'), pick('hp3'), pick('hp6')] // hero, ticker, best sellers

// Hero slide 2: the owner's Boneless Bolder artwork (Dec 7). Its paper background is #fcfcfc.
const art = top[0].graphics?.[0]
if (!art) throw new Error('hero slide 2 (graphics[0]) missing on Home')
console.log(`hero slide 2 was: ${art.image?.alt ?? '(no alt)'} on ${art.background}`)
art.image = img(await asset('boneless-bolder.jpg'), 'Boneless just got bolder: 10 pieces for $9.49')
art.background = '#fcfcfc'

/* ---------- the new lower half ---------- */
const choice = (label: string, detail?: string, image?: Record<string, unknown>, selected = false, fried?: Record<string, unknown>) => ({
	_type: 'builderChoice',
	_key: key(),
	label,
	...(detail && { detail }),
	...(image && { image }),
	...(fried && { fried }),
	selected,
})
const photo = (assetId: string, alt: string) => ({ ...img(assetId, alt), _key: key() })

// Dec 8 (director reference): photo tiles, seasoning rows + cut-out bottles, and step 3 shows the
// fried version of the step 1 pick. "or" between steps 1 and 2, "and" between 2 and 3. ™ on the heading.
const friedFish = img(await asset('fried-whiting.jpg'), 'Fried whiting fillets in a Captain Jay’s tray with fries and coleslaw')
const friedShrimp = img(await asset('fried-shrimp.jpg'), 'Golden fried shrimp with fries on a white plate')
const friedChicken = img(await asset('fried-chicken-boat.jpg'), 'Lemon pepper fried chicken in a Captain Jay’s boat')

const ybwf = {
	_type: 'home.builder',
	_key: 'hps',
	heading: 'You buy. We fry.™',
	text: 'Buy fresh seafood or chicken at a Fresh Market counter, then pick what happens next.',
	ctas: [cta('Find a Fresh Market', external('/locations?fresh=1'))],
	note: 'EBT accepted on raw items',
	items: [
		{
			_type: 'builderItem',
			_key: 'hpt',
			title: 'Pick it fresh, take it home',
			joiner: 'or',
			choices: [
				choice('Fish', 'whiting, perch, catfish, tilapia', img(await asset('ice-catfish.jpg'), 'Two raw catfish fillets on ice with lemon and parsley'), true, friedFish),
				choice('Shrimp', 'large or jumbo', img(await asset('ice-shrimp.jpg'), 'Large raw shrimp on ice with lemon slices'), false, friedShrimp),
				choice('Wings', 'whole wings', img(await asset('ice-wings.jpg'), 'Seasoned raw whole chicken wings on ice'), false, friedChicken),
				choice('Legs & thighs', 'dark meat', img(await asset('ice-legs.jpg'), 'Seasoned raw chicken legs and thighs on ice'), false, friedChicken),
				choice('Tenders', 'jumbo tenders', img(await asset('ice-tenders.jpg'), 'Seasoned raw chicken tenders on ice'), false, friedChicken),
			],
		},
		{
			_type: 'builderItem',
			_key: 'hpv',
			title: 'We season it',
			joiner: 'or',
			choices: [choice('House seasoning'), choice('Lemon pepper', undefined, undefined, true), choice('Blazin’ Cajun'), choice('Plain')],
			// cut-out bottles (transparent PNG) so they stand on the page with no frame
			images: [
				photo(await asset('bottle-cajun.png'), 'Captain Jay’s Blazin’ Cajun blend'),
				photo(await asset('bottle-lemon.png'), 'Captain Jay’s lemon pepper seasoning'),
				photo(await asset('bottle-chicken.png'), 'Captain Jay’s chicken seasoning'),
			],
			text: 'The seasonings people can also buy in the shop.',
		},
		{
			_type: 'builderItem',
			_key: 'hpx',
			title: 'We fry it',
			joiner: 'and',
			images: [photo(await asset('fried-whiting.jpg'), 'Fried whiting fillets in a Captain Jay’s tray with fries and coleslaw')],
			text: 'Hot and crispy while you wait.',
		},
	],
}

const rewards = {
	_type: 'home.rewards',
	_key: 'hp11',
	bigImage: img(await asset('app-phone.png'), 'The Captain Jay’s app rewards screen'),
	// Dec 8: the director asked for new wording; facts from the rewards page (free fries at sign-up with a purchase, 10 pts per $1)
	heading: 'Sign up. Fries on us.',
	text: 'Join Captain Jay’s Rewards and get a free side of fries with your order. Then earn 10 points for every $1 you spend on food, in the app or at the counter.',
	ctas: [cta('How rewards work', internal('page-rewards'))],
}

const cards = {
	_type: 'home.promo-slider',
	_key: 'hpl',
	slides: [
		{
			_type: 'promoSlide',
			_key: 'hpm',
			heading: 'Feeding a crowd?',
			text: 'Wings by the 50, family fish dinners and half pans of sides.',
			ctas: [cta('Plan catering', internal('page-catering'))],
			image: img(CATERING_PHOTO, 'Captain Jay’s team behind a catering table of trays', { x: 0.42, y: 0.45 }),
		},
		{
			_type: 'promoSlide',
			_key: 'hpo',
			heading: 'Take the flavor home',
			text: 'Our lemon pepper, seasonings and breading mixes, shipped to your door.',
			ctas: [cta('Shop seasonings', external('https://captainjaysretail.net'))],
			image: img(
				await asset('blazin-cajun-jars.jpg'),
				'Two jars of Captain Jay’s Blazin’ Cajun Blend in a burst of spice, with fried shrimp and red chilies',
				{ x: 0.5, y: 0.5 },
			),
		},
	],
}

const visit = {
	_type: 'home.feature',
	_key: 'hp14',
	// Dec 8: a stack of store photos (React Bits Stack), the night storefront on top, then inside; max 6
	photos: [
		{ ...img(STOREFRONT_PHOTO, 'Captain Jay’s Fish & Chicken storefront lit up at night'), _key: key() },
		{ ...img(await asset('store-dining.jpg'), 'The dining room at a Captain Jay’s, with wood tables and a ship’s wheel mural'), _key: key() },
		{ ...img(await asset('store-seafood-case.jpg'), 'Fresh fish and shrimp on ice in the You Buy, We Fry case'), _key: key() },
		{ ...img(await asset('store-team.jpg'), 'A smiling Captain Jay’s team member at the front counter', { x: 0.5, y: 0.35 }), _key: key() },
		{ ...img(await asset('store-fresh-market.jpg'), 'Fresh Market aisles stocked with groceries, fruit and snacks'), _key: key() },
		{ ...img(await asset('store-counter.jpg'), 'The order counter and seating inside a Captain Jay’s'), _key: key() },
	],
	image: img(STOREFRONT_PHOTO, 'Captain Jay’s Fish & Chicken storefront lit up at night'),
	heading: 'Come see us',
	text: 'Detroit-born since 2003. 32 stores across Metro Detroit and Grand Rapids.',
	ctas: [cta('Order online', external(ORDER_URL))],
}

const modules = [...top, ybwf, rewards, cards, visit]

/* ---------- footer: Our story joins the Company links (TARGET=home only) ---------- */
const footer = await client.getDocument(FOOTER_NAV)
const company = (footer!.items as any[]).find((i) => i._key === 'k1z')
const hasStory = company.links.some((l: any) => l.internal?._ref === ABOUT || /our story|about/i.test(l.label ?? ''))
const storeCount = await client.fetch<number>(`count(*[_type == "location" && !(_id in path("drafts.**"))])`)
const site = await client.fetch(`*[_type == "site"][0]{appStoreUrl, googlePlayUrl}`)

console.log(`target: ${TARGET === 'home' ? 'Home (live)' : '/home-preview'}`)
console.log(`modules: ${modules.map((m) => m._type).join(', ')}`)
console.log(`stores in Sanity: ${storeCount} (copy says 32)`)
console.log(`app links: App Store ${site?.appStoreUrl ? 'set' : 'MISSING'}, Google Play ${site?.googlePlayUrl ? 'set' : 'MISSING'}`)
console.log(`footer company links: ${company.links.map((l: any) => l.label).join(', ')}; our story: ${hasStory ? 'exists' : 'add'}`)

if (!APPLY) {
	console.log('dry run: set APPLY=1 to write')
	process.exit(0)
}

const tx = client.transaction()
tx.patch(TARGET === 'home' ? HOME : PREVIEW, (p) => p.set({ modules }))
if (TARGET === 'home' && !hasStory)
	tx.patch(FOOTER_NAV, (p) =>
		p.insert('before', 'items[_key=="k1z"].links[0]', [
			{ _type: 'link', _key: key(), label: 'Our story', type: 'internal', internal: ref(ABOUT) },
		]),
	)
await tx.commit()
console.log('written:', Object.keys(uploaded).length, 'assets uploaded')
