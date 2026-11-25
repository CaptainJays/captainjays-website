import { VisualEditing } from 'next-sanity/visual-editing'
import type { Metadata, Viewport } from 'next'
import {
	Bebas_Neue,
	Figtree,
	Hanken_Grotesk,
	Instrument_Serif,
	Inter,
	Wix_Madefor_Display,
} from 'next/font/google'
import { draftMode } from 'next/headers'
import { NuqsAdapter } from 'nuqs/adapters/next/app'
import { Suspense } from 'react'
import { preconnect } from 'react-dom'
import { dev, ROUTES } from '@/lib/env'
import { SanityLive } from '@/sanity/lib/live'
import Announcement, { DynamicAnnouncement } from '@/ui/announcement'
import DraftModeBanner from '@/ui/draft-mode-banner'
import Footer, { DynamicFooter } from '@/ui/footer'
import Header, { DynamicHeader } from '@/ui/header'
import { OrganizationSchema } from '@/ui/schema'
import '@/app.css'
import '@/styles/home.css'

const fontSans = Inter({
	subsets: ['latin'],
	variable: '--font-inter',
	display: 'swap',
})
const fontDisplay = Bebas_Neue({
	subsets: ['latin'],
	weight: '400',
	variable: '--font-bebas',
	display: 'swap',
})
// homepage + chrome type (CAVA-style stack, free equivalents)
const fontFigtree = Figtree({ subsets: ['latin'], weight: '800', variable: '--font-figtree', display: 'swap' })
const fontHanken = Hanken_Grotesk({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-hanken', display: 'swap' })
const fontWix = Wix_Madefor_Display({ subsets: ['latin'], weight: '400', variable: '--font-wix', display: 'swap' })
// serif only appears below the fold: don't compete with the hero for bandwidth
const fontInstrument = Instrument_Serif({ subsets: ['latin'], weight: '400', variable: '--font-instrument', display: 'swap', preload: false })

export const metadata: Metadata = {
	metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://captainjays.net'),
	title: {
		template: "%s | Captain Jay's Fish & Chicken",
		default: "Captain Jay's Fish & Chicken | Home of You Buy, We Fry®",
	},
	applicationName: "Captain Jay's",
}

export const viewport: Viewport = {
	themeColor: '#0b2545',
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
		<html
			lang="en"
			data-scroll-behavior="smooth"
			className={`${fontSans.variable} ${fontDisplay.variable} ${fontFigtree.variable} ${fontHanken.variable} ${fontWix.variable} ${fontInstrument.variable}`}
		>
			<NuqsAdapter>
				<body className="bg-background text-foreground font-sans antialiased">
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
						{children}
					</main>

					{showDrafts ? (
						<Suspense fallback={<div className="footer-fallback" />}>
							<DynamicFooter />
						</Suspense>
					) : (
						<Footer perspective="published" stega={false} />
					)}

					<SanityLive includeDrafts={showDrafts} />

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
