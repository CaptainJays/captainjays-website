import { PortableText, stegaClean } from 'next-sanity'
import { cn } from '@/lib/utils'
import { Module } from '@/modules'
import type { Cta } from '@/sanity/types'
import CTAList from '@/ui/cta-list'
import Img from '@/ui/img'

const TONES = {
	cream: { band: 'bg-transparent text-navy', step: 'bg-seafoam text-navy', chip: 'bg-seafoam-deep text-white' },
	seafoam: { band: 'bg-seafoam text-navy', step: 'bg-navy text-white', chip: 'bg-navy text-white' },
	blue: { band: 'bg-blue text-white on-dark', step: 'bg-gold text-navy', chip: 'bg-white text-blue' },
	navy: { band: 'bg-navy text-white on-dark', step: 'bg-gold text-navy', chip: 'bg-gold text-navy' },
	gold: { band: 'bg-gold text-navy', step: 'bg-navy text-white', chip: 'bg-navy text-white' },
	white: { band: 'bg-transparent text-navy', step: 'bg-blue text-white', chip: 'bg-blue text-white' },
} as const

export default function ({
	heading,
	content,
	badges,
	steps,
	ctas,
	image,
	imageFit = 'cover',
	imageOnLeft,
	tone = 'cream',
	...props
}: {
	heading?: string
	content?: any
	badges?: string[]
	steps?: { _key: string; title?: string; text?: string }[]
	ctas?: Cta[]
	image?: any
	imageFit?: 'cover' | 'contain'
	imageOnLeft?: boolean
	tone?: keyof typeof TONES
	_key?: string
	_type?: string
}) {
	const t = TONES[stegaClean(tone)] ?? TONES.cream
	const contain = stegaClean(imageFit) === 'contain'

	return (
		<Module className={cn('overflow-hidden', t.band)} {...props}>
			<div className="grid md:grid-cols-2">
				<div
					className={cn(
						'relative min-h-72 md:min-h-[38rem]',
						imageOnLeft ? 'md:order-first' : 'md:order-last',
						contain && 'grid place-items-center px-6 pb-14 max-md:order-last md:p-12',
					)}
				>
					{image?.asset &&
						(contain ? (
							<Img
								image={image}
								height={1100}
								sizes="(min-width: 768px) 30vw, 70vw"
								alt={stegaClean(image.alt) ?? ''}
								className="h-auto max-h-[24rem] w-auto max-w-full rounded-3xl shadow-[0_30px_60px_-30px_rgb(0_0_0/0.6)] md:max-h-[34rem]"
							/>
						) : (
							<Img
								image={image}
								width={1400}
								sizes="(min-width: 768px) 50vw, 100vw"
								alt={stegaClean(image.alt) ?? ''}
								className="absolute inset-0 size-full object-cover"
							/>
						))}
				</div>

				<div
					className={cn(
						'flex flex-col justify-center gap-6 px-4 py-14 md:py-20',
						// outer edge sits on the section grid (max-w-7xl + px-8); inner edge keeps a gutter from the photo
						imageOnLeft
							? 'md:pr-[max(2rem,calc((100vw_-_80rem)/2_+_2rem))] md:pl-12 lg:pl-20'
							: 'md:pl-[max(2rem,calc((100vw_-_80rem)/2_+_2rem))] md:pr-12 lg:pr-20',
					)}
				>
					{heading && <h2 className="h1 max-w-[14ch]">{heading}</h2>}

					{content && (
						<div className="prose max-w-[52ch] text-lg leading-relaxed [&_a]:text-current">
							<PortableText value={content} />
						</div>
					)}

					{!!steps?.length && (
						<ol className="grid gap-4 sm:grid-cols-3">
							{steps.map((step, i) => (
								<li key={step._key} className="space-y-2">
									<span
										className={cn(
											'font-display grid size-11 place-items-center rounded-full text-2xl',
											t.step,
										)}
										aria-hidden
									>
										{i + 1}
									</span>
									<p className="h4">{step.title}</p>
									{step.text && <p className="text-sm leading-relaxed">{step.text}</p>}
								</li>
							))}
						</ol>
					)}

					{!!badges?.length && (
						<ul className="flex flex-wrap gap-2">
							{badges.map((badge) => (
								<li
									key={badge}
									className={cn(
										'rounded-full px-3 py-1 text-xs font-extrabold tracking-[0.1em] uppercase',
										t.chip,
									)}
								>
									{badge}
								</li>
							))}
						</ul>
					)}

					<CTAList ctas={ctas} className="gap-3 pt-2 max-sm:*:flex-1" />
				</div>
			</div>
		</Module>
	)
}
