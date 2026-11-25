import { groq, stegaClean } from 'next-sanity'
import Link from 'next/link'
import { ROUTES } from '@/lib/env'
import { Module } from '@/modules'
import { sanityFetch, type DynamicFetchOptions } from '@/sanity/lib/live'
import { ArrowIcon } from '@/ui/home/icons'
import Img from '@/ui/img'

type Post = {
	_id: string
	title?: string
	slug?: string
	publishDate?: string
	description?: string
	image?: any
	categories?: { title?: string }[]
}

const fmt = (d?: string) =>
	d ? new Date(`${d}T12:00:00`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : ''

/**
 * Blog landing on the cava.com newsroom layout: inset photo hero, three featured
 * cards, then every post as a hairline list grouped by year.
 */
export default async function ({
	heading,
	image,
	featured,
	perspective = 'published',
	stega = false,
	...props
}: {
	heading?: string
	image?: any
	featured?: { _ref: string }[]
	_key?: string
	_type?: string
} & Partial<DynamicFetchOptions>) {
	const posts = await getPosts({ perspective, stega })
	const ids = featured?.map((f) => f._ref) ?? []
	const top = (ids.length ? ids.map((id) => posts.find((p) => p._id === id)).filter(Boolean) : posts).slice(0, 3) as Post[]

	const byYear = posts.reduce<Record<string, Post[]>>((acc, p) => {
		const y = p.publishDate?.slice(0, 4) ?? 'Undated'
		;(acc[y] ||= []).push(p)
		return acc
	}, {})
	const href = (p: Post) => `/${ROUTES.blog}/${stegaClean(p.slug)}`

	return (
		<Module className="hp-news" {...props}>
			<div className="hp-news__hero">
				<Img image={image} width={2400} sizes="100vw" alt={stegaClean(image?.alt) ?? ''} loading="eager" />
				<h1 className="hp-news__title">{heading}</h1>
			</div>

			<div className="hp-wrap">

				{top.length > 0 && (
					<section className="hp-news__featured" aria-labelledby="news-featured">
						<h2 className="hp-news__label" id="news-featured">
							Latest stories
						</h2>
						<ul className="hp-news__cards">
							{top.map((post) => (
								<li key={post._id} className="hp-news-card">
									<Link href={href(post)} className="hp-news-card__link">
										<span className="hp-news-card__media">
											<Img image={post.image} width={720} sizes="(max-width: 767px) 85vw, 33vw" alt="" loading="lazy" />
										</span>
										<span className="hp-news-card__meta">
											{stegaClean(post.categories?.[0]?.title) || 'Story'} · {fmt(post.publishDate)}
										</span>
										<span className="hp-news-card__title">
											{post.title}
											<ArrowIcon size={16} />
										</span>
									</Link>
								</li>
							))}
						</ul>
						<a className="hp-btn hp-btn--primary hp-news__all" href="#news-all">
							View all stories
						</a>
					</section>
				)}

				<section className="hp-news__list" id="news-all" aria-labelledby="news-all-title">
					<h2 className="hp-news__label" id="news-all-title">
						All stories
					</h2>
					{Object.entries(byYear)
						.sort(([a], [b]) => b.localeCompare(a))
						.map(([year, list]) => (
							<div key={year} className="hp-news__year">
								<h3 className="hp-news__year-label">{year}</h3>
								<ul>
									{list.map((post) => (
										<li key={post._id}>
											<Link href={href(post)} className="hp-news__row">
												<time dateTime={post.publishDate}>{fmt(post.publishDate)}</time>
												<span className="hp-news__row-title">{post.title}</span>
												<ArrowIcon size={20} />
											</Link>
										</li>
									))}
								</ul>
							</div>
						))}
				</section>
			</div>
		</Module>
	)
}

async function getPosts({ perspective, stega }: DynamicFetchOptions) {
	'use cache'
	const { data } = await sanityFetch({
		query: groq`*[_type == 'blog.post' && defined(metadata.slug.current)]|order(publishDate desc){
			_id,
			title,
			publishDate,
			'slug': metadata.slug.current,
			'description': metadata.description,
			'image': metadata.image{ ..., asset-> },
			categories[]->{ title }
		}`,
		perspective,
		stega,
	})
	return (data ?? []) as Post[]
}
