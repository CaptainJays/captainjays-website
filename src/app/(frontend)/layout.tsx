import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { VisualEditing } from 'next-sanity/visual-editing'
import type { Metadata, Viewport } from 'next'
import { Instrument_Serif, Plus_Jakarta_Sans } from 'next/font/google'
import localFont from 'next/font/local'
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

// Brand type: Plus Jakarta Sans (SIL OFL), one family for the whole site.
// Display (short headlines): a fixed ExtraBold (wght 800) instance cut with fontTools from
// PlusJakartaSans[wght].ttf. Its declared weight range covers every weight the CSS asks for,
// so 400 and 800 headline rules both get the same face and nothing is faux-bolded.
const fontBrandDisplay = localFont({
	src: '../../fonts/jakarta-display.woff2',
	weight: '100 900',
	variable: '--font-brand-display',
	display: 'swap',
	fallback: ['Arial', 'sans-serif'],
})
// Everything else (body, nav, buttons, labels): the variable face, 200 to 800
const fontBrandSign = Plus_Jakarta_Sans({
	subsets: ['latin'],
	variable: '--font-brand-sign',
	display: 'swap',
})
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
	themeColor: '#12145c',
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
			className={`${fontBrandDisplay.variable} ${fontBrandSign.variable} ${fontInstrument.variable}`}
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
					{/* Vercel Web Analytics + Speed Insights (real-visitor Core Web Vitals); only report on Vercel */}
					<Analytics />
					<SpeedInsights />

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
