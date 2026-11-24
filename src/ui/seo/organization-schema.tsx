import { BRAND } from '@/content/site'
import { urlFor } from '@/sanity/lib/image'
import { getSite } from '@/sanity/lib/queries'

/** Organization + WebSite JSON-LD on every page. Sanity values win over built-in defaults. */
export default async function OrganizationSchema() {
	'use cache'
	const site = await getSite({ perspective: 'published', stega: false })
	const base = (process.env.NEXT_PUBLIC_BASE_URL ?? '').replace(/\/$/, '')
	const biz = site?.business
	const logoImage = site?.logo?.image?.default
	const logo = logoImage?.asset ? urlFor(logoImage).width(512).url() : undefined

	const data = [
		{
			'@context': 'https://schema.org',
			'@type': 'Organization',
			'@id': `${base}/#organization`,
			name: biz?.legalName || BRAND.name,
			alternateName: BRAND.shortName,
			url: base || undefined,
			logo,
			slogan: site?.tagline || BRAND.tagline,
			description: site?.description || BRAND.description,
			foundingDate: biz?.foundingYear || BRAND.foundingYear,
			foundingLocation: { '@type': 'Place', name: 'Detroit, Michigan' },
			telephone: biz?.phone || BRAND.phone,
			email: biz?.email || BRAND.email,
			sameAs: biz?.sameAs?.length ? biz.sameAs : BRAND.sameAs,
			areaServed: ['Metro Detroit', 'Grand Rapids', 'Michigan'],
		},
		{
			'@context': 'https://schema.org',
			'@type': 'WebSite',
			'@id': `${base}/#website`,
			name: BRAND.name,
			url: base || undefined,
			publisher: { '@id': `${base}/#organization` },
			potentialAction: {
				'@type': 'SearchAction',
				target: { '@type': 'EntryPoint', urlTemplate: `${base}/locations?q={search_term_string}` },
				'query-input': 'required name=search_term_string',
			},
		},
	]

	return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}
