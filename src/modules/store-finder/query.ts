import { groq } from 'next-sanity'
import { LOCATION_SUMMARY_FRAGMENT } from '@/sanity/lib/location-queries'

// @sanity-typegen-ignore
export const STORE_FINDER_QUERY = groq`
	_type == 'store-finder' => {
		'locations': *[_type == 'location' && defined(slug.current)]|order(city asc, title asc){ ${LOCATION_SUMMARY_FRAGMENT} }
	}
`
