import Image from 'next/image'
import { ROUTES } from '@/lib/env'
import { cn } from '@/lib/utils'
import type { BlogCategory, BlogPost, Person } from '@/sanity/types'
import Eyebrow from '@/ui/eyebrow'
import Img from '@/ui/img'
import SanityLink, { type SanityLinkType } from '@/ui/sanity-link'
import Byline from './byline'
import Categories from './categories'
import Date from './date'

export default function ({
	post,
	className,
}: {
	post: BlogPost & { isFeatured?: boolean }
} & React.ComponentProps<'li'>) {
	return (
		<li className={cn('post-preview group/post relative flex flex-col gap-3', className)}>
			<figure className="bg-mist ring-navy/10 relative aspect-video overflow-hidden rounded-2xl ring-1">
				{post.metadata?.image ? (
					<Img
						className="aspect-video w-full object-cover transition-[scale] duration-700 group-hover/post:scale-105"
						image={post.metadata?.image}
						width={640}
						alt={post.title ?? ''}
					/>
				) : (
					<Image
						src={`/api/og?slug=${ROUTES.blog}/${post.metadata?.slug?.current}&invert=1`}
						className="aspect-video w-full object-cover"
						alt={post.title ?? ''}
						width={400}
						height={(400 * 9) / 16}
					/>
				)}

				{post.isFeatured && (
					<Eyebrow
						className="text-background bg-foreground/60 m-ch absolute bottom-0 left-0 p-[.25em_.5em] text-xs backdrop-blur"
						value="Featured"
					/>
				)}
			</figure>

			<SanityLink
				className="block leading-snug text-current after:absolute after:inset-0 hover:underline"
				link={{ type: 'internal', internal: post } as unknown as SanityLinkType}
			>
				<span className="h3 block">{post.title}</span>
			</SanityLink>

			{/* {post.metadata?.description && (
				<p className="line-clamp-3">{post.metadata?.description}</p>
			)} */}

			<div className="flex flex-wrap items-center justify-between gap-x-4">
				<Categories categories={post.categories as unknown as BlogCategory[]} />
				<Date date={post.publishDate} className="text-foreground/75" />
			</div>

			<Byline author={post.author as unknown as Person} />
		</li>
	)
}
