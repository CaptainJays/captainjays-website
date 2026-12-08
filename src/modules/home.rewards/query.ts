import { groq } from 'next-sanity'
import { LINK_QUERY } from '@/sanity/lib/fragments'

// @sanity-typegen-ignore
export const HOME_REWARDS_QUERY = groq`
	_type == 'home.rewards' => {
		bigImage{ ..., asset-> },
		qr{ ..., asset-> },
		ctas[]{ ..., link{ ${LINK_QUERY} } }
	}
`
