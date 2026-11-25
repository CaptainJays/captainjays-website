/**
 * Puts the Blog page (/blog) on the newsroom layout (blog-newsroom module).
 * Replaces only the page's modules; title and SEO metadata are kept.
 *
 *   bunx sanity exec scripts/seed/blog.ts --with-user-token            # draft
 *   PUBLISH=1 bunx sanity exec scripts/seed/blog.ts --with-user-token  # live
 */
import { getCliClient } from 'sanity/cli'

const client = getCliClient({ apiVersion: '2025-01-01' })
const BLOG_PAGE = '72bff68c-a66b-4697-b3a9-e7bc0e1a0eff'

async function run() {
	const asset = await client.fetch<string | null>(
		`*[_type == 'sanity.imageAsset' && originalFilename == 'cj-hero-tenders.jpg'][0]._id`,
	)
	if (!asset) throw new Error('Missing cj-hero-tenders.jpg (run seed.ts first)')

	// default: write a draft (visible in dev / Studio preview only); PUBLISH=1 writes the live page
	const publish = process.env.PUBLISH === '1'
	const live = await client.getDocument(BLOG_PAGE)
	if (!live) throw new Error('Blog page not found')
	const id = publish ? BLOG_PAGE : `drafts.${BLOG_PAGE}`
	if (!publish) await client.createOrReplace({ ...live, _id: id })

	await client
		.patch(id)
		.set({
			title: 'News & Stories',
			'metadata.title': 'News & Stories',
			modules: [
				{
					_key: 'newsroom',
					_type: 'blog-newsroom',
					heading: 'News & Stories',
					image: {
						_type: 'image',
						asset: { _type: 'reference', _ref: asset },
						alt: 'Jumbo chicken tenders on a gold background',
					},
				},
			],
		})
		.commit()
	console.log(`Blog page (${publish ? 'published' : 'draft'}) now uses the newsroom layout`)
}

run().catch((e) => {
	console.error(e)
	process.exit(1)
})
