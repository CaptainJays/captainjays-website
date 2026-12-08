import { groq } from 'next-sanity'
import { LINK_QUERY } from '@/sanity/lib/fragments'

// @sanity-typegen-ignore
export const HOME_BUILDER_QUERY = groq`
	_type == 'home.builder' => {
		ctas[]{ ..., link{ ${LINK_QUERY} } },
		items[]{
			...,
			choices[]{ ..., image{ ..., asset-> }, fried{ ..., asset-> } },
			images[]{ ..., asset-> }
		}
	}
`
