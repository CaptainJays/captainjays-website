import { stegaClean } from 'next-sanity'
import { Module } from '@/modules'
import { getSite } from '@/sanity/lib/queries'
import type { Cta } from '@/sanity/types'
import { AndroidIcon, AppleIcon } from '@/ui/home/icons'
import Img from '@/ui/img'
import SanityLink, { type SanityLinkType } from '@/ui/sanity-link'

/**
 * Rewards: the one blue band mid-page. The phone breaks out of the top edge;
 * store buttons come from Site settings (same links as the footer).
 */
export default async function ({
	bigImage,
	heading,
	text,
	ctas,
	qr,
	qrLabel,
	...props
}: {
	bigImage?: any
	qr?: any
	qrLabel?: string
	heading?: string
	text?: string
	ctas?: Cta[]
	_key?: string
	_type?: string
}) {
	// store links are plain settings, so the published copy is enough (no Visual Editing needed)
	const site = await getSite({ perspective: 'published', stega: false }).catch(() => null)
	const apps = [
		site?.appStoreUrl && { href: stegaClean(site.appStoreUrl), pre: 'Download on the', name: 'App Store', Icon: AppleIcon },
		site?.googlePlayUrl && { href: stegaClean(site.googlePlayUrl), pre: 'Get it on', name: 'Google Play', Icon: AndroidIcon },
	].filter(Boolean) as { href: string; pre: string; name: string; Icon: typeof AppleIcon }[]

	return (
		<Module className="hp-rewards" {...props}>
			<div className="hp-wrap hp-rewards__inner">
				<div className="hp-rewards__phone">
					<Img
						image={bigImage}
						width={640}
						sizes="(max-width: 767px) 230px, 360px"
						alt={stegaClean(bigImage?.alt) ?? ''}
						loading="lazy"
						placeholder="empty"
					/>
				</div>
				<div className="hp-rewards__copy">
					<h2 className="hp-h2">{heading}</h2>
					{text && <p className="hp-lead">{text}</p>}
					<div className="hp-rewards__get">
						{qr?.asset && (
							<div className="hp-rewards__qr">
								<Img image={qr} width={280} sizes="140px" alt={stegaClean(qr.alt) || 'QR code for the Captain Jay’s app'} loading="lazy" placeholder="empty" />
							</div>
						)}
						<div>
							{qr?.asset && <p className="hp-rewards__scan">{qrLabel || 'Scan this QR code to get the app'}</p>}
					{apps.length > 0 && (
						<div className="hp-rewards__apps">
							{apps.map(({ href, pre, name, Icon }) => (
								<a key={name} href={href} target="_blank" rel="noopener" className="hp-app-btn">
									<Icon size={26} aria-hidden="true" />
									<span>
										<small>{pre}</small>
										{name}
									</span>
									<span className="sr-only">(opens in new tab)</span>
								</a>
							))}
						</div>
					)}
						</div>
					</div>
					{ctas?.map((cta, i) => (
						<SanityLink key={i} link={cta.link as SanityLinkType} className="hp-rewards__link" />
					))}
				</div>
			</div>
		</Module>
	)
}
