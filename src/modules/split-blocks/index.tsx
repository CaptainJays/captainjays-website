import { stegaClean } from 'next-sanity'
import { Module } from '@/modules'
import type { Cta } from '@/sanity/types'
import Img from '@/ui/img'
import SanityLink, { type SanityLinkType } from '@/ui/sanity-link'

type Block = { _key: string; image?: any; heading?: string; text?: string; ctas?: Cta[] }

export default function ({
	blocks,
	...props
}: {
	blocks?: Block[]
	_key?: string
	_type?: string
}) {
	if (!blocks?.length) return null

	return (
		<Module className="hp-splits" {...props}>
			{blocks.map((block) => {
				const cta = block.ctas?.[0]
				return (
					<article key={block._key} className="hp-split">
						<div className="hp-split__media">
							<Img
								image={block.image}
								width={960}
								sizes="(max-width: 767px) 100vw, 480px"
								alt={stegaClean(block.image?.alt) ?? ''}
								loading="lazy"
							/>
						</div>
						<div className="hp-split__copy">
							<h2 className="hp-split__title">{block.heading}</h2>
							{block.text && <p className="hp-split__text">{block.text}</p>}
							{cta?.link && (
								<SanityLink
									link={cta.link as SanityLinkType}
									className="hp-btn hp-btn--caps hp-btn--secondary"
								/>
							)}
						</div>
					</article>
				)
			})}
		</Module>
	)
}
