import { PortableText } from 'next-sanity'
import {
	getDynamicFetchOptions,
	type DynamicFetchOptions,
} from '@/sanity/lib/live'
import { getSite } from '@/sanity/lib/queries'
import type { Cta } from '@/sanity/types'
import SanityLink, { type SanityLinkType } from '@/ui/sanity-link'
import BannerShell from './banner-shell'

export async function DynamicAnnouncement() {
	const { perspective, stega } = await getDynamicFetchOptions()
	return <CachedAnnouncement perspective={perspective} stega={stega} />
}

export default async function Announcement(props: DynamicFetchOptions) {
	return <CachedAnnouncement {...props} />
}

async function CachedAnnouncement({ perspective, stega }: DynamicFetchOptions) {
	'use cache'
	const site = await getSite({ perspective, stega })
	const announcement = site?.announcement

	if (!announcement) return null

	const cta = (announcement.ctas as (Cta & { _key: string })[] | undefined)?.[0]

	return (
		<BannerShell id={announcement._id}>
			<div className="hp-banner__content">
				{announcement.content && (
					<div className="hp-banner__headline">
						<PortableText value={announcement.content} />
					</div>
				)}
				{cta?.link && (
					<span className="hp-banner__cta">
						<SanityLink link={cta.link as SanityLinkType} />
					</span>
				)}
			</div>
		</BannerShell>
	)
}
