/**
 * 2026-12-06 round 2 of director feedback: new shop/retail, catering, Fresh Market,
 * dining room, night storefront and breading-mix photos; hero says Wing Dings, not boneless.
 *
 *   MEDIA_DIR=<uploads> bunx sanity exec scripts/seed/home-dec06b.ts --with-user-token            # dry run
 *   MEDIA_DIR=<uploads> APPLY=1 bunx sanity exec scripts/seed/home-dec06b.ts --with-user-token    # writes (published)
 */
import { createReadStream } from 'node:fs'
import { join } from 'node:path'
import type { SanityClient } from '@sanity/client'

const APPLY = process.env.APPLY === '1'
const MEDIA = process.env.MEDIA_DIR
if (!MEDIA) throw new Error('Set MEDIA_DIR to the folder with the prepared uploads')

const { getCliClient } = await import('sanity/cli')
const client = getCliClient({ apiVersion: '2025-01-01' }) as unknown as SanityClient

const HOME = '8f858023-1727-4cbd-857e-53b149a02d40'

async function asset(file: string) {
	if (!APPLY) return `dry-${file}`
	return (await client.assets.upload('image', createReadStream(join(MEDIA!, file)), { filename: file }))._id
}
const img = async (file: string, alt: string, hotspot?: { x: number; y: number }) => ({
	_type: 'image',
	alt,
	asset: { _type: 'reference', _ref: await asset(file) },
	...(hotspot && {
		hotspot: { _type: 'sanity.imageHotspot', ...hotspot, width: 0.5, height: 0.5 },
		crop: { _type: 'sanity.imageCrop', top: 0, bottom: 0, left: 0, right: 0 },
	}),
})

const home = await client.getDocument(HOME)
if (!home) throw new Error('Home page not found')
const mods: any[] = structuredClone(home.modules)
const byKey = (k: string) => {
	const m = mods.find((m) => m._key === k)
	if (!m) throw new Error(`module ${k} missing`)
	return m
}
const find = <T,>(arr: T[], test: (x: any) => boolean, what: string) => {
	const hit = arr.find(test)
	if (!hit) throw new Error(`${what} missing`)
	return hit as any
}

// hero: they are Wing Dings, not boneless
const hero = byKey('hp1')
hero.heading = 'Wing Dings just got bolder'
if (hero.image) hero.image.alt = 'Crispy Wing Dings falling in slow motion'

// promo slider: catering table photo, lemon pepper + wings for the retail slide
const promo = byKey('hpl')
find(promo.slides, (s) => s._key === 'hpm', 'catering slide').image = await img(
	'catering-table.jpg',
	'Captain Jay’s team behind a catering table of trays',
	{ x: 0.6, y: 0.3 },
)
find(promo.slides, (s) => s._key === 'hpo', 'shop slide').image = await img(
	'lemon-pepper-wings.jpg',
	'Captain Jay’s lemon pepper famous seasoning with fried wings and lemons',
)

// You buy, we fry: breading mixes for "Or take it home"
const builder = byKey('hps')
find(builder.items, (i) => /take it home/i.test(i.title ?? ''), 'take-it-home item').image = await img(
	'breading-mixes.jpg',
	'Captain Jay’s chicken and fish fry breading mixes',
	{ x: 0.47, y: 0.5 },
)

// our story: night storefront beside the dining room
const story = byKey('hp14')
story.image = await img('storefront-night.jpg', 'Captain Jay’s Fish & Chicken storefront lit up at night', { x: 0.45, y: 0.45 })
story.secondImage = await img('dining-room.jpg', 'Captain Jay’s dining room with the order counter behind')

// more Captain Jay's: grocery aisle, catering spread, gift box (shown whole)
const bento = byKey('hp16')
const card = (k: string) => find(bento.cards, (c) => c._key === k, `bento card ${k}`)
card('hp17').image = await img('fresh-market-grocery.jpg', 'Grocery shelves, fresh fruit and coolers inside a Captain Jay’s Fresh Market', {
	x: 0.45,
	y: 0.5,
})
card('hp18').image = await img('catering-spread.jpg', 'Table of Captain Jay’s fried chicken, fish, shrimp and fries')
card('hp19').image = await img('shop-gift-box.jpg', 'Captain Jay’s seasoning gift box with five shakers')
card('hp19').showWhole = true

console.log(`hero: "${hero.heading}"`)
if (!APPLY) {
	console.log('dry run: set APPLY=1 to write')
	process.exit(0)
}
await client.patch(HOME).set({ modules: mods }).commit()
console.log('written')
