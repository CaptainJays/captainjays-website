import { stegaClean } from 'next-sanity'
import { Module } from '@/modules'
import type { Cta } from '@/sanity/types'
import { Helm } from '@/app/(frontend)/rewards/art'
import Img from '@/ui/img'
import SanityLink, { type SanityLinkType } from '@/ui/sanity-link'

type V = React.CSSProperties & Record<`--${string}`, string | number>

/**
 * Split page hero in the Rewards page's voice: a huge headline on cream that rises in
 * word by word, and the photo framed on a slowly drifting wordmark pattern.
 * Used by the Catering page.
 */
export default function ({
	heading,
	text,
	ctas,
	image,
	...props
}: {
	heading?: string
	text?: string
	ctas?: Cta[]
	image?: any
	_key?: string
	_type?: string
}) {
	const words = (stegaClean(heading) ?? '').split(/\s+/).filter(Boolean)
	const motto = `${words.at(-1) ?? 'Captain Jay’s'} · Captain Jay’s · `

	return (
		<Module className="hp-chero" {...props}>
			<div className="hp-chero__copy">
				<h1 className="hp-chero__title" aria-label={stegaClean(heading)}>
					{words.map((w, i) => (
						<span key={i} className="hp-chero__line" aria-hidden="true">
							<span style={{ '--i': i } as V}>{w}</span>
						</span>
					))}
				</h1>
				{text && (
					<p className="hp-chero__text" style={{ '--i': words.length } as V}>
						{text}
					</p>
				)}
				{!!ctas?.length && (
					<div className="hp-chero__ctas" style={{ '--i': words.length + 1 } as V}>
						{ctas.map((cta, i) => (
							<SanityLink
								key={i}
								link={cta.link as SanityLinkType}
								className={`hp-btn hp-btn--lg ${i === 0 ? 'hp-btn--primary' : 'hp-btn--secondary'}`}
							/>
						))}
					</div>
				)}
			</div>

			<div className="hp-chero__art">
				<div className="hp-chero__pattern" aria-hidden="true">
					{[0, 1, 2, 3, 4].map((r) => (
						<div key={r} className="hp-chero__row">
							<span>{motto.repeat(4)}</span>
							<span>{motto.repeat(4)}</span>
						</div>
					))}
				</div>

				<div className="hp-chero__photo">
					<Img
						image={image}
						width={1800}
						sizes="(min-width: 1024px) 56vw, 100vw"
						alt={stegaClean(image?.alt) ?? ''}
						loading="eager"
					/>
				</div>

				<div className="hp-chero__badge" aria-hidden="true">
					<svg viewBox="0 0 200 200" className="hp-chero__ring">
						<defs>
							<path id="hp-chero-ring" d="M100 100 m-74 0 a74 74 0 1 1 148 0 a74 74 0 1 1 -148 0" />
						</defs>
						<text>
							<textPath href="#hp-chero-ring">Wings · Fish · Shrimp · Tenders · Sides ·</textPath>
						</text>
					</svg>
					{/* the full ship's wheel (the logo's half helm read as cut off inside a round badge) */}
					<Helm className="hp-chero__wheel" fill="#1e22aa" outline={null} hub="#ffb81c" />
				</div>
			</div>
		</Module>
	)
}
