import { stegaClean } from 'next-sanity'
import { BRAND, orderHref } from '@/lib/brand'
import { Module } from '@/modules'
import HelmBadge from '@/ui/home/helm-badge'
import Img from '@/ui/img'
import Tabs from './tabs'

const BADGES: Record<string, string> = {
	new: 'New!',
	'best-seller': 'Best seller',
	spicy: 'Bring the heat',
	limited: 'Limited time',
}

type Item = {
	_id: string
	title?: string
	description?: string
	badge?: string
	image?: any
}

export default function ({
	tabs,
	orderUrl,
	...props
}: {
	tabs?: { _key: string; title?: string; items?: Item[] }[]
	orderUrl?: string
	_key?: string
	_type?: string
}) {
	if (!tabs?.length) return null
	const order = orderHref(stegaClean(orderUrl) || BRAND.orderUrl)!

	return (
		<Module className="hp-tabs" {...props}>
			<div className="hp-wrap">
				<h2 className="hp-tabs__title">What Detroit loves</h2>
				<Tabs
					id={props._key ?? 'menu'}
					labels={tabs.map((t) => stegaClean(t.title) ?? '')}
					panels={tabs.map((tab) => (
						<ul className="hp-cards" key={tab._key}>
							{tab.items?.filter(Boolean).map((item) => {
								const badge = BADGES[stegaClean(item.badge) ?? '']
								return (
									<li className="hp-card" key={item._id}>
										<div className="hp-card__media">
											<Img
												image={item.image}
												width={640}
												sizes="(max-width: 767px) 85vw, 33vw"
												alt={stegaClean(item.image?.alt) || stegaClean(item.title) || ''}
											/>
											{badge && <HelmBadge label={badge} />}
										</div>
										<div className="hp-card__body">
											<h3 className="hp-card__title">{item.title}</h3>
											{item.description && <p className="hp-card__desc">{item.description}</p>}
										</div>
										<a className="hp-btn hp-btn--secondary hp-btn--lg" href={order}>
											Order now<span className="sr-only">: {stegaClean(item.title)}</span>
										</a>
									</li>
								)
							})}
						</ul>
					))}
				/>
			</div>
		</Module>
	)
}
