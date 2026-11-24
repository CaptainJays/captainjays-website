import { stegaClean } from 'next-sanity'
import Link from 'next/link'
import { PiQuotesFill } from 'react-icons/pi'
import { cn } from '@/lib/utils'
import { themeClass } from '@/lib/theme'
import { Module } from '@/modules'
import { SectionHeader, Stars } from '@/ui/brand/headline'
import CTAList from '@/ui/cta-list'
import Img from '@/ui/img'

type Review = {
	_id: string
	author?: string | null
	rating?: number | null
	text?: string | null
	source?: string | null
	sourceUrl?: string | null
	date?: string | null
	avatar?: any
	location?: { name?: string | null; slug?: string | null } | null
}

export default function ({
	eyebrow,
	title,
	intro,
	rating,
	ctas,
	layout,
	theme,
	resolvedReviews,
	...props
}: {
	eyebrow?: string | null
	title?: string | null
	intro?: string | null
	rating?: { value?: number | null; count?: string | null; source?: string | null } | null
	ctas?: any[] | null
	layout?: string | null
	theme?: string | null
	resolvedReviews?: Review[] | null
} & Record<string, any>) {
	const reviews = (resolvedReviews ?? []).filter(Boolean)
	// No reviews yet: hide the section entirely rather than show made-up quotes.
	if (!reviews.length) return null

	const marquee = stegaClean(layout) !== 'grid' && reviews.length >= 4
	const half = Math.ceil(reviews.length / 2)
	const rows = marquee ? [reviews.slice(0, half), reviews.slice(half)] : [reviews]

	return (
		<Module className={cn(themeClass(theme), 'overflow-hidden')} {...props}>
			<div className="section space-y-12">
				<SectionHeader as={props.isFirst ? 'h1' : 'h2'} eyebrow={eyebrow} title={title} intro={intro}>
					{rating?.value && (
						<p data-reveal className="inline-flex items-center gap-3 rounded-full bg-white px-5 py-2.5 text-ink shadow-pop">
							<span className="font-display text-3xl">{stegaClean(rating.value)}</span>
							<Stars rating={rating.value} className="text-xl" />
							{rating.count && (
								<span className="text-sm text-ink/70">
									{stegaClean(rating.count)} {stegaClean(rating.source) || ''} reviews
								</span>
							)}
						</p>
					)}
				</SectionHeader>
			</div>

			{marquee ? (
				<div className="space-y-5 pb-20 mask-x-from-90%">
					{rows.map((row, r) => (
						<div key={r} className="overflow-hidden">
							<div
								className={cn('marquee-track gap-5', r % 2 && '[animation-direction:reverse]')}
								style={{ '--marquee-duration': `${row.length * 9}s` }}
							>
								{[...row, ...row].map((review, i) => (
									<ReviewCard key={`${review._id}-${i}`} review={review} hidden={i >= row.length} className="w-[min(24rem,80vw)] shrink-0" />
								))}
							</div>
						</div>
					))}
				</div>
			) : (
				<ul className="section grid gap-5 pt-0 sm:grid-cols-2 lg:grid-cols-3">
					{reviews.map((review, i) => (
						<li key={review._id} data-reveal style={{ '--i': i % 3 }}>
							<ReviewCard review={review} className="h-full" />
						</li>
					))}
				</ul>
			)}

			{!!ctas?.length && (
				<div className="section pt-0" data-reveal>
					<CTAList ctas={ctas} className="justify-center gap-3" />
				</div>
			)}
		</Module>
	)
}

function ReviewCard({ review, hidden, className }: { review: Review; hidden?: boolean; className?: string }) {
	return (
		<figure aria-hidden={hidden || undefined} className={cn('card relative flex flex-col gap-4 p-6', className)}>
			<PiQuotesFill aria-hidden className="absolute top-5 right-5 size-10 text-gold" />
			<Stars rating={review.rating} />
			<blockquote className="text-lg leading-snug">“{stegaClean(review.text)}”</blockquote>
			<figcaption className="mt-auto flex items-center gap-3 text-sm">
				{review.avatar?.asset ? (
					<Img image={review.avatar} width={48} height={48} alt="" className="size-10 rounded-full object-cover" />
				) : (
					<span className="grid size-10 place-items-center rounded-full bg-brand font-bold text-white">
						{stegaClean(review.author)?.[0] ?? '★'}
					</span>
				)}
				<span>
					<strong className="block">{stegaClean(review.author)}</strong>
					<span className="text-ink/60">
						{[review.source && `via ${stegaClean(review.source)}`, review.location?.name && stegaClean(review.location.name)]
							.filter(Boolean)
							.join(' · ')}
					</span>
				</span>
				{review.sourceUrl && !hidden && (
					<Link href={stegaClean(review.sourceUrl)} className="ml-auto text-xs underline" target="_blank" rel="noopener">
						Read
					</Link>
				)}
			</figcaption>
		</figure>
	)
}
