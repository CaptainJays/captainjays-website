import { groq } from 'next-sanity'

// @sanity-typegen-ignore
const REVIEW_FIELDS = groq`
	_id,
	author,
	rating,
	text,
	source,
	sourceUrl,
	date,
	avatar{ ..., asset->{ _id, url, metadata{ lqip, dimensions } } },
	'location': location->{ name, 'slug': slug.current }
`

// @sanity-typegen-ignore
export const REVIEWS_WALL_QUERY = groq`
	_type == 'reviews-wall' => {
		'resolvedReviews': select(
			source == 'manual' => reviews[]->{ ${REVIEW_FIELDS} },
			*[_type == 'review' && featured == true]|order(date desc)[0...24]{ ${REVIEW_FIELDS} }
		)
	}
`
