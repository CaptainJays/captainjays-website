import { groq } from 'next-sanity'
import { LINK_QUERY } from '@/sanity/lib/fragments'

// @sanity-typegen-ignore
export const DEAL_FIELDS = groq`
	_id,
	title,
	badge,
	price,
	description,
	theme,
	promoCode,
	startDate,
	endDate,
	terms,
	image{ ..., asset->{ _id, url, metadata{ lqip, dimensions } } },
	cta{ ..., link{ ${LINK_QUERY} } },
	'locations': locations[]->{ name, 'slug': slug.current, storeNumber }
`

// @sanity-typegen-ignore
const DEAL_ACTIVE = groq`(!defined(startDate) || startDate <= now()) && (!defined(endDate) || endDate > now())`

// @sanity-typegen-ignore
export const DEALS_GRID_QUERY = groq`
	_type == 'deals-grid' => {
		'resolvedDeals': select(
			source == 'manual' => deals[]->[${DEAL_ACTIVE}]{ ${DEAL_FIELDS} },
			source == 'all' => *[_type == 'deal' && ${DEAL_ACTIVE}]|order(order asc, _createdAt desc){ ${DEAL_FIELDS} },
			*[_type == 'deal' && featured == true && ${DEAL_ACTIVE}]|order(order asc, _createdAt desc){ ${DEAL_FIELDS} }
		)
	}
`
