import type { Metadata } from 'next'
import Link from 'next/link'
import { preload } from 'react-dom'
import { VscChevronDown } from 'react-icons/vsc'
import { BRAND } from '@/lib/brand'
import { cn } from '@/lib/utils'
import { FAQS, IMG, PERKS, STEPS, TIERS } from './data'
import RewardsMotion from './motion'
import RewardPicker from './reward-picker'
import css from './rewards.module.css'

export const metadata: Metadata = {
	title: 'Rewards — Earn Points, Eat Free',
	description:
		'Join Captain Jay’s Rewards for free. Earn points on every order of fish, chicken and shrimp and turn them into free wings, combos and dinners.',
	alternates: { canonical: '/rewards' },
}

const ROOT_ID = 'rewards'
const JOIN_HREF = BRAND.orderUrl
const ORDER_HREF = '/locations'

const TICKER = ['Earn points', 'Free food', 'Birthday treat', 'Double points days', 'You buy, we fry®']

export default function RewardsPage() {
	preload(`${IMG}/hero.webp`, { as: 'image', fetchPriority: 'high' })

	return (
		<div id={ROOT_ID} className={css.root}>
			<RewardsMotion rootId={ROOT_ID} />

			{/* ───── hero ───── */}
			<section className={cn(css.hero, 'relative isolate overflow-hidden text-white')}>
				<div aria-hidden className={css.heroGlow} />
				<p aria-hidden className={css.heroGhost}>
					Rewards
				</p>

				<div className="section relative grid items-center gap-12 pt-28 pb-20 md:pt-36 lg:grid-cols-[1.05fr_1fr] lg:pb-28">
					<div>
						<p className={cn(css.badge, css.rise)} style={{ '--i': 0 } as React.CSSProperties}>
							<span className={css.badgeDot} /> Captain Jay’s Rewards
						</p>
						<h1 className="h0 mt-6">
							{['Eat.', 'Earn.', 'Eat free.'].map((w, i) => (
								<span key={w} className="block overflow-hidden pb-[0.04em]">
									<span
										className={cn(css.word, i === 2 && 'text-[var(--lions-blue)]')}
										style={{ '--i': i + 1 } as React.CSSProperties}
									>
										{w}
									</span>
								</span>
							))}
						</h1>
						<p className={cn('lede mt-6 text-white/75', css.rise)} style={{ '--i': 4 } as React.CSSProperties}>
							Every order of fish, chicken and shrimp earns points toward free food. It’s free to join, and your first
							reward is closer than you think.
						</p>
						<div className={cn('mt-9 flex flex-wrap gap-3', css.rise)} style={{ '--i': 5 } as React.CSSProperties}>
							<a href={JOIN_HREF} className={css.btnBlue}>
								Join now
							</a>
							<Link href={ORDER_HREF} className={css.btnGhost}>
								Order now
							</Link>
						</div>
						<dl className={cn('mt-12 flex gap-10', css.rise)} style={{ '--i': 6 } as React.CSSProperties}>
							{[
								['10', 'points per $1'],
								['32', 'stores'],
								['$0', 'to join'],
							].map(([v, l]) => (
								<div key={l}>
									<dt className="sr-only">{l}</dt>
									<dd className="font-display text-5xl leading-none text-white">{v}</dd>
									<dd className="technical mt-1 text-[var(--lions-silver)]">{l}</dd>
								</div>
							))}
						</dl>
					</div>

					<div className="relative mx-auto mt-14 w-full max-w-xl lg:mt-0">
						<div className={css.heroCard}>
							<img
								src={`${IMG}/hero.webp`}
								alt="A Captain Jay's family box loaded with fried chicken, fish, shrimp and fries"
								width={1400}
								height={1120}
								fetchPriority="high"
								className="h-full w-full object-cover"
							/>
							<div className={css.heroCardShine} />
						</div>

						<div className={css.pointsChip}>
							<span className="technical text-[var(--lions-silver)]">You earned</span>
							<span className="font-display text-4xl leading-none text-white">+120 pts</span>
						</div>

						{[
							{ src: 'wing', cls: css.floatA, speed: 0.22 },
							{ src: 'shrimp', cls: css.floatB, speed: -0.18 },
							{ src: 'fries', cls: css.floatC, speed: 0.3 },
							{ src: 'wedge', cls: css.floatD, speed: -0.26 },
						].map((f) => (
							<span key={f.src} data-parallax={f.speed} className={cn(css.floater, f.cls)} aria-hidden>
								<img src={`${IMG}/${f.src}.webp`} alt="" width={520} height={520} />
							</span>
						))}
					</div>
				</div>
			</section>

			{/* ───── ticker ───── */}
			<div className={css.ticker} aria-hidden>
				<div className={css.tickerTrack}>
					{[0, 1].map((k) => (
						<span key={k} className="flex shrink-0 items-center">
							{[...TICKER, ...TICKER].map((t, i) => (
								<span key={i} className="flex items-center">
									<span className="font-display px-6 text-4xl md:text-5xl">{t}</span>
									<span className={css.tickerStar}>★</span>
								</span>
							))}
						</span>
					))}
				</div>
			</div>

			{/* ───── how it works ───── */}
			<section className="bg-white text-black">
				<div className="section">
					<div className="flex flex-wrap items-end justify-between gap-6">
						<div data-reveal>
							<p className="technical text-[var(--lions-blue)]">How it works</p>
							<h2 className="h1 mt-3 max-w-[14ch]">Three steps to free fish & chicken</h2>
						</div>
						<a href={JOIN_HREF} className={css.btnBlack} data-reveal>
							Start earning
						</a>
					</div>

					<div className={cn(css.steps, 'mt-14 grid gap-5 md:grid-cols-3')}>
												{STEPS.map((s, i) => (
							<article
								key={s.n}
								data-reveal
								style={{ '--d': `${i * 120}ms` } as React.CSSProperties}
								className={css.step}
							>
								<span className={css.stepNum}>{s.n}</span>
								<h3 className="h3 mt-8">{s.title}</h3>
								<p className="mt-3 text-black/65">{s.body}</p>
							</article>
						))}
					</div>
				</div>
			</section>

			{/* ───── rewards exchange ───── */}
			<section className={cn(css.exchange, 'relative overflow-hidden text-white')}>
				<div aria-hidden className={css.exchangeGlow} />
				<div className="section relative">
					<div data-reveal className="mb-12 max-w-2xl md:mb-16">
						<p className="technical text-[var(--lions-blue)]">Rewards exchange</p>
						<h2 className="h1 mt-3">Turn points into the good stuff</h2>
						<p className="lede mt-4 text-white/70">
							Pick a reward and see how many points it takes. Redeem online or at the counter.
						</p>
					</div>
					<div data-reveal>
						<RewardPicker tiers={TIERS} />
					</div>
				</div>
			</section>

			{/* ───── extras ───── */}
			<section className={css.extras}>
				<div className="section">
					<div data-reveal className="max-w-2xl">
						<p className="technical text-[var(--lions-blue)]">Member extras</p>
						<h2 className="h1 mt-3 text-black">More than points</h2>
					</div>
					<div className="mt-12 grid gap-6 md:grid-cols-3">
						{PERKS.map((p, i) => (
							<article
								key={p.title}
								data-reveal
								style={{ '--d': `${i * 120}ms` } as React.CSSProperties}
								className={css.perk}
							>
								<div className="overflow-hidden">
									<img
										src={p.image}
										alt=""
										width={1400}
										height={1120}
										loading="lazy"
										decoding="async"
										className={css.perkImg}
									/>
								</div>
								<div className="p-6 md:p-7">
									<h3 className="h3 text-black">{p.title}</h3>
									<p className="mt-2 text-black/65">{p.body}</p>
								</div>
							</article>
						))}
					</div>
				</div>
			</section>

			{/* ───── story / scale-up photo ───── */}
			<section data-progress className={cn(css.story, 'relative overflow-hidden bg-black text-white')}>
				<div className={css.storyMedia}>
					<img
						src={`${IMG}/storefront.webp`}
						alt="A Captain Jay's store lit up at night"
						width={1400}
						height={1000}
						loading="lazy"
						decoding="async"
						className="h-full w-full object-cover"
					/>
				</div>
				<div className="section relative flex min-h-[80vh] flex-col justify-end">
					<p data-reveal className="technical text-[var(--lions-silver)]">
						Detroit since {BRAND.founded}
					</p>
					<h2 data-reveal className="h0 mt-4 max-w-[12ch]">
						From our family to <span className="text-[var(--lions-blue)]">yours</span>
					</h2>
					<p data-reveal className="lede mt-5 text-white/80">
						Rewards is our thank-you to the Detroit regulars who made Captain Jay’s what it is.
					</p>
				</div>
			</section>

			{/* ───── join band ───── */}
			<section className={cn(css.join, 'relative overflow-hidden text-white')}>
				{['drumstick', 'fillet', 'lemon'].map((s, i) => (
					<span
						key={s}
						aria-hidden
						data-parallax={[0.08, -0.06, 0.1][i]}
						className={cn(css.joinFloater, [css.joinA, css.joinB, css.joinC][i])}
					>
						<img src={`${IMG}/${s}.webp`} alt="" width={520} height={520} loading="lazy" />
					</span>
				))}
				<div className="section relative text-center">
					<h2 data-reveal className="h0 mx-auto max-w-[13ch]">
						Free food is a few orders away
					</h2>
					<div data-reveal className="mt-10 flex flex-wrap justify-center gap-3">
						<a href={JOIN_HREF} className={css.btnWhite}>
							Join now, it’s free
						</a>
						<Link href={ORDER_HREF} className={css.btnGhost}>
							Find a store
						</Link>
					</div>
				</div>
			</section>

			{/* ───── faq ───── */}
			<section className="bg-white text-black">
				<div className="section grid gap-10 lg:grid-cols-[1fr_1.6fr]">
					<div data-reveal>
						<p className="technical text-[var(--lions-blue)]">Questions</p>
						<h2 className="h1 mt-3">Rewards FAQ</h2>
						<p className="mt-4 text-black/65">
							Still stuck? Call us at{' '}
							<a className="font-bold text-[var(--lions-blue)] underline" href="tel:+13132814006">
								{BRAND.phone}
							</a>{' '}
							or email{' '}
							<a className="font-bold text-[var(--lions-blue)] underline" href={`mailto:${BRAND.email}`}>
								{BRAND.email}
							</a>
							.
						</p>
					</div>
					<div data-reveal className="divide-y divide-black/10 border-y border-black/10">
						{FAQS.map((f) => (
							<details key={f.q} name="rewards-faq" className="accordion group">
								<summary className="cursor-pointer list-none py-6 text-lg font-bold md:text-xl [&::-webkit-details-marker]:hidden">
									{f.q}
									<span className={css.faqIcon}>
										<VscChevronDown aria-hidden />
									</span>
								</summary>
								<p className="max-w-2xl pb-6 text-black/70">{f.a}</p>
							</details>
						))}
					</div>
				</div>
				<p className="section pt-0 text-xs text-black/45 md:pt-0">
					Captain Jay’s Rewards is offered at participating locations. Points have no cash value. Program terms,
					point values and rewards may change at any time.
				</p>
			</section>
		</div>
	)
}
