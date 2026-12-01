import { PortableText, stegaClean } from 'next-sanity'
import { BRAND } from '@/lib/brand'
import {
	getDynamicFetchOptions,
	type DynamicFetchOptions,
} from '@/sanity/lib/live'
import { getSite } from '@/sanity/lib/queries'
import type { LinkList } from '@/sanity/types'
import { AndroidIcon, AppleIcon } from '@/ui/home/icons'
import Wheel from '@/ui/home/wheel'
import SocialNavigation from '@/ui/social-navigation'
import SanityLink, { type SanityLinkType } from '../sanity-link'

export async function DynamicFooter() {
	const { perspective, stega } = await getDynamicFetchOptions()
	return <CachedFooter perspective={perspective} stega={stega} />
}

export default async function Footer(props: DynamicFetchOptions) {
	return <CachedFooter {...props} />
}

async function CachedFooter({ perspective, stega }: DynamicFetchOptions) {
	'use cache'
	const site = await getSite({ perspective, stega })
	const newsletter = site?.newsletter
	const endpoint = stegaClean(newsletter?.endpoint)

	const apps = [
		site?.appStoreUrl && { href: site.appStoreUrl, label: 'iOS', pre: 'Download on the', long: 'App Store', Icon: AppleIcon },
		site?.googlePlayUrl && { href: site.googlePlayUrl, label: 'Android', pre: 'Get it on', long: 'Google Play', Icon: AndroidIcon },
	].filter(Boolean) as { href: string; label: string; pre: string; long: string; Icon: typeof AppleIcon }[]

	return (
		<footer className="hp-footer">
			<div className="hp-wrap hp-footer__inner">
				{/* lead row: email signup once a provider is connected, the app until then */}
				<div className="hp-footer__lead">
					{endpoint ? (
						<>
							<div className="hp-footer__lead-text">
								<h2 className="hp-footer__lead-title">{newsletter?.heading || 'We send good emails'}</h2>
								<p>{newsletter?.text || 'New menu drops, store openings and deals.'}</p>
							</div>
							<form className="hp-footer__form" action={endpoint} method="POST">
								<label className="hp-field">
									<span className="hp-field__label">Email address</span>
									<input
										className="hp-field__control"
										type="email"
										name="email"
										placeholder="you@example.com"
										autoComplete="email"
										required
									/>
								</label>
								<button className="hp-btn hp-btn--navy hp-btn--lg" type="submit">
									Submit
								</button>
							</form>
						</>
					) : (
						<>
							<div className="hp-footer__lead-text">
								<h2 className="hp-footer__lead-title">Get the Captain Jay’s app</h2>
								<p>Order ahead, reorder your favorites in a tap, and catch app-only deals.</p>
							</div>
							{apps.length > 0 && (
								<div className="hp-footer__apps">
									{apps.map(({ href, pre, long, Icon }) => (
										<a key={long} href={href} target="_blank" rel="noopener">
											<Icon size={24} />
											<span className="hp-footer__app-text">
												<small>{pre}</small>
												{long}
											</span>
											<span className="sr-only">(opens in new tab)</span>
										</a>
									))}
								</div>
							)}
						</>
					)}
				</div>

				<hr className="hp-footer__rule" />

				<div className="hp-footer__columns">
					{site?.footer?.items?.map((item, i) =>
						item._type === 'link.list' ? (
							<nav key={`${item._key}-${i}`} className="hp-footer__col" aria-label={stegaClean((item as LinkList).link?.label) ?? undefined}>
								<h2 className="hp-footer__label">{stegaClean((item as LinkList).link?.label)}</h2>
								<ul>
									{(item as LinkList).links?.map((link, j) => (
										<li key={j}>
											<SanityLink link={link as SanityLinkType} />
										</li>
									))}
								</ul>
							</nav>
						) : null,
					)}

					{!!site?.bottom?.items?.length && (
						<nav className="hp-footer__col" aria-label="Legal">
							<h2 className="hp-footer__label">Legal</h2>
							<ul>
								{site.bottom.items.map((item, i) => (
									<li key={`${item._key}-${i}`}>
										<SanityLink link={item as SanityLinkType} />
									</li>
								))}
							</ul>
						</nav>
					)}

					<div className="hp-footer__col hp-footer__col--apps">
						{/* the lead row already pitches the app until an email provider takes its place */}
						{endpoint && apps.length > 0 && (
							<div>
								<h2 className="hp-footer__label">Download the app</h2>
								<ul>
									{apps.map(({ href, label, Icon }) => (
										<li key={label}>
											<a href={href} target="_blank" rel="noopener">
												<Icon />
												{label}
												<span className="sr-only">(opens in new tab)</span>
											</a>
										</li>
									))}
								</ul>
							</div>
						)}
						<div className="hp-footer__social">
							<h2 className="hp-footer__label">Social</h2>
							<SocialNavigation aria-label="Social" perspective={perspective} stega={stega} />
						</div>
					</div>
				</div>

				<div className="hp-footer__copyright">
					{site?.copyright ? (
						<PortableText value={site.copyright} />
					) : (
						<p>
							© {new Date().getFullYear()} {BRAND.name}. All rights reserved.
						</p>
					)}
				</div>
			</div>

			<div className="hp-footer__graphic" aria-hidden="true">
				{/* decorative: drawn from CSS content so it isn't read or contrast-checked as text */}
				<div className="hp-footer__wordmark">
					<span data-word="Captain" />
					<span data-word="Jay’s" />
				</div>
				<Wheel className="hp-footer__wheel" />
			</div>
		</footer>
	)
}
