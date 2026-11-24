import { BRAND } from '@/lib/brand'
import { urlFor } from '@/sanity/lib/image'
import { getSite } from '@/sanity/lib/queries'

/** Renders a JSON-LD script. `<` is escaped so content can't close the tag. */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
	return (
		<script
			type="application/ld+json"
			dangerouslySetInnerHTML={{
				__html: JSON.stringify(data).replace(/</g, '\\u003c'),
			}}
		/>
	)
}

export const absoluteUrl = (path = '') =>
	`${BRAND.baseUrl.replace(/\/$/, '')}${path.startsWith('/') ? path : `/${path}`}`

export async function OrganizationSchema() {
	const site = await getSite({ perspective: 'published', stega: false })
	const logo = site?.logo?.image?.default
	const sameAs = site?.social?.items
		?.map((item: any) => item.external)
		.filter(Boolean)

	return (
		<JsonLd
			data={[
				{
					'@context': 'https://schema.org',
					'@type': 'Organization',
					'@id': absoluteUrl('/#organization'),
					name: BRAND.name,
					alternateName: BRAND.shortName,
					slogan: 'You Buy, We Fry',
					foundingDate: BRAND.founded,
					foundingLocation: 'Detroit, Michigan',
					url: absoluteUrl('/'),
					...(logo?.asset && { logo: urlFor(logo).width(600).url() }),
					telephone: site?.phone || BRAND.phone,
					email: site?.email || BRAND.email,
					areaServed: BRAND.areaServed,
					...(sameAs?.length && { sameAs }),
				},
				{
					'@context': 'https://schema.org',
					'@type': 'WebSite',
					'@id': absoluteUrl('/#website'),
					name: BRAND.name,
					url: absoluteUrl('/'),
					publisher: { '@id': absoluteUrl('/#organization') },
				},
			]}
		/>
	)
}

export function BreadcrumbSchema({ items }: { items: { name: string; path: string }[] }) {
	return (
		<JsonLd
			data={{
				'@context': 'https://schema.org',
				'@type': 'BreadcrumbList',
				itemListElement: items.map((item, i) => ({
					'@type': 'ListItem',
					position: i + 1,
					name: item.name,
					item: absoluteUrl(item.path),
				})),
			}}
		/>
	)
}
