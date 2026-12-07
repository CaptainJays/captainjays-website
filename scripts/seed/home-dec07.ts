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
 * MEDIA_DIR holds ybwf-pick.png, ybwf-season.png, ybwf-fry.png (cut-outs), app-phone.png, shop-spices.jpg.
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
const rewardsText = pick('hp11').text

/* ---------- the new lower half ---------- */
const ybwf = {
	_type: 'home.builder',
	_key: 'hps',
	heading: 'You buy. We fry.',
	text: 'Buy fresh seafood or chicken at a Fresh Market counter, then pick what happens next.',
	ctas: [cta('Find a Fresh Market', external('/locations?fresh=1'))],
	note: 'EBT accepted on eligible items',
	items: [
		{
			_type: 'builderItem',
			_key: 'hpt',
			title: 'Pick it fresh, take it home',
			text: 'Whiting, perch, catfish, tilapia, shrimp, wings, legs and thighs or tenders. Cook it your way.',
			image: img(await asset('ybwf-pick.png'), 'A raw fish fillet, chicken wings and shrimp on ice from the Fresh Market counter'),
		},
		{
			_type: 'builderItem',
			_key: 'hpv',
			title: 'We season it',
			text: 'Pick house seasoning, lemon pepper or Blazin’ Cajun.',
			image: img(await asset('ybwf-season.png'), 'Captain Jay’s lemon pepper seasoning with fresh lemons'),
		},
		{
			_type: 'builderItem',
			_key: 'hpx',
			title: 'We fry it',
			text: 'Hot and crispy while you wait.',
			image: img(await asset('ybwf-fry.png'), 'Fried whiting fillets in a Captain Jay’s tray with fries and coleslaw'),
		},
	],
}

const rewards = {
	_type: 'home.rewards',
	_key: 'hp11',
	bigImage: img(await asset('app-phone.png'), 'The Captain Jay’s app rewards screen'),
	heading: 'Eat. Earn. Repeat.',
	text: 'Order pickup in the Captain Jay’s app and earn points toward free food.',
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
			image: img(CATERING_PHOTO, 'Captain Jay’s team behind a catering table of trays', { x: 0.42, y: 0.55 }),
		},
		{
			_type: 'promoSlide',
			_key: 'hpo',
			heading: 'Take the flavor home',
			text: 'Our lemon pepper, seasonings and breading mixes, shipped to your door.',
			ctas: [cta('Shop seasonings', external('https://captainjaysretail.net'))],
			image: img(await asset('shop-spices.jpg'), 'Captain Jay’s seasoning bottles and gift box with lemons and chili peppers', { x: 0.5, y: 0.55 }),
		},
	],
}

const visit = {
	_type: 'home.feature',
	_key: 'hp14',
	image: img(STOREFRONT_PHOTO, 'Captain Jay’s Fish & Chicken storefront lit up at night'),
	heading: 'Come see us',
	text: 'Detroit-born since 2003, with 32 stores across Metro Detroit and Grand Rapids.',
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
