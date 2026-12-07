/**
 * 2026-12-06 director feedback: homepage media + content, footer links, privacy page.
 *
 *   bunx sanity exec scripts/seed/home-dec06.ts --with-user-token            # dry run
 *   APPLY=1 bunx sanity exec scripts/seed/home-dec06.ts --with-user-token    # writes (published)
 *
 * MEDIA_DIR holds the prepared uploads (resized photos, web MP4, poster frame).
 * Asset uploads are content-addressed, so re-running reuses the same assets.
 */
import { createReadStream, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { randomUUID } from 'node:crypto'
import type { SanityClient } from '@sanity/client'

const APPLY = process.env.APPLY === '1'
const MEDIA = process.env.MEDIA_DIR
if (!MEDIA) throw new Error('Set MEDIA_DIR to the folder with the prepared uploads')

const { getCliClient } = await import('sanity/cli')
const client = getCliClient({ apiVersion: '2025-01-01' }) as unknown as SanityClient

const HOME = '8f858023-1727-4cbd-857e-53b149a02d40'
const FOOTER_NAV = 'f69ff1ca-6a5e-4ab6-9399-a10db80a933a'
const BOTTOM_NAV = 'navigation-bottom'
const PRIVACY = 'page-privacy-policy'
const key = () => randomUUID().replace(/-/g, '').slice(0, 12)

const uploaded: Record<string, string> = {}
async function asset(kind: 'image' | 'file', file: string) {
	if (!APPLY) return `dry-${file}`
	uploaded[file] ??= (await client.assets.upload(kind, createReadStream(join(MEDIA!, file)), { filename: file }))._id
	return uploaded[file]
}
const img = async (file: string, alt: string, hotspot?: { x: number; y: number }) => ({
	_type: 'image',
	alt,
	asset: { _type: 'reference', _ref: await asset('image', file) },
	...(hotspot && {
		hotspot: { _type: 'sanity.imageHotspot', ...hotspot, width: 0.5, height: 0.5 },
		crop: { _type: 'sanity.imageCrop', top: 0, bottom: 0, left: 0, right: 0 },
	}),
})

/* ---------- homepage ---------- */
const home = await client.getDocument(HOME)
if (!home) throw new Error('Home page not found')
const mods: any[] = structuredClone(home.modules)
const byKey = (k: string) => {
	const m = mods.find((m) => m._key === k)
	if (!m) throw new Error(`module ${k} missing`)
	return m
}

// hero: video slide (poster = its first frame) + the square promo graphic as slide 2
const hero = byKey('hp1')
hero.image = await img('hero-poster.jpg', 'Crispy boneless wing dings falling in slow motion')
hero.text = '10 pieces for $9.49. Sauced in your favorite flavor.'
hero.video = { _type: 'file', asset: { _type: 'reference', _ref: await asset('file', 'hero-boneless.mp4') } }
hero.graphics = [
	{
		_type: 'heroGraphic',
		_key: key(),
		image: await img('boneless-promo.png', 'Boneless just got bolder: 10 pieces for $9.49'),
		background: '#fdfdfd',
	},
]

// best sellers: 5 wings, Surf & Turf, the 20-wing manager special
const tabs = byKey('hp6')
const best = tabs.tabs.find((t: any) => t._key === 'hp7')
best.items = [
	{ _type: 'reference', _key: key(), _ref: 'menu-itm-fried-whole-wings-5-wings' },
	{ _type: 'reference', _key: key(), _ref: 'menu-item-fried-combos-surf-and-turf-feast' },
	{ _type: 'reference', _key: key(), _ref: 'menu-itm-fried-specials-special-20-wings-family-fries-2-liter' },
]

// promo slider: real catering photo, lemon pepper for the shop slide, no studio wash
const promo = byKey('hpl')
const crowd = promo.slides.find((s: any) => s._key === 'hpm')
crowd.image = await img('catering-event-trays.jpg', 'Guests lining up at Captain Jay’s catering trays of wings, okra and coleslaw', { x: 0.5, y: 0.7 })
crowd.studio = false
const shopSlide = promo.slides.find((s: any) => s._key === 'hpo')
shopSlide.image = await img('lemon-pepper-bottles.jpg', 'Captain Jay’s lemon pepper famous seasoning with fresh lemons')

// You buy, we fry: the real display case
const builder = byKey('hps')
builder.items.find((i: any) => i._key === 'hpt').image = await img(
	'fresh-display.jpg',
	'Fresh fish and seafood on ice in the Captain Jay’s You Buy We Fry case',
)

// rewards: current lobby instead of the old dining room
byKey('hp11').smallImage = await img('lobby-counter.jpg', 'Order counter inside a Captain Jay’s')

// our story: storefront beside the lobby
const story = byKey('hp14')
story.image = await img('storefront.jpg', 'Captain Jay’s Fish & Chicken storefront')
story.secondImage = await img('lobby-dining.jpg', 'Captain Jay’s dining room and order counter')

// more Captain Jay's: new market aisle, catering event, lemon pepper gift set shown whole
const bento = byKey('hp16')
const card = (k: string) => bento.cards.find((c: any) => c._key === k)
card('hp17').image = await img('fresh-market-aisle.jpg', 'Grocery aisle and coolers inside a Captain Jay’s Fresh Market')
card('hp18').image = await img('catering-event-line.jpg', 'Captain Jay’s catering at a team event', { x: 0.45, y: 0.6 })
card('hp19').image = await img('gift-set.png', 'Captain Jay’s lemon pepper famous seasoning gift set')
card('hp19').showWhole = true
card('hp19').text = 'Lemon pepper, seasonings and breading mixes, shipped to your door.'

// drop "The whole spread" (Wings, fish, shrimp & sides)
const next = mods.filter((m) => m._key !== 'hpj')

/* ---------- privacy page from markdown ---------- */
const span = (text: string, marks: string[] = []) => ({ _type: 'span', _key: key(), text, marks })
function inline(text: string) {
	// **bold** and "Label — rest" list leads
	const parts = text.split(/(\*\*[^*]+\*\*)/).filter(Boolean)
	return parts.map((p) => (p.startsWith('**') ? span(p.slice(2, -2), ['strong']) : span(p)))
}
function toBlocks(md: string) {
	return md
		.split(/\r?\n/)
		.filter((l) => l.trim())
		.map((line) => {
			const h = line.match(/^(#{1,3}) (.*)$/)
			if (h) return { _type: 'block', _key: key(), style: `h${h[1].length}`, markDefs: [], children: [span(h[2])] }
			const li = line.match(/^- (.*)$/)
			if (li) {
				const lead = li[1].match(/^([^—]{2,60}) — (.*)$/)
				const children = lead ? [span(`${lead[1]}: `, ['strong']), ...inline(lead[2])] : inline(li[1])
				return { _type: 'block', _key: key(), style: 'normal', listItem: 'bullet', level: 1, markDefs: [], children }
			}
			return { _type: 'block', _key: key(), style: 'normal', markDefs: [], children: inline(line) }
		})
}
const privacy = {
	_id: PRIVACY,
	_type: 'page',
	title: 'Privacy Policy',
	metadata: {
		_type: 'metadata',
		title: 'Privacy Policy',
		description: 'How Captain Jay’s Fish & Chicken collects, uses, shares and protects your information in our app and services.',
		slug: { _type: 'slug', current: 'privacy-policy' },
	},
	modules: [{ _type: 'prose', _key: key(), content: toBlocks(readFileSync(join(import.meta.dirname, 'content/privacy.md'), 'utf8')) }],
}

/* ---------- footer links ---------- */
const footer = await client.getDocument(FOOTER_NAV)
const company = footer!.items.find((i: any) => i._key === 'k1z')
const hasTruck = company.links.some((l: any) => l.label === 'Truck orders')
const bottom = await client.getDocument(BOTTOM_NAV)
const hasPrivacy = bottom!.items.some((l: any) => l.label === 'Privacy policy')

console.log(`home modules: ${mods.length} -> ${next.length}`)
console.log(`privacy blocks: ${privacy.modules[0].content.length}`)
console.log(`truck orders link: ${hasTruck ? 'exists' : 'add'}; privacy link: ${hasPrivacy ? 'exists' : 'add'}`)

if (!APPLY) {
	console.log('dry run: set APPLY=1 to write')
	process.exit(0)
}

const tx = client.transaction()
tx.patch(HOME, (p) => p.set({ modules: next }))
tx.createOrReplace(privacy)
if (!hasTruck)
	tx.patch(FOOTER_NAV, (p) =>
		p.insert('after', 'items[_key=="k1z"].links[_key=="k22"]', [
			{ _type: 'link', _key: key(), label: 'Truck orders', type: 'external', external: 'https://form.jotform.com/243240663846156' },
		]),
	)
if (!hasPrivacy)
	tx.patch(BOTTOM_NAV, (p) =>
		p.insert('after', 'items[_key=="k28"]', [
			{ _type: 'link', _key: key(), label: 'Privacy policy', type: 'internal', internal: { _type: 'reference', _ref: PRIVACY } },
		]),
	)
for (const id of ['menu-itm-fried-whole-wings-5-wings', 'menu-itm-fried-specials-special-20-wings-family-fries-2-liter'])
	tx.patch(id, (p) => p.set({ badge: 'best-seller' }))
await tx.commit()
console.log('written:', Object.keys(uploaded).length, 'assets uploaded')
