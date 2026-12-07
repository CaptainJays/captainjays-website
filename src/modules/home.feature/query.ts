import { groq } from 'next-sanity'
import { LINK_QUERY } from '@/sanity/lib/fragments'

// @sanity-typegen-ignore
export const HOME_FEATURE_QUERY = groq`
	_type == 'home.feature' => {
		image{ ..., asset-> },
		secondImage{ ..., asset-> },
		ctas[]{ ..., link{ ${LINK_QUERY} } }
	}
`
