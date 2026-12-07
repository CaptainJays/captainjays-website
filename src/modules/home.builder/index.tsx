import { stegaClean } from 'next-sanity'
import { Module } from '@/modules'
import type { Cta } from '@/sanity/types'
import Img from '@/ui/img'
import SanityLink, { type SanityLinkType } from '@/ui/sanity-link'

type Step = { _key: string; title?: string; text?: string; image?: any }

/**
 * You Buy, We Fry: three open choices side by side, an "or" on each divider.
 * Step photos are cut-outs (transparent PNG) so the food sits on the page.
 */
export default function ({
	heading,
	text,
	ctas,
	note,
	items,
	...props
}: {
	heading?: string
	text?: string
	ctas?: Cta[]
	note?: string
	items?: Step[]
	_key?: string
	_type?: string
}) {
	if (!items?.length) return null
	const id = `ybwf-${props._key}`
	const cta = ctas?.[0]

	return (
		<Module className="hp-ybwf" aria-labelledby={`${id}-title`} {...props}>
			<div className="hp-wrap">
				<div className="hp-ybwf__head">
					<div className="hp-ybwf__intro">
						<h2 className="hp-h2" id={`${id}-title`}>
							{heading}
						</h2>
						{text && <p className="hp-lead">{text}</p>}
					</div>
					{cta?.link && (
						<div className="hp-ybwf__action">
							<SanityLink link={cta.link as SanityLinkType} className="hp-btn hp-btn--primary hp-btn--lg" />
							{note && <p className="hp-ybwf__note">{note}</p>}
						</div>
					)}
				</div>

				<ol className="hp-ybwf__steps" role="list">
					{items.map((step, i) => (
						<li key={step._key} className="hp-ybwf__step">
							{i > 0 && <span className="hp-ybwf__or">or</span>}
							<div className="hp-ybwf__media">
								<Img
									image={step.image}
									width={760}
									sizes="(max-width: 767px) 86vw, 420px"
									alt={stegaClean(step.image?.alt) ?? ''}
									loading="lazy"
									placeholder="empty"
								/>
							</div>
							<h3 className="hp-ybwf__title">
								<span className="hp-ybwf__num" aria-hidden="true">
									{i + 1}
								</span>
								<span>{step.title}</span>
							</h3>
							{step.text && <p className="hp-ybwf__text">{step.text}</p>}
						</li>
					))}
				</ol>
			</div>
		</Module>
	)
}
