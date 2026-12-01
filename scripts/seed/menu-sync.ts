/**
 * Makes Sanity the source of the website menu: copies the built-in menus (src/content/menu,
 * fried + Fresh Market, built from the ordering menu and the 2026 TV boards) into Sanity as
 * Menu → Fried / Fresh Market → categories → items, with their photos.
 *
 *   bunx sanity exec scripts/seed/menu-sync.ts --with-user-token            # dry run: prints the plan
 *   APPLY=1 bunx sanity exec scripts/seed/menu-sync.ts --with-user-token    # writes (published)
 *
 * New ids are `menu-cat-<menu>-<category>` / `menu-itm-<menu>-<category>-<item>`; every other menu
 * document (older `menu-item-…` / `menu-category-…`, or an earlier dotted run) is replaced. Old items the site still
 * points at (homepage best-seller tabs, store-page favorites) are kept, filed under "Homepage picks" so nothing breaks; the
 * rest are deleted. The header's old "/menu#fresh-market" link is pointed at "/menu/fresh".
 * Franchise stores (FRANCHISE_STORES) get their DoorDash ordering link.
 * Safe to run again: ids are fixed, photos are reused by file name.
 */
import { createReadStream, existsSync } from 'node:fs'
import { join } from 'node:path'
import { createClient, type SanityClient } from '@sanity/client'
import { MENU_KEYS, MENUS } from '../../src/content/menu'

const APPLY = process.env.APPLY === '1'
const ARCHIVE = 'menu-cat-home-homepage-picks'

/** Franchise stores without Paytronix: "Order now" on /order goes to their DoorDash ordering page. */
const FRANCHISE_STORES = ['104', '105', '108', '109', '110']
const FRANCHISE_ORDER_URL = 'https://order.online/en/business/captain-jay%27s-fish-&-chicken-102434'

async function getClient(): Promise<SanityClient> {
	try {
		const { getCliClient } = await import('sanity/cli')
		// sanity/cli bundles its own @sanity/client copy; same API
		return getCliClient({ apiVersion: '2025-01-01' }) as unknown as SanityClient
	} catch {
		// outside `sanity exec` (dry run with the site's read token)
		return createClient({
			projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
			dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
			apiVersion: '2025-01-01',
			token: process.env.SANITY_API_READ_TOKEN,
			useCdn: false,
		})
	}
}

const key = (s: string) => s.replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase()
// No dots in ids: Sanity hides dotted ids from unauthenticated (public CDN) reads, which the site uses.
const catId = (menu: string, id: string) => `menu-cat-${menu}-${key(id)}`
const itemId = (menu: string, cat: string, id: string) => `menu-itm-${menu}-${key(cat)}-${key(id)}`

