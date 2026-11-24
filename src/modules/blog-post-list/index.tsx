import { groq, PortableText } from 'next-sanity'
import { ROUTES } from '@/lib/env'
import { Module } from '@/modules'
import { sanityFetch, type DynamicFetchOptions } from '@/sanity/lib/live'
import { BLOG_POST_FRAGMENT_QUERY } from '@/sanity/lib/queries'
import type {
	BLOG_POST_LIST_QUERY_RESULT,
	BlogPost,
	BlogPostList,
} from '@/sanity/types'
import PostPreview from '@/ui/blog/post-preview'
import CTAList from '@/ui/cta-list'

export default async function ({
	intro = [],
	ctas,
	limit = 6,
	_key,
	perspective,
	stega,
	...props
}: BlogPostList & { _key: string } & DynamicFetchOptions) {
	const posts = await getPosts({ limit, perspective, stega })

	return (
		<Module _key={_key} className="bg-mist overflow-x-clip" {...props}>
			<div className="section space-y-8">
			<header className="flex flex-wrap items-end justify-between gap-6">
				{intro && (
					<div className="prose [&_h2]:h1">
						<PortableText value={intro} />
					</div>
				)}
				<CTAList ctas={ctas} />
			</header>

			<ul
				className="no-scrollbar max-md:full-bleed grid snap-x snap-mandatory auto-cols-[min(80vw,22rem)] grid-flow-col gap-6 overflow-x-auto pb-2 max-md:px-4 md:auto-cols-auto md:grid-flow-row md:grid-cols-3"
			>
				{posts?.map((post: any) => (
					<PostPreview
						className="md:snap-start"
						post={post as unknown as BlogPost}
						key={post._id}
					/>
				))}
			</ul>

			</div>
		</Module>
	)
}

async function getPosts({
	limit,
	perspective,
	stega,
}: { limit: number } & DynamicFetchOptions) {
	'use cache'
	const { data } = await sanityFetch({
		query: BLOG_POST_LIST_QUERY,
		params: { limit, blogDir: `/${ROUTES.blog}/` },
		perspective,
		stega,
	})
	return data as BLOG_POST_LIST_QUERY_RESULT
}

const BLOG_POST_LIST_QUERY = groq`
	*[_type == 'blog.post']|order(publishDate desc)[0...$limit]{
		...,
		${BLOG_POST_FRAGMENT_QUERY},
		'slug': $blogDir + metadata.slug.current,
	}
`
