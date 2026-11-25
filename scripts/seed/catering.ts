/**
 * Rebuilds the Catering page (page-catering) on the catering.cava.com layout:
 * centered photo hero, alternating photo + text blocks, call-to-action band.
 * Replaces only the page's modules; title and SEO metadata are kept.
 *
 *   bunx sanity exec scripts/seed/catering.ts --with-user-token
 */
import { getCliClient } from 'sanity/cli'

const client = getCliClient({ apiVersion: '2025-01-01' })

const PHONE = '(313) 281-4006'
const TEL = 'tel:+13132814006'

let n = 0
const key = () => `cat${(++n).toString(36)}`

async function img(name: string, alt: string) {
	const filename = `cj-${name}.jpg`
	const id = await client.fetch<string | null>(
		`*[_type == 'sanity.imageAsset' && originalFilename == $filename][0]._id`,
		{ filename },
	)
	if (!id) throw new Error(`Missing image asset ${filename}`)
	return { _type: 'image', asset: { _type: 'reference', _ref: id }, alt }
}

const ext = (label: string, url: string) => ({ _type: 'link', label, type: 'external', external: url })
const cta = (link: object) => ({ _key: key(), _type: 'cta', link })

async function run() {
	const modules = [
		{
			_key: key(),
			_type: 'hero.centered',
			heading: 'Captain Jay’s Catering',
			text: 'Feed the office, the church, the family reunion or the game-day crowd. Wings, fish, shrimp and jumbo tenders, fried fresh by your local Captain Jay’s.',
			ctas: [cta(ext('Call to order', TEL)), cta(ext('Find your store', '/locations'))],
			image: await img('hero-spread', 'Captain Jay’s wings, fish, shrimp, tenders and sides spread out on a table'),
		},
		{
			_key: key(),
			_type: 'split-blocks',
			blocks: [
				{
					_key: key(),
					_type: 'splitBlock',
					image: await img('family-wings-fish', 'Family tray of wings and fried fish with fries and coleslaw'),
					heading: 'From office lunches…',
					text: 'Wings, fish and jumbo tenders by the tray, with family fries and half pans of sides. Call your store and we’ll have it hot and ready for pickup.',
					ctas: [cta(ext('Call to order', TEL))],
				},
				{
					_key: key(),
					_type: 'splitBlock',
					image: await img('special-50-wings', '50 wings with family fries and a 2-liter'),
					heading: '…To family reunions',
					text: 'Birthdays, church events, graduations and game day. Wings by the 50, family fish dinners and 2-liters to go around.',
					ctas: [cta(ext('Find your store', '/locations'))],
				},
			],
		},
		{
			_key: key(),
			_type: 'cta-band',
			heading: 'Questions? Planning something big?',
			text: 'Give us a day’s notice for large orders. Prices vary by location.',
			ctas: [cta(ext(`Call ${PHONE}`, TEL)), cta(ext('See the menu', '/menu'))],
		},
	]

	await client.patch('page-catering').set({ modules }).commit()
	console.log(`Catering page rebuilt (${modules.length} sections)`)
}

run().catch((e) => {
	console.error(e)
	process.exit(1)
})
