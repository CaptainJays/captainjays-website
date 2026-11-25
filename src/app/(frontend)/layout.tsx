import { VisualEditing } from 'next-sanity/visual-editing'
import type { Metadata, Viewport } from 'next'
import { Anton, DM_Sans } from 'next/font/google'
import { draftMode } from 'next/headers'
import { NuqsAdapter } from 'nuqs/adapters/next/app'
import { Suspense } from 'react'
import { preconnect } from 'react-dom'
import { BRAND } from '@/content/site'
import { dev, ROUTES } from '@/lib/env'
import { cn } from '@/lib/utils'
import OrganizationSchema from '@/ui/seo/organization-schema'
import MobileOrderBar from '@/ui/mobile-order-bar'
import RevealObserver from '@/ui/motion/reveal-observer'
import { sanityEnabled } from '@/sanity/env'
import { SanityLive } from '@/sanity/lib/live'
import Announcement, { DynamicAnnouncement } from '@/ui/announcement'
import DraftModeBanner from '@/ui/draft-mode-banner'
import Footer, { DynamicFooter } from '@/ui/footer'
import Header, { DynamicHeader } from '@/ui/header'
import '@/app.css'

const fontHeading = Anton({ subsets: ['latin'], weight: '400', variable: '--font-heading', display: 'swap' })
const fontBody = DM_Sans({ subsets: ['latin'], variable: '--font-body', display: 'swap' })

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'

export const metadata: Metadata = {
	metadataBase: new URL(baseUrl),
	title: { default: BRAND.name, template: `%s` },
	description: BRAND.description,
	applicationName: BRAND.shortName,
	openGraph: { siteName: BRAND.name, locale: 'en_US', type: 'website' },
	twitter: { card: 'summary_large_image' },
	formatDetection: { telephone: true, address: true },
	category: 'restaurant',
}

export const viewport: Viewport = {
	themeColor: '#1e22aa',
	width: 'device-width',
	initialScale: 1,
	viewportFit: 'cover',
}

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	preconnect('https://cdn.sanity.io')

	const { isEnabled: isDraftMode } = await draftMode()
	const showDrafts = isDraftMode || dev

	return (
		<html lang="en" data-scroll-behavior="smooth" className={cn(fontHeading.variable, fontBody.variable)}>
			<head>
				<RevealObserver />
			</head>
			<NuqsAdapter>
				<body className="bg-background text-foreground font-sans antialiased max-md:pb-[calc(4.5rem+env(safe-area-inset-bottom))]">
					<div className="scroll-progress" aria-hidden />
					<OrganizationSchema />
					<a href="#main-content" className="skip-link">
						Skip to main content
					</a>
					<a href={`/${ROUTES.a11y}`} className="skip-link">
						Accessibility statement
					</a>

					{showDrafts ? (
						<Suspense>
							<DynamicAnnouncement />
						</Suspense>
					) : (
						<Announcement perspective="published" stega={false} />
					)}

					{showDrafts ? (
						<Suspense fallback={<div className="header-fallback" />}>
							<DynamicHeader />
						</Suspense>
					) : (
						<Header perspective="published" stega={false} />
					)}

					<main id="main-content" tabIndex={-1}>
						<div className="page-enter">{children}</div>
					</main>

					{showDrafts ? (
						<Suspense fallback={<div className="footer-fallback" />}>
							<DynamicFooter />
						</Suspense>
					) : (
						<Footer perspective="published" stega={false} />
					)}

					<MobileOrderBar />
					{sanityEnabled && <SanityLive includeDrafts={showDrafts} />}

					{isDraftMode && (
						<>
							<VisualEditing />
							<DraftModeBanner />
						</>
					)}
				</body>
			</NuqsAdapter>
		</html>
	)
}
