import { stegaClean } from 'next-sanity'
import { PiArrowSquareOutBold, PiCheckCircleFill, PiLockSimpleFill } from 'react-icons/pi'
import { cn } from '@/lib/utils'
import { isDark, themeClass } from '@/lib/theme'
import { Module } from '@/modules'
import { Headline, Spark } from '@/ui/brand/headline'

type Job = {
	_key: string
	title?: string | null
	pay?: string | null
	payMin?: number | null
	payMax?: number | null
	payUnit?: string | null
	employmentType?: string | null
	description?: string | null
}

export default function ({
	eyebrow,
	title,
	intro,
	url,
	frameTitle,
	buttonLabel,
	perks,
	jobs,
	postedDate,
	height,
	theme,
	...props
}: {
	eyebrow?: string | null
	title?: string | null
	intro?: string | null
	url?: string | null
	frameTitle?: string | null
	buttonLabel?: string | null
	perks?: { _key: string; title?: string | null; text?: string | null }[] | null
	jobs?: Job[] | null
	postedDate?: string | null
	height?: number | null
	theme?: string | null
} & Record<string, any>) {
	const src = stegaClean(url)
	const dark = isDark(theme)
	const host = src ? new URL(src).host : ''
	const base = (process.env.NEXT_PUBLIC_BASE_URL ?? '').replace(/\/$/, '')

	return (
		<Module className={cn(themeClass(theme))} {...props}>
			{!!jobs?.length && postedDate && (
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify(
							jobs.map((job) => ({
								'@context': 'https://schema.org',
								'@type': 'JobPosting',
								title: stegaClean(job.title),
								description: stegaClean(job.description) || `${stegaClean(job.title)} at Captain Jay's Fish & Chicken.`,
								datePosted: stegaClean(postedDate),
								employmentType: stegaClean(job.employmentType) || 'FULL_TIME',
								hiringOrganization: {
									'@type': 'Organization',
									name: "Captain Jay's Fish & Chicken",
									sameAs: base || undefined,
								},
								jobLocation: {
									'@type': 'Place',
									address: {
										'@type': 'PostalAddress',
										addressLocality: 'Detroit',
										addressRegion: 'MI',
										addressCountry: 'US',
									},
								},
								directApply: true,
								url: src,
								...(job.payMin && {
									baseSalary: {
										'@type': 'MonetaryAmount',
										currency: 'USD',
										value: {
											'@type': 'QuantitativeValue',
											minValue: job.payMin,
											maxValue: job.payMax || job.payMin,
											unitText: stegaClean(job.payUnit) || 'HOUR',
										},
									},
								}),
							})),
						),
					}}
				/>
			)}

			<div className="section grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
				<div className="space-y-8 lg:sticky-below-header lg:[--offset:2rem]">
					<header className="space-y-4">
						{eyebrow && (
							<p data-reveal className="technical inline-flex items-center gap-2 text-sm text-(--accent)">
								<Spark className="size-4" />
								{stegaClean(eyebrow)}
							</p>
						)}
						<Headline as={props.isFirst ? 'h1' : 'h2'} text={title} data-reveal className="h1" style={{ '--i': 1 }} />
						{intro && (
							<p data-reveal className="text-lg opacity-85" style={{ '--i': 2 }}>
								{stegaClean(intro)}
							</p>
						)}
					</header>

					{!!perks?.length && (
						<ul className="space-y-3">
							{perks.map((perk, i) => (
								<li key={perk._key} data-reveal="left" style={{ '--i': i }} className="flex gap-3">
									<PiCheckCircleFill className="mt-0.5 size-6 shrink-0 text-(--accent)" aria-hidden />
									<span>
										<strong className="block">{stegaClean(perk.title)}</strong>
										{perk.text && <span className="opacity-80">{stegaClean(perk.text)}</span>}
									</span>
								</li>
							))}
						</ul>
					)}

					{!!jobs?.length && (
						<div className="space-y-3">
							<h2 className="h5">Open roles</h2>
							<ul className="grid gap-2">
								{jobs.map((job, i) => (
									<li
										key={job._key}
										data-reveal
										style={{ '--i': i }}
										className={cn(
											'flex items-center justify-between gap-4 rounded-2xl px-5 py-4',
											dark ? 'bg-white/8 ring-1 ring-white/15' : 'bg-white shadow-pop',
										)}
									>
										<span className="font-bold">{stegaClean(job.title)}</span>
										{job.pay && <span className="technical text-xs whitespace-nowrap text-(--accent)">{stegaClean(job.pay)}</span>}
									</li>
								))}
							</ul>
						</div>
					)}
				</div>

				{src && (
					<div data-reveal="zoom" className="overflow-hidden rounded-(--radius-card) bg-white text-ink shadow-2xl ring-1 ring-black/5">
						<div className="flex items-center gap-3 border-b border-stroke bg-cream px-5 py-3">
							<span aria-hidden className="flex gap-1.5">
								<span className="size-3 rounded-full bg-flame" />
								<span className="size-3 rounded-full bg-gold" />
								<span className="size-3 rounded-full bg-brand" />
							</span>
							<span className="flex min-w-0 flex-1 items-center gap-1.5 truncate rounded-full bg-white px-3 py-1 text-xs text-ink/60">
								<PiLockSimpleFill aria-hidden className="shrink-0" /> {host}
							</span>
							<a href={src} target="_blank" rel="noopener" className="text-ink/60 hover:text-brand" aria-label={stegaClean(buttonLabel) || 'Open in a new tab'}>
								<PiArrowSquareOutBold />
							</a>
						</div>
						<iframe
							src={src}
							title={stegaClean(frameTitle) || stegaClean(title)?.replace(/\*/g, '') || 'Form'}
							loading="lazy"
							className="block w-full bg-white"
							style={{ height: `min(${Number(stegaClean(height)) || 900}px, 85svh)` }}
							allow="clipboard-write"
							referrerPolicy="strict-origin-when-cross-origin"
						/>
						<p className="border-t border-stroke px-5 py-3 text-center text-sm text-ink/70">
							Form not loading?{' '}
							<a href={src} target="_blank" rel="noopener" className="link">
								{stegaClean(buttonLabel) || 'Open it in a new tab'}
							</a>
						</p>
					</div>
				)}
			</div>
		</Module>
	)
}