async function run() {
	const client = await getClient()

	// ---------- photos: one asset per local file, reused across runs ----------
	const slugs = new Set<string>()
	for (const m of MENU_KEYS)
		for (const c of MENUS[m].categories) {
			if (c.cover) slugs.add(c.cover)
			for (const i of c.items) if (i.image) slugs.add(i.image)
		}
	const existing = await client.fetch<{ _id: string; originalFilename: string }[]>(
		`*[_type == 'sanity.imageAsset' && originalFilename in $names]{ _id, originalFilename }`,
		{ names: [...slugs].map((s) => `${s}.webp`) },
	)
	const assets = new Map(existing.map((a) => [a.originalFilename.replace(/\.webp$/, ''), a._id]))
	const toUpload = [...slugs].filter((s) => !assets.has(s))
	console.log(`photos: ${slugs.size} used, ${assets.size} already in Sanity, ${toUpload.length} to upload`)
	if (APPLY) {
		for (const s of toUpload) {
			const file = join('public/images/menu', `${s}-960.webp`)
			if (!existsSync(file)) {
				console.warn(`  missing file ${file}, skipped`)
				continue
			}
			const asset = await client.assets.upload('image', createReadStream(file), { filename: `${s}.webp` })
			assets.set(s, asset._id)
			process.stdout.write('.')
		}
		if (toUpload.length) console.log()
	}
	const image = (slug: string | undefined, alt: string) =>
		slug && assets.get(slug) ? { _type: 'image', asset: { _type: 'reference', _ref: assets.get(slug) }, alt } : undefined

	// ---------- the new menu documents ----------
	const docs: Record<string, unknown>[] = []
	for (const m of MENU_KEYS) {
		MENUS[m].categories.forEach((c, ci) => {
			const cid = catId(m, c.id)
			docs.push({
				_id: cid,
				_type: 'menu.category',
				title: c.title,
				slug: { _type: 'slug', current: c.id },
				menu: m,
				blurb: c.blurb,
				ebt: !!c.ebt,
				fryFee: c.fryFee,
				footnote: c.footnote,
				flavors: c.flavors?.map((f) => ({ _key: key(f.group), _type: 'flavorGroup', group: f.group, names: f.names })),
				image: image(c.cover ?? c.items.find((i) => i.image)?.image, c.title),
				sortOrder: (ci + 1) * 10,
			})
			c.items.forEach((i, ii) => {
				docs.push({
					_id: itemId(m, c.id, i.id),
					_type: 'menu.item',
					title: i.name,
					category: { _type: 'reference', _ref: cid },
					description: i.description,
					options: i.sizes,
					badge: i.badge,
					image: image(i.image, i.name),
					sortOrder: (ii + 1) * 10,
				})
			})
		})
	}
	const newIds = new Set(docs.map((d) => d._id as string))

	// ---------- what happens to the old documents ----------
	const old = await client.fetch<{ _id: string; _type: string; title: string; used: number; featured?: boolean }[]>(
		`*[_type in ['menu.category', 'menu.item'] && !(_id in path('drafts.**'))
			&& !string::startsWith(_id, 'menu-cat-') && !string::startsWith(_id, 'menu-itm-')]{
			_id, _type, title, featured,
			'used': count(*[references(^._id) && !(_type in ['menu.item', 'menu.category'])])
		}`,
	)
	// keep what the site still points at: homepage best-seller tabs (references) and store-page favorites (featured)
	const keep = old.filter((d) => d._type === 'menu.item' && (d.used > 0 || d.featured))
	const drop = old.filter((d) => !keep.includes(d))
	const navLinks = await client.fetch<{ _id: string; items: { _key: string; links: { _key: string }[] }[] }[]>(
		`*[_type == 'navigation' && count(items[].links[external == '/menu#fresh-market']) > 0]{
			_id, 'items': items[count(links[external == '/menu#fresh-market']) > 0]{ _key, 'links': links[external == '/menu#fresh-market']{ _key } }
		}`,
	)

	for (const m of MENU_KEYS) {
		const cats = docs.filter((d) => d._type === 'menu.category' && d.menu === m)
		console.log(`${MENUS[m].title}: ${cats.length} categories, ${docs.filter((d) => d._type === 'menu.item' && String(d._id).startsWith(`menu-itm-${m}-`)).length} items`)
		for (const c of cats) console.log(`  ${c.title}: ${docs.filter((d) => (d.category as { _ref: string })?._ref === c._id).length}`)
	}
	console.log(`old documents: ${old.length} → ${keep.length} kept as "Homepage picks" (${keep.map((k) => k.title).join(', ')}), ${drop.length} deleted`)
	const franchise = await client.fetch<{ _id: string; storeNumber: string; title: string }[]>(
		`*[_type == 'location' && storeNumber in $nums]{ _id, storeNumber, title }`,
		{ nums: FRANCHISE_STORES },
	)
	console.log(`franchise stores → DoorDash: ${franchise.map((f) => `#${f.storeNumber} ${f.title}`).join(', ')}`)
	console.log(`header links fixed: ${navLinks.reduce((n, d) => n + d.items.reduce((k, i) => k + i.links.length, 0), 0)}`)

	if (!APPLY) {
		console.log('\nDry run, nothing written. Run with APPLY=1 to write.')
		return
	}

	const tx = client.transaction()
	for (const d of docs) tx.createOrReplace(JSON.parse(JSON.stringify(d)) as { _id: string; _type: string })
	if (keep.length) {
		tx.createOrReplace({
			_id: ARCHIVE,
			_type: 'menu.category',
			title: 'Homepage picks (not on the menu pages)',
			slug: { _type: 'slug', current: 'homepage-picks' },
			menu: 'home',
			blurb: 'Items the homepage best-seller tabs point at. Not shown on the menu pages.',
			sortOrder: 999,
		})
		for (const k of keep) tx.patch(k._id, (p) => p.set({ category: { _type: 'reference', _ref: ARCHIVE } }))
	}
	for (const d of drop.filter((x) => x._type === 'menu.item')) tx.delete(d._id).delete(`drafts.${d._id}`)
	for (const d of drop.filter((x) => x._type === 'menu.category')) tx.delete(d._id).delete(`drafts.${d._id}`)
	for (const n of navLinks)
		for (const i of n.items)
			for (const l of i.links)
				tx.patch(n._id, (p) => p.set({ [`items[_key=="${i._key}"].links[_key=="${l._key}"].external`]: '/menu/fresh' }))
	// franchise stores: DoorDash ordering (patch the draft too when one is open in Studio)
	for (const f of franchise)
		for (const id of [f._id, f._id.startsWith('drafts.') ? f._id : `drafts.${f._id}`]) {
			if (id.startsWith('drafts.') && !(await client.getDocument(id))) continue
			tx.patch(id, (p) =>
				p.set({ orderUrl: FRANCHISE_ORDER_URL, orderProvider: 'doordash', acceptingOnlineOrders: true }),
			)
		}
	await tx.commit({ visibility: 'sync' })
	console.log('Done. Menu pages now read from Sanity.')
}

run().catch((error) => {
	console.error(error)
	process.exit(1)
})
