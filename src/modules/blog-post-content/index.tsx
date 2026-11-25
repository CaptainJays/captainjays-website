import { PortableText } from 'next-sanity'
import Link from 'next/link'
import { ROUTES } from '@/lib/env'
import { cn } from '@/lib/utils'
import { Module } from '@/modules'
import AccordionList from '@/modules/accordion-list'
import CustomHTML from '@/modules/custom-html'
import AnchoredHeading from '@/modules/prose/anchored-heading'
import Code from '@/modules/prose/code'
import Image from '@/modules/prose/image'
import Table from '@/modules/prose/table'
import type {
	BLOG_POST_QUERY_RESULT,
	BlogCategory,
	BlogPostContent,
	Cta,
	Person,
} from '@/sanity/types'
import Byline from '@/ui/blog/byline'
import Categories from '@/ui/blog/categories'
import Date from '@/ui/blog/date'
import Schema from '@/ui/blog/schema'
import CTAList from '@/ui/cta-list'
import Img from '@/ui/img'
import Sidebar from '@/ui/sidebar'
import css from './blog-post-content.module.css'

export default function ({
	post,
	sidebar,
	...props
}: { post: BLOG_POST_QUERY_RESULT } & BlogPostContent) {
	if (!post) return null

	return (
		<>
			<Module as="article" className="hp-post" {...props}>
				{/* cava.com-style: inset photo, bold headline, then a calm reading column */}
				<div className="hp-post__hero">
					<Img
						image={post.metadata?.image}
						width={2400}
						sizes="100vw"
						alt=""
						loading="eager"
					/>
				</div>

				<header className="hp-post__head">
					<p className="hp-post__meta">
						<Link href={`/${ROUTES.blog}`} className="hp-post__back">
							News &amp; Stories
						</Link>
						<span aria-hidden="true">·</span>
						<Date date={post.publishDate} />
						<span aria-hidden="true">·</span>
						<span>{Math.max(1, Math.ceil(post.readTime))} min read</span>
					</p>
					<h1 className="hp-post__title">{post.title || post.metadata?.title}</h1>
					{post.metadata?.description && <p className="hp-post__lede">{post.metadata.description}</p>}
					<div className="hp-post__byline">
						<Byline author={post.author as unknown as Person} />
						<Categories categories={post.categories as BlogCategory[]} linked />
					</div>
				</header>

				<section className="post-content hp-post__body-wrap gap-lh flex max-md:flex-col md:items-start">
					<Sidebar
						{...sidebar}
						headings={post.headings}
						className="max-md:p-ch max-md:bg-current/5"
					/>

					<div className={cn(css.body, 'prose hp-post__body mx-auto grid w-full')}>
						<PortableText
							value={post.content ?? []}
							components={{
								block: {
									h1: (node) => <AnchoredHeading as="h1" {...node} />,
									h2: (node) => <AnchoredHeading as="h2" {...node} />,
									h3: (node) => <AnchoredHeading as="h3" {...node} />,
									h4: (node) => <AnchoredHeading as="h4" {...node} />,
									h5: (node) => <AnchoredHeading as="h5" {...node} />,
									h6: (node) => <AnchoredHeading as="h6" {...node} />,
								},
								types: {
									image: Image,
									'accordion-list': ({ value }) => (
										<AccordionList
											{...value}
											className="p-0 [&_header]:text-left"
										/>
									),
									ctas: ({ value }) => (
										<CTAList ctas={value.ctas as Cta[] | undefined} />
									),
									code: Code,
									table: Table,
									'custom-html': ({ value }) => (
										<CustomHTML {...value} className="my-6" />
									),
								},
							}}
						/>
					</div>
				</section>
				<footer className="hp-post__foot">
					<Link href={`/${ROUTES.blog}`} className="hp-btn hp-btn--primary hp-btn--lg">
						All stories
					</Link>
				</footer>
			</Module>

			<Schema post={post} />
		</>
	)
}
