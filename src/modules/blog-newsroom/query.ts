import { groq } from 'next-sanity'

// @sanity-typegen-ignore
export const BLOG_NEWSROOM_QUERY = groq`
	_type == 'blog-newsroom' => {
		image{ ..., asset-> }
	}
`
