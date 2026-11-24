import { PortableText, stegaClean } from 'next-sanity'
import { FaApple, FaGooglePlay } from 'react-icons/fa6'
import { BRAND } from '@/lib/brand'
import {
	getDynamicFetchOptions,
	type DynamicFetchOptions,
} from '@/sanity/lib/live'
import { getSite } from '@/sanity/lib/queries'
import type { LinkList } from '@/sanity/types'
import Logo from '@/ui/logo'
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
		site?.appStoreUrl && { href: site.appStoreUrl, label: 'App Store', sub: 'Download on the', Icon: FaApple },
		site?.googlePlayUrl && { href: site.googlePlayUrl, label: 'Google Play', sub: 'Get it on', Icon: FaGooglePlay },
	].filter(Boolean) as { href: string; label: string; sub: string; Icon: typeof FaApple }[]

	const appButtons = apps.length > 0 && (
		<ul className="flex flex-wrap gap-3">
			{apps.map(({ href, label, sub, Icon }) => (
				<li key={label}>
					<a
						href={href}
						className="flex items-center gap-2.5 rounded-xl bg-navy-ink px-4 py-2 text-white ring-1 ring-white/20 transition-colors hover:bg-black"
					>
						<Icon className="size-6" aria-hidden />
						<span className="leading-none">
							<span className="block text-[0.65rem] opacity-75">{sub}</span>
							<span className="text-base font-bold whitespace-nowrap">{label}</span>
						</span>
					</a>
				</li>
			))}
		</ul>
	)

	return (
		<footer className="bg-navy on-dark text-white">
			{/* newsletter strip (or an order strip until an email provider is connected) */}
			<div className="bg-gold text-navy">
				<div className="section flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between md:py-12">
					{endpoint ? (
						<>
							<div className="space-y-1">
								<p className="h2">{newsletter?.heading || 'We send good emails'}</p>
								<p className="font-medium">{newsletter?.text || 'Deals, new stores and game-day specials.'}</p>
							</div>
							<form action={endpoint} method="POST" className="flex w-full max-w-md gap-2">
								<label className="grow">
									<span className="sr-only">Email address</span>
									<input
										className="input w-full border-navy/25"
										type="email"
										name="email"
										autoComplete="email"
										placeholder="you@email.com"
										required
									/>
								</label>
								<button type="submit" className="action-navy">
									Join
								</button>
							</form>
						</>
					) : (
						<>
							<div className="space-y-1">
								<p className="h2">Follow @captainjays</p>
								<p className="font-medium">New menu drops, store openings and deals.</p>
							</div>
							<SocialNavigation
								className="flex flex-wrap gap-2 [&_a]:grid [&_a]:size-12 [&_a]:place-items-center [&_a]:rounded-full [&_a]:bg-navy [&_a]:text-white [&_a]:transition-colors [&_a:hover]:bg-navy-ink [&_svg]:size-5"
								perspective={perspective}
								stega={stega}
							/>
						</>
					)}
				</div>
			</div>

			<div className="section space-y-12 py-14 md:py-20">
				<div className="grid gap-12 lg:grid-cols-[minmax(0,20rem)_1fr]">
					<div className="space-y-5">
						<Logo
							variant="light"
							className="h-16 [&_img]:h-full [&_img]:w-auto"
							perspective={perspective}
							stega={stega}
						/>
						<p className="h3 text-gold">{BRAND.slogan}</p>
						{site?.footer?.blurb && (
							<div className="prose text-sm text-white/80">
								<PortableText value={site.footer.blurb} />
							</div>
						)}
						{endpoint && (
						<SocialNavigation
								className="flex items-center gap-2 [&_a]:grid [&_a]:size-10 [&_a]:place-items-center [&_a]:rounded-full [&_a]:bg-white/10 [&_a]:transition-colors [&_a:hover]:bg-gold [&_a:hover]:text-navy [&_svg]:size-4.5"
								perspective={perspective}
								stega={stega}
							/>
						)}
					</div>

					<nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 xl:grid-cols-5">
						{site?.footer?.items?.map((item, i) =>
							item._type === 'link.list' ? (
								<div key={`${item._key}-${i}`} className="space-y-3">
									<p className="technical text-gold">
										{stegaClean((item as LinkList).link?.label)}
									</p>
									<ul className="space-y-2">
										{(item as LinkList).links?.map((link, j) => (
											<li key={j}>
												<SanityLink
													link={link as SanityLinkType}
													className="text-sm text-white/85 hover:text-white hover:underline"
												/>
											</li>
										))}
									</ul>
								</div>
							) : (
								<SanityLink
									key={`${item._key}-${i}`}
									link={item as SanityLinkType}
									className="text-sm font-bold hover:underline"
								/>
							),
						)}
						{apps.length > 0 && (
							<div className="space-y-3">
								<p className="technical text-gold">Get the app</p>
								{appButtons}
							</div>
						)}
					</nav>
				</div>

				<div className="flex flex-col gap-4 border-t border-white/15 pt-8 text-sm text-white/70 md:flex-row md:items-center md:justify-between">
					<div className="[&_a]:underline">
						{site?.copyright ? (
							<PortableText value={site.copyright} />
						) : (
							<p>
								© {new Date().getFullYear()} {BRAND.name}. All rights reserved.
							</p>
						)}
					</div>
					{site?.bottom?.items && (
						<ul className="flex flex-wrap gap-x-5 gap-y-2">
							{site.bottom.items.map((item, i) => (
								<li key={`${item._key}-${i}`}>
									<SanityLink
										link={item as SanityLinkType}
										className="text-current hover:text-white hover:underline"
									/>
								</li>
							))}
						</ul>
					)}
				</div>
			</div>
		</footer>
	)
}
