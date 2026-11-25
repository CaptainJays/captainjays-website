import { Fragment } from 'react'
import { stegaClean } from 'next-sanity'
import { Module } from '@/modules'
import type { Cta } from '@/sanity/types'
import { Squiggle } from '@/ui/home/icons'
import Img from '@/ui/img'
import SanityLink, { type SanityLinkType } from '@/ui/sanity-link'
import Accordion from './accordion'

type Item = { _key: string; title?: string; text?: string; ctas?: Cta[]; image?: any }

export default function ({
	heading,
	items,
	...props
}: {
	heading?: string
	items?: Item[]
	_key?: string
	_type?: string
}) {
	if (!items?.length) return null
	const id = `build-${props._key}`

	return (
		<Module className="hp-build" aria-labelledby={`${id}-title`} {...props}>
			<div className="hp-wrap">
				<div className="hp-build__head">
					<h2 className="hp-build__title" id={`${id}-title`}>
						{heading}
					</h2>
					<Squiggle className="hp-build__squiggle" />
				</div>
				<Accordion
					id={id}
					titles={items.map((it) => stegaClean(it.title) ?? '')}
					bodies={items.map((it) => (
						<Fragment key={it._key}>
							{it.text && <p className="hp-acc__desc">{it.text}</p>}
							{it.ctas?.[0]?.link && (
								<div>
									<SanityLink link={it.ctas[0].link as SanityLinkType} className="hp-btn hp-btn--primary hp-btn--lg" />
								</div>
							)}
							<div className="hp-acc__image">
								<Img image={it.image} width={700} sizes="90vw" alt="" loading="lazy" />
							</div>
						</Fragment>
					))}
					images={items.map((it) => (
						<Img
							key={it._key}
							image={it.image}
							width={1100}
							sizes="(max-width: 1440px) 50vw, 700px"
							alt={stegaClean(it.image?.alt) ?? ''}
							loading="lazy"
						/>
					))}
				/>
			</div>
		</Module>
	)
}
