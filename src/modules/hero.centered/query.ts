import { groq } from 'next-sanity'
import { LINK_QUERY } from '@/sanity/lib/fragments'

// @sanity-typegen-ignore
export const HERO_CENTERED_QUERY = groq`
	_type == 'hero.centered' => {
		image{ ..., asset-> },
		ctas[]{ ..., link{ ${LINK_QUERY} } }
	}
`
